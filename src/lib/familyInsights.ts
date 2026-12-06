// Family tools, part 3: what ties a family together, and ways to look at the whole tree.
//
//   • sharedThings: ships, military units, schools, clubs, churches, jobs and places named in
//     the tree, with everyone each one touches ("on the ship Asia: William and John"), so two
//     ancestors who sailed together connect even on different branches.
//   • treeStats: how many people, generations, surnames and places; the earliest ancestor.
//   • onThisDay: family events that happened on today's date in other years.
//   • journeys: each person's places in date order (Kent → Sydney → Goulburn).
//   • interviewQuestions: questions to ask living relatives, aimed at the gaps in the tree,
//     plus general ones that bring out stories.
//
// Pure, tested in familyInsights.test.ts.
import type { PersonalEvent, PersonalPerson, PersonalSpace } from './personal';
import { lifeDates, researchTodo } from './familyChecks';
import { yearToYmd } from './dates';

const live = <T extends { archived?: boolean }>(xs: T[]) => xs.filter((x) => !x.archived);

export type ThingKind = 'ship' | 'unit' | 'school' | 'club' | 'church' | 'job' | 'place';
export interface SharedThing {
  key: string; // "ship:asia"
  kind: ThingKind;
  label: string;
  personIds: string[];
  eventIds: string[];
}

export const THING_LABEL: Record<ThingKind, string> = {
  ship: 'Ship',
  unit: 'Military unit',
  school: 'School',
  club: 'Club or team',
  church: 'Church',
  job: 'Job',
  place: 'Place',
};

