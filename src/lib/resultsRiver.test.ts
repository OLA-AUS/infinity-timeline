import { describe, expect, it } from 'vitest';
import { seed } from '../data/seed';
import { bundleName, clusterLabel, clusterRiver, clusterTheme, groupRiver, matchingGroups, MAX_ON_RIVER, resultsDataset, resultYears, riverLabel, riverResults, stubEvent } from './resultsRiver';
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

  it('finds groups by the words of their title and opens one as a river, oldest first', () => {
    const groups = [{ id: 'expulsions_of_jews', title: 'Expulsions of Jewish communities', description: '', eventIds: [seed.events[2].id, seed.events[0].id, 'not_loaded'] }];
    expect(matchingGroups(groups, 'expulsions jewish')).toHaveLength(1);
    expect(matchingGroups(groups, 'expulsion')).toHaveLength(1);
    expect(matchingGroups(groups, 'crusade')).toHaveLength(0);
    const r = groupRiver({ ...seed, groups }, groups[0]);
    expect(r.results.map((x) => x.id)).toEqual([seed.events[0], seed.events[2]].sort((a, b) => a.date.best - b.date.best).map((e) => e.id));
    expect(r.query).toBe('Expulsions of Jewish communities');
  });
});

describe('clusterRiver', () => {
  it('keeps only the given events, oldest first, with its own label', () => {
    const ev = (id: string, y: number) => ({ id, title: id, summary: '', field: 'politics' as const, date: { earliest: y, latest: y, best: y, precision: 'year' as const, method: 'documented' as const, sources: [] }, topicIds: [] });
    const a = ev('a', 1949), b = ev('b', 1946);
    const r = clusterRiver([a, b], new Map([['a', a.date]]), '2 events · 1946 – 1949');
    expect(r.results.map((x) => x.id)).toEqual(['b', 'a']);
    expect(riverLabel(r)).toBe('2 events · 1946 – 1949');
    expect(resultYears(r)).toEqual([1946, 1949]);
  });
});

describe('clusterTheme', () => {
  const ev = (id: string, extra: Partial<import('../types').TimelineEvent> = {}) => ({ id, title: `Event ${id}`, summary: '', field: 'politics' as const, date: { earliest: 2016, latest: 2016, best: 2016, precision: 'year' as const, method: 'documented' as const, sources: [] }, topicIds: [], ...extra });
  const data = { groups: [{ id: 'g', title: 'Brexit', description: '', eventIds: ['a', 'b', 'c'] }], topics: [{ id: 't', title: 'Masks', question: '', eventIds: [], claimIds: [] }] } as unknown as Parameters<typeof clusterTheme>[1];
  it('names a group that holds them all', () => {
    expect(clusterTheme([ev('a'), ev('b')], data)).toBe('Brexit');
  });
  it('then a debate most of them share, then their bundle, then their line', () => {
    expect(clusterTheme([ev('x', { topicIds: ['t'] }), ev('y', { topicIds: ['t'] }), ev('z')], data)).toBe('Masks');
    expect(clusterTheme([ev('x', { provenance: { importedFrom: 'research', bundle: 'covid-19' } }), ev('y', { provenance: { importedFrom: 'research', bundle: 'covid-19' } })], data)).toBe('COVID-19');
    expect(clusterTheme([ev('x'), ev('y')], data)).toBe('Politics');
    expect(clusterTheme([ev('x'), ev('y', { field: 'science' })], data)).toBe('Event x and 1 more');
  });
  it('labels the bar with the theme and the count', () => {
    expect(clusterLabel('COVID-19', 3)).toBe('COVID-19 · 3 events');
    expect(bundleName('us-israel-relationship')).toBe('US Israel Relationship');
  });
});
