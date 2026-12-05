// Tests for importance, bubbles / stacks / fan-out on the main river, and search.
import { describe, expect, it } from 'vitest';
import { seed } from '../data/seed';
import { loadRepoData, mergeDatasets } from '../data/repoData';
import { fanPositions, fanRadius, overlapping, planScreen, type ScreenItem } from './cluster';
import { eventImportance, LOD_THRESHOLD } from './importance';
import { search } from './search';

const all = mergeDatasets(seed, loadRepoData());
const item = (id: string, x: number, importance: number, extra: Partial<ScreenItem> = {}): ScreenItem => ({
  id, x, y: 100, r: 10, importance, major: true, labelW: 80, labelH: 18, ...extra,
});

describe('importance', () => {
  it('explains itself, and the factors add up to the score', () => {
    for (const ev of all.events) {
      const r = eventImportance(ev, all);
      expect(r.factors.length).toBeGreaterThan(0);
      expect(r.factors.reduce((a, f) => a + f.delta, 0)).toBeCloseTo(r.score, 0);
    }
  });

  it('debated landmark events outrank plain imports, and every landmark gets a bubble on the full river', () => {
    const ww2 = eventImportance(all.events.find((e) => e.id === 'ev_ww2')!, all).score;
    const imported = all.events.filter((e) => e.provenance).map((e) => eventImportance(e, all).score);
    expect(ww2).toBeGreaterThan(Math.max(...imported));
    // (A business's founding is listed by the business, not a landmark: it never gets a head start.)
    for (const ev of seed.events.filter((e) => !e.business)) expect(eventImportance(ev, all).score).toBeGreaterThanOrEqual(LOD_THRESHOLD.full);
  });

  it('landmark world events (data/landmarks.json) get a bubble on the full river even before any research', () => {
    const ww2 = all.events.find((e) => e.id === 'lm_world_war_ii')!;
    expect(ww2.landmark).toBe(true);
    expect(ww2.topicIds).toEqual([]);
    const r = eventImportance(ww2, all);
    expect(r.factors.map((f) => f.label)).toContain('Landmark world event (on the landmark list)');
    expect(r.score).toBeGreaterThanOrEqual(LOD_THRESHOLD.full);
    // Every landmark file is on the list, and only listed events are marked.
    for (const e of all.events.filter((x) => x.id.startsWith('lm_'))) expect(e.landmark).toBe(true);
    for (const e of all.events.filter((x) => x.landmark)) expect(e.provenance?.qid).toMatch(/^Q\d+$/);
  });

  it('only the best-covered imports get a bubble on the full river', () => {
    const shown = all.events.filter((e) => e.provenance && eventImportance(e, all).score >= LOD_THRESHOLD.full);
    expect(shown.length).toBeGreaterThan(5);
    // A small share of the imports, not a fixed number: researched events in two or more
    // debates with several date sources qualify, and that set grows with every bundle.
    const imported = all.events.filter((e) => e.provenance).length;
    expect(shown.length).toBeLessThan(imported * 0.03);
  });
});

