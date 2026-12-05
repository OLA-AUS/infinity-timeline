#!/usr/bin/env node
// Import events, organisations and people from all of history out of Wikidata, following the
// list in data/import/wikidata-all.json. One JSON file per item, under data/bulk/:
//
//   data/bulk/events/<kind>/wd_Q….json          e.g. data/bulk/events/battle/wd_Q48314.json
//   data/bulk/entities/organisations/<kind>/…   universities, foundations, companies…
//   data/bulk/entities/people/<occupation>/…    physicists, writers, politicians…
//
//   npm run import:all                       # everything in the config
//   npm run import:all -- --only events      # just events (or organisations / people)
//   npm run import:all -- --scale 0.1        # a tenth of each limit — a quick trial run
//   npm run import:all -- --dry-run          # show what would happen, write nothing
//   npm run import:all -- --force            # also overwrite files people edited by hand
//
// It runs on GitHub's servers (.github/workflows/import-wikidata-all.yml) and opens a pull
// request, so imports are reviewed like any other edit.
//
// How it works:
//   1. check every class / occupation id in the config really has the expected English name
//      (a mistyped id is skipped with a warning, never imported)
//   2. pick items per config line with a small query (most-covered first)
//   3. fetch each picked item from Wikidata's item API, 50 at a time
//   4. convert to our files (scripts/lib/wikidataBulk.mjs) and write them
//   5. add links between imported events (part of, has cause, followed by…)
//
// Safe to re-run. Nothing is deleted. Files marked "manualEdits": true are left alone unless
// --force. Items already in data/events/ (e.g. the WW2 collection) aren't imported twice.
// Q-ids in data/import/wikidata-all.exclude.txt are never imported.
//
// Please be polite to Wikidata: set WIKIDATA_USER_AGENT with contact details, e.g.
// WIKIDATA_USER_AGENT="infinity-timeline/1.0 (you@example.org)".
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseExcludeList, relationsToLinks } from './lib/wikidata.mjs';
import { flagLinkDates } from './lib/linkCheck.mjs';
import {
  assignItems,
  chunks,
  entityToEntity,
  entityToEvent,
  excludedByDescription,
  excludedByTitle,
  labelMatches,
  lineId,
  parseSelectionRows,
  relationBindings,
  repointToCurated,
  scaled,
  selectionQuery,
  slug,
} from './lib/wikidataBulk.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SPARQL = 'https://query.wikidata.org/sparql';
const API = 'https://www.wikidata.org/w/api.php';
const USER_AGENT = process.env.WIKIDATA_USER_AGENT || 'infinity-timeline-importer/0.2 (set WIKIDATA_USER_AGENT to add contact details)';

// ---- Options ----------------------------------------------------------------------
const args = process.argv.slice(2);
const flag = (name) => args.includes(`--${name}`);
const option = (name, fallback) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 && args[i + 1] ? args[i + 1] : fallback;
};
if (flag('help')) {
  console.log('Usage: node scripts/import-wikidata-all.mjs [--only events|organisations|people] [--scale N] [--dry-run] [--force]');
  process.exit(0);
}
const ONLY = option('only', 'all');
const SCALE = Number(option('scale', 1));
const DRY = flag('dry-run');
const FORCE = flag('force');
const CONFIG = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/import/wikidata-all.json'), 'utf8'));
const EXCLUDE_FILE = path.join(ROOT, 'data/import/wikidata-all.exclude.txt');
const EXCLUDED = fs.existsSync(EXCLUDE_FILE) ? parseExcludeList(fs.readFileSync(EXCLUDE_FILE, 'utf8')) : new Set();
const today = new Date().toISOString().slice(0, 10);
const BULK = path.join(ROOT, 'data/bulk');

// ---- Being polite to Wikidata ---------------------------------------------------------
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/** GET with retries: waits longer after each failure and respects "Retry-After" / maxlag. */
async function getJSON(url, { tries = 8 } = {}) {
  for (let attempt = 1; ; attempt++) {
    let wait = Math.min(60_000, 2000 * 2 ** (attempt - 1)); // 2s, 4s, 8s … up to a minute
    try {
      const res = await fetch(url, { headers: { 'User-Agent': USER_AGENT, Accept: 'application/json' } });
      if (res.ok) {
        const body = await res.json();
        // The item API reports "servers are busy" (maxlag) as an error inside a 200 response.
        if (body?.error?.code === 'maxlag') throw Object.assign(new Error('Wikidata is busy (maxlag)'), { wait: 30_000 });
        if (body?.error) throw new Error(`${body.error.code}: ${body.error.info}`);
        return body;
      }
      const retryAfter = Number(res.headers.get('retry-after'));
      if (retryAfter) wait = retryAfter * 1000;
      throw new Error(`HTTP ${res.status}`);
    } catch (e) {
      if (attempt >= tries) throw e;
      wait = e.wait ?? wait;
      console.warn(`  … ${e.message}; retrying in ${Math.round(wait / 1000)}s`);
      await sleep(wait);
    }
  }
}

