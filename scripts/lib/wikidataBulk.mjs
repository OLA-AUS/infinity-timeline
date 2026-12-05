// Pure helpers for the all-history importer (scripts/import-wikidata-all.mjs): build the
// selection queries, check class names, and turn Wikidata's item JSON into our event and
// entity files. No network or file access here, so it's all tested offline
// (wikidataBulk.test.mjs) with saved example answers.
//
// Two different Wikidata services are used:
//   • the query service (SPARQL) only to *pick* items: "battles covered by ≥ 5 Wikipedias,
//     most-covered first". Small, simple queries that don't time out.
//   • the item API (wbgetentities) to *fetch* each item's name, description, dates and links,
//     50 at a time. It never times out, however many items we need.
import { RELATIONS, mergeValues, valueToRange } from './wikidata.mjs';

const ENTITY_SCHEMA = '../../../../schema/entity.schema.json'; // data/bulk/entities/<group>/<kind>/
const EVENT_SCHEMA = '../../../schema/event.schema.json';

// ---- Picking items ------------------------------------------------------------------

/**
 * Items that are directly an instance of `cls` (P31) — or, for people, whose occupation
 * (P106) is `occupation` — covered by at least `minSitelinks` wikis, most-covered first.
 * "Directly" keeps the query fast; narrower kinds (e.g. "naval battle") get their own line
 * in the config.
 */
export function selectionQuery({ cls, occupation, property, minSitelinks, limit }) {
  // A line picks items by type (class), by occupation (people), or — for things Wikidata dates
  // with a special property rather than a type, like inventions and discoveries (P575) — by
  // having that property at all.
  const pattern = occupation
    ? `?item wdt:P31 wd:Q5 ; wdt:P106 wd:${occupation} .`
    : property
      ? `?item wdt:${property} ?when .`
      : `?item wdt:P31 wd:${cls} .`;
  return `
SELECT DISTINCT ?item ?sitelinks WHERE {
  ${pattern}
  ?item wikibase:sitelinks ?sitelinks .
  FILTER(?sitelinks >= ${Number(minSitelinks)})
}
ORDER BY DESC(?sitelinks) ?item
LIMIT ${Number(limit)}`;
}

/**
 * Is an item ruled out by its English description? A config line can list words in
 * `excludeDescriptions` — e.g. the discoveries line skips "asteroid", "galaxy" and "island", because
 * Wikidata gives thousands of star-catalogue objects and Pacific islands a "time of discovery", and
 * those would crowd out inventions and scientific discoveries. Whole words, any case.
 */
export function excludedByDescription(line, description) {
  const words = line.excludeDescriptions ?? [];
  if (!words.length || !description) return false;
  const esc = (w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return new RegExp(`\\b(?:${words.map(esc).join('|')})\\b`, 'i').test(description);
}

/**
 * Is an item ruled out by its English name? `excludeTitles` lists regular expressions, e.g.
 * "^NGC \\d" for New General Catalogue objects, which often have no description to go by.
 */
export function excludedByTitle(line, title) {
  const patterns = line.excludeTitles ?? [];
  return !!title && patterns.some((p) => new RegExp(p, 'i').test(title));
}

/** The query service's rows → [{ qid, sitelinks }]. */
export function parseSelectionRows(bindings) {
  return bindings.map((b) => ({ qid: b.item.value.slice(b.item.value.lastIndexOf('/') + 1), sitelinks: Number(b.sitelinks.value) }));
}

/** Scale a config line's limit (e.g. --scale 0.1 for a quick trial run); never below 1. */
export const scaled = (limit, scale) => Math.max(1, Math.round(limit * scale));

/**
 * Does Wikidata's English name for a class or occupation match the config's "label"?
 * Case and apostrophe style don't matter. Used to catch a mistyped id before importing.
 */
export function labelMatches(expected, actual) {
  const norm = (s) => (s ?? '').toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, ' ').trim();
  return norm(expected) === norm(actual);
}

// ---- Reading an item from the item API ------------------------------------------------

/** Statements for a property, best first: "preferred" ones if there are any, never "deprecated". */
export function statements(entity, prop) {
  const all = (entity.claims?.[prop] ?? []).filter((s) => s.rank !== 'deprecated' && s.mainsnak?.snaktype === 'value');
  const preferred = all.filter((s) => s.rank === 'preferred');
  return preferred.length ? preferred : all;
}

// ---- Calendars -------------------------------------------------------------------------
// Wikidata stores many older dates in the Julian calendar (calendar model Q1985786). The query
// service converts them to the modern (Gregorian) calendar for the WW2 importer; the item API
// doesn't, so we do it here.
//
// Convention, as on Wikipedia: dates *before* the Gregorian reform (15 October 1582) stay as
// written in the Julian calendar, because that's the date every history book gives (the Battle
// of Hastings is 14 October 1066, not "20 October"). Julian dates after the reform, from places
// that hadn't switched yet, are converted so everything later lines up on one calendar
// (Jacob Bernoulli, born 27 December 1654 Julian = 6 January 1655).
export const JULIAN = 'http://www.wikidata.org/entity/Q1985786';
const REFORM = { y: 1582, m: 10, d: 15 };

