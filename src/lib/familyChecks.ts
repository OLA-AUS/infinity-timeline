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
import type { PersonalEvent, PersonalPerson, PersonalSpace } from './personal';

export interface TreeCheck {
  /** Stable id: "check:<rule>:<ids>", used as the dismissal key. */
  id: string;
  /** "problem" can't be right as recorded; "check" is unusual and worth a look. */
  level: 'problem' | 'check';
  text: string;
  personIds: string[];
  eventId?: string;
}

const MAX_AGE = 110;
const live = <T extends { archived?: boolean }>(xs: T[]) => xs.filter((x) => !x.archived);
const yearOf = (d: FuzzyDate) => Math.floor(d.best);
/** Whole years between two dates, using their best guesses. */
const ageAt = (born: FuzzyDate, at: FuzzyDate) => Math.floor(at.best - born.best);
/** True only when the dates are firm enough that the gap can't be explained by fuzziness. */
const surelyBefore = (a: FuzzyDate, b: FuzzyDate, by = 0) => a.latest + by < b.earliest;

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

export function checkTree(space: PersonalSpace, thisYear: number): TreeCheck[] {
  const people = live(space.people);
  const events = live(space.events);
  const byId = new Map(people.map((p) => [p.id, p]));
  const dates = new Map(people.map((p) => [p.id, lifeDates(p, events)]));
  const out: TreeCheck[] = [];
  const dismissed = new Set(space.dismissed ?? []);
  const push = (c: TreeCheck) => {
    if (!dismissed.has(c.id)) out.push(c);
  };

  for (const p of people) {
    const { born, died } = dates.get(p.id)!;
    if (born && died && surelyBefore(died, born)) {
      push({ id: `check:died-before-born:${p.id}`, level: 'problem', text: `${p.name} is recorded as dying (${yearOf(died)}) before being born (${yearOf(born)}).`, personIds: [p.id] });
    }
    if (born && died && died.earliest - born.latest > MAX_AGE) {
      push({ id: `check:too-old:${p.id}`, level: 'problem', text: `${p.name} would have lived to at least ${Math.floor(died.earliest - born.latest)}. Is one of the dates wrong?`, personIds: [p.id] });
    }
    if (born && !died && p.living && thisYear - born.latest > MAX_AGE) {
      push({ id: `check:living-too-old:${p.id}`, level: 'check', text: `${p.name} is marked living but was born at least ${Math.floor(thisYear - born.latest)} years ago.`, personIds: [p.id] });
    }
    if (born && !died && !p.living && thisYear - born.earliest < 90) {
      push({ id: `check:maybe-living:${p.id}`, level: 'check', text: `${p.name} has no death recorded and was born in ${yearOf(born)}. If still alive, mark them living so they stay private.`, personIds: [p.id] });
    }

    // Parents: ages at the birth, and births after a parent's death.
    for (const parentId of p.parentIds ?? []) {
      const parent = byId.get(parentId);
      if (!parent || !born) continue;
      const pd = dates.get(parentId)!;
      if (pd.born) {
        const age = ageAt(pd.born, born);
        if (surelyBefore(born, pd.born)) {
          push({ id: `check:born-before-parent:${p.id}:${parentId}`, level: 'problem', text: `${p.name} is recorded as born (${yearOf(born)}) before their parent ${parent.name} (${yearOf(pd.born)}).`, personIds: [p.id, parentId] });
        } else if (age < 13) {
          push({ id: `check:young-parent:${p.id}:${parentId}`, level: 'problem', text: `${parent.name} would have been about ${age} when ${p.name} was born.`, personIds: [parentId, p.id] });
        } else if (age > (parent.sex === 'F' ? 55 : 75)) {
          push({ id: `check:old-parent:${p.id}:${parentId}`, level: 'check', text: `${parent.name} would have been about ${age} when ${p.name} was born.`, personIds: [parentId, p.id] });
        }
      }
      if (pd.died) {
        // A father can die up to about 10 months before a birth; a mother can't die before it.
        const grace = parent.sex === 'F' ? 0 : 0.85;
        if (surelyBefore(pd.died, born, grace)) {
          push({ id: `check:born-after-parent-died:${p.id}:${parentId}`, level: 'problem', text: `${p.name} (born ${yearOf(born)}) is recorded as a child of ${parent.name}, who died in ${yearOf(pd.died)}.`, personIds: [p.id, parentId] });
        }
      }
    }
  }

  // Events outside someone's life, and marriages too young.
  for (const e of events) {
    for (const id of e.peopleIds) {
      const p = byId.get(id);
      if (!p) continue;
      const { born, died } = dates.get(id)!;
      if (e.kind === 'birth' || e.kind === 'death') continue;
      if (born && surelyBefore(e.date, born)) {
        push({ id: `check:before-born:${e.id}:${id}`, level: 'problem', text: `“${e.title}” (${yearOf(e.date)}) is before ${p.name} was born (${yearOf(born)}).`, personIds: [id], eventId: e.id });
      } else if (died && surelyBefore(died, e.date, 1) && !AFTER_DEATH.test(e.title)) {
        push({ id: `check:after-died:${e.id}:${id}`, level: 'check', text: `“${e.title}” (${yearOf(e.date)}) is after ${p.name} died (${yearOf(died)}).`, personIds: [id], eventId: e.id });
      }
      if (e.kind === 'marriage' && born && ageAt(born, e.date) < 14 && !surelyBefore(e.date, born)) {
        push({ id: `check:young-marriage:${e.id}:${id}`, level: 'problem', text: `${p.name} would have been about ${ageAt(born, e.date)} at “${e.title}”.`, personIds: [id], eventId: e.id });
      }
    }
  }

  // Probably the same person: same name, births within two years (or both undated with the same parents).
  const groups = new Map<string, PersonalPerson[]>();
  for (const p of people) {
    const k = nameKey(p.name);
    if (k && k !== 'unknown') groups.set(k, [...(groups.get(k) ?? []), p]);
  }
  for (const same of groups.values()) {
    for (let i = 0; i < same.length; i++) {
      for (let j = i + 1; j < same.length; j++) {
        const a = same[i];
        const b = same[j];
        const ba = dates.get(a.id)!.born;
        const bb = dates.get(b.id)!.born;
        const close = ba && bb ? Math.abs(ba.best - bb.best) <= 2 : !ba && !bb && (a.parentIds ?? []).join() === (b.parentIds ?? []).join() && (a.parentIds ?? []).length > 0;
        if (close) push({ id: `check:duplicate:${[a.id, b.id].sort().join(':')}`, level: 'check', text: `${a.name} appears twice${ba ? ` (born ${yearOf(ba)}${bb && yearOf(bb) !== yearOf(ba) ? ` and ${yearOf(bb)}` : ''})` : ''}. The same person, or two people with one name?`, personIds: [a.id, b.id] });
      }
    }
  }

  return out.sort((a, b) => (a.level === b.level ? 0 : a.level === 'problem' ? -1 : 1));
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
