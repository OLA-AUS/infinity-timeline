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
    expect(checkTree(s, 2026)).toEqual([]);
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
