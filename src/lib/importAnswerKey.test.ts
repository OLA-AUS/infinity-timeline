// Phase 1 acceptance test on a real family's answer key (spec section 10). The answer key holds
// living people, so it is never committed: point FAMILY_ANSWER_KEY at a local copy to run this
// (e.g. FAMILY_ANSWER_KEY=~/private/family-tree.ged npm test). Skipped otherwise.
import { describe, expect, it } from 'vitest';
import { parseGedcomTree } from './gedcom';
import { gedcomItems, reviewIssues, stageImport } from './importStage';
import { scoreImport } from './importScore';
import { createSpace } from './personal';

const path: string | undefined = import.meta.env.FAMILY_ANSWER_KEY;
// Node's file reader, loaded only when a key is given (the app's types don't include Node's).
const readFileSync = path ? ((await import(/* @vite-ignore */ `node:${'fs'}`)) as { readFileSync: (p: string, enc: 'utf8') => string }).readFileSync : () => '';
const NOW = '2026-12-07T00:00:00.000Z';

describe.skipIf(!path)('answer key (private, local only)', () => {
  // (describe's body runs even when skipped, so build nothing without a key.)
  const text = path ? readFileSync(path, 'utf8') : '0 HEAD\n0 @I1@ INDI\n1 NAME A /B/\n0 TRLR';
  const roots = parseGedcomTree(text);
  const items = gedcomItems(text, 2026, NOW);
  const staged = stageImport(createSpace('Family', 'family', NOW, [], 'space_key'), { kind: 'gedcom', fileName: 'family-tree.ged', items }, 'imp_key', NOW, 2026);

  it('imports every person and family', () => {
    expect(items.people.length).toBe(roots.filter((r) => r.tag === 'INDI').length);
    expect(items.families).toBe(roots.filter((r) => r.tag === 'FAM').length);
  });

  it('marks living people by the rule, matching the key except where the family set someone by hand', () => {
    const want = new Map(roots.filter((r) => r.tag === 'INDI').map((r) => [r.xref, r.children.find((c) => c.tag === '_LIVING')?.value === 'Y']));
    const diff = staged.people.filter((p) => want.has(p.gedcomId) && want.get(p.gedcomId) !== p.living);
    console.log(`living: ${staged.people.filter((p) => p.living).length} (key ${[...want.values()].filter(Boolean).length}); differing: ${diff.length}`);
    expect(diff.length).toBeLessThanOrEqual(3);
  });

  it('raises the date conflicts', () => {
    const issues = reviewIssues(staged, 2026);
    const by = (rule: string) => issues.filter((q) => q.id.startsWith(`check:${rule}:`)).length;
    const counts = new Map<string, number>();
    for (const q of issues) { const k = q.live ? q.id.split(':')[1] : q.type; counts.set(k, (counts.get(k) ?? 0) + 1); }
    console.log([...counts].map(([k, n]) => `${k} ${n}`).join(' · '));
    expect(by('two-dates')).toBeGreaterThan(0);
    expect(by('age-mismatch')).toBeGreaterThanOrEqual(2);
  });

  it('scores the key against itself as complete', () => {
    const s = scoreImport(text, items);
    expect(s.share).toEqual({ people: 100, links: 100, events: 100 });
  });
});
