import { describe, expect, it } from 'vitest';
import { branchYears, familyLayout, familyName, SURNAME_COLORS } from './lifelines';
import type { PersonalEvent, PersonalPerson } from './personal';
import type { FuzzyDate } from '../types';

const d = (y: number): FuzzyDate => ({ earliest: y, latest: y + 1, best: y + 0.5, precision: 'year', method: 'community', sources: [] });
const person = (id: string, name: string, born?: number, died?: number, parentIds?: string[]): PersonalPerson => ({ id, name, ...(born ? { born: d(born) } : {}), ...(died ? { died: d(died) } : {}), ...(parentIds ? { parentIds } : {}) });
const ev = (id: string, kind: PersonalEvent['kind'], year: number, peopleIds: string[]): PersonalEvent => ({ id, title: id, date: d(year), summary: '', peopleIds, sourceIds: [], kind });

// A convict arrives, marries a local; two children; one child marries into another family.
const people = [
  person('john', 'John Smith', 1798, 1860),
  person('mary', 'Mary Brown', 1805, 1870),
  person('tom', 'Thomas Smith', 1826, 1890, ['john', 'mary']),
  person('ann', 'Ann Smith', 1829, 1900, ['john', 'mary']),
  person('jane', 'Jane Wilson', 1830, 1895),
];
const events = [
  ev('arr', 'arrival', 1821, ['john']),
  ev('wed1', 'marriage', 1824, ['john', 'mary']),
  ev('wed2', 'marriage', 1850, ['tom', 'jane']),
  ev('b-tom', 'birth', 1826, ['tom']),
];
const now = 2026;

