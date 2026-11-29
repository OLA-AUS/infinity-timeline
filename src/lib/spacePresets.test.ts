import { describe, expect, it } from 'vitest';
import { onDay } from './dates';
import { parseDateText } from './dateInput';
import { createSpace, exportSpace, importSpace, spaceErrors, SPACE_KINDS, updateSpace, upsert, withSpaces } from './personal';
import { dayText, entryTitle, isSealed, opensIn, presetFor, sealText, SPACE_PRESETS, TOP_PRESETS, today } from './spacePresets';

describe('space presets', () => {
  it('puts family, diary and friends first, and has a preset for every kind of space', () => {
    expect(SPACE_PRESETS.slice(0, TOP_PRESETS).map((p) => p.kind)).toEqual(['family', 'diary', 'friends']);
    expect(SPACE_PRESETS.map((p) => p.kind).sort()).toEqual([...SPACE_KINDS].sort());
    for (const p of SPACE_PRESETS) expect(p.includes.length).toBeGreaterThan(0);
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

  it('seals a time-capsule letter until its day, on the river too', () => {
    const now = '2026-11-29T08:00:00.000Z';
    const letter = { id: 'l1', title: 'For your 18th', date: onDay(2026, 11, 29), summary: 'Dear Mia, secret words', peopleIds: [], sourceIds: [], forName: 'Mia', opensOn: onDay(2040, 3, 18) };
    expect(isSealed(letter, new Date(2026, 10, 29))).toBe(true);
    expect(isSealed(letter, new Date(2040, 2, 19))).toBe(false);
    const space = upsert(createSpace('Letters', 'capsule', now), 'event', letter, now);
    const ev = withSpaces({ events: [], entities: [], sources: [], links: [], topics: [], claims: [], evidence: [] } as never, [space]).events[0];
    expect(ev.summary).not.toContain('secret');
    expect(ev.title).toBe('Sealed letter for Mia');
    expect(ev.summary).toMatch(/^Sealed for Mia until 18 Mar 2040/);
  });

  it('carries a trip\'s place to the river', () => {
    const now = '2026-11-29T08:00:00.000Z';
    const space = upsert(createSpace('Travels', 'travel', now), 'event', { id: 't1', title: 'Japan', date: onDay(2019, 5, 1), summary: '', peopleIds: [], sourceIds: [], place: 'Kyoto, Japan' }, now);
    expect(withSpaces({ events: [], entities: [], sources: [], links: [], topics: [], claims: [], evidence: [] } as never, [space]).events[0].place).toBe('Kyoto, Japan');
  });
});
