// Family tools, part 2: checking a family tree, and what's left to find.
//
//   • checkTree: things that can't be right, or need a second look: a mother aged 9 at a birth,
//     a child born a year after their father died, someone living to 130, an event before
//     someone was born, two entries that are probably the same person. Each check says why,
//     names the people, and can be dismissed ("that's right") so it stops showing.
//   • researchTodo: for one person, what's still missing (a birth date, a place, a source,
//     their parents…), so research has a list to work through.
//
// Pure, tested in familyChecks.test.ts. Nothing here changes the tree.
import type { FuzzyDate } from '../types';
import { formatPrecise } from './dates';
import type { IssueType, PersonalEvent, PersonalPerson, PersonalSpace } from './personal';

export interface TreeCheck {
  /** Stable id: "check:<rule>:<ids>", used as the dismissal key. */
  id: string;
  /** "problem" can't be right as recorded; "check" is unusual and worth a look; "info" is just so you know. */
  level: 'problem' | 'check' | 'info';
  /** What kind of thing it is, for grouping in the review list. */
  type: IssueType;
  text: string;
  personIds: string[];
  eventId?: string;
  /** For two versions of one fact (two death dates…): each version, as an event. */
  eventIds?: string[];
}

const MAX_AGE = 110;
/** Ages at a birth outside these are flagged (spec section 5). */
export const PARENT_AGES = { mother: [12, 55], father: [14, 80] } as const;
const live = <T extends { archived?: boolean }>(xs: T[]) => xs.filter((x) => !x.archived);
const yearOf = (d: FuzzyDate) => Math.floor(d.best);
/** Whole years between two dates, using their best guesses. */
const ageAt = (born: FuzzyDate, at: FuzzyDate) => Math.floor(at.best - born.best);
/** True only when the dates are firm enough that the gap can't be explained by fuzziness. */
const surelyBefore = (a: FuzzyDate, b: FuzzyDate, by = 0) => a.latest + by < b.earliest;
const overlap = (a: FuzzyDate, b: FuzzyDate) => a.earliest <= b.latest && b.earliest <= a.latest;

