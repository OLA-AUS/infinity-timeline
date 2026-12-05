// Offline tests for the all-history importer. The items below are hand-made in the exact
// shape Wikidata's item API (wbgetentities) returns, so nothing here touches the network.
import { describe, expect, it } from 'vitest';
import { relationsToLinks } from './wikidata.mjs';
import { JULIAN, assignItems, chunks, excludedByDescription, excludedByTitle, jdnToGregorian, julianToJdn, toGregorianTime, entityToEntity, entityToEvent, labelMatches, parseSelectionRows, relationBindings, repointToCurated, scaled, selectionQuery, slug, statements } from './wikidataBulk.mjs';
import { checkEntity, checkEvent } from './validate.mjs';

/** A time statement as the item API returns it. */
const time = (t, precision, { rank = 'normal', earliest, latest } = {}) => ({
  rank,
  mainsnak: { snaktype: 'value', datavalue: { type: 'time', value: { time: t, precision, calendarmodel: 'http://www.wikidata.org/entity/Q1985727' } } },
  ...(earliest || latest
    ? { qualifiers: { ...(earliest ? { P1319: [{ snaktype: 'value', datavalue: { value: { time: earliest, precision: 11 } } }] } : {}), ...(latest ? { P1326: [{ snaktype: 'value', datavalue: { value: { time: latest, precision: 11 } } }] } : {}) } }
    : {}),
});
const item = (id) => ({ rank: 'normal', mainsnak: { snaktype: 'value', datavalue: { type: 'wikibase-entityid', value: { id } } } });
const entity = (id, label, claims, extra = {}) => ({ id, labels: label ? { en: { value: label } } : {}, descriptions: { en: { value: `about ${label}` } }, claims, sitelinks: { enwiki: { url: `https://en.wikipedia.org/wiki/${label}` } }, ...extra });

const opts = { retrievedAt: '2026-11-29', minYear: -3500 };

describe('picking items', () => {
  it('builds a direct, sitelink-filtered query for a class', () => {
    const q = selectionQuery({ cls: 'Q178561', minSitelinks: 5, limit: 100 });
    expect(q).toContain('wdt:P31 wd:Q178561');
    expect(q).toContain('?sitelinks >= 5');
    expect(q).toContain('LIMIT 100');
    expect(q).not.toContain('P279'); // no subclass walk — that's what times out
  });

  it('builds a people query by occupation', () => {
    const q = selectionQuery({ occupation: 'Q169470', minSitelinks: 30, limit: 10 });
    expect(q).toContain('wdt:P31 wd:Q5');
    expect(q).toContain('wdt:P106 wd:Q169470');
  });

  it('parses query rows', () => {
    expect(parseSelectionRows([{ item: { value: 'http://www.wikidata.org/entity/Q48314' }, sitelinks: { value: '91' } }])).toEqual([{ qid: 'Q48314', sitelinks: 91 }]);
  });

  it('scales limits for trial runs but never below one', () => {
    expect(scaled(6000, 0.1)).toBe(600);
    expect(scaled(3, 0.01)).toBe(1);
  });

  it('files each item under the first line that picked it, and skips excluded ones', () => {
    const a = { label: 'battle' };
    const b = { label: 'siege' };
    const out = assignItems([{ line: a, rows: [{ qid: 'Q1', sitelinks: 9 }, { qid: 'Q2', sitelinks: 5 }] }, { line: b, rows: [{ qid: 'Q1', sitelinks: 9 }, { qid: 'Q3', sitelinks: 4 }] }], { skip: new Set(['Q2']) });
    expect([...out.keys()]).toEqual(['Q1', 'Q3']);
    expect(out.get('Q1').line).toBe(a);
  });
});

describe('checking config ids', () => {
  it('matches names regardless of case and apostrophe style', () => {
    expect(labelMatches("coup d'état", 'coup d’état')).toBe(true);
    expect(labelMatches('Battle', 'battle')).toBe(true);
    expect(labelMatches('battle', 'siege')).toBe(false);
    expect(labelMatches('battle', undefined)).toBe(false);
  });
});

