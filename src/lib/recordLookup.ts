// Look up records about a person from inside the app ("Look up records here" on a person's Find
// tab). Spec: docs/specs/family-research-helpers.md, Phase 1.
//
//   Trove (Australian newspapers, National Library of Australia)   needs the person's own free key
//   Papers Past (NZ newspapers, through DigitalNZ)                  a free key is optional
//   WikiTree (a free shared family tree)                           no key
//
// Privacy: only for people who have died. A search sends just their name, years and places to the
// archive the person tapped, from their own browser; nothing goes to us. The keys are the user's
// own, kept on this device (see recordKeys.ts) and sent only to that archive.
//
// What comes back is a list of hits. Keeping one adds a source (and, for a dated newspaper
// article, an event), never overwriting anything. WikiTree is another family's tree, so its
// profiles are kept as leads, not records.
//
// Pure: building requests and reading replies. The fetch happens in RecordLookup.tsx.
import type { FuzzyDate } from '../types';
import { formatDate, inYear, onDay } from './dates';
import type { PersonalPerson, PersonalSource, PersonalSpace } from './personal';

const live = <T extends { archived?: boolean }>(xs: T[]) => xs.filter((x) => !x.archived);

export type Archive = 'trove' | 'paperspast' | 'wikitree';

export interface ArchiveInfo {
  id: Archive;
  name: string;
  what: string;
  key: 'required' | 'optional' | 'none';
  /** Where to get a key (or read the rules, when no key is needed). */
  keyUrl: string;
  /** How to get the key, in steps. */
  keyHelp: string[];
  terms: string;
  /** Countries whose people this archive is most useful for (shown first). */
  fits: RegExp;
}

export const ARCHIVES: ArchiveInfo[] = [
  {
    id: 'trove',
    name: 'Trove newspapers',
    what: 'Australian newspapers 1803 onwards: family notices, inquests, court cases, shipping, sport',
    key: 'required',
    keyUrl: 'https://trove.nla.gov.au/about/create-something/using-api',
    keyHelp: [
      'Sign in to Trove (or make a free account).',
      'Open your profile, then the For developers tab, and apply for a key for personal, non-commercial use.',
      'Copy the key and paste it here. Trove keys expire after 12 months; renew it the same way.',
    ],
    terms: 'https://trove.nla.gov.au/about/create-something/using-api/trove-api-terms-use',
    fits: /australia|new south wales|nsw|victoria|queensland|tasmania|van diemen|sydney|melbourne|brisbane|adelaide|perth|hobart|darwin|canberra/i,
  },
  {
    id: 'paperspast',
    name: 'Papers Past',
    what: 'New Zealand newspapers 1839 onwards, through DigitalNZ',
    key: 'optional',
    keyUrl: 'https://digitalnz.org/developers/getting-started',
    keyHelp: [
      'It works without a key. A free key gives a larger daily allowance.',
      'Sign up at DigitalNZ, then open your account’s API key page and copy the key here.',
    ],
    terms: 'https://digitalnz.org/about/terms-of-use/developer-api-terms-of-use',
    fits: /new zealand|\bnz\b|westland|hokitika|greymouth|auckland|wellington|christchurch|dunedin|otago|canterbury|nelson|reefton|westport/i,
  },
  {
    id: 'wikitree',
    name: 'WikiTree',
    what: 'A free shared family tree: other researchers’ profiles, often with sources (leads, not records)',
    key: 'none',
    keyUrl: 'https://www.wikitree.com/wiki/Help:App_Policies',
    keyHelp: ['No key needed. Only public profiles come back, and living people are private on WikiTree.'],
    terms: 'https://www.wikitree.com/wiki/Help:App_Policies',
    fits: /./,
  },
];

export const archiveInfo = (id: Archive) => ARCHIVES.find((a) => a.id === id)!;

export interface LookupKeys {
  trove?: string;
  digitalnz?: string;
}

/** What is sent: only these. */
export interface LookupQuery {
  name: string;
  given: string;
  surname: string;
  /** Years to search between: their life, or about 90 years from birth. */
  from?: number;
  to?: number;
  places: string[];
}

/** The search for a person who has died; null for the living (never searched). */
export function lookupQuery(p: PersonalPerson, born?: FuzzyDate, died?: FuzzyDate, places: string[] = []): LookupQuery | null {
  if (p.living) return null;
  const words = p.name.trim().split(/\s+/).filter((w) => w && !/^unknown$/i.test(w));
  if (words.length < 2) return null; // a first name alone would find thousands of strangers
  const from = born ? Math.floor(born.earliest) : died ? Math.floor(died.earliest) - 90 : undefined;
  const to = died ? Math.ceil(died.latest) + 2 : born ? Math.floor(born.earliest) + 95 : undefined;
  return { name: words.join(' '), given: words.slice(0, -1).join(' '), surname: words[words.length - 1], from, to, places: [...new Set(places)].slice(0, 3) };
}

