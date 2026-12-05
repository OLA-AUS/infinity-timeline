import { describe, expect, it } from 'vitest';
import { bundleFolder, claimantId, convertBundles, evidenceDirection, mergeBundleVersions, repairBundleText, toFuzzyDate } from './research.mjs';
import { checkEvent, checkSource, checkTopic, checkGroup, checkLandmarks } from './validate.mjs';

// A tiny made-up bundle in the research-prompt format (not real data).
const bundle = (over = {}) => ({
  bundle: 'test-bundle',
  researchedAt: '2026-11-29',
  sources: [
    { id: 'src_a', title: 'A book', type: 'book', authors: ['Ann Author'], publisher: 'Press', publishedAt: 1999, url: 'https://example.org/a', doi: null, funders: [], notes: 'n' },
    { id: 'src_b', title: 'An undated page', type: 'reference_work', authors: [], publishedAt: null, url: 'https://example.org/b' },
  ],
  events: [
    { id: 'ev_decree', title: 'A decree', summary: 's', field: 'politics', kind: 'law', date: { earliest: '1290-07-18', latest: '1290-07-18', precision: 'day' }, end: { earliest: '1290-11-01', latest: '1290-11-01', precision: 'day' }, place: 'Somewhere', dateNote: 'note', sources: ['src_a'], tags: ['x'] },
    { id: 'ev_city', title: 'A city', summary: 's', field: 'politics', kind: 'other', date: { earliest: '1290', latest: '1290', precision: 'year' }, end: null, sources: ['src_b'], tags: ['geo:51.5,-0.1'] },
    { id: 'ev_bce', title: 'Old', summary: 's', field: 'politics', kind: 'other', date: { earliest: '-0139', latest: '-0139', precision: 'year' }, sources: ['src_b'] },
  ],
  links: [{ from: 'ev_city', to: 'ev_decree', type: 'part_of', note: 'same decree', sources: ['src_a'] }],
  groups: [{ id: 'grp', title: 'Group', description: 'd', eventIds: ['ev_decree', 'ev_city'] }],
  topics: [{ id: 'topic_t', title: 'T', question: 'Q?', eventIds: ['ev_decree'], summary: 'S' }],
  claims: [
    { id: 'claim_1', topicId: 'topic_t', parentClaimId: null, stance: null, text: 'It was so.', claimant: { name: 'Some Group', kind: 'group', description: 'd', source: 'src_a' }, madeAt: 2001, steelman: 'st', falsifiableBy: 'f', evidence: [{ sourceId: 'src_a', direction: 'for', relevance: 0.8, locator: 'p. 3', note: 'shows it' }, { sourceId: 'src_missing', direction: 'against', relevance: 0.5, note: 'x' }] },
  ],
  ...over,
});