describe('item → event', () => {
  it('converts a battle with a day-precise date and an end', () => {
    const e = entity('Q48314', 'Battle of Stalingrad', { P580: [time('+1942-08-23T00:00:00Z', 11)], P582: [time('+1943-02-02T00:00:00Z', 11)] });
    const ev = entityToEvent(e, { ...opts, field: 'politics', sitelinks: 91 });
    expect(ev.id).toBe('wd_Q48314');
    expect(ev.date.precision).toBe('day');
    expect(Math.floor(ev.date.best)).toBe(1942);
    expect(Math.floor(ev.end.best)).toBe(1943);
    expect(ev.provenance).toMatchObject({ importedFrom: 'wikidata', qid: 'Q48314', sitelinks: 91, wikipedia: 'https://en.wikipedia.org/wiki/Battle of Stalingrad' });
    expect(checkEvent(ev, 'wd_Q48314')).toEqual([]);
  });

  it('handles BCE years and coarse precision', () => {
    const e = entity('Q1', 'Battle of Kadesh', { P585: [time('-1274-00-00T00:00:00Z', 9)] });
    const ev = entityToEvent(e, { ...opts, field: 'politics' });
    expect(ev.date.earliest).toBe(-1274);
    expect(ev.date.latest).toBe(-1273);
    expect(ev.date.precision).toBe('year');
    expect(checkEvent(ev, 'wd_Q1')).toEqual([]);
  });

  it('drops events before minYear (deep time needs a different river)', () => {
    const e = entity('Q2', 'Toba eruption', { P585: [time('-72000-00-00T00:00:00Z', 6)] });
    expect(entityToEvent(e, { ...opts, field: 'science' })).toBeNull();
  });

  it('skips deprecated dates and prefers preferred ones', () => {
    const e = entity('Q3', 'Some treaty', { P585: [time('+1700-01-01T00:00:00Z', 9, { rank: 'deprecated' }), time('+1648-10-24T00:00:00Z', 11, { rank: 'preferred' }), time('+1649-01-01T00:00:00Z', 9)] });
    expect(statements(e, 'P585')).toHaveLength(1);
    const ev = entityToEvent(e, { ...opts, field: 'politics' });
    expect(Math.floor(ev.date.best)).toBe(1648);
    expect(ev.provenance.conflictingValues).toBeUndefined();
  });

  it('widens the range with earliest/latest qualifiers', () => {
    const e = entity('Q4', 'Founding of Rome', { P585: [time('-0753-04-21T00:00:00Z', 11, { earliest: '-0760-01-01T00:00:00Z', latest: '-0740-01-01T00:00:00Z' })] });
    const ev = entityToEvent(e, { ...opts, field: 'politics' });
    expect(ev.date.earliest).toBeLessThan(-759);
    expect(ev.date.latest).toBeGreaterThan(-741);
  });

  it('falls back to inception when there is no point/start time', () => {
    const e = entity('Q5', 'Expo', { P571: [time('+1851-05-01T00:00:00Z', 10)] });
    expect(entityToEvent(e, { ...opts, field: 'culture' }).date.precision).toBe('month');
  });

  it('returns null with no English name or no date', () => {
    expect(entityToEvent(entity('Q6', null, { P585: [time('+1900-01-01T00:00:00Z', 9)] }), { ...opts, field: 'politics' })).toBeNull();
    expect(entityToEvent(entity('Q7', 'Undated', {}), { ...opts, field: 'politics' })).toBeNull();
  });
});

