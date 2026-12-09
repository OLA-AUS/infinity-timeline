import { describe, expect, it } from 'vitest';
import type { FuzzyDate } from '../types';
import type { PersonalEvent, PersonalPerson } from './personal';
import { ancestryRiver, descendants, estimateBirths, lineage, oldestAncestor, personRiver, slotAlong, virtualPerson, wholeFamilyRiver } from './personRiver';

// A made-up family: a convict founder marries twice; one son has a family of his own; the
// youngest generation has no dates at all (as a family book often leaves the living).
const d = (y: number): FuzzyDate => ({ earliest: y, latest: y + 1, best: y + 0.5, precision: 'year', method: 'community', sources: [] });
const person = (id: string, name: string, born?: number, died?: number, parentIds?: string[], living?: boolean): PersonalPerson => ({
  id, name, ...(born ? { born: d(born) } : {}), ...(died ? { died: d(died) } : {}), ...(parentIds ? { parentIds } : {}), ...(living ? { living } : {}),
});
const ev = (id: string, kind: PersonalEvent['kind'], year: number, peopleIds: string[]): PersonalEvent => ({ id, title: id, date: d(year), summary: '', peopleIds, sourceIds: [], kind });

const people = [
  person('john', 'John Smith', 1800, 1870),
  person('mary', 'Mary Brown', 1805, 1840),
  person('kate', 'Kate Green', 1815, 1880),
  person('tom', 'Thomas Smith', 1830, 1900, ['john', 'mary']),
  person('ann', 'Ann Smith', 1845, 1910, ['john', 'kate']),
  person('jane', 'Jane Wilson', 1832, 1899),
  person('will', 'William Smith', 1860, 1930, ['tom', 'jane']),
  person('neve', 'Neve Smith', undefined, undefined, ['will'], true),
];
const events = [
  ev('arr', 'arrival', 1821, ['john']),
  ev('wed1', 'marriage', 1828, ['john', 'mary']),
  ev('d-mary', 'death', 1840, ['mary']),
  ev('wed2', 'marriage', 1843, ['john', 'kate']),
  ev('b-tom', 'birth', 1830, ['tom']),
  ev('b-ann', 'birth', 1845, ['ann']),
  ev('wed3', 'marriage', 1858, ['tom', 'jane']),
  ev('farm', 'other', 1850, ['john']),
];
const NOW = 2026;

