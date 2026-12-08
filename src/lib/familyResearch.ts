// Family tools, part 4: research help for one person.
//
//   • recordSearches: places to look for them (Trove newspapers, FamilySearch, war records, birth,
//     death and marriage indexes…). Where the site accepts a search in its address the link
//     searches straight away; otherwise it opens the site's search page and the app copies the
//     name for pasting. Nothing is sent until the person taps a link.
//   • researchPrompt: instructions to paste into an AI chat (e.g. Claude with web search) to look
//     for records about a person who has died: what we know, what's missing, and the exact
//     reply format. Never offered for living people.
//   • missingDates + missingDatesPrompt + parseMissingReply: the same for the whole tree at once,
//     for births and deaths only — everyone who has died but has no birth or death date, in parts
//     of MISSING_BATCH people, with one reply listing findings per person. Living people are never
//     in it: their dates are for the family to fill in, on the device.
//   • parseResearchReply: reads that reply back as findings to review one by one. Accepting a
//     finding never overwrites what's there: a different date becomes a dated proposal with its
//     evidence (the same rules as any date dispute), and a new fact becomes an event with its
//     sources.
//
// Pure, tested in familyResearch.test.ts.
import type { FuzzyDate, LinkType, SourceType } from '../types';
import { LINK_TYPES } from '../types';
import { formatDate, yearToYmd } from './dates';
import { parseDateText } from './dateInput';
import { lifeDates, researchTodo } from './familyChecks';
import { livingStatus } from './familyLiving';
import { SOURCE_TYPES, type FamilyEventKind, type PersonalPerson, type PersonalSpace } from './personal';

const live = <T extends { archived?: boolean }>(xs: T[]) => xs.filter((x) => !x.archived);

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** A date as words a person (or parseDateText) can read back: "12 March 1838", "about 1840". */
export function dateWords(d: FuzzyDate): string {
  const span = d.latest - d.earliest;
  if (d.precision === 'day' || d.precision === 'month') {
    const { y, m, d: day } = yearToYmd(d.best + 1e-7);
    const mon = MONTHS[m - 1];
    return d.precision === 'day' ? `${day} ${mon} ${y}` : `${mon} ${y}`;
  }
  if (span <= 1.01) return String(Math.floor(d.best));
  if (span <= 5) return `about ${Math.round(d.best)}`;
  return `between ${Math.floor(d.earliest)} and ${Math.floor(d.latest)}`;
}

const given = (name: string) => name.trim().split(/\s+/).slice(0, -1).join(' ');
const surname = (name: string) => name.trim().split(/\s+/).slice(-1)[0] ?? '';

// ---- Where to look ----------------------------------------------------------------------------

export interface RecordSearch {
  id: string;
  label: string;
  /** What the site holds, in a few words. */
  what: string;
  url: string;
  /** True when the link doesn't carry the name: the app copies it for pasting. */
  copyName?: boolean;
  /** Only worth showing when the person's life fits (e.g. war records for the right years). */
  relevant: boolean;
}