/** A Julian calendar date → its day number (Julian Day Number). Years ≥ 1 only. */
export function julianToJdn(y, m, d) {
  const a = Math.floor((14 - m) / 12);
  const yy = y + 4800 - a;
  const mm = m + 12 * a - 3;
  return d + Math.floor((153 * mm + 2) / 5) + 365 * yy + Math.floor(yy / 4) - 32083;
}

/** A day number → Gregorian calendar date. */
export function jdnToGregorian(jdn) {
  const a = jdn + 32044;
  const b = Math.floor((4 * a + 3) / 146097);
  const c = a - Math.floor((146097 * b) / 4);
  const d = Math.floor((4 * c + 3) / 1461);
  const e = c - Math.floor((1461 * d) / 4);
  const m = Math.floor((5 * e + 2) / 153);
  return { y: 100 * b + d - 4800 + Math.floor(m / 10), m: m + 3 - 12 * Math.floor(m / 10), d: e - Math.floor((153 * m + 2) / 5) + 1 };
}

const pad = (n, w) => String(n).padStart(w, '0');

/**
 * A Wikidata time string in the Julian calendar → the same moment as a Gregorian time string,
 * if it's day-precise and after the 1582 reform; otherwise unchanged (see the convention above).
 */
export function toGregorianTime(time, precision, calendarmodel) {
  if (calendarmodel !== JULIAN || precision < 11) return time;
  const m = /^\+(\d+)-(\d\d)-(\d\d)(T.*)$/.exec(time);
  if (!m) return time; // BCE or unusual: leave as written
  const [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
  if (!mo || !d) return time;
  const g = jdnToGregorian(julianToJdn(y, mo, d));
  const afterReform = g.y > REFORM.y || (g.y === REFORM.y && (g.m > REFORM.m || (g.m === REFORM.m && g.d >= REFORM.d)));
  return afterReform ? `+${pad(g.y, 4)}-${pad(g.m, 2)}-${pad(g.d, 2)}${m[4]}` : time;
}

/** A date property → our ranges (one per statement), using the same maths as the WW2 importer. */
export function timeRanges(entity, prop) {
  return statements(entity, prop)
    .map((s) => {
      const v = s.mainsnak.datavalue?.value;
      if (!v?.time) return null;
      // Qualifier dates are taken to be in the same calendar as the main value.
      const q = (p) => {
        const t = s.qualifiers?.[p]?.find((x) => x.snaktype === 'value')?.datavalue?.value;
        return t?.time && toGregorianTime(t.time, t.precision ?? 11, t.calendarmodel ?? v.calendarmodel);
      };
      return valueToRange(toGregorianTime(v.time, v.precision, v.calendarmodel), v.precision, q('P1319'), q('P1326'));
    })
    .filter(Boolean);
}

/** The Wikidata id a config line is about: its class, occupation or date property. */
export const lineId = (line) => line.class ?? line.occupation ?? line.property;

/** Item ids a property points to (e.g. P361 "part of" → ['Q362']). */
export function itemTargets(entity, prop) {
  return statements(entity, prop)
    .map((s) => s.mainsnak.datavalue?.value?.id)
    .filter((id) => typeof id === 'string' && /^Q\d+$/.test(id));
}

const PRECISION_RANK = { day: 0, month: 1, year: 2, decade: 3, century: 4, millennium: 5 };
const finest = (vs) => Math.min(...vs.map((v) => PRECISION_RANK[v.precision]));

/** Name, description and English Wikipedia link, or null when there's no English name yet. */
function basics(entity) {
  const label = entity.labels?.en?.value ?? entity.labels?.mul?.value;
  if (!label || /^Q\d+$/.test(label)) return null;
  return { label, description: entity.descriptions?.en?.value ?? '', wikipedia: entity.sitelinks?.enwiki?.url };
}

function provenanceFor(entity, { retrievedAt, sitelinks, conflicting, wikipedia }) {
  const p = { importedFrom: 'wikidata', qid: entity.id, retrievedAt };
  if (wikipedia) p.wikipedia = wikipedia;
  if (Number.isInteger(sitelinks)) p.sitelinks = sitelinks;
  if (conflicting) p.conflictingValues = conflicting;
  p.manualEdits = false;
  return p;
}

/**
 * An event item → our event JSON, or null (no English name, no usable date, or before minYear).
 * The date is "point in time" (P585) or "start time" (P580), whichever is more precise; if an
 * item has neither, "inception" (P571). "End time" (P582) becomes the end, or "dissolved" (P576)
 * for things like states and dynasties. A line that picks items by a date property (e.g. P575
 * "time of discovery or invention") uses that property as the date.
 */
export function entityToEvent(entity, { field, retrievedAt, sitelinks, minYear = -Infinity, dateProp }) {
  const b = basics(entity);
  if (!b) return null;
  if (dateProp) {
    const main = mergeValues(timeRanges(entity, dateProp), entity.id);
    if (!main || main.date.best < minYear) return null;
    const ev = { $schema: EVENT_SCHEMA, id: `wd_${entity.id}`, title: b.label, summary: b.description, field, date: main.date, topicIds: [] };
    ev.provenance = provenanceFor(entity, { retrievedAt, sitelinks, conflicting: main.conflicting, wikipedia: b.wikipedia });
    return ev;
  }
  const points = timeRanges(entity, 'P585');
  const starts = timeRanges(entity, 'P580');
  let chosen = starts.length && (!points.length || finest(starts) < finest(points)) ? starts : points;
  if (!chosen.length) chosen = timeRanges(entity, 'P571');
  const main = mergeValues(chosen, entity.id);
  if (!main || main.date.best < minYear) return null;
  const endTimes = timeRanges(entity, 'P582');
  const end = mergeValues(endTimes.length ? endTimes : timeRanges(entity, 'P576'), entity.id);

  const event = { $schema: EVENT_SCHEMA, id: `wd_${entity.id}`, title: b.label, summary: b.description, field, date: main.date };
  if (end && end.date.best >= main.date.best) event.end = end.date;
  event.topicIds = [];
  event.provenance = provenanceFor(entity, { retrievedAt, sitelinks, conflicting: main.conflicting, wikipedia: b.wikipedia });
  return event;
}

/**
 * A person or organisation item → our entity JSON, or null (no English name / no date / too early).
 * People sit on the river at their birth (P569) and end at death (P570); organisations at
 * their founding ("inception", P571) and end when dissolved (P576).
 */
export function entityToEntity(entity, { kind, field, retrievedAt, sitelinks, minYear = -Infinity }) {
  const b = basics(entity);
  if (!b) return null;
  const person = kind === 'person';
  const start = mergeValues(timeRanges(entity, person ? 'P569' : 'P571'), entity.id);
  if (!start || start.date.best < minYear) return null;
  const end = mergeValues(timeRanges(entity, person ? 'P570' : 'P576'), entity.id);

  const out = { $schema: ENTITY_SCHEMA, id: `wd_${entity.id}`, name: b.label, kind, field, founded: start.date };
  if (end && end.date.best >= start.date.best) out.ended = end.date;
  out.description = b.description;
  out.provenance = provenanceFor(entity, { retrievedAt, sitelinks, conflicting: start.conflicting, wikipedia: b.wikipedia });
  return out;
}

/**
 * Links between imported events from the item API's claims (part of, has cause, followed by…),
 * in the same shape relationsToLinks (wikidata.mjs) expects from the query service.
 */
export function relationBindings(entities) {
  const rows = [];
  for (const e of entities) {
    for (const prop of Object.keys(RELATIONS)) {
      for (const target of itemTargets(e, prop)) {
        rows.push({ item: { value: `http://www.wikidata.org/entity/${e.id}` }, prop: { value: prop }, target: { value: `http://www.wikidata.org/entity/${target}` } });
      }
    }
  }
  return rows;
}

/** A short, stable folder name for a config line: "coup d'état" → "coup-d-etat". */
export function slug(label) {
  return label
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

/** Split a list into chunks of n (the item API takes at most 50 ids per request). */
export function chunks(list, n) {
  const out = [];
  for (let i = 0; i < list.length; i += n) out.push(list.slice(i, i + n));
  return out;
}

/**
 * File each picked item under the first config line that picked it. Returns
 * Map<qid, { line, sitelinks }>. Items already imported elsewhere (e.g. the WW2 collection)
 * or on the exclude list are skipped.
 */
export function assignItems(picks, { skip = new Set() } = {}) {
  const out = new Map();
  for (const { line, rows } of picks) {
    for (const r of rows) {
      if (skip.has(r.qid) || out.has(r.qid)) continue;
      out.set(r.qid, { line, sitelinks: r.sitelinks });
    }
  }
  return out;
}

/**
 * Links from bulk events to events already filed in data/events/ must use those events' own ids:
 * researched and landmark events aren't named "wd_Q…" (the Nakba event is
 * nakba_refugee_displacement_1947_1949, not wd_Q13220089). `curatedIds` maps Q-id → file id.
 * Returns a new list; links to other bulk events are left as they are.
 */
export function repointToCurated(links, curatedIds) {
  return links.map((l) => {
    const qid = /^wd_(Q\d+)$/.exec(l.to)?.[1];
    return qid && curatedIds.has(qid) ? { ...l, to: curatedIds.get(qid) } : l;
  });
}