/** Where the same search can be opened on the archive's own site (also the fallback). */
export function siteSearchUrl(archive: Archive, q: LookupQuery): string {
  const e = encodeURIComponent;
  if (archive === 'trove') {
    const years = q.from !== undefined && q.to !== undefined ? `&date.from=${q.from}-01-01&date.to=${q.to}-12-31` : '';
    return `https://trove.nla.gov.au/search/category/newspapers?keyword=${e(`"${q.name}"`)}${years}`;
  }
  if (archive === 'paperspast') {
    const years = q.from !== undefined && q.to !== undefined ? `&start_date=01-01-${q.from}&end_date=31-12-${q.to}` : '';
    return `https://paperspast.natlib.govt.nz/newspapers?query=${e(`"${q.name}"`)}${years}`;
  }
  return `https://www.wikitree.com/index.php?title=Special:SearchPerson&wpFirst=${e(q.given)}&wpLast=${e(q.surname)}`;
}

export const APP_ID = 'EverRiver';

/** The API request for an archive, or the reason it can't be made yet. */
export function lookupRequest(archive: Archive, q: LookupQuery, keys: LookupKeys): { url: string; headers: Record<string, string> } | { needsKey: true } {
  const e = encodeURIComponent;
  if (archive === 'trove') {
    if (!keys.trove?.trim()) return { needsKey: true };
    // The full name in quotes, most relevant first; the dates are shown on each hit to judge by.
    return {
      url: `https://api.trove.nla.gov.au/v3/result?category=newspaper&encoding=json&n=20&sortby=relevance&q=${e(`"${q.name}"`)}`,
      headers: { 'X-API-KEY': keys.trove.trim() },
    };
  }
  if (archive === 'paperspast') {
    return {
      url: `https://api.digitalnz.org/v3/records.json?text=${e(`"${q.name}"`)}&and[primary_collection][]=${e('Papers Past')}&per_page=20`,
      headers: keys.digitalnz?.trim() ? { 'Authentication-Token': keys.digitalnz.trim() } : {},
    };
  }
  const fields = 'Id,Name,FirstName,MiddleName,LastNameAtBirth,LastNameCurrent,BirthDate,DeathDate,BirthLocation,DeathLocation';
  const dates = q.from !== undefined ? `&BirthDate=${q.from}&dateSpread=5&dateInclude=both` : '';
  return {
    url: `https://api.wikitree.com/api.php?action=searchPerson&FirstName=${e(q.given.split(' ')[0])}&LastName=${e(q.surname)}${dates}&limit=20&fields=${fields}&appId=${APP_ID}`,
    headers: {},
  };
}

export interface RecordHit {
  archive: Archive;
  id: string;
  title: string;
  /** The newspaper, or "WikiTree profile". */
  where?: string;
  /** "1919-04-12", "1919", or a life span for a tree profile ("1895 – 1919"). */
  date?: string;
  snippet?: string;
  url: string;
}

const strip = (s: unknown) => (typeof s === 'string' ? s.replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim() : '');

/** Trove v3: category[0].records.article[]. */
export function readTrove(json: unknown): RecordHit[] {
  const cats = (json as { category?: { records?: { article?: unknown[] } }[] })?.category ?? [];
  const arts = cats.flatMap((c) => c.records?.article ?? []) as Record<string, unknown>[];
  return arts.map((a) => ({
    archive: 'trove' as const,
    id: String(a.id),
    title: strip(a.heading) || 'Untitled article',
    where: strip((a.title as { title?: string } | undefined)?.title) || undefined,
    date: typeof a.date === 'string' ? a.date : undefined,
    snippet: strip(a.snippet) || undefined,
    url: typeof a.troveUrl === 'string' ? a.troveUrl.replace(/\?.*$/, '') : `https://nla.gov.au/nla.news-article${a.id}`,
  }));
}

/** DigitalNZ v3: search.results[]. */
export function readPapersPast(json: unknown): RecordHit[] {
  const res = ((json as { search?: { results?: unknown[] } })?.search?.results ?? []) as Record<string, unknown>[];
  return res.map((r) => {
    const raw = Array.isArray(r.date) ? (r.date[0] as string | undefined) : undefined;
    const date = raw ? raw.slice(0, 10) : typeof r.display_date === 'string' ? r.display_date : undefined;
    return {
      archive: 'paperspast' as const,
      id: String(r.id),
      title: strip(r.title) || 'Untitled article',
      where: Array.isArray(r.display_collection) ? strip(r.display_collection[0]) : strip(r.publisher?.toString()) || undefined,
      date,
      snippet: strip(r.description) || undefined,
      url: typeof r.landing_url === 'string' ? r.landing_url : `https://digitalnz.org/records/${r.id}`,
    };
  });
}

