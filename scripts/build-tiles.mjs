#!/usr/bin/env node
// Build the bulk import (data/bulk/) into tiles the site fetches as you travel:
//
//   public/tiles/manifest.json   which tiles exist, their tier and date range
//   public/tiles/t0-0000.json    the most important items (always loaded)
//   public/tiles/t1-….json       the next band, by time
//   public/tiles/t2-….json       everything else, by time
//   public/tiles/search.json     a compact list of every item, for search
//
// Runs automatically before `npm run dev` and `npm run build`. The output is generated, so it's
// not committed (see .gitignore). With no bulk data it writes an empty manifest, which is fine.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildTiles, markLandmarks, withCurated } from './lib/tiles.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const BULK = path.join(ROOT, 'data/bulk');
const OUT = path.join(ROOT, 'public/tiles');

function walk(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) => {
    const p = path.join(dir, d.name);
    return d.isDirectory() ? walk(p) : d.name.endsWith('.json') ? [p] : [];
  });
}

const bulkItems = [
  ...walk(path.join(BULK, 'events')).map((f) => ({ kind: 'event', data: JSON.parse(fs.readFileSync(f, 'utf8')) })),
  ...walk(path.join(BULK, 'entities')).map((f) => ({ kind: 'entity', data: JSON.parse(fs.readFileSync(f, 'utf8')) })),
];

// Events already in data/events (WW2 files, researched events) with a Wikidata Q-id: their bulk
// copies are left out and links to them go to the curated event (see withCurated).
const curated = new Map();
for (const f of walk(path.join(ROOT, 'data/events'))) {
  const ev = JSON.parse(fs.readFileSync(f, 'utf8'));
  if (ev.provenance?.qid && !ev.sameAs) curated.set(ev.provenance.qid, ev.id);
}
const { items, hidden } = withCurated(bulkItems, curated);
if (hidden.length) console.log(`Left out ${hidden.length} Wikidata event(s) already in data/events: ${hidden.slice(0, 8).join(', ')}${hidden.length > 8 ? ' …' : ''}`);

// Landmark world events (data/landmarks.json): marked, and always in the always-loaded tier.
const landmarkQids = new Set(JSON.parse(fs.readFileSync(path.join(ROOT, 'data/landmarks.json'), 'utf8')).landmarks.map((l) => l.qid));
const { manifest, files, searchRows } = buildTiles(markLandmarks(items, landmarkQids));
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
fs.writeFileSync(path.join(OUT, 'manifest.json'), JSON.stringify(manifest));
for (const [name, data] of files) fs.writeFileSync(path.join(OUT, name), JSON.stringify(data));
fs.writeFileSync(path.join(OUT, 'search.json'), JSON.stringify(searchRows));

const kb = (n) => `${Math.round(n / 1024)} KB`;
const size = [...files.keys(), 'search.json'].reduce((a, f) => a + fs.statSync(path.join(OUT, f)).size, 0);
console.log(`Tiles: ${manifest.counts.events} events, ${manifest.counts.entities} people & organisations → ${manifest.tiles.length} tiles (${kb(size)}) in public/tiles/`);
