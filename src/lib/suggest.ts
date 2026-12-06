// "Suggest a world event": turns a short form into the two data files a world event needs (the
// event and the source it cites) and a link that opens a GitHub issue with both filled in. A
// maintainer checks the source and turns it into a pull request, so world history still only
// changes through reviewed pull requests (data/README.md). Until there's a backend this is the
// way to contribute without knowing git. Nothing is sent from the app: the link just opens GitHub
// in the browser, where the person decides whether to post it.
//
// Pure, tested in suggest.test.ts.
import type { Field } from '../types';
import { parseDateText } from './dateInput';

export const REPO = 'OLA-AUS/infinity-timeline';

export const SOURCE_TYPES = [
  { type: 'book', label: 'Book' },
  { type: 'peer_reviewed', label: 'Peer-reviewed paper' },
  { type: 'primary_document', label: 'Original document or archive record' },
  { type: 'reference_work', label: 'Encyclopedia or reference' },
  { type: 'journalism', label: 'News report' },
  { type: 'preprint', label: 'Preprint' },
  { type: 'op_ed', label: 'Opinion piece' },
  { type: 'social_post', label: 'Social media post' },
] as const;
export type SuggestSourceType = (typeof SOURCE_TYPES)[number]['type'];

export interface SuggestInput {
  title: string;
  when: string; // typed date, e.g. "6 June 1944", "around 1920", "1840s"
  summary: string;
  field: Field;
  sourceTitle: string;
  sourceType: SuggestSourceType;
  sourceUrl?: string;
  sourceYear?: string;
  sourceAuthor?: string;
  why?: string; // anything the reviewer should know
}

export interface Suggestion {
  errors: string[];
  eventId: string;
  sourceId: string;
  eventFile: string;
  sourceFile: string;
  event: object;
  source: object;
  issueUrl: string;
}

/** "Opening of the Sydney Harbour Bridge" → "opening_of_the_sydney_harbour_bridge" (fits the id rule). */
export function idFrom(text: string): string {
  const s = text
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 60)
    .replace(/_+$/, '');
  return /^[a-z]/.test(s) ? s : `e_${s || 'event'}`;
}

export function buildSuggestion(input: SuggestInput): Suggestion {
  const errors: string[] = [];
  const title = input.title.trim();
  const summary = input.summary.trim();
  const sourceTitle = input.sourceTitle.trim();
  const url = input.sourceUrl?.trim() ?? '';
  const year = input.sourceYear?.trim() ?? '';
  if (!title) errors.push('Give the event a name.');
  if (!summary) errors.push('Say in a sentence or two what happened.');
  if (!sourceTitle) errors.push('Every world event needs a source: name the book, paper or record.');
  if (url && !/^https?:\/\/\S+$/i.test(url)) errors.push('The source link should start with http:// or https://.');
  if (year && !/^-?\d{1,4}$/.test(year)) errors.push('The source year should be a year, like 1998.');

  const eventId = idFrom(title);
  const sourceId = `src_${idFrom(sourceTitle).slice(0, 50)}`;
  const date = parseDateText(input.when, 'documented', [sourceId]);
  if (!input.when.trim()) errors.push('Say when it happened.');
  else if (!date) errors.push(`Couldn't read the date “${input.when.trim()}”. Try “6 June 1944”, “1840s” or “around 1920”.`);

  const event = {
    $schema: '../schema/event.schema.json',
    id: eventId,
    title,
    summary,
    field: input.field,
    ...(date ? { date } : {}),
    topicIds: [],
  };
  const source = {
    $schema: '../schema/source.schema.json',
    id: sourceId,
    title: sourceTitle,
    type: input.sourceType,
    publishedAt: year ? Number(year) : 0,
    authorIds: [],
    funderIds: [],
    ...(url ? { url } : {}),
  };
  const eventFile = `data/events/${eventId}.json`;
  const sourceFile = `data/sources/${sourceId}.json`;

  const body = [
    `**Suggested world event:** ${title}`,
    '',
    summary,
    '',
    `**Source:** ${sourceTitle}${input.sourceAuthor?.trim() ? ` — ${input.sourceAuthor.trim()}` : ''}${year ? ` (${year})` : ''}${url ? `\n${url}` : ''}`,
    ...(input.why?.trim() ? ['', `**Notes for the reviewer:** ${input.why.trim()}`] : []),
    ...(year ? [] : ['', '_The source has no year yet: please add `publishedAt`._']),
    ...(input.sourceAuthor?.trim() ? ['', `_Author to add as an entity: ${input.sourceAuthor.trim()} (and their institution and funders, if known)._`] : []),
    '',
    `\`${eventFile}\``,
    '```json',
    JSON.stringify(event, null, 2),
    '```',
    '',
    `\`${sourceFile}\``,
    '```json',
    JSON.stringify(source, null, 2),
    '```',
    '',
    '_Made with “Suggest a world event” on the site. A maintainer checks the source, then opens a pull request._',
  ].join('\n');
  const q = new URLSearchParams({ title: `Event suggestion: ${title || '(untitled)'}`, body, labels: 'event-suggestion' });
  return { errors, eventId, sourceId, eventFile, sourceFile, event, source, issueUrl: `https://github.com/${REPO}/issues/new?${q.toString()}` };
}

/**
 * Pre-fill "Suggest a world event" from an event in a family space (a shipwreck, a school
 * opening, a flood that the family records): its words, date and first source. Living people's
 * names are replaced with "a family member", and nothing is sent: the person still sees and
 * edits everything before choosing to post it.
 */
export function suggestionFromFamily(
  ev: { title: string; summary: string; place?: string; date: import('../types').FuzzyDate; sourceIds: string[]; peopleIds: string[] },
  people: { id: string; name: string; living?: boolean }[],
  sources: { id: string; title: string; type: string; year?: number; url?: string }[],
  dateText: string,
): Partial<SuggestInput> {
  let title = ev.title;
  let summary = [ev.summary, ev.place && `Place: ${ev.place}.`].filter(Boolean).join(' ');
  for (const p of people) {
    if (!p.living || !p.name.trim()) continue;
    const re = new RegExp(p.name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi');
    title = title.replace(re, 'a family member');
    summary = summary.replace(re, 'a family member');
  }
  const src = sources.find((s) => ev.sourceIds.includes(s.id));
  const type = SOURCE_TYPES.some((t) => t.type === src?.type) ? (src!.type as SuggestSourceType) : 'book';
  return {
    title,
    when: dateText,
    summary,
    field: 'culture',
    ...(src ? { sourceTitle: src.title, sourceType: type, ...(src.year ? { sourceYear: String(src.year) } : {}), ...(src.url ? { sourceUrl: src.url } : {}) } : {}),
    why: 'From a family history. Please check the source; it may be a family record rather than a published one.',
  };
}
