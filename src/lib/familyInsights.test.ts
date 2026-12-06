import { describe, expect, it } from 'vitest';
import { interviewQuestions, journeys, onThisDay, sharedThings, storyAnchor, surnameOf, thingsOf, treeStats } from './familyInsights';
import { testTree } from './familyTestTree';

describe('sharedThings', () => {
  const things = sharedThings(testTree());
  const keys = things.map((t) => t.key);

  it('finds ships, units, jobs and places', () => {
    expect(keys).toEqual(expect.arrayContaining(['ship:asia', 'ship:ascanius', 'unit:10th battalion', 'job:shepherd', 'place:parramatta', 'place:goulburn']));
  });

  it('collects everyone a thing touches', () => {
    const goulburn = things.find((t) => t.key === 'place:goulburn')!;
    expect(goulburn.personIds.sort()).toEqual(['john', 'william']);
    expect(thingsOf(things, 'tom').map((t) => t.kind)).toEqual(expect.arrayContaining(['unit', 'ship']));
  });
});

describe('treeStats', () => {
  it('counts people, generations, surnames and places', () => {
    const s = treeStats(testTree());
    expect(s.people).toBe(7);
    expect(s.living).toBe(1);
    expect(s.generations).toBe(4);
    expect(s.surnames[0]).toEqual({ name: 'Example', count: 6 });
    expect(s.earliest).toMatchObject({ personId: 'william', year: 1800 });
    expect(surnameOf('Mary Ann Sample')).toBe('Sample');
  });
});

describe('onThisDay', () => {
  it('finds day-precise events on the same month and day', () => {
    const s = testTree();
    const conv = s.events.find((e) => e.id === 'e_conv')!;
    const { m, d } = (() => { const dt = new Date(Date.UTC(1820, 0, 1) + (conv.date.best - 1820) * 366 * 864e5); return { m: dt.getUTCMonth(), d: dt.getUTCDate() }; })();
    expect(onThisDay(s, new Date(2026, m, d)).map((e) => e.id)).toContain('e_conv');
    expect(onThisDay(s, new Date(2026, (m + 6) % 12, d))).not.toContainEqual(expect.objectContaining({ id: 'e_conv' }));
  });
});

describe('journeys', () => {
  it('lists places in date order', () => {
    const w = journeys(testTree()).find((j) => j.personId === 'william')!;
    expect(w.stops.map((s) => s.place)).toEqual(['Kent', 'Maidstone', 'Sydney', 'Parramatta', 'Goulburn']);
  });
});

describe('interviewQuestions', () => {
  it('asks about gaps first, then general questions', () => {
    const q = interviewQuestions(testTree(), 2026);
    expect(q[0].aboutId).toBeDefined();
    expect(q.some((x) => x.text === 'What is your earliest memory?')).toBe(true);
    expect(q.every((x) => !x.text.includes('Ann Example'))).toBe(true); // never about the living
  });

  it('saves answers on a birth event if there is one', () => {
    const s = testTree();
    expect(storyAnchor(s, s.people[0])?.id).toBe('e_wb');
  });
});
