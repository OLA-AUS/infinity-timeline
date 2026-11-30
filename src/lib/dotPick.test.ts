import { describe, expect, it } from 'vitest';
import { nearestWithin } from './dotPick';

describe('nearestWithin', () => {
  const pts = [
    { x: 100, y: 100, visible: true },
    { x: 120, y: 100, visible: true },
    { x: 112, y: 100, visible: false },
  ];
  it('picks the nearest visible dot', () => {
    expect(nearestWithin(pts, 114, 100)).toBe(1);
    expect(nearestWithin(pts, 104, 102)).toBe(0);
  });
  it('ignores hidden dots and dots out of reach', () => {
    expect(nearestWithin(pts, 300, 300)).toBe(-1);
    expect(nearestWithin([{ x: 0, y: 0, visible: false }], 0, 0)).toBe(-1);
    expect(nearestWithin(pts, 100, 140, 28)).toBe(-1);
  });
});
