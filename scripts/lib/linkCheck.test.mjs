import { describe, expect, it } from 'vitest';
import { flagLinkDates, linkDateProblem, yearText } from './linkCheck.mjs';

const d = (y, span = 0.01) => ({ earliest: y, latest: y + span, best: y + span / 2, precision: 'year', method: 'wikidata', sources: [] });
const ev = (id, title, y, extra = {}) => ({ id, title, date: d(y), ...extra });

describe('links whose dates run backwards', () => {
  const barbarossa = ev('wd_Q83055', 'Operation Barbarossa', 1941.47, { end: d(1941.9) });
  const moscow = ev('wd_Q151290', 'Battle of Moscow', 1941.75, { end: d(1942.3) });
  const ussr = ev('wd_Q15180', 'Soviet Union', 1922.9);

  it('keeps links that go forward in time', () => {
    expect(linkDateProblem(barbarossa, moscow, 'led_to')).toBeNull();
    expect(linkDateProblem(barbarossa, moscow, 'caused')).toBeNull();
  });

  it('flags a cause dated after its effect', () => {
    const p = linkDateProblem(moscow, ussr, 'caused');
    expect(p).toMatch(/Battle of Moscow \(1941\) is dated after Soviet Union \(1922\)/);
    expect(p).toMatch(/wrong way round/);
  });

  it('flags a cause that began after an ongoing effect had started, with a gentler note', () => {
    const p = linkDateProblem(moscow, barbarossa, 'caused');
    expect(p).toMatch(/already under way/);
    expect(p).toMatch(/part of it/);
  });

  it("doesn't flag links that don't imply an order, or uncertain dates that could fit", () => {
    expect(linkDateProblem(moscow, barbarossa, 'part_of')).toBeNull();
    const fuzzy = { ...moscow, date: { ...moscow.date, earliest: 1941.0 } }; // could be before
    expect(linkDateProblem(fuzzy, barbarossa, 'caused')).toBeNull();
  });

  it("doesn't repeat a year the title already has", () => {
    const aden = ev('a', 'Battle of Aden (2015)', 2015.6);
    const war = ev('b', 'Yemeni Civil War', 2014.7);
    expect(linkDateProblem(aden, war, 'caused')).toMatch(/^Dates run backwards: Battle of Aden \(2015\) is dated after Yemeni Civil War \(2014\)/);
  });

  it('writes BCE years', () => {
    expect(yearText(1583.5)).toBe('1583');
    expect(yearText(-43.2)).toBe('44 BCE');
  });

  it('adds and clears notes across a set of events', () => {
    const m = { ...moscow, links: [{ to: 'wd_Q15180', type: 'caused', sources: ['wikidata:Q151290'] }, { to: 'gone', type: 'caused' }] };
    const b = { ...barbarossa, links: [{ to: 'wd_Q151290', type: 'led_to', review: 'old note' }] };
    const events = new Map([[m.id, m], [b.id, b], [ussr.id, ussr]]);
    expect(flagLinkDates(events)).toEqual({ flagged: 1, changed: 2 });
    expect(m.links[0].review).toMatch(/Dates run backwards/);
    expect(m.links[0].sources).toEqual(['wikidata:Q151290']); // its source stays with it
    expect(m.links[1].review).toBeUndefined(); // target not here: left alone
    expect(b.links[0].review).toBeUndefined(); // dates fit now: note cleared
    expect(flagLinkDates(events)).toEqual({ flagged: 1, changed: 0 });
  });
});
