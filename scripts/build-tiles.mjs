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
import { buildTiles } from './lib/tiles.mjs';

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

const items = [
  ...walk(path.join(BULK, 'events')).map((f) => ({ kind: 'event', data: JSON.parse(fs.readFileSync(f, 'utf8')) })),
  ...walk(path.join(BULK, 'entities')).map((f) => ({ kind: 'entity', data: JSON.parse(fs.readFileSync(f, 'utf8')) })),
];

const { manifest, files, searchRows } = buildTiles(items);
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
fs.writeFileSync(path.join(OUT, 'manifest.json'), JSON.stringify(manifest));
for (const [name, data] of files) fs.writeFileSync(path.join(OUT, name), JSON.stringify(data));
fs.writeFileSync(path.join(OUT, 'search.json'), JSON.stringify(searchRows));

const kb = (n) => `${Math.round(n / 1024)} KB`;
const size = [...files.keys(), 'search.json'].reduce((a, f) => a + fs.statSync(path.join(OUT, f)).size, 0);
console.log(`Tiles: ${manifest.counts.events} events, ${manifest.counts.entities} people & organisations → ${manifest.tiles.length} tiles (${kb(size)}) in public/tiles/`);
