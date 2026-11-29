import { describe, expect, it } from 'vitest';
import { buildSuggestion, idFrom, type SuggestInput } from './suggest';
// The data checker is plain JavaScript (scripts/), so it has no types.
// @ts-expect-error no declaration file
import { checkEvent, checkSource } from '../../scripts/lib/validate.mjs';

const base: SuggestInput = {
  title: 'Opening of the Sydney Harbour Bridge',
  when: '19 March 1932',
  summary: 'The bridge opened to traffic.',
  field: 'technology',
  sourceTitle: 'A history of the bridge',
  sourceType: 'book',
  sourceYear: '1982',
  sourceUrl: 'https://example.org/book',
};

describe('suggest a world event', () => {
  it('makes ids that fit the data rules', () => {
    expect(idFrom('Opening of the Sydney Harbour Bridge')).toBe('opening_of_the_sydney_harbour_bridge');
    expect(idFrom('1066: Hastings')).toBe('e_1066_hastings');
    expect(idFrom('École Polytechnique')).toBe('ecole_polytechnique');
  });

  it('builds a valid event file that cites its source', () => {
    const s = buildSuggestion(base);
    expect(s.errors).toEqual([]);
    expect(checkEvent(s.event, s.eventId)).toEqual([]);
    expect(checkSource(s.source, s.sourceId)).toEqual([]);
    expect(checkSource(buildSuggestion({ ...base, sourceYear: '' }).source, s.sourceId)).toEqual([]);
    expect((s.event as { date: { sources: string[] } }).date.sources).toEqual([s.sourceId]);
    expect(s.eventFile).toBe('data/events/opening_of_the_sydney_harbour_bridge.json');
    expect(s.sourceFile.startsWith('data/sources/src_')).toBe(true);
  });

  it('opens a GitHub issue with both files in it', () => {
    const s = buildSuggestion(base);
    const u = new URL(s.issueUrl);
    expect(u.pathname).toBe('/OLA-AUS/infinity-timeline/issues/new');
    expect(u.searchParams.get('title')).toBe('Event suggestion: Opening of the Sydney Harbour Bridge');
    const body = u.searchParams.get('body')!;
    expect(body).toContain(s.eventFile);
    expect(body).toContain(s.sourceFile);
    expect(body).toContain('https://example.org/book');
  });

  it('needs a name, a date it can read, a summary and a source', () => {
    const s = buildSuggestion({ ...base, title: ' ', when: 'sometime-ish', summary: '', sourceTitle: '' });
    expect(s.errors.join(' ')).toMatch(/name/);
    expect(s.errors.join(' ')).toMatch(/Couldn't read the date/);
    expect(s.errors.join(' ')).toMatch(/what happened/);
    expect(s.errors.join(' ')).toMatch(/needs a source/);
  });

  it('checks the link and year', () => {
    expect(buildSuggestion({ ...base, sourceUrl: 'example.org' }).errors.join()).toMatch(/http/);
    expect(buildSuggestion({ ...base, sourceYear: 'last year' }).errors.join()).toMatch(/year/);
  });
});
