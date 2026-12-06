import { describe, expect, it } from 'vitest';
import { AI_CLAIMANT, applyFinding, dateWords, parseResearchReply, recordSearches, researchPrompt } from './familyResearch';
import { fd, testTree } from './familyTestTree';
import { suggestionFromFamily } from './suggest';

let n = 0;
const deps = { now: '2026-12-06T00:00:00.000Z', newId: (p: string) => `${p}_${++n}`, resolveWorld: (t: string) => (t === 'World War I' ? { id: 'lm_ww1', title: 'World War I' } : null) };

describe('dateWords', () => {
  it('writes dates that read back', () => {
    expect(dateWords(fd(1838))).toBe('1838');
    expect(dateWords(fd(1836, 1840))).toBe('about 1838');
    expect(dateWords(fd(1820, 1840))).toBe('between 1820 and 1840');
  });
});

describe('recordSearches', () => {
  it('searches Trove and FamilySearch by name, and shows war records only for the right years', () => {
    const s = testTree();
    const tom = s.people.find((p) => p.id === 'tom')!;
    const r = recordSearches(tom, tom.born, tom.died, ['Adelaide']);
    expect(r.find((x) => x.id === 'trove')!.url).toContain('keyword=%22Tom%20Example%22');
    expect(r.find((x) => x.id === 'familysearch')!.url).toContain('q.givenName=Tom&q.surname=Example&q.birthLikeDate.from=1894');
    expect(r.find((x) => x.id === 'aif')!.relevant).toBe(true);
    const w = s.people[0];
    expect(recordSearches(w, w.born, w.died, ['Kent, England']).find((x) => x.id === 'aif')!.relevant).toBe(false);
  });
});

describe('researchPrompt', () => {
  it('says what we know and what is missing, and never covers the living', () => {
    const s = testTree();
    const p = researchPrompt(s, 'william', 2026)!;
    expect(p).toContain('William Example');
    expect(p).toContain('Their parents');
    expect(p).toContain('```json');
    expect(researchPrompt(s, 'ann', 2026)).toBeNull();
  });
});

describe('parseResearchReply and applyFinding', () => {
  const reply = `Here is what I found.
\`\`\`json
{ "person": "William Example", "findings": [
  { "kind": "date", "event": "birth", "date": "12 MAR 1799", "place": "Kent", "confidence": "high", "sources": [{ "title": "Baptism register", "url": "https://example.org/b", "type": "primary_document" }] },
  { "kind": "date", "event": "death", "date": "1870", "sources": [{ "title": "Death index", "url": "https://example.org/d" }] },
  { "kind": "event", "title": "Ticket of leave granted", "date": "1828", "sources": [{ "title": "Ticket of leave butts" }] },
  { "kind": "world_link", "eventTitle": "Arrival of William Example", "worldEvent": "World War I", "type": "part_of" },
  { "kind": "event", "title": "No source", "date": "1830", "sources": [] },
] }
\`\`\``;
  const items = parseResearchReply(reply);

  it('reads findings, forgiving trailing commas', () => {
    expect(items.map((i) => i.finding.kind)).toEqual(['date', 'date', 'event', 'world_link', 'event']);
    expect(items[4].problem).toContain('No source');
    expect(() => parseResearchReply('no json here')).toThrow('JSON');
  });

  it('turns a different date into a proposal, never an overwrite', () => {
    const s = testTree();
    const r = applyFinding(s, 'william', items[0], deps);
    expect(r.ok).toBe(true);
    const prop = r.space.proposals[0];
    expect(prop).toMatchObject({ eventId: 'e_wb', claimantId: '', claimantName: AI_CLAIMANT });
    expect(prop.evidence[0].direction).toBe('for');
    expect(r.space.events.find((e) => e.id === 'e_wb')!.date).toEqual(s.events.find((e) => e.id === 'e_wb')!.date);
  });

  it('adds an agreeing record as a source', () => {
    const r = applyFinding(testTree(), 'william', items[1], deps);
    expect(r.message).toContain('dates agree');
    expect(r.space.events.find((e) => e.id === 'e_wd')!.sourceIds).toHaveLength(1);
  });

  it('adds new events with their sources, and links to world events', () => {
    const a = applyFinding(testTree(), 'william', items[2], deps);
    expect(a.space.events.some((e) => e.title === 'Ticket of leave granted' && e.sourceIds.length === 1)).toBe(true);
    const b = applyFinding(testTree(), 'william', items[3], deps);
    expect(b.space.links[0]).toMatchObject({ from: 'e_arr', to: 'lm_ww1', toWorld: true, type: 'part_of' });
    expect(applyFinding(testTree(), 'william', items[4], deps).ok).toBe(false);
  });
});

describe('suggestionFromFamily', () => {
  it('pre-fills a world-event suggestion without living people’s names', () => {
    const s = testTree();
    const ev = { ...s.events[0], title: 'Ann Example opens the Example School', summary: 'Ann Example was the first teacher.' };
    const g = suggestionFromFamily(ev, s.people, [], '1800');
    expect(g.title).toBe('a family member opens the Example School');
    expect(g.summary).toContain('a family member was the first teacher');
    expect(g.when).toBe('1800');
  });
});

describe('dateWords reads back', () => {
  it('as the same span', async () => {
    const { parseDateText } = await import('./dateInput');
    for (const d of [fd(1838), fd(1836, 1840), fd(1820, 1840), fd(1916.55, 1916.553, 'day'), fd(1916.5, 1916.58, 'month')]) {
      const back = parseDateText(dateWords(d));
      expect(back, dateWords(d)).not.toBeNull();
      expect(Math.abs(back!.best - d.best)).toBeLessThan(1.5);
    }
  });
});