export function recordSearches(p: PersonalPerson, born?: FuzzyDate, died?: FuzzyDate, places: string[] = []): RecordSearch[] {
  const q = encodeURIComponent;
  const g = given(p.name);
  const s = surname(p.name);
  const by = born ? Math.floor(born.earliest) : undefined;
  const dy = died ? Math.ceil(died.latest) : by !== undefined ? by + 90 : undefined;
  const alive = (a: number, b: number) => by === undefined || (by <= b - 16 && (dy === undefined || dy >= a));
  const placeText = places.join(' ').toLowerCase();
  const inAustralia = !places.length || /australia|new south wales|nsw|victoria|queensland|tasmania|van diemen|sydney|melbourne|brisbane|adelaide|perth|hobart|darwin|canberra/.test(placeText);
  const inBritain = /england|scotland|wales|ireland|london|kent|lancashire|yorkshire|devon|cornwall|dublin|glasgow|edinburgh/.test(placeText);
  const fsDates = by !== undefined ? `&q.birthLikeDate.from=${by - 2}&q.birthLikeDate.to=${by + 2}` : '';
  return [
    { id: 'trove', label: 'Trove newspapers', what: 'Australian newspapers: notices, inquests, court cases, shipping', url: `https://trove.nla.gov.au/search/category/newspapers?keyword=${q(`"${p.name}"`)}`, relevant: inAustralia },
    { id: 'familysearch', label: 'FamilySearch', what: 'Free historical records worldwide: baptisms, marriages, burials, censuses', url: `https://www.familysearch.org/search/record/results?q.givenName=${q(g)}&q.surname=${q(s)}${fsDates}`, relevant: true },
    { id: 'nsw-bdm', label: 'NSW births, deaths & marriages', what: 'NSW historical index (births over 100 years, marriages over 50, deaths over 30 years ago)', url: 'https://familyhistory.bdm.nsw.gov.au/', copyName: true, relevant: inAustralia },
    { id: 'ryerson', label: 'Ryerson Index', what: 'Australian death and funeral notices', url: 'https://www.ryersonindex.net/', copyName: true, relevant: inAustralia && (dy === undefined || dy >= 1840) },
    { id: 'awm', label: 'Australian War Memorial: people', what: 'Rolls of honour, embarkation rolls, honours and awards', url: 'https://www.awm.gov.au/advanced-search/people', copyName: true, relevant: inAustralia && (alive(1885, 1902) || alive(1914, 1918) || alive(1939, 1945) || alive(1950, 1953) || alive(1962, 1975)) },
    { id: 'naa', label: 'National Archives of Australia', what: 'Service records (WW1 records are online), immigration and naturalisation files', url: 'https://recordsearch.naa.gov.au/', copyName: true, relevant: inAustralia && (dy === undefined || dy >= 1880) },
    { id: 'aif', label: 'UNSW AIF Project', what: 'Every WW1 Australian Imperial Force member: unit, enlistment, fate', url: 'https://www.aif.adfa.edu.au/search', copyName: true, relevant: inAustralia && alive(1914, 1918) },
    { id: 'dva', label: 'DVA nominal rolls', what: 'WW2, Korea and Vietnam service', url: 'https://nominal-rolls.dva.gov.au/', copyName: true, relevant: inAustralia && (alive(1939, 1945) || alive(1950, 1953) || alive(1962, 1975)) },
    { id: 'cwgc', label: 'Commonwealth War Graves', what: 'War dead of both world wars and where they are buried', url: 'https://www.cwgc.org/find-records/find-war-dead/', copyName: true, relevant: alive(1914, 1921) || alive(1939, 1947) },
    { id: 'freebmd', label: 'FreeBMD', what: 'England and Wales birth, marriage and death indexes from 1837', url: 'https://www.freebmd.org.uk/', copyName: true, relevant: inBritain && (dy === undefined || dy >= 1837) },
    { id: 'web', label: 'Web search', what: 'Everything else: family trees, local histories, cemetery listings', url: `https://www.google.com/search?q=${q(`"${p.name}"${by !== undefined ? ` ${by}` : ''}`)}`, relevant: true },
  ];
}

// ---- The research prompt -----------------------------------------------------------------------

export const AI_CLAIMANT = 'AI research';

/** The reply format the prompt asks for, and the parser reads. */
export interface ResearchReply {
  person: string;
  findings: Finding[];
}
export type Finding =
  | { kind: 'date'; event: FamilyEventKind | 'baptism' | 'burial'; date: string; place?: string; confidence?: string; sources: FoundSource[]; note?: string }
  | { kind: 'event'; title: string; date: string; place?: string; confidence?: string; sources: FoundSource[]; note?: string }
  | { kind: 'world_link'; eventTitle: string; worldEvent: string; type: LinkType; why?: string; sources?: FoundSource[] };