const NAME = "[A-Z][\\w'’.-]*";
const NAMES = (n: number) => `${NAME}(?:\\s+(?:of\\s+|the\\s+|&\\s+)?${NAME}){0,${n}}`;
const PATTERNS: { kind: ThingKind; re: RegExp; clean?: (s: string) => string }[] = [
  { kind: 'ship', re: new RegExp(`\\b(?:ship|barque|brig|vessel|steamer|SS|RMS|HMS|HMAS|HMAT|HMT|aboard(?:\\s+the)?|on\\s+board(?:\\s+the)?|sailed\\s+(?:on|in)(?:\\s+the)?)[:\\s]+(?:the\\s+)?["“']?(${NAMES(2)})`, 'g') },
  { kind: 'unit', re: /\b(\d+(?:st|nd|rd|th)\s+(?:Australian\s+)?(?:Battalion|Light Horse(?: Regiment)?|Regiment|Brigade|Division|Field Ambulance|Squadron|Field Company|Pioneer Battalion|Machine Gun Company|Infantry))\b/gi },
  { kind: 'unit', re: new RegExp(`\\b(${NAMES(2)}\\s+(?:Regiment|Rifles|Fusiliers|Light Horse|Lancers|Guards))\\b`, 'g') },
  { kind: 'school', re: new RegExp(`\\b(${NAMES(3)}\\s+(?:Public School|High School|Grammar School|Grammar|School|College|Academy|University|Convent))\\b`, 'g') },
  { kind: 'club', re: new RegExp(`\\b(${NAMES(3)}\\s+(?:Football Club|Cricket Club|Rugby (?:League |Union )?Club|Rowing Club|Bowling Club|Surf (?:Life Saving )?Club|Club|Rovers|United|Lodge|Band))\\b`, 'g') },
  { kind: 'church', re: new RegExp(`\\b((?:St\\.?|Saint)\\s+${NAMES(1)}(?:'s)?\\s+(?:Church|Cathedral|Chapel)|${NAMES(2)}\\s+(?:Church|Cathedral|Chapel))\\b`, 'g') },
  { kind: 'job', re: /\bworks as (?:a |an )?([a-z][\w' -]{2,40}?)(?:[.,;(]|$)/gim, clean: (s) => s.trim().toLowerCase() },
  { kind: 'job', re: /\bOccupation:\s*(?:a |an )?([a-z][\w' -]{2,40}?)\s*(?:[.,;(]|$)/gim, clean: (s) => s.trim().toLowerCase() },
];

/** Words that start a "name" by accident ("The", "In"). */
const NOT_A_NAME = /^(The|A|An|In|On|At|To|He|She|They|His|Her|Their|And|But|When|Where|After|Before|This|That)$/;

function findThings(text: string): { kind: ThingKind; label: string }[] {
  const out: { kind: ThingKind; label: string }[] = [];
  for (const { kind, re, clean } of PATTERNS) {
    re.lastIndex = 0;
    for (const m of text.matchAll(re)) {
      let label = (clean ? clean(m[1]) : m[1]).replace(/[.’'"”]+$/, '').trim();
      if (kind === 'ship') label = label.split(/\s+/).filter((w, i) => !(i === 0 && NOT_A_NAME.test(w))).join(' ');
      if (!label || NOT_A_NAME.test(label) || label.length < 3) continue;
      out.push({ kind, label });
    }
  }
  return out;
}

/** "Sydney, New South Wales, Australia" → "Sydney". */
export const placeName = (p: string) => p.split(',')[0].trim();

export function sharedThings(space: PersonalSpace): SharedThing[] {
  const events = live(space.events);
  const people = live(space.people);
  const stories = live(space.stories);
  const things = new Map<string, SharedThing>();
  const add = (kind: ThingKind, label: string, personIds: string[], eventId?: string) => {
    const key = `${kind}:${label.toLowerCase().replace(/\s+/g, ' ')}`;
    const t = things.get(key) ?? { key, kind, label, personIds: [], eventIds: [] };
    for (const id of personIds) if (!t.personIds.includes(id)) t.personIds.push(id);
    if (eventId && !t.eventIds.includes(eventId)) t.eventIds.push(eventId);
    things.set(key, t);
  };
  for (const e of events) {
    const text = [e.title, e.summary, ...stories.filter((s) => s.eventId === e.id).map((s) => s.text)].join('. ');
    for (const t of findThings(text)) add(t.kind, t.label, e.peopleIds, e.id);
    if (e.place) add('place', placeName(e.place), e.peopleIds, e.id);
  }
  for (const p of people) {
    if (!p.note) continue;
    for (const t of findThings(p.note)) add(t.kind, t.label, [p.id]);
  }
  return [...things.values()].sort((a, b) => b.personIds.length - a.personIds.length || a.label.localeCompare(b.label));
}

/** The things one person is connected through, each with the other people it touches. */
export function thingsOf(things: SharedThing[], personId: string): SharedThing[] {
  return things.filter((t) => t.personIds.includes(personId));
}

// ---- Whole-tree views ---------------------------------------------------------------------------

export interface TreeStats {
  people: number;
  living: number;
  events: number;
  sources: number;
  photos: number;
  generations: number;
  surnames: { name: string; count: number }[];
  places: { name: string; count: number }[];
  earliest?: { personId: string; name: string; year: number };
  averageLifespan?: number;
}

/** "William John Example" → "Example". */
export const surnameOf = (name: string) => name.trim().split(/\s+/).slice(-1)[0] ?? '';

export function treeStats(space: PersonalSpace): TreeStats {
  const people = live(space.people);
  const events = live(space.events);
  const count = (xs: string[]) => [...xs.reduce((m, x) => m.set(x, (m.get(x) ?? 0) + 1), new Map<string, number>())].map(([name, n]) => ({ name, count: n })).sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
  const byId = new Map(people.map((p) => [p.id, p]));
  // Generations: the longest chain of parent links.
  const depth = new Map<string, number>();
  const depthOf = (id: string, seen = new Set<string>()): number => {
    if (depth.has(id)) return depth.get(id)!;
    if (seen.has(id)) return 1; // a loop in the data: stop
    seen.add(id);
    const parents = (byId.get(id)?.parentIds ?? []).filter((x) => byId.has(x));
    const d = 1 + Math.max(0, ...parents.map((x) => depthOf(x, seen)));
    depth.set(id, d);
    return d;
  };
  const lives = people.map((p) => ({ p, ...lifeDates(p, events) }));
  const dated = lives.filter((l) => l.born).sort((a, b) => a.born!.best - b.born!.best);
  const spans = lives.filter((l) => l.born && l.died).map((l) => l.died!.best - l.born!.best).filter((x) => x >= 0 && x < 120);
  return {
    people: people.length,
    living: people.filter((p) => p.living).length,
    events: events.length,
    sources: live(space.sources).length,
    photos: live(space.attachments ?? []).filter((a) => a.kind === 'photo').length,
    generations: people.length ? Math.max(...people.map((p) => depthOf(p.id))) : 0,
    surnames: count(people.map((p) => surnameOf(p.name)).filter((s) => s && s !== 'Unknown')).slice(0, 10),
    places: count(events.filter((e) => e.place).map((e) => placeName(e.place!))).slice(0, 10),
    ...(dated[0] ? { earliest: { personId: dated[0].p.id, name: dated[0].p.name, year: Math.floor(dated[0].born!.best) } } : {}),
    ...(spans.length ? { averageLifespan: Math.round(spans.reduce((a, b) => a + b, 0) / spans.length) } : {}),
  };
}

/** Month and day of a day-precise event. */
function monthDay(e: PersonalEvent): { m: number; d: number } | null {
  if (e.date.precision !== 'day') return null;
  const { m, d } = yearToYmd(e.date.best + 1e-7);
  return { m, d };
}

/** Family events on this month and day in other years, most recent first. */
export function onThisDay(space: PersonalSpace, today: Date): PersonalEvent[] {
  const m = today.getMonth() + 1;
  const d = today.getDate();
  return live(space.events)
    .filter((e) => {
      const md = monthDay(e);
      return md && md.m === m && md.d === d;
    })
    .sort((a, b) => b.date.best - a.date.best);
}

export interface Journey {
  personId: string;
  name: string;
  stops: { place: string; year: number; eventId: string }[];
}

/** People's places in date order (consecutive repeats merged), for anyone with two or more. */
export function journeys(space: PersonalSpace): Journey[] {
  const events = live(space.events).filter((e) => e.place).sort((a, b) => a.date.best - b.date.best);
  const out: Journey[] = [];
  for (const p of live(space.people)) {
    const stops: Journey['stops'] = [];
    for (const e of events) {
      if (!e.peopleIds.includes(p.id)) continue;
      const place = placeName(e.place!);
      if (stops.length && stops[stops.length - 1].place === place) continue;
      stops.push({ place, year: Math.floor(e.date.best), eventId: e.id });
    }
    if (stops.length >= 2) out.push({ personId: p.id, name: p.name, stops });
  }
  return out.sort((a, b) => b.stops.length - a.stops.length || a.name.localeCompare(b.name));
}

// ---- Interview questions -------------------------------------------------------------------------

export interface Question {
  id: string;
  text: string;
  /** Who it's about (a person in the tree), so the answer can be saved as their story. */
  aboutId?: string;
}

const GENERAL = [
  'What is your earliest memory?',
  'Where did you grow up, and what was the house like?',
  'What were your parents like? What did they do for work?',
  'What stories did your grandparents tell you?',
  'Who in the family was a great storyteller, and what stories did they tell?',
  'Are there any family recipes, sayings or traditions? Where did they come from?',
  'Do you know where our family came from before Australia, and why they left?',
  'Was anyone in the family in a war? What did they say about it, or not say?',
  'Are there photos, letters, medals or papers anyone kept? Who has them now?',
  'What was the hardest time the family went through?',
];

/** Questions to ask living relatives: first about the people in the tree with gaps, then general ones. */
export function interviewQuestions(space: PersonalSpace, thisYear: number, limit = 12): Question[] {
  const people = live(space.people).filter((p) => !p.living);
  const out: Question[] = [];
  for (const p of people) {
    const todo = researchTodo(space, p.id, thisYear);
    const first = p.name.split(/\s+/)[0];
    for (const t of todo) {
      const q =
        t.id === 'no-birth' || t.id === 'birth-year' ? `When and where was ${p.name} born? Is there a birthday anyone remembers?`
        : t.id === 'birth-place' ? `Where was ${p.name} born?`
        : t.id === 'no-death' ? `Do you know when ${p.name} died, or where ${first} is buried?`
        : t.id === 'parents' ? `Who were ${p.name}’s parents?`
        : t.id === 'arrival' ? `How did ${p.name} come to Australia? Was there a ship's name in the family stories?`
        : null;
      if (q) out.push({ id: `q:${t.id}:${p.id}`, text: q, aboutId: p.id });
    }
  }
  const gaps = out.slice(0, Math.max(0, limit - 4));
  return [...gaps, ...GENERAL.map((text, i) => ({ id: `q:general:${i}`, text }))].slice(0, Math.max(limit, 4 + gaps.length));
}

/** The person's first dated event, where an answer about them is saved as a story. */
export function storyAnchor(space: PersonalSpace, person: PersonalPerson): PersonalEvent | undefined {
  const mine = live(space.events).filter((e) => e.peopleIds.includes(person.id)).sort((a, b) => a.date.best - b.date.best);
  return mine.find((e) => e.kind === 'birth') ?? mine[0];
}