/** Normalised name for duplicate checks: lower case, no punctuation, single spaces. */
export function nameKey(name: string): string {
  return name.normalize('NFKD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z ]/g, ' ').replace(/\s+/g, ' ').trim();
}

/** A person's birth and death, from their own dates or their birth / death events. */
export function lifeDates(p: PersonalPerson, events: PersonalEvent[]): { born?: FuzzyDate; died?: FuzzyDate } {
  const mine = events.filter((e) => e.peopleIds.includes(p.id));
  return {
    born: p.born ?? mine.find((e) => e.kind === 'birth')?.date,
    died: p.died ?? mine.find((e) => e.kind === 'death')?.date,
  };
}

/** Events that may sensibly come after a death (burial, probate, a will read, a memorial…). */
const AFTER_DEATH = /\b(burial|buried|cremat|probate|will|memorial|funeral|grave|headstone|obituary|inquest|estate)\b/i;
const BURIAL = /^(Burial|Cremation) of /;
/** "Aged 82." in an event's details (GEDCOM AGE, or a bundle's age). Months and days are ignored. */
const STATED_AGE = /\bAged (?:about )?(\d{1,3})(?: years?)?\./;

/** Places written different ways: "Mt Blackwood" and "Mount Blackwood", "St. Mary's" and "Saint Marys". */
export function placeKey(place: string): string {
  return nameKey(place.replace(/\bMt\.?\s/gi, 'Mount ').replace(/\bSt\.?\s/gi, 'Saint ').replace(/'s\b/g, 's')).replace(/ /g, '');
}

/** How different two words are (insertions, deletions, swaps of one letter). */
function editDistance(a: string, b: string): number {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length];
}

export function checkTree(space: PersonalSpace, thisYear: number): TreeCheck[] {
  const people = live(space.people);
  const events = live(space.events);
  const byId = new Map(people.map((p) => [p.id, p]));
  const dates = new Map(people.map((p) => [p.id, lifeDates(p, events)]));
  const eventsOf = new Map<string, PersonalEvent[]>();
  for (const e of events) for (const id of e.peopleIds) eventsOf.set(id, [...(eventsOf.get(id) ?? []), e]);
  const out: TreeCheck[] = [];
  const dismissed = new Set(space.dismissed ?? []);
  const push = (c: TreeCheck) => {
    if (!dismissed.has(c.id)) out.push(c);
  };

  for (const p of people) {
    const { born, died } = dates.get(p.id)!;
    const mine = eventsOf.get(p.id) ?? [];
    if (born && died && surelyBefore(died, born)) {
      push({ id: `check:died-before-born:${p.id}`, level: 'problem', type: 'out-of-range', text: `${p.name} is recorded as dying (${yearOf(died)}) before being born (${yearOf(born)}).`, personIds: [p.id] });
    }
    if (born && died && died.earliest - born.latest > MAX_AGE) {
      push({ id: `check:too-old:${p.id}`, level: 'problem', type: 'out-of-range', text: `${p.name} would have lived to at least ${Math.floor(died.earliest - born.latest)}. Is one of the dates wrong?`, personIds: [p.id] });
    }
    if (born && !died && p.living && thisYear - born.latest > MAX_AGE) {
      push({ id: `check:living-too-old:${p.id}`, level: 'check', type: 'out-of-range', text: `${p.name} is marked living but was born at least ${Math.floor(thisYear - born.latest)} years ago.`, personIds: [p.id] });
    }
    if (p.living && born && thisYear - born.earliest < 18) {
      push({ id: `check:minor:${p.id}`, level: 'check', type: 'privacy', text: `${p.name} may be under 18. Keep only their name, birth date and place.`, personIds: [p.id] });
    }

    // Two different dates for one birth, death or burial: two pages that disagree.
    const groups: [string, (e: PersonalEvent) => boolean][] = [['birth', (e) => e.kind === 'birth'], ['death', (e) => e.kind === 'death'], ['burial', (e) => BURIAL.test(e.title)]];
    for (const [what, is] of groups) {
      const these = mine.filter(is);
      for (let i = 0; i < these.length; i++) {
        for (let j = i + 1; j < these.length; j++) {
          if (overlap(these[i].date, these[j].date)) continue;
          const ids = [these[i].id, these[j].id].sort();
          push({ id: `check:two-dates:${ids.join(':')}`, level: 'problem', type: 'conflict', text: `Two different ${what} dates for ${p.name}: ${formatPrecise(these[i].date)} and ${formatPrecise(these[j].date)}.`, personIds: [p.id], eventIds: ids });
        }
      }
    }

    // A burial before the death.
    const burial = mine.find((e) => BURIAL.test(e.title));
    if (burial && died && surelyBefore(burial.date, died)) {
      push({ id: `check:buried-before-died:${burial.id}`, level: 'problem', type: 'out-of-range', text: `${p.name} is recorded as buried (${yearOf(burial.date)}) before dying (${yearOf(died)}).`, personIds: [p.id], eventId: burial.id });
    }

    // A stated age that doesn't fit the birth year ("died 1886 aged 82", born 1781).
    if (born && born.latest - born.earliest <= 2.5) {
      for (const e of mine) {
        const m = STATED_AGE.exec(e.summary ?? '');
        if (!m || e.date.latest - e.date.earliest > 2.5) continue;
        const stated = Number(m[1]);
        const actual = e.date.best - born.best;
        if (Math.abs(actual - stated) > 2.5) {
          push({ id: `check:age-mismatch:${e.id}:${p.id}`, level: 'check', type: 'out-of-range', text: `“${e.title}” says aged ${stated}, but born ${yearOf(born)} would make ${p.name} about ${Math.floor(actual)} in ${yearOf(e.date)}.`, personIds: [p.id], eventId: e.id });
        }
      }
    }

    // Parents: ages at the birth, births after a parent's death, and before the parents married.
    for (const parentId of p.parentIds ?? []) {
      const parent = byId.get(parentId);
      if (!parent || !born) continue;
      const pd = dates.get(parentId)!;
      if (pd.born) {
        const age = ageAt(pd.born, born);
        const [young, old] = parent.sex === 'F' ? PARENT_AGES.mother : parent.sex === 'M' ? PARENT_AGES.father : [PARENT_AGES.mother[0], PARENT_AGES.father[1]];
        if (surelyBefore(born, pd.born)) {
          push({ id: `check:born-before-parent:${p.id}:${parentId}`, level: 'problem', type: 'out-of-range', text: `${p.name} is recorded as born (${yearOf(born)}) before their parent ${parent.name} (${yearOf(pd.born)}).`, personIds: [p.id, parentId] });
        } else if (age < young) {
          push({ id: `check:young-parent:${p.id}:${parentId}`, level: 'problem', type: 'out-of-range', text: `${parent.name} would have been about ${age} when ${p.name} was born.`, personIds: [parentId, p.id] });
        } else if (age > old) {
          push({ id: `check:old-parent:${p.id}:${parentId}`, level: 'check', type: 'out-of-range', text: `${parent.name} would have been about ${age} when ${p.name} was born.`, personIds: [parentId, p.id] });
        }
      }
      if (pd.died) {
        // A father can die up to about 10 months before a birth; a mother can't die before it.
        const mother = parent.sex === 'F';
        if (surelyBefore(pd.died, born, mother ? 0 : 0.85)) {
          push({ id: `check:born-after-parent-died:${p.id}:${parentId}`, level: mother ? 'problem' : 'info', type: 'out-of-range', text: `${p.name} (born ${yearOf(born)}) is recorded as a child of ${parent.name}, who died in ${yearOf(pd.died)}.`, personIds: [p.id, parentId] });
        }
      }
    }
    const [a, b] = p.parentIds ?? [];
    if (born && a && b) {
      const marriage = events.find((e) => e.kind === 'marriage' && e.peopleIds.includes(a) && e.peopleIds.includes(b));
      if (marriage && surelyBefore(born, marriage.date)) {
        push({ id: `check:born-before-marriage:${p.id}`, level: 'info', type: 'out-of-range', text: `${p.name} (born ${yearOf(born)}) was born before ${byId.get(a)?.name} and ${byId.get(b)?.name} married (${yearOf(marriage.date)}).`, personIds: [p.id, a, b], eventId: marriage.id });
      }
    }

    // A big age gap between partners (just so you know).
    for (const q of p.partnerIds ?? []) {
      if (q < p.id) continue;
      const qb = dates.get(q)?.born;
      if (born && qb && Math.abs(born.best - qb.best) > 40) {
        push({ id: `check:partner-gap:${p.id}:${q}`, level: 'info', type: 'out-of-range', text: `${p.name} and ${byId.get(q)?.name} were born about ${Math.round(Math.abs(born.best - qb.best))} years apart.`, personIds: [p.id, q] });
      }
    }
  }

  // Someone who is their own ancestor (a loop in the parents).
  const ancestorOf = (start: string): boolean => {
    const seen = new Set<string>();
    const stack = [...(byId.get(start)?.parentIds ?? [])];
    while (stack.length) {
      const id = stack.pop()!;
      if (id === start) return true;
      if (seen.has(id)) continue;
      seen.add(id);
      stack.push(...(byId.get(id)?.parentIds ?? []));
    }
    return false;
  };
  for (const p of people) {
    if (ancestorOf(p.id)) push({ id: `check:own-ancestor:${p.id}`, level: 'problem', type: 'out-of-range', text: `${p.name} is recorded as their own ancestor. A parent link is wrong somewhere.`, personIds: [p.id] });
  }

  // Events outside someone's life, and marriages too young.
  for (const e of events) {
    for (const id of e.peopleIds) {
      const p = byId.get(id);
      if (!p) continue;
      const { born, died } = dates.get(id)!;
      if (e.kind === 'birth' || e.kind === 'death') continue;
      if (born && surelyBefore(e.date, born)) {
        push({ id: `check:before-born:${e.id}:${id}`, level: 'problem', type: 'out-of-range', text: `“${e.title}” (${yearOf(e.date)}) is before ${p.name} was born (${yearOf(born)}).`, personIds: [id], eventId: e.id });
      } else if (died && surelyBefore(died, e.date, 1) && !AFTER_DEATH.test(e.title)) {
        push({ id: `check:after-died:${e.id}:${id}`, level: 'check', type: 'out-of-range', text: `“${e.title}” (${yearOf(e.date)}) is after ${p.name} died (${yearOf(died)}).`, personIds: [id], eventId: e.id });
      }
      if (e.kind === 'marriage' && born && ageAt(born, e.date) < 14 && !surelyBefore(e.date, born)) {
        push({ id: `check:young-marriage:${e.id}:${id}`, level: 'problem', type: 'out-of-range', text: `${p.name} would have been about ${ageAt(born, e.date)} at “${e.title}”.`, personIds: [id], eventId: e.id });
      }
    }
  }

  // Probably the same person: same name, births within two years (or both undated with the same parents).
  const groups = new Map<string, PersonalPerson[]>();
  for (const p of people) {
    const k = nameKey(p.name);
    if (k && k !== 'unknown') groups.set(k, [...(groups.get(k) ?? []), p]);
  }
  const sameParents = (a: PersonalPerson, b: PersonalPerson) => (a.parentIds ?? []).length > 0 && [...(a.parentIds ?? [])].sort().join() === [...(b.parentIds ?? [])].sort().join();
  for (const same of groups.values()) {
    for (let i = 0; i < same.length; i++) {
      for (let j = i + 1; j < same.length; j++) {
        const a = same[i];
        const b = same[j];
        const ba = dates.get(a.id)!.born;
        const bb = dates.get(b.id)!.born;
        const close = ba && bb ? Math.abs(ba.best - bb.best) <= 2 : !ba && !bb && sameParents(a, b);
        if (close) push({ id: `check:duplicate:${[a.id, b.id].sort().join(':')}`, level: 'check', type: 'possible-duplicate', text: `${a.name} appears twice${ba ? ` (born ${yearOf(ba)}${bb && yearOf(bb) !== yearOf(ba) ? ` and ${yearOf(bb)}` : ''})` : ''}. The same person, or two people with one name?`, personIds: [a.id, b.id] });
        else if (sameParents(a, b)) push({ id: `check:same-name-siblings:${[a.id, b.id].sort().join(':')}`, level: 'info', type: 'possible-duplicate', text: `Two children of the same parents are both called ${a.name}${ba && bb ? ` (born ${yearOf(ba)} and ${yearOf(bb)})` : ''}. Common when an earlier child died young.`, personIds: [a.id, b.id] });
      }
    }
  }

  // The same name spelled a little differently, born within two years: maybe one person.
  const dated = people.filter((p) => dates.get(p.id)!.born && nameKey(p.name).includes(' '));
  for (let i = 0; i < dated.length; i++) {
    for (let j = i + 1; j < dated.length; j++) {
      const a = dated[i];
      const b = dated[j];
      const ka = nameKey(a.name);
      const kb = nameKey(b.name);
      if (ka === kb || Math.abs(dates.get(a.id)!.born!.best - dates.get(b.id)!.born!.best) > 2) continue;
      const [ga, ...sa] = ka.split(' ');
      const [gb, ...sb] = kb.split(' ');
      const surA = sa.join(' ');
      const surB = sb.join(' ');
      if (ga === gb && surA !== surB && editDistance(surA, surB) <= 2 && Math.min(surA.length, surB.length) >= 4) {
        push({ id: `check:spelling:${[a.id, b.id].sort().join(':')}`, level: 'info', type: 'possible-duplicate', text: `${a.name} and ${b.name} were born within two years of each other. The same person spelled two ways?`, personIds: [a.id, b.id] });
      }
    }
  }

  // Places written different ways.
  const placeGroups = new Map<string, Map<string, string[]>>();
  for (const e of events) {
    if (!e.place) continue;
    const k = placeKey(e.place);
    const m = placeGroups.get(k) ?? new Map<string, string[]>();
    m.set(e.place, [...(m.get(e.place) ?? []), e.id]);
    placeGroups.set(k, m);
  }
  for (const [k, variants] of placeGroups) {
    if (variants.size < 2) continue;
    const names = [...variants.keys()];
    push({ id: `check:place-spelling:${k}`, level: 'info', type: 'out-of-range', text: `One place written ${names.length} ways: ${names.map((n) => `“${n}”`).join(', ')}.`, personIds: [], eventIds: [...variants.values()].flat() });
  }

  // Facts with no source (grouped), and everyone kept private (grouped).
  const unsourced = events.filter((e) => (e.kind === 'birth' || e.kind === 'death' || e.kind === 'marriage') && !e.sourceIds.length && !e.date.sources.length);
  if (unsourced.length) {
    push({ id: 'check:unsourced', level: 'info', type: 'missing', text: `${unsourced.length} birth, marriage or death ${unsourced.length === 1 ? 'record has' : 'records have'} no source yet.`, personIds: [...new Set(unsourced.flatMap((e) => e.peopleIds))], eventIds: unsourced.map((e) => e.id) });
  }
  const living = people.filter((p) => p.living);
  if (living.length) {
    push({ id: 'check:living', level: 'info', type: 'privacy', text: `${living.length} ${living.length === 1 ? 'person is' : 'people are'} treated as living, so they stay private. Set anyone by hand if that's wrong.`, personIds: living.map((p) => p.id) });
  }

  const rank = { problem: 0, check: 1, info: 2 };
  return out.sort((a, b) => rank[a.level] - rank[b.level]);
}

export interface TodoItem {
  id: string;
  text: string;
  /** What kind of record would answer it, for the "Find records" tab. */
  hint?: string;
}

/** What's still missing for one person, most useful first. */
export function researchTodo(space: PersonalSpace, personId: string, thisYear: number): TodoItem[] {
  const p = space.people.find((x) => x.id === personId);
  if (!p) return [];
  const events = live(space.events).filter((e) => e.peopleIds.includes(personId));
  const { born, died } = lifeDates(p, live(space.events));
  const todo: TodoItem[] = [];
  const birth = events.find((e) => e.kind === 'birth');
  const death = events.find((e) => e.kind === 'death');
  if (!born) todo.push({ id: 'no-birth', text: 'No birth date yet.', hint: 'a birth or baptism record, or an age on a census, marriage or death record' });
  else if (born.precision !== 'day' && born.precision !== 'month') todo.push({ id: 'birth-year', text: `Birth known only roughly (${born.latest - born.earliest > 1.5 ? `${Math.floor(born.earliest)}–${Math.floor(born.latest)}` : Math.floor(born.best)}).`, hint: 'a birth or baptism record' });
  if (birth && !birth.place) todo.push({ id: 'birth-place', text: 'Where they were born.', hint: 'a birth, baptism or census record' });
  if (!died && !p.living && born && thisYear - born.best > 90) todo.push({ id: 'no-death', text: 'No death recorded.', hint: 'a death record, death notice, probate or headstone' });
  if (death && !death.place) todo.push({ id: 'death-place', text: 'Where they died or are buried.', hint: 'a death record, cemetery index or death notice' });
  if (!(p.parentIds ?? []).length) todo.push({ id: 'parents', text: 'Their parents.', hint: 'a birth, baptism or marriage record (these often name parents)' });
  const vital = events.filter((e) => e.kind === 'birth' || e.kind === 'death' || e.kind === 'marriage');
  const unsourced = vital.filter((e) => !e.sourceIds.length && !e.date.sources.length);
  if (unsourced.length) todo.push({ id: 'unsourced', text: `No source for ${unsourced.map((e) => `“${e.title}”`).join(', ')}.`, hint: 'the certificate, register entry or index that records it' });
  if (!events.some((e) => e.kind === 'arrival') && /\b(convict|emigra|immigra|arriv|ship|voyage)\b/i.test([p.note, ...events.map((e) => `${e.title} ${e.summary}`)].join(' '))) {
    todo.push({ id: 'arrival', text: 'How and when they arrived (a ship is mentioned, but no arrival is recorded).', hint: 'a shipping list, convict indent or assisted-immigrant record' });
  }
  return todo;
}
