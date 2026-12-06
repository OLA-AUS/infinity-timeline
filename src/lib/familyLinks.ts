// Family tools, part 1: what in the public river a family member's life touches.
//
//   • suggestLinks: for each event in a family space, world events it was probably part of
//     ("Wounded at Pozières, 1916" → Battle of Pozières). Two ways to match:
//       – shared distinctive words in the same years (a battle, a ship, a town), weighted so a
//         rare word ("Pozières") counts for much more than a common one ("battle");
//       – rules for the big shared experiences that family records rarely name outright
//         ("enlisted … 1916" → World War I; "lost the farm in 1931" → Great Depression).
//     Nothing links by itself: the person page shows these as suggestions to accept or dismiss.
//   • lifeContext: the biggest world events in a person's lifetime, with their age at each
//     ("aged 19 when World War I began"), so a name and two dates become a life in its times.
//
// Everything here runs on the device, against the world events already in the app (the search
// list covers every imported item). No family data goes anywhere. Pure, tested in
// familyLinks.test.ts.
import type { FuzzyDate, LinkType } from '../types';

/** A world event the family tools can point at. `start`/`end` are fractional years. */
export interface WorldItem {
  id: string;
  title: string;
  start: number;
  end: number;
  /** On the landmark list, or one of the 2,000 most important imported items (tier 0). */
  major?: boolean;
  /** How much it shaped ordinary lives: 3 a landmark, 2 a curated event, 1 an imported war,
   *  political event, crisis or epidemic, 0 anything else imported. */
  rank?: number;
  kind: 'event' | 'entity';
  /** The title's words (see `words`), worked out once. */
  tokens: string[];
}

export interface WorldIndex {
  events: WorldItem[];
  entities: WorldItem[];
  /** How many world event titles each word appears in (for weighting rare words). */
  df: Map<string, number>;
  /** Word → the world events whose titles contain it, so matching never scans everything. */
  postings: Map<string, WorldItem[]>;
  byId: Map<string, WorldItem>;
  /** Which world event each shared-experience rule points at (worked out once). */
  ruleTargets: Map<string, WorldItem>;
}

/** A family event, as much as matching needs. */
export interface FamilyEventText {
  id: string;
  title: string;
  summary?: string;
  place?: string;
  date: FuzzyDate;
  /** Stories told about it, so "he was at Gallipoli" in a story counts too. */
  stories?: string[];
}

export interface LinkSuggestion {
  eventId: string; // the family event (local id)
  worldId: string;
  worldTitle: string;
  type: LinkType;
  score: number;
  /** In plain words: why it was suggested. */
  why: string;
  /** "link:<event>><world>", the key used when it's dismissed. */
  key: string;
}

// ---- Words ------------------------------------------------------------------------------------

const STOP = new Set(
  ('the and for from with into onto upon over under that this then than they them their there were was are has had have '
  + 'his her hers him she who whom whose what when where which while will would could should been being also about after '
  + 'before during until again some more most such only own same very just once both each other any all not nor but '
  + 'born died death birth marriage married baptism buried burial christening husband wife son daughter father mother '
  + 'family year years month day aged age age place home house lived lives living works worked work new old near late '
  + 'battle battles war wars siege first second third attack campaign operation incident crisis treaty massacre event '
  + 'of in on at to by an a as it is be or if so do no up we he us me my our you your').split(' '),
);

/** Words from the names of everyone in a tree, for suggestLinks' `ignore`. */
export function nameWords(people: { name: string }[]): Set<string> {
  return new Set(people.flatMap((p) => words(p.name)));
}

/** Lower-case words without accents, 3+ letters (or digits), minus common and generic words. */
export function words(text: string): string[] {
  return String(text)
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((w) => (w.length >= 3 || /^\d{2,}$/.test(w)) && !STOP.has(w) && !/^\d{4}$/.test(w));
}

