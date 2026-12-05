import { describe, expect, it } from 'vitest';
import { buildTiles, compact, markLandmarks, withCurated } from './tiles.mjs';

const date = (best) => ({ earliest: best - 0.5, latest: best + 0.5, best, precision: 'year', method: 'wikidata', sources: [] });
const ev = (n, year, sitelinks) => ({ kind: 'event', data: { $schema: 'x', id: `wd_Q${n}`, title: `E${n}`, summary: '', field: 'politics', date: date(year), topicIds: [], provenance: { importedFrom: 'wikidata', qid: `Q${n}`, sitelinks, manualEdits: false } } });
const en = (n, year, sitelinks) => ({ kind: 'entity', data: { id: `wd_Q${n}`, name: `P${n}`, kind: 'person', field: 'science', founded: date(year), description: '', provenance: { importedFrom: 'wikidata', qid: `Q${n}`, sitelinks } } });

describe('tiles', () => {
  const items = [];
  for (let i = 0; i < 100; i++) items.push(ev(i, 1000 + i * 10, 100 - i));
  for (let i = 100; i < 140; i++) items.push(en(i, 1500 + i, 140 - i));
  const { manifest, files, searchRows } = buildTiles(items, { tier0Events: 10, tier0Entities: 5, tier1: 50, tileSize: 20 });

  it('puts the most-covered items in one always-loaded tier-0 file', () => {
    const t0 = manifest.tiles.filter((t) => t.tier === 0);
    expect(t0).toHaveLength(1);
    const f = files.get(t0[0].file);
    expect(f.events.map((e) => e.id)).toEqual(Array.from({ length: 10 }, (_, i) => `wd_Q${i}`));
    expect(f.entities).toHaveLength(5);
  });

  it('splits the rest into tiers by coverage, then into date-ordered tiles of the given size', () => {
    const t1 = manifest.tiles.filter((t) => t.tier === 1);
    const t2 = manifest.tiles.filter((t) => t.tier === 2);
    expect(t1.reduce((a, t) => a + t.count, 0)).toBe(50);
    expect(t2.reduce((a, t) => a + t.count, 0)).toBe(140 - 15 - 50);
    for (const t of [...t1, ...t2]) expect(t.count).toBeLessThanOrEqual(20);
    for (let i = 1; i < t1.length; i++) expect(t1[i].from).toBeGreaterThanOrEqual(t1[i - 1].to);
  });

  it('includes every item exactly once', () => {
    const ids = [...files.values()].flatMap((f) => [...f.events, ...f.entities].map((x) => x.id));
    expect(ids).toHaveLength(140);
    expect(new Set(ids).size).toBe(140);
  });

  it('records each tile’s date range and every item in the search list with its tile', () => {
    for (const t of manifest.tiles) {
      const f = files.get(t.file);
      for (const e of f.events) expect(e.date.best >= t.from && e.date.best <= t.to).toBe(true);
    }
    expect(searchRows).toHaveLength(140);
    const row = searchRows.find((r) => r[0] === 'wd_Q0');
    expect(row).toEqual(['wd_Q0', 'E0', 'event', 'politics', 1000, manifest.tiles.find((t) => t.tier === 0).index]);
  });

  it('is deterministic', () => {
    const again = buildTiles([...items].reverse(), { tier0Events: 10, tier0Entities: 5, tier1: 50, tileSize: 20 });
    expect(again.manifest).toEqual(manifest);
  });

  it('strips what the site doesn’t need', () => {
    const c = compact(ev(1, 1900, 5).data);
    expect(c.$schema).toBeUndefined();
    expect(c.provenance.manualEdits).toBeUndefined();
    expect(c.provenance.qid).toBe('Q1');
  });

  it('copes with no bulk data', () => {
    const empty = buildTiles([]);
    expect(empty.manifest.tiles).toEqual([]);
    expect(empty.searchRows).toEqual([]);
  });
});

describe('curated events win over their Wikidata copies', () => {
  it('leaves out the copy and points links at the curated event', () => {
    const items = [
      { kind: 'event', data: { id: 'wd_Q46057', title: 'Arab revolt', date: { best: 1936 }, provenance: { qid: 'Q46057' } } },
      { kind: 'event', data: { id: 'wd_Q1985449', title: 'Tiberias', date: { best: 1938 }, provenance: { qid: 'Q1985449' }, links: [{ to: 'wd_Q46057', type: 'part_of', sources: [] }, { to: 'wd_Q1', type: 'led_to', sources: [] }] } },
      { kind: 'entity', data: { id: 'wd_Q46057x', name: 'x', founded: { best: 1 }, provenance: { qid: 'Q46057' } } },
    ];
    const { items: out, hidden } = withCurated(items, new Map([['Q46057', 'arab_revolt_1936_1939']]));
    expect(hidden).toEqual(['wd_Q46057']);
    expect(out.map((i) => i.data.id)).toEqual(['wd_Q1985449', 'wd_Q46057x']);
    expect(out[0].data.links.map((l) => l.to)).toEqual(['arab_revolt_1936_1939', 'wd_Q1']);
    expect(items[1].data.links[0].to).toBe('wd_Q46057'); // the input isn't changed
  });
});

describe('landmark events', () => {
  it('are marked and always go in the always-loaded tier, however few Wikipedias cover them', () => {
    const items = [];
    for (let i = 0; i < 30; i++) items.push(ev(i, 1000 + i, 100 - i));
    const marked = markLandmarks(items, new Set(['Q29', 'Q999']));
    expect(marked.filter((i) => i.data.landmark).map((i) => i.data.id)).toEqual(['wd_Q29']);
    const { manifest, files } = buildTiles(marked, { tier0Events: 5, tier0Entities: 0, tier1: 10, tileSize: 10 });
    const t0 = files.get(manifest.tiles.find((t) => t.tier === 0).file);
    expect(t0.events.map((e) => e.id)).toContain('wd_Q29'); // the least covered, but a landmark
    expect(t0.events).toHaveLength(5);
    expect(t0.events.find((e) => e.id === 'wd_Q29').landmark).toBe(true);
  });
});
