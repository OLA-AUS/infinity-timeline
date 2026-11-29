#!/usr/bin/env node
// Checks the Wikidata Q-ids that researched events name (provenance.qid): each must exist, and
// its English name should look like the event (scripts/lib/qidCheck.mjs). A Q-id that doesn't
// exist fails; one whose name shares no word with the event's title is a warning to check by
// hand, with both names printed. A wrong Q-id matters: the tile builder hides that item's event.
//
//   npm run check:qids                          every researched event with a Q-id
//   npm run check:qids -- --changed origin/main only events changed since that commit
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { qidMatches } from './lib/qidCheck.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIR = 'data/events/research';
const walk = (d) => (fs.existsSync(path.join(ROOT, d)) ? fs.readdirSync(path.join(ROOT, d), { withFileTypes: true }).flatMap((f) => (f.isDirectory() ? walk(path.join(d, f.name)) : f.name.endsWith('.json') ? [path.join(d, f.name)] : [])) : []);
let files = walk(DIR);
const i = process.argv.indexOf('--changed');
if (i > 0) {
  const changed = execFileSync('git', ['diff', '--name-only', process.argv[i + 1], '--', DIR], { cwd: ROOT, encoding: 'utf8' }).split('\n');
  files = files.filter((f) => changed.includes(f));
}
const events = files.map((f) => ({ file: f, ev: JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8')) })).filter((x) => x.ev.provenance?.qid);
const inCI = !!process.env.GITHUB_ACTIONS;
let failed = 0;
let warned = 0;
for (let n = 0; n < events.length; n += 50) {
  const batch = events.slice(n, n + 50);
  const ids = batch.map((x) => x.ev.provenance.qid).join('|');
  const url = `https://www.wikidata.org/w/api.php?action=wbgetentities&ids=${ids}&props=labels|descriptions|aliases&languages=en|mul&format=json`;
  const res = await fetch(url, { headers: { 'User-Agent': 'InfinityTimeline-qid-check/1.0 (+https://github.com/OLA-AUS/infinity-timeline)' } });
  const data = await res.json();
  for (const { file, ev } of batch) {
    const item = data.entities?.[ev.provenance.qid];
    // Wikidata keeps names that are the same in every language (brands, apps) under "mul".
    const label = item?.labels?.en?.value ?? item?.labels?.mul?.value;
    const desc = item?.descriptions?.en?.value ?? '';
    if (!item || item.missing !== undefined) {
      failed++;
      const msg = `${ev.provenance.qid} (named by "${ev.title}") doesn't exist on Wikidata. Fix or remove it.`;
      console.log(inCI ? `::error file=${file}::${msg}` : `✗ ${msg}`);
    } else if (!qidMatches(ev.title, label ?? '', [...(item.aliases?.en ?? []), ...(item.aliases?.mul ?? [])].map((a) => a.value))) {
      warned++;
      const msg = `${ev.provenance.qid} is "${label}" (${desc}), which doesn't look like "${ev.title}". Check it by hand.`;
      console.log(inCI ? `::warning file=${file}::${msg}` : `⚠ ${msg}`);
    } else {
      console.log(`✓ ${ev.provenance.qid} "${label}" (${desc}) ↔ "${ev.title}"`);
    }
  }
}
console.log(`${events.length} Wikidata ids checked: ${failed} missing, ${warned} to check by hand.`);
process.exit(failed ? 1 : 0);