/** Words in place names too general to make an event "near them" ("New South Wales" ≠ "South Pole"). */
const PLACE_GENERIC = new Set('north south east west upper lower port mount saint lake river county shire city town street road island islands bay creek valley district parish central great little kingdom republic state states united'.split(' '));

const LIFE_FIELDS = new Set(['conflict', 'politics', 'economics', 'medicine']);

/**
 * Build the index the tools search: world events (with spans when we have them), plus public
 * people and organisations (for "the same school / club / company is on the public river").
 */
export function buildWorldIndex(
  events: { id: string; title: string; date: FuzzyDate; end?: FuzzyDate; landmark?: boolean }[],
  rows: [string, string, string, string, number, number][] = [],
  majorIds: Set<string> = new Set(),
): WorldIndex {
  const byId = new Map<string, WorldItem>();
  for (const e of events) {
    byId.set(e.id, {
      id: e.id,
      title: e.title,
      start: e.date.earliest,
      end: Math.max(e.end?.latest ?? e.date.latest, e.date.latest),
      major: !!e.landmark || majorIds.has(e.id),
      rank: e.landmark ? 3 : 2,
      kind: 'event',
      tokens: [...new Set(words(e.title))],
    });
  }
  const entities: WorldItem[] = [];
  for (const [id, title, kind, field, year, tile] of rows) {
    if (kind === 'event') {
      // Imported events: wars, politics, crises and epidemics shape a life more than a discovery or
      // a film does, so they rank first in "the world in their lifetime".
      if (!byId.has(id)) byId.set(id, { id, title, start: year - 0.5, end: year + 0.5, major: tile === 0 || majorIds.has(id), rank: LIFE_FIELDS.has(field) ? 1 : 0, kind: 'event', tokens: [...new Set(words(title))] });
    } else if (kind === 'institution' || kind === 'company') {
      entities.push({ id, title, start: year, end: year, kind: 'entity', tokens: [...new Set(words(title))] });
    }
  }
  const list = [...byId.values()];
  const df = new Map<string, number>();
  const postings = new Map<string, WorldItem[]>();
  for (const it of list) {
    for (const w of it.tokens) {
      df.set(w, (df.get(w) ?? 0) + 1);
      const p = postings.get(w);
      if (p) p.push(it);
      else postings.set(w, [it]);
    }
  }
  const ruleTargets = new Map<string, WorldItem>();
  for (const r of RULES) {
    const it = list.find((x) => r.target.test(x.title) && (x.major || x.end - x.start > 0.5)) ?? list.find((x) => r.target.test(x.title));
    if (it) ruleTargets.set(r.name, it);
  }
  return { events: list, entities, df, postings, byId, ruleTargets };
}

// ---- Rules for shared experiences ----------------------------------------------------------------

interface Rule {
  name: string;
  /** Words in the family event (title, notes, stories, place) that point at it. */
  re: RegExp;
  from: number;
  to: number;
  /** Which world event: matched against titles, so it works with whatever id the event has. */
  target: RegExp;
  type: LinkType;
  why: string;
}

const SERVICE = /\b(enlist\w*|serv(ed|ing|ice)|soldier|sailor|airman|private|corporal|sergeant|lieutenant|gunner|sapper|trooper|battalion|regiment|brigade|division|light horse|aif|raaf|ran|army|navy|air force|killed in action|kia|wounded|died of wounds|missing in action|prisoner of war|pow|front|conscript\w*|anzac|gallipoli|western front|kokoda|tobruk|returned soldier|rsl|military medal|discharged)\b/i;

