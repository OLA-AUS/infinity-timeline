import { describe, expect, it } from 'vitest';
import { MAX_ACTIVE_TILES, mergeResults, neighbourTiles, searchBulk, tilesFor, tilesToData, visibleRange, type BulkManifest, type BulkTileFile, type SearchRow } from './bulk';
import { makeScale } from './timeScale';
import type { FuzzyDate } from '../types';

const date = (best: number): FuzzyDate => ({ earliest: best, latest: best + 1, best, precision: 'year', method: 'wikidata', sources: [`wikidata:Q${Math.round(best)}`] });

// Tier 0: one file. Tier 1: a tile per century from 1000. Tier 2: a tile per decade from 1900.
const manifest: BulkManifest = {
  version: 1,
  counts: { events: 0, entities: 0 },
  tiles: [
    { index: 0, tier: 0, from: -3000, to: 2020, count: 10, file: 't0-0000.json' },
    ...Array.from({ length: 10 }, (_, i) => ({ index: 1 + i, tier: 1 as const, from: 1000 + i * 100, to: 1099 + i * 100, count: 500, file: '' })),
    ...Array.from({ length: 12 }, (_, i) => ({ index: 11 + i, tier: 2 as const, from: 1900 + i * 10, to: 1909 + i * 10, count: 500, file: '' })),
  ],
};
const tierOf = (i: number) => manifest.tiles[i].tier;

describe('which tiles to load', () => {
  it('always has tier 0, and only tier 0 for a wide view', () => {
    expect(tilesFor(manifest, { from: -3000, to: 2020 })).toEqual([0]);
  });

  it('adds tier 1 for a few centuries', () => {
    const t = tilesFor(manifest, { from: 1700, to: 1950 });
    expect(t.filter((i) => tierOf(i) === 1)).toEqual([8, 9, 10]); // the 1700s, 1800s, 1900s
    expect(t.some((i) => tierOf(i) === 2)).toBe(false);
  });

  it('adds tier 2 for a few decades', () => {
    const t = tilesFor(manifest, { from: 1935, to: 1950 });
    expect(t).toContain(10); // the 1900s century tile
    expect(t.filter((i) => tierOf(i) === 2).map((i) => manifest.tiles[i].from)).toEqual([1930, 1940, 1950]);
  });

  it('never goes over the cap, keeping the tiles nearest the middle', () => {
    const many: BulkManifest = { ...manifest, tiles: [manifest.tiles[0], ...Array.from({ length: 40 }, (_, i) => ({ index: 1 + i, tier: 2 as const, from: 1940 + i * 0.25, to: 1940.2 + i * 0.25, count: 500, file: '' }))] };
    const t = tilesFor(many, { from: 1940, to: 1950 });
    expect(t).toHaveLength(MAX_ACTIVE_TILES);
    expect(t).toContain(0);
  });

  it('when it has to drop tiles, keeps the ones nearest the point being looked at', () => {
    // 20 tier-1 tiles of 10 years each, 1830-2030; the range runs from just behind the focus to
    // far ahead of it (like the full river). The near end must survive; the far end is dropped.
    const busy: BulkManifest = { ...manifest, tiles: [manifest.tiles[0], ...Array.from({ length: 20 }, (_, i) => ({ index: 1 + i, tier: 1 as const, from: 1830 + i * 10, to: 1839.9 + i * 10, count: 500, file: '' }))] };
    const t = tilesFor(busy, { from: 1830, to: 2030, focus: 1860 });
    expect(t).toHaveLength(MAX_ACTIVE_TILES);
    expect(t).toContain(1); // 1830s, right in front of the camera
    expect(t).not.toContain(20); // 2020s, far up the river
  });

  it('prefers tiles already on the river, so a small move does not swap them', () => {
    const busy: BulkManifest = { ...manifest, tiles: [manifest.tiles[0], ...Array.from({ length: 20 }, (_, i) => ({ index: 1 + i, tier: 1 as const, from: 1830 + i * 10, to: 1839.9 + i * 10, count: 500, file: '' }))] };
    const before = tilesFor(busy, { from: 1830, to: 2030, focus: 1919 });
    // Moving the focus a little would normally swap an edge tile; with the current set it stays put.
    expect(tilesFor(busy, { from: 1830, to: 2030, focus: 1922 }, before)).toEqual(before);
    expect(tilesFor(busy, { from: 1830, to: 2030, focus: 1922 })).not.toEqual(before);
  });

  it('needs a manifest', () => {
    expect(tilesFor(null, { from: 0, to: 1 })).toEqual([]);
  });
});