describe('research bundles → data files', () => {
  it('reads bundle dates as ranges', () => {
    const day = toFuzzyDate({ earliest: '1290-07-18', latest: '1290-07-18', precision: 'day' }, []);
    expect(Math.floor(day.earliest)).toBe(1290);
    expect(day.latest - day.earliest).toBeCloseTo(1 / 365, 5);
    const years = toFuzzyDate({ earliest: '1423', latest: '1424', precision: 'year' }, []);
    expect([years.earliest, years.latest]).toEqual([1423, 1425]);
    const bce = toFuzzyDate({ earliest: '-0139', latest: '-0139', precision: 'year' }, []);
    expect([bce.earliest, bce.latest]).toEqual([-139, -138]);
    expect(toFuzzyDate({ earliest: 'sometime' }, [])).toBeNull();
  });

  it('writes files that pass the data checker', () => {
    const { files, problems } = convertBundles([bundle()]);
    const ev = files.get('data/events/research/test-bundle/ev_decree.json');
    expect(checkEvent(ev, 'ev_decree')).toEqual([]);
    expect(ev.end.earliest).toBeGreaterThan(ev.date.earliest);
    expect(ev.topicIds).toEqual(['topic_t']);
    expect(ev.place).toBe('Somewhere');
    expect(ev.provenance).toEqual({ importedFrom: 'research', bundle: 'test-bundle', researchedAt: '2026-11-29' });
    const city = files.get('data/events/research/test-bundle/ev_city.json');
    expect(city.links).toEqual([{ to: 'ev_decree', type: 'part_of', note: 'same decree', sources: ['src_a'] }]);
    expect(checkSource(files.get('data/sources/src_a.json'), 'src_a')).toEqual([]);
    expect(checkTopic(files.get('data/topics/topic_t.json'), 'topic_t')).toEqual([]);
    expect(checkGroup(files.get('data/groups/grp.json'), 'grp')).toEqual([]);
    expect(problems).toEqual(['Claim claim_1: evidence cites unknown source src_missing; left out.']);
  });

  it('keeps authors by name and dates undated pages by when they were accessed', () => {
    const { files } = convertBundles([bundle()]);
    expect(files.get('data/sources/src_a.json')).toMatchObject({ authorNames: ['Ann Author'], publisher: 'Press', publishedAt: 1999, authorIds: [] });
    const b = files.get('data/sources/src_b.json');
    expect(b.publishedAt).toBe(2026);
    expect(b.notes).toMatch(/Undated page/);
  });

  it('turns claims into a topic with named claimants and evidence', () => {
    const t = convertBundles([bundle()]).files.get('data/topics/topic_t.json');
    expect(t.claims[0].claimant).toEqual({ id: 'claimant_some_group', name: 'Some Group', kind: 'institution', description: 'd', source: 'src_a' });
    expect(t.claims[0].evidence).toEqual([{ id: 'claim_1_ev1', sourceId: 'src_a', direction: 'for', relevance: 0.8, note: 'shows it (p. 3)' }]);
    expect(claimantId('Anti-Defamation League')).toBe('claimant_anti_defamation_league');
  });
  it("keeps a claim's text and claimant when a delta sends only new evidence", () => {
    const o = { claims: [{ id: 'c', topicId: 't', text: 'old text', claimant: { name: 'A' }, evidence: [{ sourceId: 's1', locator: 'p. 1', note: 'old' }] }] };
    const n = { claims: [{ id: 'c', topicId: 't', evidence: [{ sourceId: 's2', locator: 'p. 2', note: 'new' }] }] };
    const c = mergeBundleVersions(o, n).bundle.claims[0];
    expect(c).toMatchObject({ text: 'old text', claimant: { name: 'A' } });
    expect(c.evidence.map((x) => x.note)).toEqual(['new', 'old']);
  });
  it('keeps the earlier open questions when the newer bundle is a delta', () => {
    const o = { openQuestions: ['old gap'] };
    expect(mergeBundleVersions(o, { scope: 'Debates delta to v2', openQuestions: ['new gap'] }).bundle.openQuestions.slice(0, 2)).toEqual(['new gap', 'old gap']);
    expect(mergeBundleVersions(o, { scope: 'Revised v2', openQuestions: ['new gap'] }).bundle.openQuestions).toHaveLength(2);
  });
  it('keeps a relevance written in words at the front of the evidence note', () => {
    const b = bundle();
    b.claims[0].evidence[0].relevance = 'Randomised, but in adults.';
    const t = convertBundles([b]).files.get('data/topics/topic_t.json');
    expect(t.claims[0].evidence[0]).toMatchObject({ relevance: 0.5, note: 'Randomised, but in adults: shows it (p. 3)' });
  });

  it('merges groups and links across bundles', () => {
    const second = { bundle: 'Test Bundle 2', researchedAt: '2026-11-29', sources: [], events: [{ id: 'ev_more', title: 'M', summary: 's', field: 'politics', date: { earliest: '1300', latest: '1300', precision: 'year' }, sources: ['src_a'] }], links: [{ from: 'ev_more', to: 'ev_decree', type: 'part_of', sources: ['src_a'] }], groups: [{ id: 'grp', title: 'Group', eventIds: ['ev_more'] }] };
    const { files } = convertBundles([bundle(), second]);
    expect(files.get('data/groups/grp.json').eventIds).toEqual(['ev_decree', 'ev_city', 'ev_more']);
    expect(files.get('data/events/research/test-bundle-2/ev_more.json').links[0].to).toBe('ev_decree');
    expect(bundleFolder('Test Bundle 2')).toBe('test-bundle-2');
  });
});