export const RULES: Rule[] = [
  { name: 'ww1', re: SERVICE, from: 1914.5, to: 1918.9, target: /^World War I$/i, type: 'part_of', why: 'military service between 1914 and 1918' },
  { name: 'ww2', re: SERVICE, from: 1939.6, to: 1945.7, target: /^World War II$/i, type: 'part_of', why: 'military service between 1939 and 1945' },
  { name: 'boer', re: SERVICE, from: 1899.7, to: 1902.5, target: /^Second Boer War$/i, type: 'part_of', why: 'military service during the Boer War' },
  { name: 'korea', re: SERVICE, from: 1950.4, to: 1953.6, target: /^Korean War$/i, type: 'part_of', why: 'military service during the Korean War' },
  { name: 'vietnam', re: SERVICE, from: 1962, to: 1975.4, target: /^Vietnam War$/i, type: 'part_of', why: 'military service during the Vietnam War' },
  { name: 'flu', re: /\b(influenza|flu|pneumonia|pandemic|epidemic)\b/i, from: 1918, to: 1920.5, target: /^Spanish flu/i, type: 'part_of', why: 'influenza in 1918–1920' },
  { name: 'depression', re: /\b(depression|unemploy\w*|dole|susso|sustenance|lost (the|his|her|their) (farm|job|business|house)|evict\w*|bankrupt\w*|relief work)\b/i, from: 1929.8, to: 1939.5, target: /^Great Depression$/i, type: 'part_of', why: 'hard times in the 1930s' },
  { name: 'irish_famine', re: /\b(famine|potato|starv\w*|workhouse)\b/i, from: 1845, to: 1852.9, target: /^Great Irish Famine$/i, type: 'part_of', why: 'famine or the workhouse in 1845–1852' },
  { name: 'irish_emigration', re: /\b(ireland|irish|cork|kerry|clare|galway|mayo|limerick|tipperary|donegal)\b/i, from: 1845, to: 1855, target: /^Great Irish Famine$/i, type: 'response_to', why: 'leaving Ireland during or just after the Great Famine' },
  { name: 'first_fleet', re: /\b(first fleet)\b/i, from: 1787, to: 1788.2, target: /^First Fleet$/i, type: 'part_of', why: 'the First Fleet is named' },
  { name: 'eureka', re: /\b(eureka|stockade)\b/i, from: 1854.8, to: 1855, target: /^Eureka Rebellion$/i, type: 'part_of', why: 'Eureka is named' },
  { name: 'darwin', re: /\b(darwin)\b/i, from: 1942.1, to: 1943.9, target: /^Bombing of Darwin$/i, type: 'part_of', why: 'Darwin during the 1942–43 air raids' },
];

// ---- Suggestions -----------------------------------------------------------------------------------

const overlaps = (a0: number, a1: number, b0: number, b1: number) => a0 <= b1 && b0 <= a1;

/**
 * Suggested links from one family event to world events, best first (at most `limit`).
 * `dismissed` holds keys the user has turned down; `linked` the world ids already linked.
 */
export function suggestLinks(ev: FamilyEventText, world: WorldIndex, { dismissed = new Set<string>(), linked = new Set<string>(), limit = 4, ignore = new Set<string>() } = {}): LinkSuggestion[] {
  const text = [ev.title, ev.summary, ev.place, ...(ev.stories ?? [])].filter(Boolean).join(' ');
  // `ignore`: words from people's names in the tree, so "William James" never matches "the James Caird".
  const mine = new Set(words(text).filter((w) => !ignore.has(w)));
  const lo = ev.date.earliest - 1;
  const hi = ev.date.latest + 1;
  const n = Math.max(1, world.events.length);
  const out = new Map<string, LinkSuggestion>();
  const add = (it: WorldItem, score: number, why: string, type: LinkType) => {
    const key = `link:${ev.id}>${it.id}`;
    if (dismissed.has(key) || linked.has(it.id)) return;
    const prev = out.get(it.id);
    if (!prev || prev.score < score) out.set(it.id, { eventId: ev.id, worldId: it.id, worldTitle: it.title, type, score, why, key });
  };

  // 1. Shared rare words in overlapping years (only the events that share a word are looked at).
  const scores = new Map<WorldItem, { score: number; shared: string[] }>();
  for (const w of mine) {
    const df = world.df.get(w) ?? 0;
    if (!df || df > 60) continue; // too common to mean anything ("australia", "new")
    for (const it of world.postings.get(w) ?? []) {
      if (!overlaps(lo, hi, it.start, it.end)) continue;
      const s = scores.get(it) ?? { score: 0, shared: [] };
      s.score += Math.log(n / df);
      s.shared.push(w);
      scores.set(it, s);
    }
  }
  for (const [it, s] of scores) {
    if (s.score >= Math.log(n / 25)) add(it, s.score, `mentions ${s.shared.map((w) => `“${w}”`).join(', ')} in the same years`, 'part_of');
  }

  // 2. Shared experiences (wars, the flu, the Depression…).
  for (const r of RULES) {
    if (!overlaps(ev.date.earliest, ev.date.latest, r.from, r.to) || !r.re.test(text)) continue;
    // A war rule needs the event to sit inside the war, not just touch a year of it.
    if (ev.date.best < r.from - 0.5 || ev.date.best > r.to + 0.5) continue;
    const it = world.ruleTargets.get(r.name);
    if (it) add(it, Math.log(n / 10), r.why, r.type);
  }

  return [...out.values()].sort((a, b) => b.score - a.score).slice(0, limit);
}

