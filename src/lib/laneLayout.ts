// Where each lane of the river sits sideways, in two modes:
//
//  • Normal: the world's six field lanes in the middle, personal spaces (Family, Friends, Work…)
//    as lanes on the right bank — as before.
//  • Focused on a space (tap its chip): that space becomes the full river, its people drawn as
//    lifelines across the whole width. The world river shrinks to a single line on the far left;
//    other spaces shrink to single lines on whichever side they were on. E.g. with
//    [World] [Family] [Friends] [Work], focusing Friends gives:
//        World · Family |  ~~~ Friends, full width ~~~  | Work
//
// Pure, tested in laneLayout.test.ts. River.tsx asks `xOf(item)` for every item's sideways spot.
import type { Field, SpaceTag } from '../types';
import { PERSONAL_LANE_GAP, personalLaneOffset } from './time';
import { LINE_GAP, lineOffsets } from './riverLines';
import { FIELDS } from '../types';
import { FIELD_COLOR } from './time';

/** Thread spacing in a focused space (world units per lifeline). */
export const THREAD_SPACING = 1.1;
/** Gap between the single collapsed lines beside a focused space. */
const COLLAPSED_GAP = 1.4;
export const WORLD_LINE_COLOR = '#7aa2ff';

export interface LaneLine {
  key: string;
  name?: string; // shown floating on the line (spaces, and the collapsed world line)
  color: string;
  offset: number; // sideways from the river's centre
  width: number;
  opacity: number;
}

export interface LaneLayout {
  focus: string | null;
  xOf: (item: { id: string; field: Field; space?: SpaceTag }) => number;
  lines: LaneLine[];
  /** The main stretch of water: from `left` to `right` of the centre. */
  water: { left: number; right: number };
  /** The personal strip on the right bank (normal mode only). */
  sideWater: { left: number; right: number } | null;
  /** The furthest anything sits from the centre (for veils and bright windows). */
  extent: number;
}

/**
 * @param focusSlots for the focused space: each item's sideways slot (in threads) from
 *                   familyLayout(), keyed by the item's id on the river.
 * @param focusWidth how many threads wide the focused space is.
 * @param singleLine the focused space is one line down the middle (a diary), drawn here, rather
 *                   than lifelines drawn by the river.
 * @param fields     the world lines showing, left to right (src/lib/riverLines.ts); every line by
 *                   default. Hidden lines aren't drawn, and their items are left off the river.
 */
export function laneLayout(spaces: SpaceTag[], focus: string | null, focusSlots?: Map<string, number>, focusWidth = 0, singleLine = false, fields: Field[] = FIELDS): LaneLayout {
  const focused = focus ? spaces.find((s) => s.id === focus) : undefined;
  if (!focused) {
    const offset = lineOffsets(fields);
    // The water widens with the number of lines showing (never narrower than the original six),
    // and the personal lanes start just past its right edge.
    const half = Math.max(8, ((fields.length - 1) / 2) * LINE_GAP + 2.5);
    const personal = (lane: number) => personalLaneOffset(lane) + (half - 8);
    const edge = spaces.length ? personal(spaces.length - 1) + PERSONAL_LANE_GAP / 2 : 0;
    return {
      focus: null,
      xOf: (item) => (item.space ? personal(item.space.lane) : offset[item.field]),
      lines: [
        ...fields.map((f) => ({ key: f, color: FIELD_COLOR[f], offset: offset[f], width: 1.5, opacity: 0.55 })),
        ...spaces.map((sp) => ({ key: sp.id, name: sp.name, color: sp.color, offset: personal(sp.lane), width: 2.2, opacity: 0.75 })),
      ],
      water: { left: -half, right: half },
      sideWater: spaces.length ? { left: personal(0) - PERSONAL_LANE_GAP / 2, right: edge } : null,
      extent: Math.max(half + 2.5, edge + 0.5),
    };
  }

  const half = Math.max(6, (focusWidth * THREAD_SPACING) / 2 + 1);
  // Left side, far to near: the world, then spaces that were before the focused one.
  const left = [{ key: 'world', name: 'World', color: WORLD_LINE_COLOR }, ...spaces.filter((s) => s.lane < focused.lane).map((s) => ({ key: s.id, name: s.name, color: s.color }))];
  const right = spaces.filter((s) => s.lane > focused.lane).map((s) => ({ key: s.id, name: s.name, color: s.color }));
  const offsets = new Map<string, number>();
  left.forEach((l, i) => offsets.set(l.key, -(half + COLLAPSED_GAP * (left.length - i))));
  right.forEach((r, i) => offsets.set(r.key, half + COLLAPSED_GAP * (i + 1)));

  const xOf = (item: { id: string; field: Field; space?: SpaceTag }) => {
    if (!item.space) return offsets.get('world')!;
    if (item.space.id === focused.id) return (focusSlots?.get(item.id) ?? 0) * THREAD_SPACING;
    return offsets.get(item.space.id) ?? 0;
  };
  const extent = Math.max(half, ...[...offsets.values()].map(Math.abs)) + 0.5;
  return {
    focus: focused.id,
    xOf,
    lines: [
      ...[...left, ...right].map((l) => ({ ...l, offset: offsets.get(l.key)!, width: 2.6, opacity: 0.85 })),
      ...(singleLine ? [{ key: focused.id, color: focused.color, offset: 0, width: 3, opacity: 0.95 }] : []),
    ],
    water: { left: -half, right: half },
    sideWater: null,
    extent,
  };
}