describe('evidence direction', () => {
  it('files "opposes" and its variants as against, everything else as for', () => {
    for (const d of ['against', 'opposes', 'Opposes', ' contradicts ', 'refutes']) expect(evidenceDirection(d)).toBe('against');
    for (const d of ['for', 'supports', 'refines', 'mixed', undefined, '']) expect(evidenceDirection(d)).toBe('for');
  });
});

describe('the same event recorded twice', () => {
  const bundle = {
    bundle: 'b', researchedAt: '2026-11-29',
    sources: [{ id: 'src_a', title: 'A', type: 'book' }, { id: 'src_d', title: 'Dataset', type: 'dataset' }],
    events: [
      { id: 'cologne', title: 'Cologne expels its Jews', summary: '', field: 'politics', date: { earliest: '1424', latest: '1424', precision: 'year' }, sources: ['src_a'] },
      { id: 'ajk_cologne', title: 'Jews expelled from Cologne (1424)', summary: '', field: 'politics', date: { earliest: '1424', latest: '1424', precision: 'year' }, sources: ['src_d'] },
    ],
    links: [],
    groups: [{ id: 'g', title: 'G', eventIds: ['cologne', 'ajk_cologne'] }],
  };
  it('keeps both files, marks the duplicate and counts the event once', () => {
    const { files } = convertBundles([bundle], { sameEvents: [{ duplicate: 'ajk_cologne', sameAs: 'cologne', note: 'the dataset row.' }] });
    const dup = files.get('data/events/research/b/ajk_cologne.json');
    const main = files.get('data/events/research/b/cologne.json');
    expect(dup.sameAs).toBe('cologne');
    expect(main.date.sources).toEqual(['src_a', 'src_d']);
    expect(main.dateNote).toBe('Also recorded as ajk_cologne: the dataset row.');
    expect(files.get('data/groups/g.json').eventIds).toEqual(['cologne']);
  });
  it('ignores a pair whose events are not both there', () => {
    const { problems } = convertBundles([bundle], { sameEvents: [{ duplicate: 'nope', sameAs: 'cologne' }, { duplicate: 'other', sameAs: 'bundles' }] });
    expect(problems.some((p) => p.includes('nope'))).toBe(true);
    expect(problems.some((p) => p.includes('other'))).toBe(false); // neither is here: nothing to say
  });
});

describe('repairing a pasted bundle', () => {
  it('removes pasted citation links, trims keys and fixes look-alike link characters', () => {
    const broken = '{"events":[{"id":"a","summary":"Text [cbc](https://cbc.ca/x?c=1) more."," [cbc](https://cbc.ca/x)  [w](https://en.wikipedia.org/wiki/A) field":"technology"}, [n](https://n.com/y)\n{"id":"b"}],"sources":[{"url":"https∶//www·site.org/page"}]}';
    const { bundles, fixes } = repairBundleText(broken);
    const b = JSON.parse(bundles[0].replace('}\n{', '},\n{'));
    expect(b.events[0]).toEqual({ id: 'a', summary: 'Text more.', field: 'technology' });
    expect(b.sources[0].url).toBe('https://www.site.org/page');
    expect(fixes.join(' ')).toMatch(/4 pasted citation/);
  });
  it('drops notes after a bare bundle (no ```json block)', () => {
    const { bundles, fixes } = repairBundleText('{\n"bundle": "b",\n"note": "a } inside a string",\n"events": [{"id": "e"}]\n}\n\nCould not finish in part 1: Sony pages; {braces} too.');
    expect(JSON.parse(bundles[0])).toEqual({ bundle: 'b', note: 'a } inside a string', events: [{ id: 'e' }] });
    expect(fixes).toContain('skipped the notes after the bundle');
  });

  it('removes escaped footnote markers pasted from a Markdown export', () => {
    const { bundles, fixes } = repairBundleText('{"bundle":"b","place":"Online\\[5\\]\\[11\\] (US)","events":[{"id":"e"},\\[7\\]\n{"id":"f"}]}');
    const b = JSON.parse(bundles[0]);
    expect(b.place).toBe('Online (US)');
    expect(b.events.map((e) => e.id)).toEqual(['e', 'f']);
    expect(fixes).toContain('removed 3 footnote marker(s)');
  });
  it('finds every ```json block in a markdown file', () => {
    const { bundles } = repairBundleText('# Title\n```json\n{"bundle":"a"}\n```\ntext\n```json\n{"bundle":"b"}\n```');
    expect(bundles.map((t) => JSON.parse(t).bundle)).toEqual(['a', 'b']);
  });
});

