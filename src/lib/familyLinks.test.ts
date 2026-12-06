// Tests for family link suggestions and life in context, on made-up people.
import { describe, expect, it } from 'vitest';
import { buildWorldIndex, lifeContext, matchEntities, suggestLinks, words } from './familyLinks';
import type { FuzzyDate } from '../types';

const d = (earliest: number, latest = earliest + 1): FuzzyDate => ({ earliest, latest, best: (earliest + latest) / 2, precision: 'year', method: 'documented', sources: [] });

const world = buildWorldIndex(
  [
    { id: 'lm_ww1', title: 'World War I', date: d(1914.58, 1914.6), end: d(1918.85, 1918.86), landmark: true },
    { id: 'lm_flu', title: 'Spanish flu (1918–1920 influenza pandemic)', date: d(1918.1, 1918.2), end: d(1920.3, 1920.4), landmark: true },
  ],
  [
    ['wd_Q2889700', 'Battle of Pozières', 'event', 'conflict', 1916.55, 66],
    ['wd_Q8698', 'Great Depression', 'event', 'economics', 1929.83, 0],
    ['wd_Q1', 'Battle of Somewhere Else', 'event', 'conflict', 1916.5, 66],
    ['wd_Q2', 'Sydney Opera House opens', 'event', 'culture', 1973.8, 90],
    ['wd_Q3', 'Example Grammar School', 'institution', 'culture', 1857, 50],
    ...Array.from({ length: 40 }, (_, i) => [`wd_F${i}`, `Filler event ${i}`, 'event', 'culture', 1800 + i, 40] as [string, string, string, string, number, number]),
  ],
  new Set(['wd_Q8698']),
);

describe('words', () => {
  it('drops accents, common words and bare years', () => {
    expect(words('Wounded at Pozières in 1916, 10th Battalion')).toEqual(['wounded', 'pozieres', '10th', 'battalion']);
  });
});

describe('suggestLinks', () => {
  it('matches a rare place name in the same years', () => {
    const s = suggestLinks({ id: 'e1', title: 'Wounded at Pozières', date: d(1916.5, 1916.6) }, world);
    expect(s[0]).toMatchObject({ worldId: 'wd_Q2889700', type: 'part_of', key: 'link:e1>wd_Q2889700' });
    expect(s[0].why).toContain('pozieres');
  });

  it('does not match the right word in the wrong years', () => {
    expect(suggestLinks({ id: 'e1', title: 'Visited Pozières', date: d(1990) }, world).some((x) => x.worldId === 'wd_Q2889700')).toBe(false);
  });

  it('uses rules for shared experiences that records rarely name', () => {
    const s = suggestLinks({ id: 'e2', title: 'Enlists in the AIF', summary: '10th Battalion', date: d(1916.2, 1916.3) }, world);
    expect(s.map((x) => x.worldId)).toContain('lm_ww1');
    expect(s.find((x) => x.worldId === 'lm_ww1')!.why).toContain('1914 and 1918');
    const dep = suggestLinks({ id: 'e3', title: 'Lost the farm', date: d(1931) }, world);
    expect(dep.map((x) => x.worldId)).toContain('wd_Q8698');
  });

  it('leaves out dismissed and already-linked suggestions', () => {
    const ev = { id: 'e1', title: 'Wounded at Pozières', summary: 'served with the AIF', date: d(1916.5, 1916.6) };
    const s = suggestLinks(ev, world, { dismissed: new Set(['link:e1>wd_Q2889700']), linked: new Set(['lm_ww1']) });
    expect(s.map((x) => x.worldId)).toEqual([]);
  });
});

describe('lifeContext', () => {
  it('lists major events in their lifetime with their age', () => {
    const c = lifeContext({ born: d(1896, 1896.01), died: d(1960, 1960.01) }, ['Sydney, New South Wales'], world, 2026);
    expect(c.map((x) => x.title)).toEqual(['World War I', 'Spanish flu (1918–1920 influenza pandemic)', 'Great Depression']);
    expect(c[0].label).toBe('aged 18');
  });

  it('adds events that name a place in their life', () => {
    const c = lifeContext({ born: d(1950, 1950.01), living: true }, ['Sydney'], world, 2026);
    expect(c.find((x) => x.title.startsWith('Sydney Opera'))?.local).toBe(true);
  });

  it('needs a birth date', () => {
    expect(lifeContext({}, [], world, 2026)).toEqual([]);
  });
});

describe('matchEntities', () => {
  it('finds a public organisation with the same name', () => {
    expect(matchEntities('Example Grammar School', world).map((e) => e.id)).toEqual(['wd_Q3']);
    expect(matchEntities('Example School', world)).toEqual([]);
  });
});

describe('nameWords', () => {
  it('stops people’s names matching world events', async () => {
    const { buildWorldIndex, nameWords, suggestLinks } = await import('./familyLinks');
    const d = (y: number) => ({ earliest: y, latest: y + 1, best: y + 0.5, precision: 'year' as const, method: 'documented' as const, sources: [] });
    const world = buildWorldIndex([{ id: 'caird', title: 'Voyage of the James Caird', date: d(1916) }, ...Array.from({ length: 50 }, (_, i) => ({ id: `x${i}`, title: `Filler event number ${i}`, date: d(1900 + i) }))]);
    const ev = { id: 'e', title: 'Enlisted: William James Hartwell', date: d(1916) };
    expect(suggestLinks(ev, world).map((s) => s.worldId)).toContain('caird');
    expect(suggestLinks(ev, world, { ignore: nameWords([{ name: 'William James Hartwell' }]) }).map((s) => s.worldId)).not.toContain('caird');
  });
});