export interface FoundSource {
  title: string;
  url?: string;
  type?: SourceType;
  year?: number;
  quote?: string;
}

/** Instructions for an AI chat to research one person who has died, ending with the reply format. */
export function researchPrompt(space: PersonalSpace, personId: string, thisYear: number): string | null {
  const p = space.people.find((x) => x.id === personId);
  if (!p || p.living) return null;
  const people = live(space.people);
  const events = live(space.events);
  const name = (id: string) => people.find((x) => x.id === id)?.name ?? 'someone';
  const { born, died } = lifeDates(p, events);
  const mine = events.filter((e) => e.peopleIds.includes(p.id)).sort((a, b) => a.date.best - b.date.best);
  const parents = (p.parentIds ?? []).map(name);
  const children = people.filter((x) => x.parentIds?.includes(p.id));
  const partners = [...new Set(mine.filter((e) => e.kind === 'marriage' || e.kind === 'divorce').flatMap((e) => e.peopleIds).filter((id) => id !== p.id))];
  const sources = live(space.sources).filter((s) => mine.some((e) => e.sourceIds.includes(s.id) || e.date.sources.includes(s.id)));
  const todo = researchTodo(space, p.id, thisYear);
  // Never pass on anything about living relatives beyond the fact that they exist.
  const safe = (id: string) => (people.find((x) => x.id === id)?.living ? 'a living relative' : name(id));

  const lines = [
    `Please research the life of ${p.name}${born ? `, born ${dateWords(born)}` : ''}${died ? `, died ${dateWords(died)}` : ''}. They have died; this is family-history research.`,
    '',
    'What the family already has (from our own records; treat it as a starting point, not as proof):',
    p.note ? `- Notes: ${p.note.replace(/\n/g, '; ')}` : null,
    parents.length ? `- Parents: ${(p.parentIds ?? []).map(safe).join(' and ')}` : null,
    partners.length ? `- Partner(s): ${partners.map(safe).join(', ')}` : null,
    children.length ? `- Children: ${children.map((c) => (c.living ? 'a living relative' : `${c.name}${c.born ? ` (b. ${dateWords(c.born)})` : ''}`)).join(', ')}` : null,
    ...mine.map((e) => `- ${dateWords(e.date)}: ${e.title}${e.place ? ` (${e.place})` : ''}`),
    sources.length ? `- Sources we hold: ${sources.map((s) => s.title).join('; ')}` : null,
    '',
    todo.length ? 'What we are missing:' : null,
    ...todo.map((t) => `- ${t.text}${t.hint ? ` Look for ${t.hint}.` : ''}`),
    '',
    'How to research:',
    '1. Search the web, and where you can open them: Trove (Australian newspapers), FamilySearch, state birth, death and marriage indexes, the National Archives of Australia, the Australian War Memorial, the UNSW AIF Project, CWGC, convict and shipping records, FreeBMD and cemetery indexes.',
    '2. Only report something you found on a page you actually opened, with its address. Never guess or fill in a date, place or relationship. If two records disagree, report both.',
    '3. Say how sure you are that each record is about this person (high, medium or low) and why (matching parents, place, age, spouse).',
    '4. Do not include anything about people who may still be alive.',
    '5. Also say which well-known historical events their life was part of (a war, a battle, a ship voyage, a gold rush), if a record shows it.',
    '',
    'Reply with your findings in plain words first, then ONE JSON code block in exactly this shape (leave out anything you did not find):',
    '```json',
    JSON.stringify(
      {
        person: p.name,
        findings: [
          { kind: 'date', event: 'birth', date: '12 MAR 1838', place: 'Town, County, Country', confidence: 'high', sources: [{ title: 'Record title', url: 'https://…', type: 'primary_document', year: 1838, quote: 'short quote' }], note: 'why this is the same person' },
          { kind: 'event', title: 'Enlists in the 10th Battalion, AIF', date: '17 AUG 1914', place: 'Adelaide', confidence: 'medium', sources: [{ title: '…', url: 'https://…', type: 'primary_document' }] },
          { kind: 'world_link', eventTitle: 'Enlists in the 10th Battalion, AIF', worldEvent: 'World War I', type: 'part_of', why: '…' },
        ],
      },
      null,
      1,
    ),
    '```',
    `Dates: "12 MAR 1838", "MAR 1838", "1838", "ABT 1838", "BET 1835 AND 1840". Event kinds for dates: birth, baptism, marriage, divorce, death, burial, arrival. Source types: ${SOURCE_TYPES.join(', ')}. Link types: ${LINK_TYPES.join(', ')}.`,
  ];
  return lines.filter((l) => l !== null).join('\n');
}

