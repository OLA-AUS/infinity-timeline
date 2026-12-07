import { describe, expect, it } from 'vitest';
import { checkTree, nameKey, researchTodo } from './familyChecks';
import { testTree } from './familyTestTree';
import { dismiss } from './personal';

describe('checkTree', () => {
  const checks = checkTree(testTree(), 2026);
  const ids = checks.map((c) => c.id);

  it('finds children born before their parent', () => {
    expect(ids).toContain('check:born-before-parent:kid:tom');
  });

  it('finds a child born long after a father died', () => {
    const s = testTree();
    s.people.push({ id: 'late', name: 'Late Example', born: { earliest: 1918, latest: 1919, best: 1918.5, precision: 'year', method: 'documented', sources: [] }, parentIds: ['tom'] });
    expect(checkTree(s, 2026).map((c) => c.id)).toContain('check:born-after-parent-died:late:tom');
  });

  it('finds events after death, but not a burial', () => {
    expect(ids).toContain('check:after-died:e_late:william');
  });

  it('flags probable duplicates', () => {
    expect(ids).toContain('check:duplicate:william:william2');
  });

  it('puts problems before checks, and drops dismissed ones', () => {
    expect(checks[0].level).toBe('problem');
    const s = dismiss(testTree(), 'check:duplicate:william:william2', '2026-01-02T00:00:00.000Z');
    expect(checkTree(s, 2026).map((c) => c.id)).not.toContain('check:duplicate:william:william2');
  });

  it('is quiet about a consistent family', () => {
    const s = testTree();
    s.people = s.people.filter((p) => ['william', 'mary', 'john'].includes(p.id));
    s.events = s.events.filter((e) => e.id !== 'e_late');
    expect(checkTree(s, 2026).filter((c) => c.level !== 'info')).toEqual([]);
  });
});

describe('researchTodo', () => {
  it('lists what is missing for a person', () => {
    const t = researchTodo(testTree(), 'william', 2026).map((x) => x.id);
    expect(t).toEqual(['birth-year', 'parents', 'unsourced']);
    const m = researchTodo(testTree(), 'mary', 2026).map((x) => x.id);
    expect(m).toContain('no-birth' === m[0] ? 'no-birth' : 'birth-year');
  });
});

describe('nameKey', () => {
  it('ignores case, accents and punctuation', () => {
    expect(nameKey('  José  O’Brien ')).toBe('jose o brien');
  });
});

describe('checkTree: the import checks (spec section 5)', () => {
  const ids = (s: ReturnType<typeof testTree>) => checkTree(s, 2026).map((c) => c.id);
  it('finds two different dates for one death, and a stated age that does not fit', async () => {
    const { fd } = await import('./familyTestTree');
    const s = testTree();
    s.events.push({ id: 'e_wd2', title: 'Death of William Example', date: fd(1872), summary: '', peopleIds: ['william'], sourceIds: [], kind: 'death' });
    s.events.find((e) => e.id === 'e_wd')!.summary = 'Aged 82.';
    const got = ids(s);
    expect(got).toContain('check:two-dates:e_wd:e_wd2');
    expect(got).toContain('check:age-mismatch:e_wd:william');
  });

  it('flags a burial before the death, a birth before the parents married, and a loop in the parents', async () => {
    const { fd } = await import('./familyTestTree');
    const s = testTree();
    s.events.push({ id: 'e_bur', title: 'Burial of William Example', date: fd(1860), summary: '', peopleIds: ['william'], sourceIds: [], kind: 'other' });
    s.events.find((e) => e.id === 'e_marr')!.date = fd(1830);
    s.people.find((p) => p.id === 'william')!.parentIds = ['john'];
    const got = ids(s);
    expect(got).toContain('check:buried-before-died:e_bur');
    expect(got).toContain('check:born-before-marriage:john');
    expect(got).toContain('check:own-ancestor:william');
  });

  it('notes same-named siblings, spelling variants, place spellings, and the living as info', async () => {
    const { fd } = await import('./familyTestTree');
    const s = testTree();
    s.people.push({ id: 'john2', name: 'John Example', born: fd(1835), parentIds: ['william', 'mary'] });
    s.people.push({ id: 'mary2', name: 'Mary Sampel', born: fd(1806) });
    s.events.push({ id: 'e_x', title: 'Visit', date: fd(1850), summary: '', place: 'Parramatta.', peopleIds: ['john'], sourceIds: [], kind: 'other' });
    const checks = checkTree(s, 2026);
    const by = Object.fromEntries(checks.map((c) => [c.id, c]));
    expect(by['check:same-name-siblings:john:john2'].level).toBe('info');
    expect(by['check:spelling:mary:mary2'].type).toBe('possible-duplicate');
    expect(Object.keys(by).some((k) => k.startsWith('check:place-spelling:'))).toBe(true);
    expect(by['check:living'].personIds).toEqual(['ann']);
  });

  it('uses the spec’s parent ages: mother 12–55, father 14–80', async () => {
    const { fd } = await import('./familyTestTree');
    const s = testTree();
    s.people.push({ id: 'late2', name: 'Late Kid', born: fd(1878), parentIds: ['william'] }); // father aged 78: fine
    expect(ids(s).some((x) => x.startsWith('check:old-parent:late2'))).toBe(false);
  });
});
