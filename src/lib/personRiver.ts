// "Rivers in rivers": a family river shown one person at a time.
//
// A person's river is their own life: their thread down the middle, locked to their years, with
// their own events along it. Each partner joins alongside from the wedding until a divorce or a
// death parts them. Each child branches off at their birth as a short side-stream with their name
// and how many children and descendants they have; tapping it dives into that child's river,
// which becomes the main stream in turn. Their parents sit at the top ("↑ parents").
// "Whole family from here" draws everyone descended from the current person (and their partners)
// in one river, with the family lifelines (src/lib/lifelines.ts).
//
// People with no dates (common for the living, and for anyone a family book only names) get a
// birth year estimated from their parents, children or partner, marked as an estimate, so they
// always have a place on the river and can be found.
//
// Pure maths, tested in personRiver.test.ts. App.tsx turns the result into river data and lanes.
import type { FuzzyDate } from '../types';
import { familyLayout, familyName, SURNAME_COLORS, type FamilyLayout, type Lifeline } from './lifelines';
import type { PersonalEvent, PersonalPerson } from './personal';

/** The usual gap between a parent's birth and a child's, for estimates (years). */
export const GENERATION = 28;
/** How long a child's branch is drawn on its parent's river before it fades (years). */
const STUB = 6;
/** Without a death date, how long to draw a life (same as the lifelines). */
const LIFESPAN = 75;
/** Breathing room either side of a life, so its first and last events aren't on the edge (years). */
const PAD = 2;

export interface BirthEstimate {
  best: number;
  earliest: number;
  latest: number;
  /** What it was worked out from, said in words beside the date. */
  from: 'events' | 'parents' | 'children' | 'partner';
}

/** A side-stream on a person's river: a child, a partner or their parents. */
export interface Branch {
  personIds: string[];
  kind: 'child' | 'partner' | 'parents';
  year: number;
  slot: number;
  label: string;
  /** e.g. "3 children · 12 descendants" (children only). */
  detail?: string;
}

export interface PersonRiver {
  /** Threads and marker positions, in the same shape as the whole-family lifelines. */
  layout: FamilyLayout;
  /** People whose markers show (◆). */
  people: Set<string>;
  /** Events that show. */
  events: Set<string>;
  branches: Branch[];
  /** The years the river is locked to. */
  window: { start: number; end: number };
}

const live = <T extends { archived?: boolean }>(xs: T[]) => xs.filter((x) => !x.archived);

/** Who is whose child and partner, looked up quickly. */
function family(people: PersonalPerson[], events: PersonalEvent[]) {
  const byId = new Map(people.map((p) => [p.id, p]));
  const parents = (id: string) => (byId.get(id)?.parentIds ?? []).filter((q) => byId.has(q));
  const kids = new Map<string, string[]>();
  for (const p of people) for (const q of parents(p.id)) kids.set(q, [...(kids.get(q) ?? []), p.id]);
  const partners = new Map<string, Set<string>>();
  const link = (a: string, b: string) => {
    if (a === b) return;
    partners.set(a, (partners.get(a) ?? new Set()).add(b));
    partners.set(b, (partners.get(b) ?? new Set()).add(a));
  };
  for (const e of events) if (e.kind === 'marriage' || e.kind === 'divorce') {
    const [a, b] = e.peopleIds.filter((q) => byId.has(q));
    if (a && b) link(a, b);
  }
  for (const p of people) {
    const ps = parents(p.id);
    if (ps.length === 2) link(ps[0], ps[1]); // a child's two parents were a couple
  }
  return { byId, parents, kidsOf: (id: string) => kids.get(id) ?? [], partnersOf: (id: string) => [...(partners.get(id) ?? [])] };
}

/**
 * A birth year for everyone without one: from their own earliest event, else their parents
 * (a generation later), else their children (a generation earlier), else a partner. Repeated so
 * an estimate can lean on another estimate (a grandchild of dated grandparents).
 */