// ---- Reading the reply back ---------------------------------------------------------------------

export interface ReviewItem {
  id: string;
  finding: Finding;
  /** For dates and events: the date read from the reply (null if it couldn't be read). */
  date?: FuzzyDate | null;
  /** One line describing it, for the review list. */
  summary: string;
  problem?: string;
}

const DATE_EVENTS = ['birth', 'baptism', 'marriage', 'divorce', 'death', 'burial', 'arrival'] as const;

/** Find the JSON in a pasted reply (a ```json block, or the first {...}), forgiving smart quotes. */
function extractJson(text: string): unknown {
  const block = /```(?:json)?\s*([\s\S]*?)```/i.exec(text)?.[1] ?? text.slice(text.indexOf('{'), text.lastIndexOf('}') + 1);
  const cleaned = block.replace(/[“”]/g, '"').replace(/[‘’]/g, "'").replace(/,\s*([}\]])/g, '$1');
  return JSON.parse(cleaned);
}

/** Parse a pasted AI reply into findings to review. Throws a plain-English Error if it can't be read. */
export function parseResearchReply(text: string): ReviewItem[] {
  let raw: unknown;
  try {
    raw = extractJson(text);
  } catch {
    throw new Error('Couldn’t find the JSON block in that reply. Paste the whole reply, including the part in ```json … ```.');
  }
  const findings = (raw as { findings?: unknown }).findings;
  if (!Array.isArray(findings)) throw new Error('The reply has no “findings” list.');
  return readFindings(findings, 'f');
}