describe('item → person / organisation', () => {
  it('places a person at birth, ending at death', () => {
    const e = entity('Q7186', 'Marie Curie', { P569: [time('+1867-11-07T00:00:00Z', 11)], P570: [time('+1934-07-04T00:00:00Z', 11)] });
    const en = entityToEntity(e, { ...opts, kind: 'person', field: 'science', sitelinks: 180 });
    expect(en).toMatchObject({ id: 'wd_Q7186', name: 'Marie Curie', kind: 'person', field: 'science' });
    expect(Math.floor(en.founded.best)).toBe(1867);
    expect(Math.floor(en.ended.best)).toBe(1934);
    expect(checkEntity(en, 'wd_Q7186')).toEqual([]);
  });

  it('places an organisation at its founding', () => {
    const e = entity('Q34433', 'University of Oxford', { P571: [time('+1096-00-00T00:00:00Z', 9)] });
    const en = entityToEntity(e, { ...opts, kind: 'institution', field: 'science' });
    expect(en.founded.earliest).toBe(1096);
    expect(en.ended).toBeUndefined();
    expect(checkEntity(en, 'wd_Q34433')).toEqual([]);
  });

  it('ignores an end before the start (bad data) rather than writing an invalid file', () => {
    const e = entity('Q8', 'Odd', { P569: [time('+1900-01-01T00:00:00Z', 9)], P570: [time('+1800-01-01T00:00:00Z', 9)] });
    expect(entityToEntity(e, { ...opts, kind: 'person', field: 'culture' }).ended).toBeUndefined();
  });
});

describe('links and helpers', () => {
  it('turns relation claims into links between imported events only', () => {
    const a = entity('Q10', 'A', { P361: [item('Q11')], P156: [item('Q12')], P828: [item('Q99')] });
    const links = relationsToLinks(relationBindings([a]), new Set(['Q10', 'Q11', 'Q12']));
    expect(links.get('Q10')).toEqual([
      { to: 'wd_Q11', type: 'part_of', sources: ['wikidata:Q10'] },
      { to: 'wd_Q12', type: 'led_to', sources: ['wikidata:Q10'] },
    ]);
    expect(links.has('Q99')).toBe(false); // Q99 wasn't imported
  });

  it('makes tidy folder names and chunks', () => {
    expect(slug("coup d'état")).toBe('coup-d-etat');
    expect(slug("world's fair")).toBe('world-s-fair');
    expect(chunks([1, 2, 3, 4, 5], 2)).toEqual([[1, 2], [3, 4], [5]]);
  });
});

describe('calendars', () => {
  const julian = (t, p = 11) => ({ rank: 'normal', mainsnak: { snaktype: 'value', datavalue: { value: { time: t, precision: p, calendarmodel: JULIAN } } } });

  it('converts Julian dates after the 1582 reform to the modern calendar', () => {
    expect(toGregorianTime('+1654-12-27T00:00:00Z', 11, JULIAN)).toBe('+1655-01-06T00:00:00Z'); // Jacob Bernoulli
    expect(toGregorianTime('+1732-02-11T00:00:00Z', 11, JULIAN)).toBe('+1732-02-22T00:00:00Z'); // George Washington
    expect(toGregorianTime('+1917-10-25T00:00:00Z', 11, JULIAN)).toBe('+1917-11-07T00:00:00Z'); // October Revolution
  });

  it('keeps dates before the reform as history books give them', () => {
    expect(toGregorianTime('+1066-10-14T00:00:00Z', 11, JULIAN)).toBe('+1066-10-14T00:00:00Z'); // Battle of Hastings
    expect(toGregorianTime('+1582-10-04T00:00:00Z', 11, JULIAN)).toBe('+1582-10-04T00:00:00Z'); // last Julian day in Rome
  });

  it('leaves Gregorian dates, coarse precision and BCE alone', () => {
    expect(toGregorianTime('+1700-01-01T00:00:00Z', 11, 'http://www.wikidata.org/entity/Q1985727')).toBe('+1700-01-01T00:00:00Z');
    expect(toGregorianTime('+1700-00-00T00:00:00Z', 9, JULIAN)).toBe('+1700-00-00T00:00:00Z');
    expect(toGregorianTime('-0044-03-15T00:00:00Z', 11, JULIAN)).toBe('-0044-03-15T00:00:00Z');
  });

  it('round-trips day numbers at the reform', () => {
    expect(jdnToGregorian(julianToJdn(1582, 10, 5))).toEqual({ y: 1582, m: 10, d: 15 }); // the day after 4 Oct (Julian) was 15 Oct (Gregorian)
  });

  it('is used for people and their qualifiers', () => {
    const e = entity('Q6527', 'Jacob Bernoulli', { P569: [julian('+1654-12-27T00:00:00Z')] });
    const en = entityToEntity(e, { ...opts, kind: 'person', field: 'science' });
    expect(Math.floor(en.founded.best)).toBe(1655);
  });
});