export function estimateBirths(peopleIn: PersonalPerson[], eventsIn: PersonalEvent[]): Map<string, BirthEstimate> {
  const people = live(peopleIn);
  const events = live(eventsIn);
  const F = family(people, events);
  const year = new Map<string, number>();
  for (const p of people) if (p.born) year.set(p.id, p.born.best);
  const out = new Map<string, BirthEstimate>();
  const firstEvent = new Map<string, number>();
  for (const e of events) for (const id of e.peopleIds) {
    if (!Number.isFinite(e.date?.best)) continue;
    firstEvent.set(id, Math.min(firstEvent.get(id) ?? Infinity, e.date.best));
  }
  for (let pass = 0; pass < 8; pass++) {
    let changed = false;
    for (const p of people) {
      if (year.has(p.id)) continue;
      const known = (ids: string[]) => ids.map((q) => year.get(q)).filter((y): y is number => y !== undefined);
      const mean = (ys: number[]) => ys.reduce((a, b) => a + b, 0) / ys.length;
      let est: BirthEstimate | null = null;
      const own = firstEvent.get(p.id);
      const ps = known(F.parents(p.id));
      const ks = known(F.kidsOf(p.id));
      const pt = known(F.partnersOf(p.id));
      if (own !== undefined) est = { best: own - 25, earliest: own - 50, latest: own, from: 'events' };
      else if (ps.length) {
        // Undated brothers and sisters are spread a couple of years apart (oldest first in the
        // tree's order), so they don't all land on the same year.
        const undatedSibs = F.kidsOf(F.parents(p.id)[0]).filter((k) => !F.byId.get(k)?.born && firstEvent.get(k) === undefined);
        const b = mean(ps) + GENERATION + 2 * Math.max(0, undatedSibs.indexOf(p.id));
        est = { best: b, earliest: b - 13, latest: b + 15, from: 'parents' };
      } else if (ks.length) {
        const b = Math.min(...ks) - GENERATION;
        est = { best: b, earliest: b - 15, latest: b + 13, from: 'children' };
      } else if (pt.length) {
        const b = mean(pt);
        est = { best: b, earliest: b - 10, latest: b + 10, from: 'partner' };
      }
      if (est) {
        // Never before a parent could have had them, never after their own first child.
        if (ps.length) est.best = Math.max(est.best, Math.max(...ps) + 15);
        if (ks.length) est.best = Math.min(est.best, Math.min(...ks) - 15);
        est.earliest = Math.min(est.earliest, est.best);
        est.latest = Math.max(est.latest, est.best);
        out.set(p.id, est);
        year.set(p.id, est.best);
        changed = true;
      }
    }
    if (!changed) break;
  }
  return out;
}

/** People with every estimated birth filled in (as a wide, clearly-estimated date). */
export function withEstimates(people: PersonalPerson[], est: Map<string, BirthEstimate>): PersonalPerson[] {
  return people.map((p) => {
    const e = !p.born ? est.get(p.id) : undefined;
    if (!e) return p;
    const born: FuzzyDate = { earliest: e.earliest, latest: e.latest, best: e.best, precision: 'decade', method: 'community', sources: [] };
    return { ...p, born };
  });
}

/** Everyone descended from `id`, nearest first (not including `id`). */
export function descendants(people: PersonalPerson[], id: string): string[] {
  const F = family(live(people), []);
  const seen = new Set<string>([id]);
  const out: string[] = [];
  const queue = [id];
  while (queue.length) {
    for (const k of F.kidsOf(queue.shift()!)) {
      if (seen.has(k)) continue;
      seen.add(k);
      out.push(k);
      queue.push(k);
    }
  }
  return out;
}

/**
 * Where the family river starts: the founder at the top of the tree — someone with no parents
 * recorded, with the most descendants (the earliest born if that ties).
 */
export function oldestAncestor(peopleIn: PersonalPerson[], est: Map<string, BirthEstimate>): string | null {
  const people = live(peopleIn);
  const F = family(people, []);
  const roots = people.filter((p) => !F.parents(p.id).length);
  if (!roots.length) return people[0]?.id ?? null;
  const bornOf = (p: PersonalPerson) => p.born?.best ?? est.get(p.id)?.best ?? Infinity;
  const scored = roots.map((p) => ({ p, n: descendants(people, p.id).length, b: bornOf(p) }));
  scored.sort((a, b) => b.n - a.n || a.b - b.b);
  return scored[0].p.id;
}

/**
 * The line from the top of the tree down to `id`, for the breadcrumb: each step up follows the
 * parent who has parents of their own recorded (the bloodline), else the first parent.
 */
