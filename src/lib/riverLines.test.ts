import { describe, expect, it } from 'vitest';
import { FIELDS } from '../types';
import { DEFAULT_LINES, isDefaultLines, isOffRiver, LINE_GAP, lineOffsets, moveLine, normaliseLines, toggleLine, visibleLines } from './riverLines';

describe('normaliseLines', () => {
  it('gives every line, shown, when nothing was saved', () => {
    expect(normaliseLines(undefined)).toEqual(DEFAULT_LINES);
    expect(normaliseLines('junk')).toEqual(DEFAULT_LINES);
  });
  it('keeps a saved order, drops unknown lines and repeats, and appends missing ones', () => {
    const p = normaliseLines({ order: ['culture', 'sport', 'culture', 'politics'], hidden: ['science', 'nope'] });
    expect(p.order.slice(0, 2)).toEqual(['culture', 'politics']);
    expect(new Set(p.order)).toEqual(new Set(FIELDS));
    expect(p.hidden).toEqual(['science']);
  });
  it('never hides every line', () => {
    const p = normaliseLines({ order: FIELDS, hidden: FIELDS });
    expect(visibleLines(p)).toHaveLength(1);
  });
});

describe('toggleLine and moveLine', () => {
  it('hides and shows a line', () => {
    const p = toggleLine(DEFAULT_LINES, 'culture');
    expect(p.hidden).toEqual(['culture']);
    expect(toggleLine(p, 'culture').hidden).toEqual([]);
  });
  it("won't hide the last line showing", () => {
    let p = DEFAULT_LINES;
    for (const f of FIELDS) p = toggleLine(p, f);
    expect(visibleLines(p)).toEqual([FIELDS[FIELDS.length - 1]]);
  });
  it('moves a line one place and stops at the ends', () => {
    expect(moveLine(DEFAULT_LINES, 'science', -1).order.slice(0, 2)).toEqual(['science', 'politics']);
    expect(moveLine(DEFAULT_LINES, 'politics', -1)).toBe(DEFAULT_LINES);
    expect(moveLine(DEFAULT_LINES, 'culture', 1)).toBe(DEFAULT_LINES);
  });
});

describe('visible lines and offsets', () => {
  it('shows a hidden line for now when it is peeked', () => {
    const p = toggleLine(DEFAULT_LINES, 'medicine');
    expect(visibleLines(p)).not.toContain('medicine');
    expect(visibleLines(p, ['medicine'])).toContain('medicine');
    expect(isOffRiver(p, [], 'medicine')).toBe(true);
    expect(isOffRiver(p, ['medicine'], 'medicine')).toBe(false);
  });
  it('centres the showing lines, a gap apart, in the chosen order', () => {
    const o = lineOffsets(['culture', 'politics']);
    expect(o.culture).toBeCloseTo(-LINE_GAP / 2);
    expect(o.politics).toBeCloseTo(LINE_GAP / 2);
    expect(o.science).toBe(0);
  });
  it('matches the original fixed lanes when everything shows in the standard order', () => {
    const o = lineOffsets(FIELDS);
    expect(o.politics).toBeCloseTo(-2.5 * LINE_GAP);
    expect(o.culture).toBeCloseTo(2.5 * LINE_GAP);
  });
  it('knows the standard set-up', () => {
    expect(isDefaultLines(DEFAULT_LINES)).toBe(true);
    expect(isDefaultLines(toggleLine(DEFAULT_LINES, 'science'))).toBe(false);
  });
});
