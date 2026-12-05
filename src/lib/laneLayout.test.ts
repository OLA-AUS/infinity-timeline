import { describe, expect, it } from 'vitest';
import { laneLayout, MINE, THREAD_SPACING } from './laneLayout';
import { laneX } from './time';
import type { SpaceTag } from '../types';
import { FIELDS } from '../types';

const tag = (id: string, lane: number): SpaceTag => ({ id, name: id, color: '#fff', lane });
const spaces = [tag('family', 0), tag('friends', 1), tag('work', 2)];
const worldEvent = { id: 'w', field: 'politics' as const };
const item = (id: string, sp: SpaceTag) => ({ id, field: 'culture' as const, space: sp });

describe('lane layout', () => {
  it('normal mode is the river as before', () => {
    const L = laneLayout(spaces, null);
    expect(L.focus).toBeNull();
    expect(L.xOf(worldEvent)).toBe(laneX(worldEvent));
    expect(L.xOf(item('f1', spaces[0]))).toBeGreaterThan(L.water.right); // personal lanes past the water
    expect(L.lines).toHaveLength(FIELDS.length + 3);
    expect(L.sideWater).not.toBeNull();
  });

  it('with the original six lines, personal lanes sit where they always did', () => {
    const six = ['politics', 'science', 'medicine', 'economics', 'technology', 'culture'] as const;
    const L = laneLayout(spaces, null, undefined, 0, false, [...six]);
    expect(L.water).toEqual({ left: -8, right: 8 });
    expect(L.xOf(item('f1', spaces[0]))).toBe(laneX(item('f1', spaces[0])));
  });

  it('draws only the chosen world lines, in the chosen order, centred', () => {
    const L = laneLayout(spaces, null, undefined, 0, false, ['culture', 'politics']);
    expect(L.lines.filter((l) => !l.name).map((l) => l.key)).toEqual(['culture', 'politics']);
    expect(L.xOf({ id: 'c', field: 'culture' })).toBeLessThan(0);
    expect(L.xOf(worldEvent)).toBeGreaterThan(0);
    expect(L.xOf(item('f1', spaces[0]))).toBe(laneX(item('f1', spaces[0]))); // two lines: personal lanes as before
  });

  it('focusing Friends: world and Family become single lines on the left, Work on the right', () => {
    const L = laneLayout(spaces, 'friends', new Map([['p1', 2], ['p2', -1]]), 6);
    const at = (key: string) => L.lines.find((l) => l.key === key)!.offset;
    expect(at('world')).toBeLessThan(at('family'));
    expect(at('family')).toBeLessThan(L.water.left);
    expect(at('work')).toBeGreaterThan(L.water.right);
    expect(L.lines.map((l) => l.key)).toEqual(['world', 'family', 'work']); // no field lanes, no Friends line
    expect(L.xOf(worldEvent)).toBe(at('world'));
    expect(L.xOf(item('x', spaces[0]))).toBe(at('family'));
    expect(L.xOf(item('x', spaces[2]))).toBe(at('work'));
  });

  it('spreads the focused space’s items by their lifeline slots', () => {
    const L = laneLayout(spaces, 'friends', new Map([['p1', 2], ['p2', -1]]), 6);
    expect(L.xOf(item('p1', spaces[1]))).toBeCloseTo(2 * THREAD_SPACING);
    expect(L.xOf(item('p2', spaces[1]))).toBeCloseTo(-1 * THREAD_SPACING);
    expect(L.xOf(item('unknown', spaces[1]))).toBe(0);
  });

  it('focusing the first space puts only the world on its left', () => {
    const L = laneLayout(spaces, 'family', new Map(), 3);
    expect(L.lines.filter((l) => l.offset < 0).map((l) => l.key)).toEqual(['world']);
    expect(L.lines.filter((l) => l.offset > 0).map((l) => l.key)).toEqual(['friends', 'work']);
  });

  it('a big family widens the river', () => {
    const small = laneLayout(spaces, 'family', new Map(), 3);
    const big = laneLayout(spaces, 'family', new Map(), 40);
    expect(big.water.right).toBeGreaterThan(small.water.right);
    expect(big.extent).toBeGreaterThan(small.extent);
  });

  it('draws a diary as one line down the middle, with every entry on it', () => {
    const spaces = [{ id: 's1', name: 'Family', color: '#fff', lane: 0 }, { id: 's2', name: 'My diary', color: '#f3e2c4', lane: 1 }];
    const l = laneLayout(spaces, 's2', new Map(), 1, true);
    expect(l.lines.find((x) => x.key === 's2')).toMatchObject({ offset: 0 });
    expect(l.xOf({ id: 'p:s2:e1', field: 'culture', space: spaces[1] } as never)).toBe(0);
    expect(laneLayout(spaces, 's1', new Map(), 1).lines.some((x) => x.key === 's1')).toBe(false);
  });

  it('several rivers of your own share one "My rivers" line', () => {
    const L = laneLayout(spaces, null, undefined, 0, false, FIELDS, { combine: true });
    const named = L.lines.filter((l) => l.name);
    expect(named.map((l) => l.key)).toEqual([MINE]);
    expect(L.xOf(item('a', spaces[0]))).toBe(L.xOf(item('b', spaces[2])));
    expect(laneLayout([spaces[0]], null, undefined, 0, false, FIELDS, { combine: true }).lines.some((l) => l.key === 'family')).toBe(true);
  });

  it('"My rivers" view: each river its own lane up to the limit, the world a line on the left', () => {
    const L = laneLayout(spaces, MINE, undefined, 0, false, FIELDS, { maxLines: 2 });
    const at = (key: string) => L.lines.find((l) => l.key === key)!.offset;
    expect(at('world')).toBeLessThan(L.water.left);
    expect(at('family')).toBeGreaterThan(L.water.left);
    expect(at('friends')).toBeLessThan(L.water.right);
    expect(at('work')).toBeGreaterThan(L.water.right); // over the limit: a single line on the right
    expect(L.inFocus!(item('x', spaces[1]))).toBe(true);
    expect(L.inFocus!(item('x', spaces[2]))).toBe(false);
    expect(L.inFocus!({ space: undefined })).toBe(false);
  });
});