export function lineage(peopleIn: PersonalPerson[], id: string): string[] {
  const F = family(live(peopleIn), []);
  const out = [id];
  const seen = new Set(out);
  for (let cur = id; ; ) {
    const ps = F.parents(cur).filter((q) => !seen.has(q));
    if (!ps.length) break;
    cur = ps.find((q) => F.parents(q).length) ?? ps[0];
    out.unshift(cur);
    seen.add(cur);
  }
  return out;
}

const colorFor = (names: Map<string, string>, name: string) => {
  const f = familyName(name);
  if (!names.has(f)) names.set(f, SURNAME_COLORS[names.size % SURNAME_COLORS.length]);
  return names.get(f)!;
};

/** One person's river: their life, their partners alongside, their children branching off. */
export function personRiver(peopleIn: PersonalPerson[], eventsIn: PersonalEvent[], focusId: string, now: number): PersonRiver | null {
  const events = live(eventsIn);
  const est = estimateBirths(peopleIn, events);
  const people = withEstimates(live(peopleIn), est);
  const F = family(people, events);
  const P = F.byId.get(focusId);
  if (!P) return null;
  const bornOf = (id: string) => F.byId.get(id)?.born?.best;
  const start = bornOf(focusId) ?? now - 30;
  const ownEvents = events.filter((e) => e.peopleIds.includes(focusId) && Number.isFinite(e.date?.best));
  const lastOwn = Math.max(start, ...ownEvents.map((e) => e.date.best));
  let end = P.died?.best ?? (P.living ? now : Math.min(now, Math.max(lastOwn, start + LIFESPAN)));
  end = Math.max(end, lastOwn);

  const names = new Map<string, string>();
  const lines: Lifeline[] = [];
  const eventSlot = new Map<string, number>();
  const personSlot = new Map<string, number>([[focusId, 0]]);
  const shownPeople = new Set<string>([focusId]);
  const shownEvents = new Set<string>(ownEvents.map((e) => e.id));
  const branches: Branch[] = [];

  // ---- Partners, side by side on the left, from the wedding until they part ----
  const marriages = events.filter((e) => (e.kind === 'marriage' || e.kind === 'divorce') && e.peopleIds.includes(focusId));
  const kids = F.kidsOf(focusId).sort((a, b) => (bornOf(a) ?? 0) - (bornOf(b) ?? 0));
  const partnerIds = [...new Set([...F.partnersOf(focusId), ...kids.flatMap((k) => F.parents(k))])].filter((q) => q !== focusId);
  const together = partnerIds.map((q) => {
    const wed = marriages.filter((e) => e.kind === 'marriage' && e.peopleIds.includes(q)).map((e) => e.date.best);
    const div = marriages.filter((e) => e.kind === 'divorce' && e.peopleIds.includes(q)).map((e) => e.date.best);
    const theirKids = kids.filter((k) => F.parents(k).includes(q)).map((k) => bornOf(k)).filter((y): y is number => y !== undefined);
    const from = wed.length ? Math.min(...wed) : theirKids.length ? Math.min(...theirKids) - 1 : start + 25;
    const Q = F.byId.get(q)!;
    const deaths = [Q.died?.best, P.died?.best].filter((y): y is number => y !== undefined && y >= from);
    const to = Math.min(end, ...(div.length ? [Math.max(...div)] : []), ...deaths, ...(deaths.length || div.length ? [] : [end]));
    return { id: q, from, to: Math.max(to, from + 1), divorced: div.length > 0 };
  }).sort((a, b) => a.from - b.from);
  // Partners who overlap in time take the next column out.
  const partnerCol = new Map<string, number>();
  together.forEach((t, i) => {
    let col = -1;
    while (together.slice(0, i).some((o) => partnerCol.get(o.id) === col && o.from < t.to && t.from < o.to)) col -= 1;
    partnerCol.set(t.id, col);
  });
  for (const t of together) {
    const Q = F.byId.get(t.id)!;
    const col = partnerCol.get(t.id)!;
    const pts = [{ year: t.from - 2, slot: col - 1.2 }, { year: t.from, slot: col }, { year: t.to, slot: col }];
    if (t.divorced) pts.push({ year: t.to + 2, slot: col - 1.2 });
    lines.push({ personId: t.id, name: Q.name, color: colorFor(names, Q.name), points: pts, openEnded: false });
    personSlot.set(t.id, col);
    shownPeople.add(t.id);
    for (const e of marriages.filter((m) => m.peopleIds.includes(t.id))) {
      shownEvents.add(e.id);
      eventSlot.set(e.id, col / 2);
    }
    // The partner's death while they were together shows on their thread.
    for (const e of events) {
      if (e.kind === 'death' && e.peopleIds.includes(t.id) && e.date.best >= t.from && e.date.best <= t.to + 0.5) {
        shownEvents.add(e.id);
        eventSlot.set(e.id, col);
      }
    }
    branches.push({ personIds: [t.id], kind: 'partner', year: t.from + 1, slot: col - 0.6, label: Q.name });
  }

  // ---- Their own thread, down the middle ----
  lines.unshift({ personId: focusId, name: P.name, color: colorFor(names, P.name), points: [{ year: start, slot: 0 }, { year: end, slot: 0 }], openEnded: !P.died && !P.living });
  for (const e of ownEvents) if (!eventSlot.has(e.id)) eventSlot.set(e.id, 0);

  // ---- Children, branching off to the right at their birth ----
  kids.forEach((k, i) => {
    const K = F.byId.get(k)!;
    const b = bornOf(k);
    if (b === undefined) return;
    const other = F.parents(k).find((q) => q !== focusId);
    const fromSlot = other !== undefined && partnerCol.has(other) ? partnerCol.get(other)! / 2 : 0;
    const slot = 1.2 + (i % 3) * 1.4; // three columns, so close-together brothers and sisters don't share a label spot
    lines.push({ personId: k, name: K.name, color: colorFor(names, K.name), points: [{ year: b, slot: fromSlot }, { year: b + 2, slot }, { year: b + STUB, slot }], openEnded: true });
    for (const e of events) if (e.kind === 'birth' && e.peopleIds[0] === k) {
      shownEvents.add(e.id);
      eventSlot.set(e.id, fromSlot);
    }
    personSlot.set(k, fromSlot);
    const n = F.kidsOf(k).length;
    const all = descendants(people, k).length;
    const estimated = est.has(k) ? ' (born about ' + Math.round(b) + ', estimated)' : '';
    branches.push({
      personIds: [k],
      kind: 'child',
      year: b + STUB,
      slot,
      label: K.name + estimated,
      detail: n ? `${n} ${n === 1 ? 'child' : 'children'}${all > n ? ` · ${all} descendants` : ''}` : 'no children recorded',
    });
    end = Math.max(end, b + STUB + 1);
  });

  // ---- Up to their parents ----
  const parents = F.parents(focusId);
  if (parents.length) {
    branches.push({ personIds: parents, kind: 'parents', year: start, slot: 0, label: parents.map((q) => F.byId.get(q)!.name).join(' & ') });
  }

  const slots = [...personSlot.values(), ...lines.flatMap((l) => l.points.map((p) => p.slot))];
  const width = Math.ceil(Math.max(...slots.map(Math.abs)) * 2) + 2;
  return {
    layout: { lines, eventSlot, personSlot, homeSlot: new Map(personSlot), width },
    people: shownPeople,
    events: shownEvents,
    branches,
    window: { start: start - PAD, end: Math.min(now + 1, end + PAD) },
  };
}

/** Everyone descended from `rootId`, with their partners, in one river of lifelines. */
export function wholeFamilyRiver(peopleIn: PersonalPerson[], eventsIn: PersonalEvent[], rootId: string, now: number): PersonRiver | null {
  const events = live(eventsIn);
  const est = estimateBirths(peopleIn, events);
  const people = withEstimates(live(peopleIn), est);
  const F = family(people, events);
  if (!F.byId.has(rootId)) return null;
  const blood = [rootId, ...descendants(people, rootId)];
  const ids = new Set<string>(blood);
  for (const id of blood) for (const q of F.partnersOf(id)) ids.add(q);
  const subset = people.filter((p) => ids.has(p.id));
  const subEvents = events.filter((e) => e.peopleIds.some((q) => ids.has(q)));
  const layout = familyLayout(subset, subEvents, now);
  const years = layout.lines.flatMap((l) => l.points.map((p) => p.year));
  const start = F.byId.get(rootId)!.born?.best ?? Math.min(...years);
  const end = Math.max(...years, start + 1);
  return {
    layout,
    people: ids,
    events: new Set(subEvents.map((e) => e.id)),
    branches: [],
    window: { start: start - PAD, end: Math.min(now + 1, end + PAD) },
  };
}
