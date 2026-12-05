import { describe, expect, it } from 'vitest';
import { FIELDS } from '../types';
import { DEFAULT_LINES, defaultLinesFor, MAX_LINES, overLimit, isDefaultLines, isOffRiver, LINE_GAP, lineOffsets, moveLine, normaliseLines, toggleLine, visibleLines } from './riverLines';

describe('normaliseLines', () => {
  it('gives the standard lines when nothing was saved, with sports, viral moments and business hidden', () => {
    expect(normaliseLines(undefined)).toEqual(DEFAULT_LINES);
    expect(normaliseLines('junk')).toEqual(DEFAULT_LINES);
    expect(DEFAULT_LINES.hidden).toEqual(['sports', 'viral', 'business']);
  });
  it('adds lines new to a saved set-up: conflict shows, sports, viral moments and business start hidden', () => {
    const old = { order: ['politics', 'science', 'medicine', 'economics', 'technology', 'culture'], hidden: ['medicine'] };
    const p = normaliseLines(old);
    expect(visibleLines(p)).toContain('conflict');
    expect(p.hidden).toEqual(['medicine', 'sports', 'viral', 'business']);
    expect(p.order.slice(0, 6)).toEqual(old.order);
  });
  it('keeps a saved order, drops unknown lines and repeats, and appends missing ones', () => {
    const p = normaliseLines({ order: ['culture', 'sport', 'culture', 'politics'], hidden: ['science', 'nope'] });
    expect(p.order.slice(0, 2)).toEqual(['culture', 'politics']);
    expect(new Set(p.order)).toEqual(new Set(FIELDS));
    expect(p.hidden).toContain('science');
    expect(p.hidden).not.toContain('nope' as never);
  });
  it('never hides every line', () => {
    const p = normaliseLines({ order: FIELDS, hidden: FIELDS });
    expect(visibleLines(p)).toHaveLength(1);
  });
});

describe('toggleLine and moveLine', () => {
  it('hides and shows a line', () => {
    const p = toggleLine(DEFAULT_LINES, 'culture');
    expect(p.hidden).toContain('culture');
    expect(toggleLine(p, 'culture').hidden).toEqual(DEFAULT_LINES.hidden);
  });
  it("won't hide the last line showing", () => {
    let p = DEFAULT_LINES;
    for (const f of visibleLines(DEFAULT_LINES)) p = toggleLine(p, f);
    expect(visibleLines(p)).toHaveLength(1);
  });
  it('moves a line one place and stops at the ends', () => {
    expect(moveLine(DEFAULT_LINES, 'conflict', -1).order.slice(0, 2)).toEqual(['conflict', 'politics']);
    expect(moveLine(DEFAULT_LINES, 'politics', -1)).toBe(DEFAULT_LINES);
    expect(moveLine(DEFAULT_LINES, FIELDS[FIELDS.length - 1], 1)).toBe(DEFAULT_LINES);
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
    const o = lineOffsets(['politics', 'science', 'medicine', 'economics', 'technology', 'culture']);
    expect(o.politics).toBeCloseTo(-2.5 * LINE_GAP);
    expect(o.culture).toBeCloseTo(2.5 * LINE_GAP);
  });
  it('knows the standard set-up', () => {
    expect(isDefaultLines(DEFAULT_LINES)).toBe(true);
    expect(isDefaultLines(toggleLine(DEFAULT_LINES, 'science'))).toBe(false);
  });
});

describe('line limits', () => {
  it("won't switch on more lines than the limit", () => {
    const p = toggleLine(DEFAULT_LINES, 'sports', 7); // seven already on
    expect(p).toBe(DEFAULT_LINES);
    expect(toggleLine(DEFAULT_LINES, 'sports', 9).hidden).not.toContain('sports');
  });
  it('shows only the first lines on a phone, plus any shown for now', () => {
    expect(visibleLines(DEFAULT_LINES, [], MAX_LINES.mobile)).toEqual(['politics', 'conflict', 'science', 'medicine', 'economics']);
    expect(visibleLines(DEFAULT_LINES, ['viral'], MAX_LINES.mobile)).toHaveLength(6);
    expect(overLimit(DEFAULT_LINES, MAX_LINES.mobile)).toEqual(['technology', 'culture']);
  });
  it("a phone's first visit starts with only its first five lines on", () => {
    const p = defaultLinesFor(MAX_LINES.mobile);
    expect(visibleLines(p)).toEqual(['politics', 'conflict', 'science', 'medicine', 'economics']);
    expect(overLimit(p, MAX_LINES.mobile)).toEqual([]);
    expect(defaultLinesFor(MAX_LINES.desktop)).toBe(DEFAULT_LINES);
  });
});
