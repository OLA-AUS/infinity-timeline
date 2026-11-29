import { describe, expect, it } from 'vitest';
import { seed } from '../data/seed';
import { MAX_ON_RIVER, resultsDataset, resultYears, riverLabel, riverResults, stubEvent } from './resultsRiver';
import type { SearchResult } from './search';
import type { FuzzyDate } from '../types';

const d = (y: number): FuzzyDate => ({ earliest: y, latest: y + 1, best: y + 0.5, precision: 'year', method: 'wikidata', sources: [] });
const ev = (id: string, title: string, y: number, extra: Partial<SearchResult> = {}): SearchResult => ({ kind: 'event', id, title, detail: `${y}`, field: 'politics', date: d(y), score: 1, ...extra });

// Stand-ins for search results (not real data): expulsions at different times, one of them
// only in the bulk search list (not loaded).
const results: SearchResult[] = [
  ev('wd_spain', 'Expulsion from Spain', 1492, { tile: 4 }),
  ev('wd_england', 'Expulsion from England', 1290),
  ev('wd_england', 'Expulsion from England', 1290), // the same item twice (loaded + bulk)
  ev('wd_france', 'Expulsion from France', 1306),
  { kind: 'claim', id: 'c1', title: 'A claim about it', detail: 'Expulsion from France', eventId: 'wd_france', field: 'politics', date: d(1306), score: 1 },
];

describe('search results as their own river', () => {
  it('puts the results in date order, oldest first, once each', () => {
    const r = riverResults(results, 'expulsion');
    expect(r.results.map((x) => x.id)).toEqual(['wd_england', 'wd_france', 'wd_spain']);
    expect(r.total).toBe(5);
    expect(resultYears(r)).toEqual([1290.5, 1306.5, 1492.5]);
  });

  it('shows a claim through its event', () => {
    const r = riverResults([results[4]], 'claim');
    expect(r.results).toEqual([expect.objectContaining({ kind: 'event', id: 'wd_france' })]);
  });

  it('builds a river of just the results, using stand-ins for items not loaded yet', () => {
    const loaded = { ...seed.events[0], id: 'wd_england', title: 'Expulsion from England (full)' };
    const base = { ...seed, events: [...seed.events, loaded], links: [...seed.links, { ...seed.links[0], id: 'lx', from: 'wd_england', to: 'wd_spain' }, { ...seed.links[0], id: 'ly', from: 'wd_england', to: seed.events[1].id }] };
    const data = resultsDataset(base, riverResults(results, 'expulsion'));
    expect(data.events.map((e) => e.title)).toEqual(['Expulsion from England (full)', 'Expulsion from France', 'Expulsion from Spain']);
    expect(data.events[2]).toEqual(stubEvent(results[0]));
    expect(data.links.map((l) => l.id)).toEqual(['lx']); // only links between results
    expect(data.claims).toBe(base.claims); // maps and sources still open
  });

  it('labels the river and caps its size', () => {
    expect(riverLabel(riverResults(results, 'expulsion'))).toBe('3 results (of 5) for “expulsion”');
    const many = Array.from({ length: MAX_ON_RIVER + 5 }, (_, i) => ev(`e${i}`, `E${i}`, 1000 + i));
    expect(riverResults(many, 'e').results).toHaveLength(MAX_ON_RIVER);
  });
});