const sparql = (query) => getJSON(`${SPARQL}?format=json&query=${encodeURIComponent(query)}`).then((r) => r.results.bindings);

/** Items from the item API, 50 per request. Returns Map<qid, entity JSON>. */
async function fetchItems(qids, { props = 'labels|descriptions|claims|sitelinks/urls' } = {}) {
  const out = new Map();
  const batches = chunks(qids, 50);
  for (const [i, batch] of batches.entries()) {
    // No maxlag: that's for bots that *edit* Wikidata. We only read, at a gentle pace, and it
    // turned every request away while Wikidata's servers were running behind.
    const url = `${API}?action=wbgetentities&format=json&languages=en|mul&sitefilter=enwiki&props=${encodeURIComponent(props)}&ids=${batch.join('|')}`;
    const body = await getJSON(url);
    for (const [id, e] of Object.entries(body.entities ?? {})) if (!e.missing) out.set(id, e);
    if ((i + 1) % 20 === 0 || i === batches.length - 1) console.log(`  fetched ${Math.min((i + 1) * 50, qids.length)} / ${qids.length}`);
    await sleep(250);
  }
  return out;
}

// ---- Files ---------------------------------------------------------------------------

/** Every Q-id that already has a file under a folder (so we don't import it twice). */
function existingQids(dir) {
  const found = new Map(); // qid → file path
  const walk = (d) => {
    if (!fs.existsSync(d)) return;
    for (const f of fs.readdirSync(d, { withFileTypes: true })) {
      const p = path.join(d, f.name);
      if (f.isDirectory()) walk(p);
      else {
        const m = /^(?:wd_)?(Q\d+)\.json$/.exec(f.name); // the WW2 files are "Q….json", bulk files "wd_Q….json"
        if (m) found.set(m[1], p);
        else if (f.name.endsWith('.json') && /[\\/](research|landmarks)[\\/]/.test(p)) {
          // Researched and landmark events name the Wikidata item they cover in provenance.qid.
          const qid = JSON.parse(fs.readFileSync(p, 'utf8')).provenance?.qid;
          if (qid) found.set(qid, p);
        }
      }
    }
  };
  walk(dir);
  return found;
}

const stats = { written: 0, unchanged: 0, keptManual: 0, skipped: 0, excluded: 0 };

// Each Wikidata item belongs to exactly one group (curated events, bulk events, organisations or
// people), so ids never clash. `owner` remembers who has each item — from files already on disk
// and from earlier steps in this run.
const owner = new Map();
const claim = (group, files) => { for (const qid of files.keys()) if (!owner.has(qid)) owner.set(qid, group); };
const takenByOthers = (group) => new Set([...EXCLUDED, ...[...owner].filter(([, g]) => g !== group).map(([q]) => q)]);

/** Write one item's file, unless nothing changed or someone edited it by hand. */
function writeItem(file, data, previousPath) {
  const target = previousPath ?? file; // an item keeps the folder it was first filed in
  if (fs.existsSync(target)) {
    const old = JSON.parse(fs.readFileSync(target, 'utf8'));
    if (old.provenance?.manualEdits && !FORCE) return void stats.keptManual++;
    // Ignore the retrieval date when deciding whether anything really changed.
    const same = (x) => JSON.stringify({ ...x, provenance: { ...x.provenance, retrievedAt: '' } });
    if (same(old) === same(data)) return void stats.unchanged++;
  }
  stats.written++;
  if (DRY) return;
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, JSON.stringify(data, null, 2) + '\n');
}

// ---- Steps ---------------------------------------------------------------------------

/** Step 1: check the config's ids against Wikidata's English names. Returns the usable lines. */
async function checkedLines(lines) {
  const items = await fetchItems(lines.map(lineId), { props: 'labels' });
  return lines.filter((l) => {
    const actual = items.get(lineId(l))?.labels?.en?.value;
    if (labelMatches(l.label, actual)) return true;
    console.warn(`⚠ Skipping "${l.label}": Wikidata calls ${lineId(l)} "${actual ?? '(missing)'}". Fix the id in data/import/wikidata-all.json.`);
    return false;
  });
}

/** Step 2: pick items for each line. */
async function pick(lines) {
  const picks = [];
  for (const line of lines) {
    const q = selectionQuery({ cls: line.class, occupation: line.occupation, property: line.property, minSitelinks: line.minSitelinks, limit: scaled(line.limit, SCALE) });
    try {
      const rows = parseSelectionRows(await sparql(q));
      console.log(`  ${line.label}: ${rows.length}`);
      picks.push({ line, rows });
    } catch (e) {
      console.warn(`⚠ Couldn't pick "${line.label}" (${e.message}); skipping it this time.`);
    }
    await sleep(1000);
  }
  return picks;
}

