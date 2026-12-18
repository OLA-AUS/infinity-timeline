// Looking up records from inside the app. Made-up people; replies shaped like each archive's own.
import { describe, expect, it } from 'vitest';
import { createSpace, type PersonalSpace } from './personal';
import { fd } from './familyTestTree';
import { archivesFor, hitDate, keepHit, lookupQuery, lookupRequest, readPapersPast, readTrove, readWikiTree, siteSearchUrl } from './recordLookup';

const NOW = '2026-12-18T00:00:00.000Z';
let n = 0;
const newId = (p: string) => `${p}_${++n}`;

describe('what is searched', () => {
  it('never searches for living people, or a first name alone', () => {
    expect(lookupQuery({ id: 'a', name: 'Ann Marsh', living: true })).toBeNull();
    expect(lookupQuery({ id: 'b', name: 'Margaret' })).toBeNull();
    expect(lookupQuery({ id: 'c', name: 'Unknown' })).toBeNull();
  });

  it('sends only the name, years and a few places', () => {
    const q = lookupQuery({ id: 'a', name: 'Tom J Hale', note: 'private note' }, fd(1895), fd(1919), ['Lithgow', 'Lithgow', 'Sydney'])!;
    expect(q).toEqual({ name: 'Tom J Hale', given: 'Tom J', surname: 'Hale', from: 1895, to: 1922, places: ['Lithgow', 'Sydney'] });
    expect(JSON.stringify(q)).not.toMatch(/private/);
  });

  it('builds each request, and asks for a key only where one is needed', () => {
    const q = lookupQuery({ id: 'a', name: 'Tom Hale' }, fd(1880))!;
    expect(lookupRequest('trove', q, {})).toEqual({ needsKey: true });
    const t = lookupRequest('trove', q, { trove: ' k1 ' });
    expect(t).toMatchObject({ headers: { 'X-API-KEY': 'k1' } });
    expect('url' in t && t.url).toMatch(/^https:\/\/api\.trove\.nla\.gov\.au\/v3\/result\?category=newspaper.*q=%22Tom%20Hale%22/);
    const p = lookupRequest('paperspast', q, {});
    expect(p).toMatchObject({ headers: {} });
    expect('url' in p && p.url).toMatch(/primary_collection\]\[\]=Papers%20Past/);
    expect(lookupRequest('paperspast', q, { digitalnz: 'k2' })).toMatchObject({ headers: { 'Authentication-Token': 'k2' } });
    const w = lookupRequest('wikitree', q, {});
    expect('url' in w && w.url).toMatch(/action=searchPerson&FirstName=Tom&LastName=Hale&BirthDate=1880.*appId=EverRiver/);
    expect(siteSearchUrl('trove', q)).toMatch(/trove\.nla\.gov\.au\/search\/category\/newspapers\?keyword=%22Tom%20Hale%22/);
  });

  it('puts the archive for where they lived first', () => {
    expect(archivesFor(['Hokitika, Westland, New Zealand']).map((a) => a.id)).toEqual(['paperspast', 'wikitree', 'trove']);
    expect(archivesFor(['Lithgow, New South Wales'])[0].id).toBe('trove');
  });
});