/** Turn a reply's list of findings into items to review (anything unreadable is left out). */
function readFindings(findings: unknown[], idPrefix: string): ReviewItem[] {
  const cleanSources = (xs: unknown): FoundSource[] =>
    (Array.isArray(xs) ? xs : [])
      .filter((s): s is Record<string, unknown> => !!s && typeof s === 'object' && typeof (s as { title?: unknown }).title === 'string')
      .map((s) => ({
        title: String(s.title).slice(0, 300),
        ...(typeof s.url === 'string' && /^https?:\/\//.test(s.url) ? { url: s.url } : {}),
        type: SOURCE_TYPES.includes(s.type as SourceType) ? (s.type as SourceType) : 'primary_document',
        ...(typeof s.year === 'number' ? { year: s.year } : {}),
        ...(typeof s.quote === 'string' ? { quote: s.quote.slice(0, 500) } : {}),
      }));
  return findings.flatMap((f, i): ReviewItem[] => {
    if (!f || typeof f !== 'object') return [];
    const o = f as Record<string, unknown>;
    const sources = cleanSources(o.sources);
    const id = `${idPrefix}${i}`;
    if (o.kind === 'date' && DATE_EVENTS.includes(o.event as (typeof DATE_EVENTS)[number]) && typeof o.date === 'string') {
      const date = parseDateText(o.date.replace(/\bAND\b/i, 'and'), 'documented');
      const finding: Finding = { kind: 'date', event: o.event as (typeof DATE_EVENTS)[number], date: o.date, ...(typeof o.place === 'string' ? { place: o.place } : {}), ...(typeof o.confidence === 'string' ? { confidence: o.confidence } : {}), sources, ...(typeof o.note === 'string' ? { note: o.note } : {}) };
      return [{ id, finding, date, summary: `${o.event}: ${o.date}${o.place ? `, ${o.place}` : ''}`, ...(date ? {} : { problem: `Couldn’t read the date “${o.date}”.` }), ...(!sources.length ? { problem: 'No source given, so it can’t be added.' } : {}) }];
    }
    if (o.kind === 'event' && typeof o.title === 'string' && typeof o.date === 'string') {
      const date = parseDateText(o.date.replace(/\bAND\b/i, 'and'), 'documented');
      const finding: Finding = { kind: 'event', title: o.title.slice(0, 200), date: o.date, ...(typeof o.place === 'string' ? { place: o.place } : {}), ...(typeof o.confidence === 'string' ? { confidence: o.confidence } : {}), sources, ...(typeof o.note === 'string' ? { note: o.note } : {}) };
      return [{ id, finding, date, summary: `${o.title} (${o.date})`, ...(date ? {} : { problem: `Couldn’t read the date “${o.date}”.` }), ...(!sources.length ? { problem: 'No source given, so it can’t be added.' } : {}) }];
    }
    if (o.kind === 'world_link' && typeof o.eventTitle === 'string' && typeof o.worldEvent === 'string') {
      const type = LINK_TYPES.includes(o.type as LinkType) ? (o.type as LinkType) : 'part_of';
      const finding: Finding = { kind: 'world_link', eventTitle: o.eventTitle, worldEvent: o.worldEvent, type, ...(typeof o.why === 'string' ? { why: o.why } : {}), sources };
      return [{ id, finding, summary: `“${o.eventTitle}” ${type.replace('_', ' ')} ${o.worldEvent}` }];
    }
    return [];
  });
}

// ---- The whole tree at once: missing births and deaths -----------------------------------------

/** How many people go in one prompt (a long list makes an AI chat skim). */
export const MISSING_BATCH = 30;

export interface MissingPerson {
  id: string;
  name: string;
  needs: ('birth' | 'death')[];
}

/**
 * Who has no birth or death date. People who have died (or are old enough to have) go in
 * `research`, for the AI prompt; living people with no birth date go in `living`, for the family
 * to fill in themselves — they're never sent anywhere. Oldest first, as far as we can tell.
 */
export function missingDates(space: PersonalSpace, thisYear: number): { research: MissingPerson[]; living: MissingPerson[] } {
  const people = live(space.people);
  const events = live(space.events);
  const status = livingStatus(people, events, thisYear);
  const research: (MissingPerson & { y: number })[] = [];
  const living: (MissingPerson & { y: number })[] = [];
  for (const p of people) {
    const { born, died } = lifeDates(p, events);
    const v = status.get(p.id);
    const isLiving = p.living ?? v?.living ?? false;
    const y = born?.best ?? v?.born ?? Infinity;
    if (isLiving) {
      if (!born) living.push({ id: p.id, name: p.name, needs: ['birth'], y });
      continue;
    }
    const needs = [...(!born ? ['birth' as const] : []), ...(!died ? ['death' as const] : [])];
    if (needs.length) research.push({ id: p.id, name: p.name, needs, y });
  }
  const tidy = (xs: (MissingPerson & { y: number })[]) => xs.sort((a, b) => a.y - b.y || a.name.localeCompare(b.name)).map(({ y: _y, ...rest }) => rest);
  return { research: tidy(research), living: tidy(living) };
}

/**
 * Instructions for an AI chat (with web search) to find birth and death records for a list of
 * people who have died, with what the family knows about each so the right person is found, and
 * one reply format for all of them. `part` says which part of how many, when the list is split.
 */
export function missingDatesPrompt(space: PersonalSpace, list: MissingPerson[], part: { index: number; total: number }, thisYear: number): string {
  const people = live(space.people);
  const events = live(space.events);
  const byId = new Map(people.map((p) => [p.id, p]));
  const status = livingStatus(people, events, thisYear);
  const isLiving = (id: string) => byId.get(id)?.living ?? status.get(id)?.living ?? false;
  const name = (id: string) => byId.get(id)?.name ?? 'someone';
  // Never pass on anything about living relatives beyond the fact that they exist (whether marked
  // living or only likely to be), and leave out notes, which can mention anyone.
  const safe = (id: string) => (isLiving(id) ? 'a living relative' : name(id));
  const blocks = list.map((m) => {
    const p = byId.get(m.id);
    if (!p || isLiving(p.id)) return null;
    const mine = events.filter((e) => e.peopleIds.includes(p.id) && Number.isFinite(e.date?.best)).sort((a, b) => a.date.best - b.date.best);
    const { born, died } = lifeDates(p, events);
    const parents = (p.parentIds ?? []).filter((q) => byId.has(q));
    const kids = people.filter((x) => x.parentIds?.includes(p.id));
    // Partners: from marriages, and the other parent of their children.
    const partners = [...new Set([...mine.filter((e) => e.kind === 'marriage' || e.kind === 'divorce').flatMap((e) => e.peopleIds), ...kids.flatMap((c) => c.parentIds ?? [])].filter((q) => q !== p.id && byId.has(q)))];
    return [
      `### ${p.name} [id: ${p.id}]`,
      `Missing: ${m.needs.join(' and ')} date`,
      born ? `- Born: ${dateWords(born)}` : null,
      died ? `- Died: ${dateWords(died)}` : null,
      parents.length ? `- Parents: ${parents.map(safe).join(' and ')}` : null,
      partners.length ? `- Partner(s): ${partners.map(safe).join(', ')}` : null,
      kids.length ? `- Children: ${kids.map((c) => (isLiving(c.id) ? 'a living relative' : `${c.name}${c.born ? ` (b. ${dateWords(c.born)})` : ''}`)).join(', ')}` : null,
      ...mine.slice(0, 8).map((e) => `- ${dateWords(e.date)}: ${e.title}${e.place ? ` (${e.place})` : ''}`),
    ].filter((l) => l !== null).join('\n');
  }).filter((b): b is string => b !== null);
  const lines = [
    `Please find birth and death records for the ${blocks.length} people below${part.total > 1 ? ` (part ${part.index} of ${part.total})` : ''}. They have all died; this is family-history research. What we know about each comes from our own family records: use it to make sure you find the right person, not as proof.`,
    '',
    'How to research:',
    '1. Search the web, and where you can open them: state and national birth, death and marriage indexes (Australia, New Zealand, the UK and Ireland), Trove and Papers Past (newspapers: death notices, funeral notices, obituaries), FamilySearch, BillionGraves, Find a Grave and council cemetery records, FreeBMD, convict and shipping records, and war records.',
    '2. Only report something you found on a page you actually opened, with its address. Never guess, calculate or fill in a date from an age. If two records disagree, report both.',
    '3. For each record, say how sure you are that it is this person (high, medium or low) and why: matching parents, spouse, place, age or children.',
    '4. It is fine to find nothing for someone: leave them out of the JSON, or give them an empty list. Do not include anything about people who may still be alive.',
    '5. A baptism or burial record is useful too when there is no birth or death record.',
    '',
    ...blocks.flatMap((b) => [b, '']),
    'Reply with your findings in plain words first, then ONE JSON code block in exactly this shape, using each person\'s id from the list:',
    '```json',
    JSON.stringify(
      {
        people: [
          {
            id: 'id-from-the-list',
            name: 'Their name',
            findings: [
              { kind: 'date', event: 'death', date: '3 JUN 1921', place: 'Town, Region, Country', confidence: 'high', sources: [{ title: 'Record title', url: 'https://…', type: 'primary_document', year: 1921, quote: 'short quote' }], note: 'why this is the same person' },
            ],
          },
        ],
      },
      null,
      1,
    ),
    '```',
    'Dates: "12 MAR 1838", "MAR 1838", "1838", "ABT 1838", "BET 1835 AND 1840". Event kinds: birth, baptism, death, burial.',
  ];
  return lines.join('\n');
}

/** Read the reply to missingDatesPrompt: findings to review, grouped by person (matched by id, else by exact name). */
export function parseMissingReply(text: string, space: PersonalSpace): { personId: string; name: string; items: ReviewItem[] }[] {
  let raw: unknown;
  try {
    raw = extractJson(text);
  } catch {
    throw new Error('Couldn’t find the JSON block in that reply. Paste the whole reply, including the part in ```json … ```.');
  }
  const list = (raw as { people?: unknown }).people;
  if (!Array.isArray(list)) throw new Error('The reply has no “people” list.');
  const people = live(space.people);
  return list.flatMap((entry, i) => {
    if (!entry || typeof entry !== 'object') return [];
    const o = entry as { id?: unknown; name?: unknown; findings?: unknown };
    const p = people.find((x) => x.id === o.id) ?? people.find((x) => typeof o.name === 'string' && sameText(x.name, o.name));
    if (!p || !Array.isArray(o.findings)) return [];
    // Only births and deaths (and baptisms and burials) are asked for; anything else is left out.
    const items = readFindings(o.findings, `p${i}-`).filter((it) => it.finding.kind === 'date');
    return items.length ? [{ personId: p.id, name: p.name, items }] : [];
  });
}

// ---- Accepting a finding --------------------------------------------------------------------------

const TITLE_VERB: Record<string, string> = { birth: 'Birth of', baptism: 'Baptism of', marriage: 'Marriage of', divorce: 'Divorce of', death: 'Death of', burial: 'Burial of', arrival: 'Arrival of' };
const sameText = (a: string, b: string) => a.trim().toLowerCase() === b.trim().toLowerCase();

/**
 * Add one accepted finding to the space, never overwriting. Returns the new space and a line
 * saying what happened (or an error line, with the space unchanged).
 * `resolveWorld` finds a world event id from its title (for world links).
 */
export function applyFinding(
  space: PersonalSpace,
  personId: string,
  item: ReviewItem,
  deps: { now: string; newId: (prefix: string) => string; resolveWorld?: (title: string) => { id: string; title: string } | null },
): { space: PersonalSpace; message: string; ok: boolean } {
  const { now, newId } = deps;
  const p = space.people.find((x) => x.id === personId);
  if (!p) return { space, message: 'That person is no longer in the tree.', ok: false };
  if (item.problem) return { space, message: item.problem, ok: false };
  const f = item.finding;
  const log = (s: PersonalSpace, summary: string): PersonalSpace => ({ ...s, updatedAt: now, log: [...s.log, { at: now, kind: 'space', itemId: s.id, summary }] });

  // Sources: reuse one with the same address or title, else add it.
  let next: PersonalSpace = { ...space, sources: [...space.sources] };
  const sourceIds = (f.sources ?? []).map((src) => {
    const have = next.sources.find((s) => !s.archived && ((src.url && s.url === src.url) || sameText(s.title, src.title)));
    if (have) return have.id;
    const id = newId('src');
    next.sources.push({ id, title: src.title, type: src.type ?? 'primary_document', ...(src.year ? { year: src.year } : {}), ...(src.url ? { url: src.url } : {}), note: [src.quote && `“${src.quote}”`, `Found by ${AI_CLAIMANT}`].filter(Boolean).join(' · ') });
    return id;
  });
  const mine = live(next.events).filter((e) => e.peopleIds.includes(personId));

  if (f.kind === 'world_link') {
    const world = deps.resolveWorld?.(f.worldEvent);
    if (!world) return { space, message: `Couldn’t find “${f.worldEvent}” on the public river.`, ok: false };
    const from = mine.find((e) => sameText(e.title, f.eventTitle)) ?? mine.find((e) => e.title.toLowerCase().includes(f.eventTitle.toLowerCase().slice(0, 20)));
    if (!from) return { space, message: `Add “${f.eventTitle}” first, then link it.`, ok: false };
    if (next.links.some((l) => !l.archived && l.from === from.id && l.to === world.id)) return { space, message: 'Already linked.', ok: false };
    next = { ...next, links: [...next.links, { id: newId('link'), from: from.id, to: world.id, toWorld: true, type: f.type, sourceIds, note: f.why, wellSourced: { up: 0, down: 0 }, agree: { up: 0, down: 0 } }] };
    return { space: log(next, `${AI_CLAIMANT}: linked “${from.title}” to ${world.title}`), message: `Linked to ${world.title}.`, ok: true };
  }

  const date = item.date!;
  if (f.kind === 'date') {
    const kind: FamilyEventKind = f.event === 'baptism' || f.event === 'burial' ? 'other' : f.event;
    const title = `${TITLE_VERB[f.event]} ${p.name}`;
    const existing = mine.find((e) => (kind !== 'other' ? e.kind === kind : e.title.toLowerCase().startsWith(TITLE_VERB[f.event].toLowerCase())));
    if (existing) {
      const agrees = date.earliest <= existing.date.latest && existing.date.earliest <= date.latest;
      if (agrees) {
        // Same date: the new record backs up what's there.
        const ev = { ...existing, sourceIds: [...new Set([...existing.sourceIds, ...sourceIds])], ...(!existing.place && f.place ? { place: f.place } : {}) };
        next = { ...next, events: next.events.map((e) => (e.id === ev.id ? ev : e)) };
        return { space: log(next, `${AI_CLAIMANT}: a record backs up “${existing.title}”`), message: `Added as a source for “${existing.title}” (the dates agree).`, ok: true };
      }
      const proposal = { id: newId('prop'), eventId: existing.id, claimantId: '', claimantName: AI_CLAIMANT, date, note: [f.confidence && `confidence ${f.confidence}`, f.place, f.note].filter(Boolean).join(' · ') || undefined, evidence: sourceIds.map((sourceId) => ({ id: newId('evid'), sourceId, direction: 'for' as const, note: 'Found by AI research', wellSourced: { up: 0, down: 0 } })), agree: { up: 0, down: 0 } };
      next = { ...next, proposals: [...next.proposals, proposal] };
      return { space: log(next, `${AI_CLAIMANT} proposed ${formatDate(date)} for “${existing.title}”`), message: `Added as a different date for “${existing.title}”. Your date stays until the evidence settles it.`, ok: true };
    }
    const ev = { id: newId('event'), title, date, summary: f.note ?? '', ...(f.place ? { place: f.place } : {}), peopleIds: [personId], sourceIds, kind };
    next = { ...next, events: [...next.events, ev] };
    if (kind === 'birth' && !p.born) next = { ...next, people: next.people.map((x) => (x.id === personId ? { ...x, born: date } : x)) };
    if (kind === 'death' && !p.died) next = { ...next, people: next.people.map((x) => (x.id === personId ? { ...x, died: date, living: false } : x)) };
    return { space: log(next, `${AI_CLAIMANT}: added “${title}”`), message: `Added “${title}”.`, ok: true };
  }

  // A new event.
  if (mine.some((e) => sameText(e.title, f.title))) return { space, message: `“${f.title}” is already there.`, ok: false };
  const ev = { id: newId('event'), title: f.title, date, summary: f.note ?? '', ...(f.place ? { place: f.place } : {}), peopleIds: [personId], sourceIds, kind: (/\barriv/i.test(f.title) ? 'arrival' : 'other') as FamilyEventKind };
  next = { ...next, events: [...next.events, ev] };
  return { space: log(next, `${AI_CLAIMANT}: added “${f.title}”`), message: `Added “${f.title}”.`, ok: true };
}
