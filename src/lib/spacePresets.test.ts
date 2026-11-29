import { describe, expect, it } from 'vitest';
import { onDay } from './dates';
import { parseDateText } from './dateInput';
import { createSpace, exportSpace, importSpace, spaceErrors, updateSpace } from './personal';
import { dayText, entryTitle, opensIn, presetFor, sealText, SPACE_PRESETS, today } from './spacePresets';

describe('space presets', () => {
  it('offers family first and a diary', () => {
    expect(SPACE_PRESETS[0].kind).toBe('family');
    expect(presetFor('diary').label).toBe('Diary');
  });

  it('fills the day box with today in a form the date box reads back to the same day', () => {
    const d = new Date(2026, 10, 29);
    expect(dayText(d)).toBe('29 Nov 2026');
    expect(parseDateText(dayText(d))!.best).toBeCloseTo(today(d).best, 9);
  });

  it('titles an untitled entry with its first words', () => {
    expect(entryTitle('Went to the beach with Mum and the dog today, sunny')).toBe('Went to the beach with Mum and…');
    expect(entryTitle('Short one')).toBe('Short one');
    expect(entryTitle('', '')).toBe('Diary entry');
    expect(entryTitle('anything', ' My title ')).toBe('My title');
  });

  it('opens an entry the chosen number of years after the year it was written', () => {
    const written = onDay(2026, 11, 29);
    expect(opensIn(written, 50)).toBe(2077);
    expect(opensIn(written, 0)).toBeNull();
    expect(opensIn(written, undefined)).toBeNull();
    expect(sealText(written, 100)).toBe('🔒 Private until 2127');
    expect(sealText(written, 0)).toBe('Private');
  });

  it('keeps the release choice in the history and in a backup', () => {
    const now = '2026-11-29T08:00:00.000Z';
    const diary = updateSpace(createSpace('My diary', 'diary', now), { release: { years: 50 } }, now);
    expect(diary.release).toEqual({ years: 50 });
    expect(diary.log[diary.log.length - 1].summary).toMatch(/50 years/);
    const back = importSpace(exportSpace(diary, now), [], now);
    expect(back.release).toEqual({ years: 50 });
    expect(spaceErrors({ ...diary, release: { years: -1 } })).toContain('“release” must say a whole number of years between 0 and 500.');
  });
});