// ---- Life in context -------------------------------------------------------------------------------

export interface ContextItem {
  worldId: string;
  title: string;
  year: number;
  /** How old they were (whole years), if their birth is known. */
  age?: number;
  /** Plain words: "aged 19", "the year before they were born"… */
  label: string;
  /** Shares a word with a place they lived (e.g. "Australia", "Sydney"). */
  local?: boolean;
}

/**
 * The biggest world events of a person's lifetime (major ones, plus any that name a place in
 * their life), oldest first. `places` are the places in their events.
 */
export function lifeContext(
  person: { born?: FuzzyDate; died?: FuzzyDate; living?: boolean },
  places: string[],
  world: WorldIndex,
  thisYear: number,
  limit = 14,
): ContextItem[] {
  if (!person.born) return [];
  const from = person.born.best;
  const to = person.died?.best ?? (person.living ? thisYear : Math.min(thisYear, from + 80));
  const placeWords = new Set(places.flatMap((p) => words(p)).filter((w) => !PLACE_GENERIC.has(w)));
  // A state or colony means the country too, so "Federation of Australia" counts for Goulburn, NSW.
  const country = /australia|new south wales|\bnsw\b|victoria|queensland|tasmania|van diemen|south australia|western australia|northern territory/i.test(places.join(' ')) ? 'australia' : null;
  const items: ContextItem[] = [];
  for (const it of world.events) {
    const year = it.start;
    if (year < from - 0.01 || year > to + 0.01) continue;
    const local = it.tokens.some((w) => (placeWords.has(w) && (world.df.get(w) ?? 0) <= 400) || w === country);
    if (!it.major && !local) continue;
    const age = Math.floor(year - from);
    items.push({ worldId: it.id, title: it.title, year, age, label: age <= 0 ? 'in the year they were born' : `aged ${age}`, ...(local ? { local } : {}) });
  }
  // Local ones first in importance, then the majors (landmarks before curated before imported);
  // keep the list readable, then sort by date.
  const rank = (i: ContextItem) => world.byId.get(i.worldId)?.rank ?? 0;
  const keep = [...items.filter((i) => i.local).sort((a, b) => rank(b) - rank(a)).slice(0, Math.ceil(limit / 2)), ...items.filter((i) => !i.local).sort((a, b) => rank(b) - rank(a))];
  return keep.slice(0, limit).sort((a, b) => a.year - b.year);
}

/** Public organisations whose names match a family "thing" (a school, a club, a company). */
export function matchEntities(label: string, world: WorldIndex, limit = 3): WorldItem[] {
  const mine = words(label);
  if (!mine.length) return [];
  return world.entities
    .filter((e) => {
      const theirs = e.tokens;
      return theirs.length > 0 && theirs.every((w) => mine.includes(w)) && mine.every((w) => theirs.includes(w));
    })
    .slice(0, limit);
}