describe('bubbles, stacks and fan-out', () => {
  const opts = { minRadius: 10, gap: 4 };

  it('every important event keeps its own bubble — nothing is merged', () => {
    const p = planScreen([item('a', 0, 1), item('b', 8, 9), item('c', 15, 4), item('far', 300, 2)], opts);
    expect(p.bubbles.map((b) => b.id).sort()).toEqual(['a', 'b', 'c', 'far']);
  });

  it('overlapping bubbles form a stack, most important first; lone ones are not in any stack', () => {
    const p = planScreen([item('a', 0, 1), item('b', 8, 9), item('c', 15, 4), item('far', 300, 2)], opts);
    expect(p.stacks).toEqual([['b', 'c', 'a']]);
  });

  it('chains of touching bubbles are one stack', () => {
    const p = planScreen([item('a', 0, 3), item('b', 22, 2), item('c', 44, 1)], opts); // a–b and b–c touch, a–c don't
    expect(p.stacks).toEqual([['a', 'b', 'c']]);
  });

  it('a click fans out only the bubbles that directly overlap it, not a whole chain', () => {
    const p = planScreen([item('a', 0, 3), item('b', 22, 2), item('c', 44, 1), item('d', 66, 1)], opts); // a chain
    expect(p.stacks).toEqual([['a', 'b', 'c', 'd']]);
    expect(overlapping(p, 'a', opts.gap).sort()).toEqual(['a', 'b']);
    expect(overlapping(p, 'b', opts.gap).sort()).toEqual(['a', 'b', 'c']);
    expect(overlapping(planScreen([item('x', 0, 1), item('y', 300, 1)], opts), 'x', opts.gap)).toEqual([]);
  });

  it('draws unimportant events as faint dots', () => {
    const p = planScreen([item('a', 0, 5), item('dim', 200, 1, { major: false })], opts);
    expect(p.faint).toEqual(['dim']);
    expect(p.bubbles.map((b) => b.id)).toEqual(['a']);
  });

  it('a pinned (searched-for) event always gets a bubble and its label', () => {
    const p = planScreen([item('big', 0, 50), item('found', 5, 1, { pinned: true, major: false })], opts);
    expect(p.bubbles).toContainEqual({ id: 'found', showLabel: true });
    expect(p.stacks).toEqual([['found', 'big']]);
  });

  it('moves a clashing label below its bubble, and hides it only when below clashes too', () => {
    // Bubbles clear, but 80px labels above them clash: the less important one goes below.
    const p = planScreen([item('a', 0, 5), item('b', 40, 9)], opts);
    expect(p.bubbles).toEqual([{ id: 'b', showLabel: true }, { id: 'a', showLabel: true, labelBelow: true }]);
    // A third, least important, has no room above or below.
    const q = planScreen([item('a', 0, 5), item('b', 40, 9), item('c', 60, 1)], opts);
    expect(q.bubbles.find((x) => x.id === 'c')).toEqual({ id: 'c', showLabel: false });
  });

  it('a minimum radius means tiny bubbles closer than a fingertip count as overlapping', () => {
    const tiny = (id: string, x: number) => item(id, x, 1, { r: 2 });
    expect(planScreen([tiny('a', 0), tiny('b', 30)], { minRadius: 22, gap: 0 }).stacks).toHaveLength(1);
  });

  it('fans out round a ring, half each side, with rows far enough apart for 44px buttons', () => {
    for (const n of [2, 3, 5, 8, 12]) {
      const pos = fanPositions(n, fanRadius(n));
      expect(pos.filter((p) => p.side === 'right').length).toBe(Math.ceil(n / 2));
      expect(pos.every((p) => (p.side === 'right' ? p.x >= 0 : p.x <= 0))).toBe(true);
      for (const side of ['left', 'right'] as const) {
        const ys = pos.filter((p) => p.side === side).map((p) => p.y).sort((a, b) => a - b);
        for (let i = 1; i < ys.length; i++) expect(ys[i] - ys[i - 1]).toBeGreaterThanOrEqual(44);
      }
    }
  });

  it('reads clockwise from the top: down the right side, then back up the left', () => {
    const pos = fanPositions(6, fanRadius(6));
    expect(pos.map((p) => p.side)).toEqual(['right', 'right', 'right', 'left', 'left', 'left']);
    // Angle measured clockwise from 12 o'clock increases all the way round.
    const angle = (p: { x: number; y: number }) => (Math.atan2(p.x, -p.y) + 2 * Math.PI) % (2 * Math.PI);
    const angles = pos.map(angle);
    for (let i = 1; i < angles.length; i++) expect(angles[i]).toBeGreaterThan(angles[i - 1]);
  });

  it('on a narrow screen, can put every bubble on one side', () => {
    const pos = fanPositions(7, fanRadius(7), 'right');
    expect(pos.every((p) => p.side === 'right' && p.x >= 0)).toBe(true);
    for (let i = 1; i < pos.length; i++) expect(pos[i].y - pos[i - 1].y).toBeGreaterThanOrEqual(44);
  });

});

describe('search', () => {
  it('finds events, people and claims as you type, ignoring case and accents', () => {
    expect(search(all, 'overlord')[0]).toMatchObject({ kind: 'event', title: 'Operation Overlord' });
    expect(search(all, 'wikid').some((r) => r.kind === 'entity' && r.id === 'e_wikidata')).toBe(true);
    expect(search(all, 'MANCHURIA').some((r) => r.kind === 'claim' && r.id === 'c_start_1931')).toBe(true);
  });

  it('needs every word, in any order', () => {
    // The demo Moon landing and the real landmark (Apollo 11) both match, in either word order.
    for (const q of ['moon landing', 'landing moon']) expect(search(all, q).slice(0, 2).map((r) => r.id).sort()).toEqual(['ev_moon', 'lm_apollo_11']);
    expect(search(all, 'moon zzzz')).toEqual([]);
  });

  it('filters by field', () => {
    const r = search(all, 'war', { fields: ['medicine'] });
    expect(r.every((x) => x.field === 'medicine')).toBe(true);
    expect(search(all, 'penicillin', { fields: ['politics'] })).toEqual([]);
  });

  it('claims point back at their event so the river can fly there', () => {
    const r = search(all, 'staged').find((x) => x.kind === 'claim')!;
    expect(r.eventId).toBe('ev_moon');
  });
});

describe('screen budget', () => {
  const item = (id: string, x: number, importance: number, pinned = false) => ({ id, x, y: 100, r: 5, importance, major: true, pinned, labelW: 10, labelH: 10 });
  const many = Array.from({ length: 50 }, (_, i) => item(`e${i}`, i * 100, i));

  it('keeps only the most important bubbles and turns the rest into dots', () => {
    const p = planScreen(many, { minRadius: 1, gap: 0, maxBubbles: 10 });
    expect(p.bubbles.map((b) => b.id)).toEqual(Array.from({ length: 10 }, (_, i) => `e${49 - i}`));
    expect(p.faint).toHaveLength(40);
  });

  it('always keeps a pinned (highlighted) bubble, even if unimportant', () => {
    const p = planScreen([...many, item('mine', 9999, 0, true)], { minRadius: 1, gap: 0, maxBubbles: 5 });
    expect(p.bubbles[0].id).toBe('mine');
  });

  it('caps labels', () => {
    const p = planScreen(many, { minRadius: 1, gap: 0, maxLabels: 7 });
    expect(p.bubbles.filter((b) => b.showLabel)).toHaveLength(7);
  });
});