describe('person rivers', () => {
  it('estimates a birth for someone with no dates, from their parents', () => {
    const est = estimateBirths(people, events);
    const neve = est.get('neve')!;
    expect(neve.from).toBe('parents');
    expect(neve.best).toBeCloseTo(1860.5 + 28, 0);
    expect(neve.earliest).toBeLessThan(neve.best);
    expect(est.has('john')).toBe(false); // known dates are never estimated
  });

  it('starts the family at the founder with the most descendants', () => {
    expect(oldestAncestor(people, estimateBirths(people, events))).toBe('john');
    expect(descendants(people, 'john').sort()).toEqual(['ann', 'neve', 'tom', 'will']);
  });

  it('builds the breadcrumb down the bloodline', () => {
    expect(lineage(people, 'neve')).toEqual(['john', 'tom', 'will', 'neve']);
    expect(lineage(people, 'john')).toEqual(['john']);
  });

  it("shows one person's own life, locked to their years", () => {
    const R = personRiver(people, events, 'john', NOW)!;
    expect(R.events.has('arr')).toBe(true);
    expect(R.events.has('farm')).toBe(true);
    expect(R.events.has('wed3')).toBe(false); // a son's wedding belongs on the son's river
    expect(R.window.start).toBeLessThan(1800.5);
    expect(R.window.start).toBeGreaterThan(1795);
    expect(R.window.end).toBeGreaterThan(1870);
    expect(R.window.end).toBeLessThan(1880);
    expect(R.layout.eventSlot.get('arr')).toBe(0); // their own events sit on their own thread
  });

  it('brings each partner in alongside, one after the other', () => {
    const R = personRiver(people, events, 'john', NOW)!;
    const mary = R.layout.lines.find((l) => l.personId === 'mary')!;
    const kate = R.layout.lines.find((l) => l.personId === 'kate')!;
    expect(mary.points.some((p) => p.slot < 0)).toBe(true); // on the left
    expect(Math.max(...mary.points.map((p) => p.year))).toBeLessThan(1842); // until she died
    expect(kate.points[2].year).toBeCloseTo(1843.5); // joins at the second wedding
    // Kate's life before the wedding (dashed) overlaps Mary's, so she's a column further out.
    expect(R.layout.personSlot.get('kate')!).toBeLessThan(R.layout.personSlot.get('mary')!);
    expect(R.events.has('d-mary')).toBe(true); // her death ends their time together
    expect(R.branches.filter((b) => b.kind === 'partner').map((b) => b.label)).toEqual(['Mary Brown', 'Kate Green']);
  });

  it('branches each child off at their birth, with how many descendants they have', () => {
    const R = personRiver(people, events, 'john', NOW)!;
    const tom = R.branches.find((b) => b.kind === 'child' && b.personIds[0] === 'tom')!;
    expect(tom.detail).toBe('born 1830 · 1 child · 2 descendants');
    expect(tom.slot).toBeGreaterThan(0); // on the right
    const ann = R.branches.find((b) => b.personIds[0] === 'ann')!;
    expect(ann.detail).toBe('born 1845'); // no "no children recorded": less to read
    expect(R.events.has('b-tom')).toBe(true);
    expect(R.quiet.has('b-tom')).toBe(true); // a dot, no label: the branch names them
    const line = R.layout.lines.find((l) => l.personId === 'tom')!;
    expect(line.openEnded).toBe(true); // a short branch that fades: their life is on their own river
  });

  it('labels an estimated birth and points back up to the parents', () => {
    const R = personRiver(people, events, 'will', NOW)!;
    const neve = R.branches.find((b) => b.personIds[0] === 'neve')!;
    expect(neve.label).toBe('Neve Smith');
    expect(neve.detail).toMatch(/born about 18\d\d, estimated/);
    // An estimated birth still gets a dot (made up for the view, never saved).
    const dot = R.virtual.find((v) => v.peopleIds[0] === 'neve')!;
    expect(dot.kind).toBe('birth');
    expect(R.events.has(dot.id)).toBe(true);
    expect(virtualPerson(dot.id)).toBe('neve');
    const up = R.branches.find((b) => b.kind === 'parents')!;
    expect(up.label).toBe('Thomas Smith & Jane Wilson');
  });

  it("starts a partner's thread at their birth, dashed until the wedding", () => {
    const R = personRiver(people, events, 'tom', NOW)!;
    const jane = R.layout.lines.find((l) => l.personId === 'jane')!;
    expect(jane.points[0].year).toBeCloseTo(1832.5); // her birth
    expect(jane.dashedUntil).toBeCloseTo(1858.5); // dashed until the wedding
    const chip = R.branches.find((b) => b.kind === 'partner')!;
    expect(chip.year).toBeLessThan(1840); // her name where her thread starts
  });

  it('marks a couple with no wedding recorded, and gives same-year brothers and sisters their own columns', () => {
    const kids = [person('a', 'A Smith', 1880, 1950, ['p', 'q']), person('b', 'B Smith', 1880, 1950, ['p', 'q']), person('c', 'C Smith', 1881, 1950, ['p', 'q'])];
    const fam = [person('p', 'P Smith', 1850, 1920), person('q', 'Q Jones', 1855, 1925), ...kids];
    const R = personRiver(fam, [], 'p', NOW)!;
    const tog = R.virtual.find((v) => v.kind === 'marriage')!;
    expect(tog.title).toMatch(/together by about 1880 \(no marriage recorded\)/);
    expect(virtualPerson(tog.id)).toBe('q');
    const slots = R.branches.filter((b) => b.kind === 'child').map((b) => b.slot);
    expect(new Set(slots).size).toBe(3); // side by side, not on top of each other
  });

  it("flows every known ancestor into a person's family history, with brothers and sisters lightly", () => {
    const R = ancestryRiver(people, events, 'neve', NOW)!;
    const ids = R.layout.lines.map((l) => l.personId);
    expect(ids).toEqual(expect.arrayContaining(['neve', 'will', 'tom', 'jane', 'john', 'mary']));
    expect(ids).not.toContain('kate'); // a step-grandmother isn't an ancestor
    // Tom's stream flows into Will's at Will's birth.
    const tom = R.layout.lines.find((l) => l.personId === 'tom')!;
    expect(tom.points[tom.points.length - 1].year).toBeCloseTo(1860.5);
    expect(tom.points[tom.points.length - 1].slot).toBe(R.layout.personSlot.get('will'));
    // Father's side on the left, mother's on the right.
    expect(R.layout.personSlot.get('tom')!).toBeLessThan(R.layout.personSlot.get('jane')!);
    // Ann is Tom's half-sister: a light branch.
    const ann = R.layout.lines.find((l) => l.personId === 'ann')!;
    expect(ann.faint).toBe(true);
    expect(R.branches.find((b) => b.personIds[0] === 'ann')?.kind).toBe('sibling');
    expect(R.events.has('wed3')).toBe(true); // Tom and Jane's wedding, where their streams meet
    expect(R.window.start).toBeLessThan(1801);
  });

  it('colours each name tag like its thread and keeps same-year names from stacking', () => {
    const kids = [person('a', 'A Smith', 1880, 1950, ['p']), person('b', 'B Smith', 1880, 1950, ['p']), person('c', 'C Smith', 1880, 1950, ['p'])];
    const R = personRiver([person('p', 'P Smith', 1850, 1920), ...kids], [], 'p', NOW)!;
    const chips = R.branches.filter((b) => b.kind === 'child');
    for (const c of chips) expect(c.color).toBe(R.layout.lines.find((l) => l.personId === c.personIds[0])!.color);
    // Side by side columns; names in neighbouring columns move down a little so they don't overlap.
    for (const a of chips) for (const b of chips) if (a !== b && Math.abs(a.slot - b.slot) < 2.6) expect(a.year).not.toBe(b.year);
  });

  it("follows the line of descent sideways on a family-history river", () => {
    const R = ancestryRiver(people, events, 'neve', NOW)!;
    const path = R.sidePath!;
    expect(path[path.length - 1].slot).toBe(0); // ends on the person
    expect(path[0].year).toBeLessThan(1810); // starts at the earliest-born ancestor
    expect(slotAlong(path, -1e9)).toBe(path[0].slot);
    expect(slotAlong([{ year: 0, slot: 0 }, { year: 10, slot: 4 }], 5)).toBe(2);
  });

  it('gives a person with no dates a river of their own', () => {
    const R = personRiver(people, events, 'neve', NOW)!;
    expect(R.window.start).toBeGreaterThan(1860);
    expect(R.window.end).toBeLessThanOrEqual(NOW + 1);
  });

  it('draws the whole family from any point down', () => {
    const W = wholeFamilyRiver(people, events, 'tom', NOW)!;
    expect([...W.people].sort()).toEqual(['jane', 'neve', 'tom', 'will']);
    expect(W.events.has('wed3')).toBe(true);
    expect(W.events.has('arr')).toBe(false); // John's arrival is above Tom
    expect(W.layout.lines.length).toBe(4);
  });
});