/** WikiTree searchPerson: [ { matches: [...] } ]. Profiles without a name (private) are left out. */
export function readWikiTree(json: unknown): RecordHit[] {
  const first = Array.isArray(json) ? (json[0] as { matches?: Record<string, unknown>[] }) : undefined;
  const year = (d: unknown) => (typeof d === 'string' && /^\d{4}/.test(d) && !d.startsWith('0000') ? d.slice(0, 4) : '');
  return (first?.matches ?? [])
    .filter((m) => typeof m.Name === 'string')
    .map((m) => {
      const name = [m.FirstName, m.MiddleName, m.LastNameAtBirth].filter((x) => typeof x === 'string' && x).join(' ');
      const span = [year(m.BirthDate), year(m.DeathDate)];
      return {
        archive: 'wikitree' as const,
        id: String(m.Name),
        title: name || String(m.Name),
        where: 'WikiTree profile',
        date: span[0] || span[1] ? `${span[0] || '?'} – ${span[1] || '?'}` : undefined,
        snippet: [strip(m.BirthLocation) && `Born ${strip(m.BirthLocation)}`, strip(m.DeathLocation) && `died ${strip(m.DeathLocation)}`].filter(Boolean).join('; ') || undefined,
        url: `https://www.wikitree.com/wiki/${encodeURIComponent(String(m.Name))}`,
      };
    });
}

export function readHits(archive: Archive, json: unknown): RecordHit[] {
  return archive === 'trove' ? readTrove(json) : archive === 'paperspast' ? readPapersPast(json) : readWikiTree(json);
}

/** A hit's date as a FuzzyDate (newspapers only: a tree profile's dates are its own claims). */
export function hitDate(hit: RecordHit): FuzzyDate | null {
  if (hit.archive === 'wikitree' || !hit.date) return null;
  const m = /^(\d{4})(?:-(\d{2})-(\d{2}))?/.exec(hit.date);
  if (!m) return null;
  return m[2] ? onDay(+m[1], +m[2], +m[3], { sources: [] }) : inYear(+m[1]);
}

/** The source a kept hit becomes. */
export function hitSource(hit: RecordHit, now: string): Omit<PersonalSource, 'id'> {
  const info = archiveInfo(hit.archive);
  const tree = hit.archive === 'wikitree';
  const year = hit.date && /^\d{4}/.test(hit.date) && !tree ? +hit.date.slice(0, 4) : undefined;
  return {
    title: tree ? `WikiTree profile: ${hit.title} (${hit.id})` : `${hit.where ? `${hit.where}: ` : ''}“${hit.title}”${hit.date ? `, ${hit.date}` : ''}`,
    type: tree ? 'reference_work' : 'journalism',
    ...(year ? { year } : {}),
    url: hit.url,
    note: [tree ? 'Another family’s tree: a lead to check, not a record.' : '', hit.snippet ? `“${hit.snippet.slice(0, 240)}${hit.snippet.length > 240 ? '…' : ''}”` : '', `Found with the ${info.name} search, ${now.slice(0, 10)}.`]
      .filter(Boolean)
      .join(' '),
  };
}

/**
 * Keep a hit: as a source (always), and as an event on the person's river when asked and the
 * hit is a dated newspaper article. Never overwrites; keeping the same hit twice changes nothing.
 */
export function keepHit(
  space: PersonalSpace,
  personId: string,
  hit: RecordHit,
  as: 'source' | 'event',
  deps: { now: string; newId: (prefix: string) => string },
): { space: PersonalSpace; message: string; ok: boolean } {
  const p = space.people.find((x) => x.id === personId);
  if (!p) return { space, message: 'That person is no longer in the tree.', ok: false };
  const { now, newId } = deps;
  let next = space;
  let src = live(next.sources).find((s) => s.url === hit.url);
  const addedSource = !src;
  if (!src) {
    src = { id: newId('src'), ...hitSource(hit, now) };
    next = { ...next, sources: [...next.sources, src] };
  }
  const log = (s: PersonalSpace, summary: string): PersonalSpace => ({ ...s, updatedAt: now, log: [...s.log, { at: now, kind: 'space', itemId: s.id, summary }] });
  if (as === 'source') {
    return addedSource ? { space: log(next, `Kept “${src.title}” as a source for ${p.name}`), message: hit.archive === 'wikitree' ? 'Kept as a lead.' : 'Kept as a source.', ok: true } : { space, message: 'Already kept.', ok: false };
  }
  const date = hitDate(hit);
  if (!date) return { space, message: 'This one has no date, so it can only be kept as a source.', ok: false };
  const title = `In the newspaper: ${hit.title}`;
  const have = live(next.events).find((e) => e.peopleIds.includes(personId) && e.sourceIds.includes(src!.id));
  if (have) return { space, message: `Already on the river as “${have.title}”.`, ok: false };
  const ev = { id: newId('event'), title, date, summary: hit.snippet ? hit.snippet.slice(0, 400) : '', ...(hit.where ? { place: hit.where } : {}), peopleIds: [personId], sourceIds: [src.id], kind: 'other' as const };
  next = { ...next, events: [...next.events, ev] };
  return { space: log(next, `Added “${title}” (${formatDate(date)}) for ${p.name}`), message: `Added to their river: ${formatDate(date)}.`, ok: true };
}

/** Archives in the order worth trying for this person (where they lived first). */
export function archivesFor(places: string[]): ArchiveInfo[] {
  const text = places.join(' ');
  const score = (a: ArchiveInfo) => (a.id === 'wikitree' ? 1 : text && a.fits.test(text) ? 0 : 2);
  return [...ARCHIVES].sort((a, b) => score(a) - score(b));
}