describe('merging a revised bundle with the earlier version', () => {
  const ev = (id, date, sources, extra = {}) => ({ id, title: id, summary: '', field: 'politics', date, sources, ...extra });
  const older = {
    bundle: 'b',
    sources: [{ id: 'src_a', title: 'A', url: 'https://a.org' }, { id: 'src_old', title: 'Old', url: 'https://old.org' }],
    events: [
      ev('kept', { earliest: '1971-09', latest: '1971-11', precision: 'month' }, ['src_a'], { wikidata: 'Q1' }),
      ev('moved', { earliest: '1922-06', latest: '1922-07', precision: 'month' }, ['src_a']),
      ev('dropped', { earliest: '1949', latest: '1949', precision: 'year' }, ['src_old']),
    ],
    claims: [{ id: 'c1', evidence: [{ sourceId: 'src_old', note: 'old point' }] }],
    topics: [{ id: 't', eventIds: ['dropped'] }],
    groups: [{ id: 'g', eventIds: ['dropped'] }],
    links: [{ from: 'kept', to: 'dropped', type: 'led_to' }],
  };
  const newer = {
    bundle: 'b',
    sources: [{ id: 'src_a', title: 'A', url: null }, { id: 'src_new', title: 'New', url: 'https://new.org' }],
    events: [
      ev('kept', { earliest: '1971-01-01', latest: '1971-12-31', precision: 'year' }, ['src_new']),
      ev('moved', { earliest: '1922-07-01', latest: '1922-07-01', precision: 'day' }, ['src_new']),
    ],
    claims: [{ id: 'c1', evidence: [{ sourceId: 'src_new', note: 'new point' }] }],
    topics: [{ id: 't', eventIds: [] }],
    groups: [{ id: 'g', eventIds: ['kept'] }],
    links: [],
    openQuestions: [],
  };
  const { bundle } = mergeBundleVersions(older, newer);
  const e = Object.fromEntries(bundle.events.map((x) => [x.id, x]));
  it('restores what the newer version dropped and keeps earlier source records without URLs', () => {
    expect(Object.keys(e).sort()).toEqual(['dropped', 'kept', 'moved']);
    expect(bundle.sources.find((s) => s.id === 'src_a').url).toBe('https://a.org');
    expect(bundle.sources.map((s) => s.id)).toContain('src_old');
    expect(bundle.links).toHaveLength(1);
    expect(bundle.groups[0].eventIds).toEqual(['kept', 'dropped']);
    expect(bundle.topics[0].eventIds).toEqual(['dropped']);
  });
  it('keeps both versions\' sources and evidence, and the Wikidata id', () => {
    expect(e.kept.sources).toEqual(['src_new', 'src_a']);
    expect(e.kept.wikidata).toBe('Q1');
    expect(bundle.claims[0].evidence.map((x) => x.note)).toEqual(['new point', 'old point']);
  });
  it('keeps the earlier date when the newer one is only vaguer, otherwise notes it', () => {
    expect(e.kept.date).toEqual({ earliest: '1971-09', latest: '1971-11', precision: 'month' });
    expect(e.moved.date.precision).toBe('day');
    expect(e.moved.dateNote).toMatch(/earlier version gave 1922-06 to 1922-07/);
  });
  it('keeps the earlier text and date for events marked "Carried over from v1."', () => {
    const o = { events: [ev('e', { earliest: '1999', latest: '1999', precision: 'year' }, ['src_a'], { summary: 'checked', dateNote: 'From the box.' })] };
    const n = { events: [ev('e', { earliest: '2000', latest: '2000', precision: 'year' }, ['src_b'], { summary: 'rewritten', dateNote: 'Carried over from v1.' })] };
    const { bundle: m } = mergeBundleVersions(o, n);
    expect(m.events[0]).toMatchObject({ summary: 'checked', dateNote: 'From the box.', sources: ['src_b', 'src_a'] });
    expect(m.events[0].date.earliest).toBe('1999');
  });
  it('uses the earlier evidence for items that only point back to it ("v1 locator"), and drops ones it never had', () => {
    const o = { claims: [{ id: 'c', evidence: [{ sourceId: 'src_a', locator: 'p. 4', note: 'real' }] }] };
    const n = { claims: [{ id: 'c', evidence: [{ sourceId: 'src_a', locator: 'v1 locator', note: 'copy (v1)' }, { sourceId: 'src_b', locator: 'v1 locator', note: 'only here' }] }] };
    const { bundle: m, notes } = mergeBundleVersions(o, n);
    expect(m.claims[0].evidence.map((x) => x.note)).toEqual(['real']);
    expect(notes.join(' ')).toMatch(/left out 1 item.*src_b/);
  });
  it('treats "existing 4b source" like "v1 locator", in new claims too', () => {
    const o = { claims: [{ id: 'c', evidence: [{ sourceId: 'src_a', locator: 'p. 4', note: 'real' }] }] };
    const n = { claims: [
      { id: 'c', evidence: [{ sourceId: 'src_a', locator: 'existing 4b source', note: 'see v2' }, { sourceId: 'src_c', locator: 'p. 9', note: 'new' }] },
      { id: 'd', evidence: [{ sourceId: 'src_a', locator: 'existing 4b source', note: 'see v2' }, { sourceId: 'src_c', locator: 'abstract', note: 'opened' }] },
    ] };
    const { bundle: m, notes } = mergeBundleVersions(o, n);
    expect(m.claims.find((c) => c.id === 'c').evidence.map((x) => x.note)).toEqual(['new', 'real']);
    expect(m.claims.find((c) => c.id === 'd').evidence.map((x) => x.note)).toEqual(['opened']);
    expect(notes.join(' ')).toMatch(/d: left out 1 item.*src_a/);
    expect(notes.join(' ')).toMatch(/c: used the earlier evidence for 1 item/);
    expect(notes.join(' ')).not.toMatch(/d: used the earlier/);
  });
});
  it('skips notes written before a bundle that has no json block', () => {
    const { bundles, fixes } = repairBundleText('NOTES\n- one\n\n{"bundle":"b","events":[]}');
    expect(JSON.parse(bundles[0]).bundle).toBe('b');
    expect(fixes).toContain('skipped the notes before the bundle');
  });

describe('the landmark list (data/landmarks.json)', () => {
  const known = new Set(['Q362', 'Q361']);
  it('accepts Q-ids we have an event for', () => {
    expect(checkLandmarks({ landmarks: [{ qid: 'Q362', title: 'World War II' }, { qid: 'Q361', title: 'World War I' }] }, known)).toEqual([]);
  });
  it('rejects bad, repeated or unknown Q-ids and stray fields', () => {
    const errs = checkLandmarks({ landmarks: [{ qid: 'Q362', title: 'World War II' }, { qid: 'Q362', title: 'again' }, { qid: 'X1', title: 'bad' }, { qid: 'Q5', title: 'missing', why: 'x' }] }, known);
    expect(errs.join(' | ')).toMatch(/listed twice/);
    expect(errs.join(' | ')).toMatch(/must look like Q12345/);
    expect(errs.join(' | ')).toMatch(/no event in data\/ has Q-id Q5/);
    expect(errs.join(' | ')).toMatch(/unknown field "why"/);
    expect(checkLandmarks({}, known)).toEqual(['must have a "landmarks" list']);
  });
});
