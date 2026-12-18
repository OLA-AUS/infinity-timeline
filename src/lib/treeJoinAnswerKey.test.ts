// Joining a second real family file onto the answer key (private, local only). Both files hold
// living people, so neither is ever committed: point FAMILY_ANSWER_KEY at the main tree and
// FAMILY_JOIN_FILE at a second file that meets it where the two families married (e.g. the other
// parent's side). Skipped otherwise. It checks, on real data, what treeJoin.test.ts checks on a
// made-up family: the people both files share are joined (and only they), nobody is joined on a
// name alone, the new relatives hang off the people already here, and joining again adds nobody.
import { describe, expect, it } from 'vitest';
import { gedcomItems, stageImport } from './importStage';
import { createSpace } from './personal';
import { joinItems, planJoin } from './treeJoin';

const keyPath: string | undefined = import.meta.env.FAMILY_ANSWER_KEY;
const joinPath: string | undefined = import.meta.env.FAMILY_JOIN_FILE;
const on = !!keyPath && !!joinPath;
const readFileSync = on ? ((await import(/* @vite-ignore */ `node:${'fs'}`)) as { readFileSync: (p: string, enc: 'utf8') => string }).readFileSync : () => '';
const NOW = '2026-12-18T00:00:00.000Z';

describe.skipIf(!on)('joining a second family file (private, local only)', () => {
  const tiny = '0 HEAD\n0 @I1@ INDI\n1 NAME A /B/\n0 TRLR';
  const tree = gedcomItems(on ? readFileSync(keyPath!, 'utf8') : tiny, 2026, NOW);
  const joinText = on ? readFileSync(joinPath!, 'utf8') : tiny;
  const space = stageImport(createSpace('Family', 'family', NOW, [], 'space_join_key'), { kind: 'gedcom', fileName: 'tree.ged', items: tree }, 'imp_1', NOW, 2026);
  // The people both files list under the same ID are the ones where the families meet.
  const shared = new Set(tree.people.map((p) => p.gedcomId).filter((id) => id && joinText.includes(`0 ${id} INDI`)));

  it('joins exactly the people both files share, with reasons', () => {
    const incoming = gedcomItems(joinText, 2026, NOW);
    const plan = planJoin(space.people, incoming.people);
    const byId = new Map(space.people.map((p) => [p.id, p]));
    const inc = new Map(incoming.people.map((p) => [p.id, p]));
    expect(shared.size).toBeGreaterThan(0);
    expect(new Set(plan.joined.map((j) => byId.get(j.existingId)!.gedcomId))).toEqual(shared);
    for (const j of plan.joined) {
      expect(inc.get(j.incomingId)!.gedcomId).toBe(byId.get(j.existingId)!.gedcomId);
      expect(j.reasons.length).toBeGreaterThan(1);
    }
    expect(plan.possible).toEqual([]);
  });

  it('hangs the new relatives off the people already here, and joining again adds nobody', () => {
    const incoming = gedcomItems(joinText, 2026, NOW);
    const plan = planJoin(space.people, incoming.people);
    const pairs = new Map(plan.joined.map((j) => [j.incomingId, j.existingId]));
    const r = joinItems(space, incoming, pairs, 'join.ged', NOW);
    const after = stageImport(r.space, { kind: 'gedcom', fileName: 'join.ged', items: r.items }, 'imp_2', NOW, 2026);
    expect(after.people.length).toBe(space.people.length + incoming.people.length - shared.size);
    // Nobody points at a person who isn't in the river.
    const ids = new Set(after.people.map((p) => p.id));
    for (const p of after.people) for (const x of [...(p.parentIds ?? []), ...(p.partnerIds ?? [])]) expect(ids.has(x)).toBe(true);
    const again = gedcomItems(joinText, 2026, NOW);
    const plan2 = planJoin(after.people, again.people);
    expect(plan2.added).toEqual([]);
  });
});