describe('family lifelines', () => {
  const L = familyLayout(people, events, now);
  const line = (id: string) => L.lines.find((l) => l.personId === id)!;
  const slot = (id: string) => L.homeSlot.get(id)!;

  it('draws one thread per person, from birth to death', () => {
    expect(L.lines).toHaveLength(5);
    const j = line('john').points;
    expect(j[0].year).toBeCloseTo(1798.5);
    expect(j[j.length - 1].year).toBeCloseTo(1860.5);
  });

  it('places partners next to each other, their children either side of them', () => {
    const order = [...L.homeSlot.entries()].sort((a, b) => a[1] - b[1]).map(([id]) => id);
    expect(Math.abs(order.indexOf('john') - order.indexOf('mary'))).toBe(1);
    expect(Math.abs(order.indexOf('tom') - order.indexOf('jane'))).toBe(1);
    const parents = [order.indexOf('john'), order.indexOf('mary')].sort();
    expect(order.indexOf('tom')).toBeLessThan(parents[0]); // older child on the left
    expect(order.indexOf('ann')).toBeGreaterThan(parents[1]); // younger on the right
    expect(order.indexOf('ann') - parents[1]).toBe(1); // right beside them, not past Tom's family
  });

  it('brings a couple’s threads together at marriage', () => {
    const j = line('john').points;
    const m = line('mary').points;
    const gapBefore = Math.abs(j[0].slot - m[0].slot);
    const gapAfter = Math.abs(j[j.length - 1].slot - m.find((p) => p.year > 1826)!.slot);
    expect(gapAfter).toBeLessThan(gapBefore);
  });

  it('branches a child off its parents’ threads at birth', () => {
    const t = line('tom').points;
    const j = line('john').points;
    const m = line('mary').points;
    const between = (a: number, b: number, x: number) => x >= Math.min(a, b) - 1e-9 && x <= Math.max(a, b) + 1e-9;
    const at = (pts: typeof t, y: number) => pts.filter((p) => p.year <= y).pop()!.slot;
    expect(between(at(j, 1826.5), at(m, 1826.5), t[0].slot)).toBe(true);
    expect(t[1].slot).toBe(L.homeSlot.get('tom')); // then settles into its own column
  });

  it('parts a couple at divorce without ending either thread', () => {
    const L2 = familyLayout([person('a', 'A Smith', 1900, 1990), person('b', 'B Jones', 1902, 1995)], [ev('m', 'marriage', 1925, ['a', 'b']), ev('x', 'divorce', 1940, ['a', 'b'])], now);
    const a = L2.lines.find((l) => l.personId === 'a')!.points;
    const home = a[0].slot;
    expect(a.some((p) => p.year > 1926 && p.year < 1940 && p.slot !== home)).toBe(true); // together
    expect(a[a.length - 1].slot).toBe(home); // apart again
    expect(a[a.length - 1].year).toBeCloseTo(1990.5); // still alive after the divorce
  });

  it('puts a marriage marker between the couple and a birth at the start of the child’s thread', () => {
    const w = L.eventSlot.get('wed1')!;
    expect(w).toBeGreaterThan(Math.min(slot('john'), slot('mary')) - 1);
    expect(w).toBeLessThan(Math.max(slot('john'), slot('mary')) + 1);
    expect(L.eventSlot.get('b-tom')).toBe(line('tom').points[0].slot);
  });

  it('colours threads by family name, married-in families differently', () => {
    expect(line('john').color).toBe(line('tom').color);
    expect(line('mary').color).not.toBe(line('john').color);
    expect(SURNAME_COLORS).toContain(line('jane').color);
    expect(line('john').color).toBe(SURNAME_COLORS[0]); // the oldest family name gets the first colour
  });

  it('fades out a life with no death date, unless the person is living', () => {
    const L3 = familyLayout([person('old', 'Old Smith', 1800), { ...person('kid', 'Kid Smith', 2010), living: true }], [], now);
    const old = L3.lines.find((l) => l.personId === 'old')!;
    expect(old.openEnded).toBe(true);
    expect(old.points[old.points.length - 1].year).toBeCloseTo(1875.5);
    const kid = L3.lines.find((l) => l.personId === 'kid')!.points;
    expect(kid[kid.length - 1].year).toBe(now);
  });

  it('finds family names, including née', () => {
    expect(familyName('John William Smith')).toBe('smith');
    expect(familyName('Mary (Polly) Brown')).toBe('brown');
    expect(familyName('Mary Smith née Jones')).toBe('jones');
  });

  it('shares a column between people who never lived at the same time', () => {
    const apart = familyLayout([person('a', 'Ada Long', 1700, 1750), person('b', 'Ben Short', 1800, 1850)], [], now);
    expect(apart.width).toBe(1);
  });

  it('keeps a big family about as wide as the most people alive at once, with children near their parents', () => {
    // Four generations, three children each, each marrying someone from outside the family.
    const ps: PersonalPerson[] = [person('g0', 'Root Smith', 1800, 1860), person('g0w', 'Wife Jones', 1802, 1862)];
    const evs: PersonalEvent[] = [ev('m0', 'marriage', 1825, ['g0', 'g0w'])];
    let parents = [['g0', 'g0w']];
    for (let gen = 1; gen <= 3; gen++) {
      const next: string[][] = [];
      for (const [pa, pb] of parents) {
        for (let k = 0; k < 3; k++) {
          const id = `${pa}-${k}`;
          const born = 1800 + gen * 30 + k * 2;
          ps.push(person(id, `Kid${gen}${k} Smith`, born, born + 55, [pa, pb]));
          ps.push(person(`${id}w`, `Spouse${gen}${k} Brown`, born + 1, born + 56));
          evs.push(ev(`m-${id}`, 'marriage', born + 25, [id, `${id}w`]));
          next.push([id, `${id}w`]);
        }
      }
      parents = next;
    }
    const F = familyLayout(ps, evs, now);
    // The most people alive in any one year (with the short bends either side of a life).
    const alive = (y: number) => ps.filter((p) => p.born!.best - 3 <= y && y <= p.died!.best + 3).length;
    const most = Math.max(...Array.from({ length: 200 }, (_, i) => alive(1800 + i)));
    expect(F.width).toBeLessThan(ps.length); // columns are reused across generations
    expect(F.width).toBeLessThanOrEqual(most + 4);
    for (const p of ps.filter((q) => q.parentIds)) {
      const [pa, pb] = p.parentIds!;
      const mid = (F.homeSlot.get(pa)! + F.homeSlot.get(pb)!) / 2;
      expect(Math.abs(F.homeSlot.get(p.id)! - mid)).toBeLessThan(F.width); // never the far side of a tree-wide jump
    }
  });

  it('takes longer over a long branch, so it sweeps out rather than cutting across', () => {
    expect(branchYears(1)).toBe(3);
    expect(branchYears(20)).toBeGreaterThan(branchYears(5));
    expect(branchYears(500)).toBe(25);
  });
});