describe('round 4: states and inventions', () => {
  it('leaves out items whose description has an excluded word', () => {
    const line = { excludeDescriptions: ['asteroid', 'galaxy', 'moon of', 'island'] };
    expect(excludedByDescription(line, 'main-belt asteroid')).toBe(true);
    expect(excludedByDescription(line, 'Spiral GALAXY in the constellation Pisces')).toBe(true);
    expect(excludedByDescription(line, 'moon of Saturn')).toBe(true);
    expect(excludedByDescription(line, 'island in the South Atlantic')).toBe(true);
    expect(excludedByDescription(line, 'telecommunications device')).toBe(false);
    expect(excludedByDescription(line, 'Galaxys tab')).toBe(false); // whole words only
    expect(excludedByDescription({}, 'main-belt asteroid')).toBe(false);
  });

  it('leaves out catalogue objects by name', () => {
    const line = { excludeTitles: ['^NGC \\d', '^\\(\\d+\\) ', "^\\d{3,} [A-Z][a-zà-ÿ'’-]+$"] };
    for (const t of ['NGC 1062', '(524522) Zoozve', '4942 Munroe', '1564 Srbija']) expect(excludedByTitle(line, t)).toBe(true);
    for (const t of ['computer', 'Uranus', '1984', '2001: A Space Odyssey', 'COVID-19']) expect(excludedByTitle(line, t)).toBe(false);
    expect(excludedByTitle({}, 'NGC 1062')).toBe(false);
  });

  it('picks items by a date property, once each', () => {
    const q = selectionQuery({ property: 'P575', minSitelinks: 15, limit: 10 });
    expect(q).toContain('?item wdt:P575 ?when');
    expect(q).toContain('SELECT DISTINCT');
  });

  it('uses that property as the date for an invention', () => {
    const e = entity('Q11035', 'telephone', { P575: [time('+1876-00-00T00:00:00Z', 9)], P571: [time('+1900-00-00T00:00:00Z', 9)] });
    const ev = entityToEvent(e, { ...opts, field: 'science', dateProp: 'P575' });
    expect(Math.floor(ev.date.best)).toBe(1876);
    expect(checkEvent(ev, 'wd_Q11035')).toEqual([]);
  });

  it('gives states and dynasties a span from founding to dissolution', () => {
    const e = entity('Q12544', 'Byzantine Empire', { P571: [time('+0395-00-00T00:00:00Z', 9)], P576: [time('+1453-05-29T00:00:00Z', 11)] });
    const ev = entityToEvent(e, { ...opts, field: 'politics' });
    expect(Math.floor(ev.date.best)).toBe(395);
    expect(Math.floor(ev.end.best)).toBe(1453);
  });

  it('prefers end time over dissolved when both exist', () => {
    const e = entity('Q9', 'War', { P580: [time('+1914-07-28T00:00:00Z', 11)], P582: [time('+1918-11-11T00:00:00Z', 11)], P576: [time('+1920-01-01T00:00:00Z', 9)] });
    expect(Math.floor(entityToEvent(e, { ...opts, field: 'politics' }).end.best)).toBe(1918);
  });
});

describe('links to events already in data/events/', () => {
  it("point at the curated event's own id, not wd_Q…", () => {
    const links = [
      { to: 'wd_Q13220089', type: 'part_of', sources: ['wikidata:Q3297456'] },
      { to: 'wd_Q5', type: 'led_to', sources: ['wikidata:Q3297456'] },
    ];
    const out = repointToCurated(links, new Map([['Q13220089', 'nakba_refugee_displacement_1947_1949']]));
    expect(out.map((l) => l.to)).toEqual(['nakba_refugee_displacement_1947_1949', 'wd_Q5']);
    expect(out[0].sources).toEqual(['wikidata:Q3297456']);
    expect(links[0].to).toBe('wd_Q13220089'); // the input is left alone
  });
});