describe('reading the replies', () => {
  it('reads Trove articles', () => {
    const hits = readTrove({ category: [{ records: { total: 1, article: [{ id: '28098059', heading: 'Family <strong>Notices</strong>', title: { id: '35', title: 'The Sydney Morning Herald (NSW : 1842 - 1954)' }, date: '1919-04-19', snippet: 'HALE.—April 10, at <strong>Lithgow</strong>', troveUrl: 'https://nla.gov.au/nla.news-article28098059?searchTerm=x' }] } }] });
    expect(hits).toEqual([{ archive: 'trove', id: '28098059', title: 'Family Notices', where: 'The Sydney Morning Herald (NSW : 1842 - 1954)', date: '1919-04-19', snippet: 'HALE.—April 10, at Lithgow', url: 'https://nla.gov.au/nla.news-article28098059' }]);
    expect(readTrove({})).toEqual([]);
  });

  it('reads Papers Past records', () => {
    const hits = readPapersPast({ search: { result_count: 1, results: [{ id: 123, title: 'Local and General', description: 'Mr Hale of Ross…', date: ['1898-10-25T00:00:00.000Z'], display_collection: ['West Coast Times'], landing_url: 'https://paperspast.natlib.govt.nz/newspapers/WCT18981025.2.9' }] } });
    expect(hits[0]).toMatchObject({ archive: 'paperspast', title: 'Local and General', where: 'West Coast Times', date: '1898-10-25', url: 'https://paperspast.natlib.govt.nz/newspapers/WCT18981025.2.9' });
  });

  it('reads WikiTree profiles and leaves out private ones', () => {
    const hits = readWikiTree([{ status: 0, matches: [{ Id: 1, index: 0 }, { Id: 2, Name: 'Hale-12', FirstName: 'Tom', LastNameAtBirth: 'Hale', BirthDate: '1880-00-00', DeathDate: '0000-00-00', BirthLocation: 'Penrith', index: 1 }] }]);
    expect(hits).toEqual([{ archive: 'wikitree', id: 'Hale-12', title: 'Tom Hale', where: 'WikiTree profile', date: '1880 – ?', snippet: 'Born Penrith', url: 'https://www.wikitree.com/wiki/Hale-12' }]);
  });
});

describe('keeping a hit', () => {
  const tree = (): PersonalSpace => ({ ...createSpace('Family', 'family', NOW, [], 'space_rl'), people: [{ id: 't', name: 'Tom Hale', born: fd(1880) }] });
  const article = readTrove({ category: [{ records: { article: [{ id: '9', heading: 'Funeral Notice', title: { title: 'Lithgow Mercury' }, date: '1919-04-12', snippet: 'The friends of the late Tom Hale', troveUrl: 'https://nla.gov.au/nla.news-article9' }] } }] })[0];

  it('keeps it as a source, once', () => {
    const r = keepHit(tree(), 't', article, 'source', { now: NOW, newId });
    expect(r.ok).toBe(true);
    expect(r.space.sources[0]).toMatchObject({ title: 'Lithgow Mercury: “Funeral Notice”, 1919-04-12', type: 'journalism', year: 1919, url: 'https://nla.gov.au/nla.news-article9' });
    expect(r.space.sources[0].note).toMatch(/Found with the Trove newspapers search, 2026-12-18/);
    expect(keepHit(r.space, 't', article, 'source', { now: NOW, newId }).ok).toBe(false);
  });

  it('adds a dated article to their river, with the article as its source, once', () => {
    const r = keepHit(tree(), 't', article, 'event', { now: NOW, newId });
    expect(r.space.events).toHaveLength(1);
    expect(r.space.events[0]).toMatchObject({ title: 'In the newspaper: Funeral Notice', place: 'Lithgow Mercury', peopleIds: ['t'], sourceIds: [r.space.sources[0].id] });
    expect(hitDate(article)!.precision).toBe('day');
    expect(keepHit(r.space, 't', article, 'event', { now: NOW, newId }).ok).toBe(false);
  });

  it('keeps a WikiTree profile as a lead, never as an event', () => {
    const profile = readWikiTree([{ matches: [{ Name: 'Hale-12', FirstName: 'Tom', LastNameAtBirth: 'Hale', BirthDate: '1880-00-00' }] }])[0];
    expect(keepHit(tree(), 't', profile, 'event', { now: NOW, newId }).ok).toBe(false);
    const r = keepHit(tree(), 't', profile, 'source', { now: NOW, newId });
    expect(r.space.sources[0]).toMatchObject({ type: 'reference_work', title: 'WikiTree profile: Tom Hale (Hale-12)' });
    expect(r.space.sources[0].note).toMatch(/a lead to check, not a record/);
  });
});