async function importEvents(alreadyHave) {
  console.log('\nEvents');
  const lines = await checkedLines(CONFIG.events);
  const picks = await pick(lines);
  const assigned = assignItems(picks, { skip: takenByOthers('events') });
  claim('events', assigned);
  console.log(`  ${assigned.size} events to fetch`);
  const items = await fetchItems([...assigned.keys()]);

  const existing = existingQids(path.join(BULK, 'events'));
  const events = new Map();
  for (const [qid, { line, sitelinks }] of assigned) {
    const e = items.get(qid);
    if (e && (excludedByDescription(line, e.descriptions?.en?.value) || excludedByTitle(line, e.labels?.en?.value))) {
      stats.excluded++;
      continue;
    }
    const ev = e && entityToEvent(e, { field: line.field, retrievedAt: today, sitelinks, minYear: CONFIG.minYear, dateProp: line.property });
    if (!ev) {
      stats.skipped++;
      continue;
    }
    events.set(qid, { ev, file: path.join(BULK, 'events', slug(line.label), `wd_${qid}.json`), previous: existing.get(qid) });
  }

  // Links between imported events (and to the events already in data/events/).
  const known = new Set([...events.keys(), ...alreadyHave.keys()]);
  const links = relationsToLinks(relationBindings([...events.keys()].map((q) => items.get(q))), known);
  // A link to an event already in data/events/ uses that event's own id (researched and landmark
  // events aren't named wd_Q…).
  const curatedIds = new Map([...alreadyHave].map(([q, p]) => [q, JSON.parse(fs.readFileSync(p, 'utf8')).id]));
  for (const [qid, item] of events) {
    const l = links.get(qid);
    if (l?.length) item.ev.links = repointToCurated(l, curatedIds);
  }
  // "Caused" and "led to" links whose dates run backwards get a "needs review" note
  // (scripts/lib/linkCheck.mjs) rather than being dropped or flipped.
  const byId = new Map([...events.values()].map((item) => [item.ev.id, item.ev]));
  for (const file of alreadyHave.values()) {
    const ev = JSON.parse(fs.readFileSync(file, 'utf8'));
    if (!byId.has(ev.id)) byId.set(ev.id, ev); // only read, to check dates: curated files aren't rewritten
  }
  const { flagged } = flagLinkDates(byId);
  if (flagged) console.log(`  ⚠ ${flagged} links have dates that run backwards: marked "review" (see the files' links)`);
  for (const item of events.values()) writeItem(item.file, item.ev, item.previous);
  console.log(`  ${events.size} usable events`);
}

async function importEntities(section, idKey, folder, kindOf) {
  console.log(`\n${folder[0].toUpperCase()}${folder.slice(1)}`);
  const lines = await checkedLines(CONFIG[section]);
  const picks = await pick(lines);
  const existing = existingQids(path.join(BULK, 'entities', folder));
  const assigned = assignItems(picks, { skip: takenByOthers(folder) });
  claim(folder, assigned);
  console.log(`  ${assigned.size} to fetch`);
  const items = await fetchItems([...assigned.keys()]);
  let usable = 0;
  for (const [qid, { line, sitelinks }] of assigned) {
    const e = items.get(qid);
    const en = e && entityToEntity(e, { kind: kindOf(line), field: line.field, retrievedAt: today, sitelinks, minYear: CONFIG.minYear });
    if (!en) {
      stats.skipped++;
      continue;
    }
    usable++;
    writeItem(path.join(BULK, 'entities', folder, slug(line.label), `wd_${qid}.json`), en, existing.get(qid));
  }
  console.log(`  ${usable} usable`);
}

// ---- Run -------------------------------------------------------------------------------
console.log(`Importing from Wikidata${DRY ? ' (dry run)' : ''} · scale ${SCALE} · ${ONLY}`);
const alreadyHave = existingQids(path.join(ROOT, 'data/events'));
claim('curated', alreadyHave);
claim('events', existingQids(path.join(BULK, 'events')));
claim('organisations', existingQids(path.join(BULK, 'entities/organisations')));
claim('people', existingQids(path.join(BULK, 'entities/people')));
if (ONLY === 'all' || ONLY === 'events') await importEvents(alreadyHave);
if (ONLY === 'all' || ONLY === 'organisations') await importEntities('organisations', 'class', 'organisations', (l) => l.kind);
if (ONLY === 'all' || ONLY === 'people') await importEntities('people', 'occupation', 'people', () => 'person');
console.log(`\nDone: ${stats.written} written, ${stats.unchanged} unchanged, ${stats.keptManual} kept (edited by hand), ${stats.skipped} skipped (no English name or usable date), ${stats.excluded} left out by a line's excludeDescriptions or excludeTitles.`);