describe('what is on screen', () => {
  it('uses the expanded period, padded a little', () => {
    const r = visibleRange(makeScale(null), 0, { level: 'period', start: 1939, end: 1945, tick: 'years' });
    expect(r.from).toBeCloseTo(1938.4);
    expect(r.to).toBeCloseTo(1945.6);
  });

  it('on the full river, looks mostly ahead of the camera', () => {
    const scale = makeScale(null);
    const r = visibleRange(scale, scale.toS(1900), null);
    expect(r.from).toBeLessThan(1900);
    expect(r.to).toBeGreaterThan(1900);
    expect(r.to - 1900).toBeGreaterThan(1900 - r.from);
    expect(r.focus).toBeCloseTo(1900);
  });
});

describe('tiles → river data', () => {
  const file: BulkTileFile = {
    events: [
      { id: 'wd_Q1', title: 'A', summary: '', field: 'politics', date: date(1940), links: [{ to: 'wd_Q2', type: 'led_to', sources: ['wikidata:Q1'] }, { to: 'wd_Q99', type: 'part_of' }], provenance: { importedFrom: 'wikidata', qid: 'Q1' } },
      { id: 'wd_Q2', title: 'B', summary: '', field: 'politics', date: date(1941), links: [{ to: 'wd_Q362', type: 'part_of' }], provenance: { importedFrom: 'wikidata', qid: 'Q2' } },
    ],
    entities: [{ id: 'wd_Q7', name: 'P', kind: 'person', field: 'science', founded: date(1900), description: '', provenance: { importedFrom: 'wikidata', qid: 'Q7' } }],
  };

  it('keeps links only when both ends are on the river', () => {
    const d = tilesToData([file], new Set(['wd_Q362']));
    expect(d.links.map((l) => l.to).sort()).toEqual(['wd_Q2', 'wd_Q362']); // not wd_Q99
    expect(d.links[0]).toMatchObject({ origin: 'wikidata', wellSourced: { up: 0, down: 0 } });
  });

  it('gives every event topicIds and every Wikidata id a source record', () => {
    const d = tilesToData([file]);
    expect(d.events.every((e) => Array.isArray(e.topicIds))).toBe(true);
    expect(d.sources.map((s) => s.id).sort()).toEqual(['wikidata:Q1900', 'wikidata:Q1940', 'wikidata:Q1941']);
    expect(d.entities).toHaveLength(1);
  });
});

describe('searching everything', () => {
  const rows: SearchRow[] = [
    ['wd_Q1', 'Battle of Hastings', 'event', 'politics', 1066.8, 3],
    ['wd_Q2', 'Marie Curie', 'person', 'science', 1867.85, 5],
    ['wd_Q3', 'University of Oxford', 'institution', 'science', 1096, 2],
  ];

  it('finds items by title and says which tile they live in', () => {
    const r = searchBulk(rows, 'hastings');
    expect(r).toHaveLength(1);
    expect(r[0]).toMatchObject({ kind: 'event', id: 'wd_Q1', tile: 3 });
    expect(searchBulk(rows, 'curie')[0]).toMatchObject({ kind: 'entity', tile: 5 });
  });

  it('respects field filters', () => {
    expect(searchBulk(rows, 'oxford', { fields: ['politics'] })).toEqual([]);
  });

  it('lists loaded results first without repeating bulk ones', () => {
    const loaded = searchBulk(rows, 'curie').map((r) => ({ ...r, tile: undefined }));
    const merged = mergeResults(loaded, searchBulk(rows, 'curie'));
    expect(merged).toHaveLength(1);
    expect(merged[0].tile).toBeUndefined();
  });
});

describe('neighbourTiles', () => {
  const m: BulkManifest = {
    version: 1,
    counts: { events: 0, entities: 0 },
    tiles: [
      { index: 0, tier: 0, from: -3000, to: 2030, count: 1, file: 't0' },
      { index: 1, tier: 2, from: 1900, to: 1920, count: 1, file: 'a' },
      { index: 2, tier: 2, from: 1920, to: 1940, count: 1, file: 'b' },
      { index: 3, tier: 2, from: 1940, to: 1960, count: 1, file: 'c' },
      { index: 4, tier: 2, from: 1960, to: 1980, count: 1, file: 'd' },
    ],
  };
  it('covers the stretches either side of the view', () => {
    const n = neighbourTiles(m, { from: 1935, to: 1945, focus: 1940 });
    expect(n).toContain(0);
    expect(n).toContain(3); // ahead
    expect(n).toContain(2); // behind
    expect(n).not.toContain(4);
  });
});
