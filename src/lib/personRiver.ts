// "Rivers in rivers": a family river shown one person at a time.
//
// A person's river is their own life: their thread down the middle, locked to their years, with
// their own events along it. Each partner joins alongside from the wedding until a divorce or a
// death parts them. Each child branches off at their birth as a short side-stream with their name
// and how many children and descendants they have; tapping it dives into that child's river,
// which becomes the main stream in turn. Their parents sit at the top ("↑ parents").
// A partner's thread starts at their own birth and is dashed until the wedding, so you can see
// where they came from; a couple with no wedding recorded get a "together by about…" marker.
// Children get a column each, packed so close-together brothers and sisters sit side by side
// and their branches don't run into each other. Children's birth dots carry no label (their
// branch already names them), which keeps a big family readable.
// "Whole family from here" draws everyone descended from the current person (and their partners)
// in one river, with the family lifelines (src/lib/lifelines.ts).
// "Family history" (ancestryRiver) is the other way: every known direct ancestor, both sides,
// as streams that flow together generation by generation into the person, like tributaries into
// a river; brothers and sisters along the way show only lightly.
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
/** Years a child's name needs below the next branch in the same column. */
const CHIP_YEARS = 3;
/** On a family-history river: how long an ancestor's stream takes to flow into their child's, and a brother or sister's light branch. */
const BEND_YEARS = 4;
const SIB_STUB = 3;
/** Roughly how wide a child's name tag is, in thread slots. */
const CHIP_WIDTH = 2.6;

/** Ids of the markers made up for the river (never saved): an estimated birth, a couple with no wedding. */
export const VIRTUAL = 'virtual-';
const virtualBirth = (personId: string) => `${VIRTUAL}birth-${personId}`;
/** The person a made-up marker is about, from its id. */
export function virtualPerson(localId: string): string | null {
  const m = /^virtual-(?:birth|together)-(.+?)(?:~.*)?$/.exec(localId);
  return m ? m[1] : null;
}

export interface BirthEstimate {
  best: number;
  earliest: number;
  latest: number;
  /** What it was worked out from, said in words beside the date. */
  from: 'events' | 'parents' | 'children' | 'partner';
}

/** A side-stream on a person's river: a child, a partner or their parents (or, on a family-history river, an ancestor or a brother or sister). */
export interface Branch {
  personIds: string[];
  kind: 'child' | 'partner' | 'parents' | 'ancestor' | 'sibling';
  year: number;
  slot: number;
  label: string;
  /** e.g. "3 children · 12 descendants" (children only). */
  detail?: string;
  /** The colour of the thread it belongs to, so the name and its line can be matched up. */
  color?: string;
}

export interface PersonRiver {
  /** Threads and marker positions, in the same shape as the whole-family lifelines. */
  layout: FamilyLayout;
  /** People whose markers show (◆). */
  people: Set<string>;
  /** Events that show. */
  events: Set<string>;
  /** Events drawn as dots without a label (their branch names them). */
  quiet: Set<string>;
  /** Markers made up for this river only (estimated births, "together by about…"): never saved. */
  virtual: PersonalEvent[];
  branches: Branch[];
  /** The years the river is locked to. */
  window: { start: number; end: number };
  /**
   * Where the camera should sit sideways as you travel (thread slots by year): on a family-history
   * river it follows the line down from the earliest ancestor to the person. Absent: stay centred.
   */
  sidePath?: { year: number; slot: number }[];
}

/** The slot along a `sidePath` at `year` (straight between its points, held at either end). */
export function slotAlong(path: { year: number; slot: number }[], year: number): number {
  if (!path.length) return 0;
  if (year <= path[0].year) return path[0].slot;
  for (let i = 1; i < path.length; i++) {
    const a = path[i - 1];
    const b = path[i];
    if (year <= b.year) return b.year === a.year ? b.slot : a.slot + ((b.slot - a.slot) * (year - a.year)) / (b.year - a.year);
  }
  return path[path.length - 1].slot;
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

/** A made-up birth marker for someone whose birth is only estimated. */
function estimatedBirth(p: PersonalPerson, e: BirthEstimate): PersonalEvent {
  return {
    id: virtualBirth(p.id),
    title: `Birth of ${p.name} (about ${Math.round(e.best)}, estimated)`,
    date: { earliest: e.earliest, latest: e.latest, best: e.best, precision: 'decade', method: 'community', sources: [] },
    summary: `No birth date in the tree: estimated from their ${e.from === 'events' ? 'own records' : e.from}. Add the date on their page.`,
    peopleIds: [p.id],
    sourceIds: [],
    kind: 'birth',
  };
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
  const shownEvents = new Set<string>(ownEvents.map((e) => e.id));
  const quiet = new Set<string>();
  const virtual: PersonalEvent[] = [];
  const branches: Branch[] = [];
  const birthEvent = (id: string) => events.find((e) => e.kind === 'birth' && e.peopleIds[0] === id);
  /** Show someone's birth as a dot at `slot`: their own birth event, or an estimated one. */
  const showBirth = (id: string, slot: number, label: boolean) => {
    const real = birthEvent(id);
    const e = est.get(id);
    const ev = real ?? (e ? estimatedBirth(F.byId.get(id)!, e) : null);
    if (!ev) return;
    if (!real) virtual.push(ev);
    shownEvents.add(ev.id);
    eventSlot.set(ev.id, slot);
    if (!label) quiet.add(ev.id);
  };
  if (!birthEvent(focusId)) showBirth(focusId, 0, true);

  // ---- Partners, side by side on the left: from their own birth (dashed) to the wedding, then
  // alongside until they part ----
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
    return { id: q, from, to: Math.max(to, from + 1), divorced: div.length > 0, wedded: wed.length > 0 };
  }).sort((a, b) => a.from - b.from);
  // Partners who overlap in time (birth to parting) take the next column out.
  const span = (t: (typeof together)[number]) => [Math.min(t.from - 2, bornOf(t.id) ?? t.from), t.to] as const;
  const partnerCol = new Map<string, number>();
  together.forEach((t, i) => {
    let col = -1;
    const [a0, a1] = span(t);
    while (together.slice(0, i).some((o) => partnerCol.get(o.id) === col && span(o)[0] < a1 && a0 < span(o)[1])) col -= 1;
    partnerCol.set(t.id, col);
  });
  let early = 0; // partners born before this life starts: their names are staggered at the start
  for (const t of together) {
    const Q = F.byId.get(t.id)!;
    const col = partnerCol.get(t.id)!;
    const out = col - 1.2;
    const qb = bornOf(t.id);
    // Their thread starts at their birth, or at the start of this river if they were born before it.
    const first = qb === undefined ? undefined : Math.max(qb, start - PAD);
    const pts = [{ year: t.from - 2, slot: out }, { year: t.from, slot: col }, { year: t.to, slot: col }];
    if (first !== undefined && first < t.from - 2) pts.unshift({ year: first, slot: out });
    if (t.divorced) pts.push({ year: t.to + 2, slot: out });
    lines.push({ personId: t.id, name: Q.name, color: colorFor(names, Q.name), points: pts, openEnded: false, dashedUntil: t.from });
    personSlot.set(t.id, out);
    // Their birth dot carries no label: their name tag (with the year) sits right by it.
    if (qb !== undefined && qb >= start - PAD && qb < t.from - 2) showBirth(t.id, out, false);
    for (const e of marriages.filter((m) => m.peopleIds.includes(t.id))) {
      shownEvents.add(e.id);
      eventSlot.set(e.id, col / 2);
    }
    if (!t.wedded) {
      // No wedding recorded (a partner known only as a child's other parent): a marker where
      // they come together, so the join isn't a mystery.
      const v: PersonalEvent = {
        id: `${VIRTUAL}together-${t.id}~${focusId}`,
        title: `${Q.name} and ${P.name} together by about ${Math.round(t.from)} (no marriage recorded)`,
        date: { earliest: t.from - 4, latest: t.from + 1, best: t.from, precision: 'year', method: 'community', sources: [] },
        summary: 'Worked out from their first child. Add the marriage, if it’s known, to place it exactly.',
        peopleIds: [t.id, focusId],
        sourceIds: [],
        kind: 'marriage',
      };
      virtual.push(v);
      shownEvents.add(v.id);
      eventSlot.set(v.id, col / 2);
    }
    // The partner's death while they were together shows on their thread.
    for (const e of events) {
      if (e.kind === 'death' && e.peopleIds.includes(t.id) && e.date.best >= t.from && e.date.best <= t.to + 0.5) {
        shownEvents.add(e.id);
        eventSlot.set(e.id, col);
      }
    }
    // Their name where their thread starts, so you can tell who is coming to join.
    const before = qb !== undefined && qb < start - PAD;
    const at = first !== undefined && first < t.from - 2 ? first + 1 + (before ? 2.5 * early++ : 0) : t.from - 1;
    const when = qb === undefined ? undefined : est.has(t.id) ? `born about ${Math.round(qb)}, estimated` : `born ${Math.floor(qb)}`;
    branches.push({ personIds: [t.id], kind: 'partner', year: at, slot: out, label: Q.name, color: colorFor(names, Q.name), ...(when ? { detail: when } : {}) });
  }

  // ---- Their own thread, down the middle ----
  lines.unshift({ personId: focusId, name: P.name, color: colorFor(names, P.name), points: [{ year: start, slot: 0 }, { year: end, slot: 0 }], openEnded: !P.died && !P.living });
  for (const e of ownEvents) if (!eventSlot.has(e.id)) eventSlot.set(e.id, 0);

  // ---- Children, branching off to the right at their birth, a column each ----
  // A column is free again once the branch above has faded and its name has room.
  // Names that would land side by side at the same height move down a little, so none overlap.
  const colFreeFrom: number[] = [];
  const chips: { year: number; slot: number }[] = [];
  for (const k of kids) {
    const K = F.byId.get(k)!;
    const b = bornOf(k);
    if (b === undefined) continue;
    const other = F.parents(k).find((q) => q !== focusId);
    const fromSlot = other !== undefined && partnerCol.has(other) ? partnerCol.get(other)! / 2 : 0;
    let j = 0;
    while (colFreeFrom[j] !== undefined && colFreeFrom[j] > b) j++;
    const slot = 1.2 + j * 1.5;
    let tip = b + STUB;
    while (chips.some((c) => Math.abs(c.slot - slot) < CHIP_WIDTH && Math.abs(c.year - tip) < CHIP_YEARS * 0.6)) tip += CHIP_YEARS * 0.6;
    chips.push({ year: tip, slot });
    colFreeFrom[j] = tip + CHIP_YEARS;
    lines.push({ personId: k, name: K.name, color: colorFor(names, K.name), points: [{ year: b, slot: fromSlot }, { year: b + 2, slot }, { year: tip, slot }], openEnded: true });
    showBirth(k, fromSlot, false);
    personSlot.set(k, fromSlot);
    const n = F.kidsOf(k).length;
    const all = descendants(people, k).length;
    const when = est.has(k) ? `born about ${Math.round(b)}, estimated` : `born ${Math.floor(b)}`;
    branches.push({
      personIds: [k],
      kind: 'child',
      year: tip,
      slot,
      label: K.name,
      color: colorFor(names, K.name),
      detail: [when, n ? `${n} ${n === 1 ? 'child' : 'children'}${all > n ? ` · ${all} descendants` : ''}` : null].filter(Boolean).join(' · '),
    });
    end = Math.max(end, tip + 1);
  }

  // ---- Up to their parents ----
  const parents = F.parents(focusId);
  if (parents.length) {
    branches.push({ personIds: parents, kind: 'parents', year: start, slot: 0, label: parents.map((q) => F.byId.get(q)!.name).join(' & ') });
  }

  const slots = [...personSlot.values(), ...lines.flatMap((l) => l.points.map((p) => p.slot))];
  const width = Math.ceil(Math.max(...slots.map(Math.abs)) * 2) + 2;
  return {
    layout: { lines, eventSlot, personSlot, homeSlot: new Map(personSlot), width },
    people: new Set([focusId]),
    events: shownEvents,
    quiet,
    virtual,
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
  // Estimated births get a dot too, where their thread starts.
  const virtual = [...ids].filter((id) => est.has(id) && !subEvents.some((e) => e.kind === 'birth' && e.peopleIds[0] === id)).map((id) => estimatedBirth(F.byId.get(id)!, est.get(id)!));
  for (const v of virtual) layout.eventSlot.set(v.id, layout.personSlot.get(v.peopleIds[0]) ?? 0);
  const years = layout.lines.flatMap((l) => l.points.map((p) => p.year));
  const start = F.byId.get(rootId)!.born?.best ?? Math.min(...years);
  const end = Math.max(...years, start + 1);
  return {
    layout,
    people: ids,
    events: new Set([...subEvents.map((e) => e.id), ...virtual.map((v) => v.id)]),
    quiet: new Set(virtual.map((v) => v.id)),
    virtual,
    branches: [],
    window: { start: start - PAD, end: Math.min(now + 1, end + PAD) },
  };
}

/** How many generations back a family-history river goes. */
export const MAX_GENERATIONS = 12;
/** Room between neighbouring ancestors' streams (thread widths). */
const ANCESTOR_GAP = 1.6;

/**
 * A person's family history: every known direct ancestor on both sides, as streams that flow
 * together generation by generation into the person (a couple's two streams meet where their
 * child is born), then the person's own life. Brothers and sisters of everyone on the line
 * branch off lightly. Laid out like a family tree on its side: each ancestor's place is the
 * middle of their parents', so the river is as wide as the number of earliest known ancestors.
 */
export function ancestryRiver(peopleIn: PersonalPerson[], eventsIn: PersonalEvent[], focusId: string, now: number): PersonRiver | null {
  const events = live(eventsIn);
  const est = estimateBirths(peopleIn, events);
  const people = withEstimates(live(peopleIn), est);
  const F = family(people, events);
  const P = F.byId.get(focusId);
  if (!P) return null;
  const bornOf = (id: string) => F.byId.get(id)?.born?.best;

  // Places, like a family tree turned on its side: fathers' side first (left), mothers' second.
  const slotOf = new Map<string, number>();
  const childOf = new Map<string, string>(); // each ancestor → the child they're on the line through
  let leaf = 0;
  const place = (id: string, depth: number): number => {
    const seen = slotOf.get(id);
    if (seen !== undefined) return seen; // the same ancestor twice (cousins who married): one stream
    slotOf.set(id, NaN);
    const ps = depth < MAX_GENERATIONS ? F.parents(id).sort((a, b) => Number(F.byId.get(a)?.sex === 'F') - Number(F.byId.get(b)?.sex === 'F')) : [];
    const kids = ps.map((q) => {
      if (!childOf.has(q)) childOf.set(q, id);
      return place(q, depth + 1);
    }).filter((x) => Number.isFinite(x));
    const s = kids.length ? kids.reduce((a, b) => a + b, 0) / kids.length : leaf++ * ANCESTOR_GAP;
    slotOf.set(id, s);
    return s;
  };
  const middle = place(focusId, 0);
  for (const [id, s] of slotOf) slotOf.set(id, s - middle);

  const names = new Map<string, string>();
  const lines: Lifeline[] = [];
  const eventSlot = new Map<string, number>();
  const personSlot = new Map<string, number>();
  const shownEvents = new Set<string>();
  const quiet = new Set<string>();
  const virtual: PersonalEvent[] = [];
  const branches: Branch[] = [];
  const birthEvent = (id: string) => events.find((e) => e.kind === 'birth' && e.peopleIds[0] === id);
  const showBirth = (id: string, slot: number) => {
    const real = birthEvent(id);
    const e = est.get(id);
    const ev = real ?? (e ? estimatedBirth(F.byId.get(id)!, e) : null);
    if (!ev) return;
    if (!real) virtual.push(ev);
    shownEvents.add(ev.id);
    eventSlot.set(ev.id, slot);
    quiet.add(ev.id);
  };

  // ---- Each ancestor: their own stream from birth, flowing into their child's at its birth ----
  for (const [id, slot] of slotOf) {
    if (id === focusId) continue;
    const A = F.byId.get(id)!;
    const child = childOf.get(id)!;
    const ab = bornOf(id);
    const cb = bornOf(child);
    if (ab === undefined || cb === undefined) continue;
    const cs = slotOf.get(child)!;
    const meet = Math.max(cb - BEND_YEARS, Math.min(ab + 1, cb - 0.5));
    lines.push({ personId: id, name: A.name, color: colorFor(names, A.name), points: [{ year: Math.min(ab, meet - 0.5), slot }, { year: meet, slot }, { year: cb, slot: cs }], openEnded: false });
    personSlot.set(id, slot);
    showBirth(id, slot);
    branches.push({ personIds: [id], kind: 'ancestor', year: Math.min(ab, meet - 0.5) + 1, slot: slot + 0.15, label: A.name, color: colorFor(names, A.name), detail: est.has(id) ? `born about ${Math.round(ab)}, estimated` : `born ${Math.floor(ab)}` });
  }
  // Each couple on the line: their wedding where their two streams are about to meet.
  for (const [id] of slotOf) {
    const ps = F.parents(id).filter((q) => slotOf.has(q) && childOf.get(q) === id);
    if (ps.length !== 2) continue;
    for (const e of events) {
      if (e.kind === 'marriage' && ps.every((q) => e.peopleIds.includes(q))) {
        shownEvents.add(e.id);
        eventSlot.set(e.id, slotOf.get(id)!);
      }
    }
  }

  // ---- The person's own life, down the middle at the end ----
  const start = bornOf(focusId) ?? now - 30;
  const ownEvents = events.filter((e) => e.peopleIds.includes(focusId) && Number.isFinite(e.date?.best));
  const lastOwn = Math.max(start, ...ownEvents.map((e) => e.date.best));
  let end = P.died?.best ?? (P.living ? now : Math.min(now, Math.max(lastOwn, start + LIFESPAN)));
  end = Math.max(end, lastOwn);
  lines.unshift({ personId: focusId, name: P.name, color: colorFor(names, P.name), points: [{ year: start, slot: 0 }, { year: end, slot: 0 }], openEnded: !P.died && !P.living });
  personSlot.set(focusId, 0);
  for (const e of ownEvents) {
    shownEvents.add(e.id);
    if (!eventSlot.has(e.id)) eventSlot.set(e.id, 0);
  }
  if (!birthEvent(focusId)) showBirth(focusId, 0);

  // ---- Brothers and sisters of everyone on the line, lightly ----
  for (const [id, slot] of slotOf) {
    const ps = F.parents(id);
    if (!ps.length) continue;
    const sibs = [...new Set(ps.flatMap((q) => F.kidsOf(q)))].filter((k) => k !== id && !slotOf.has(k)).sort((a, b) => (bornOf(a) ?? 0) - (bornOf(b) ?? 0));
    sibs.forEach((k, i) => {
      const K = F.byId.get(k)!;
      const b = bornOf(k);
      if (b === undefined) return;
      // Alternate sides, each pair a little further out and later, so same-year ones don't stack.
      const side = i % 2 ? -1 : 1;
      const n = Math.floor(i / 2);
      const to = slot + side * (0.8 + n * 1.1);
      const tip = b + SIB_STUB + n * 1.5;
      lines.push({ personId: k, name: K.name, color: colorFor(names, K.name), points: [{ year: b, slot }, { year: tip, slot: to }], openEnded: true, faint: true });
      const sex = F.byId.get(k)?.sex;
      branches.push({ personIds: [k], kind: 'sibling', year: tip, slot: to, label: K.name, color: colorFor(names, K.name), detail: `${sex === 'M' ? 'brother' : sex === 'F' ? 'sister' : 'brother or sister'} of ${F.byId.get(id)!.name.split(/\s+/)[0]}` });
    });
  }

  const allYears = lines.flatMap((l) => l.points.map((p) => p.year));
  const first = Math.min(start, ...allYears);
  // The camera starts at the earliest-born ancestor and follows the line down to the person.
  let oldest = focusId;
  for (const id of slotOf.keys()) if ((bornOf(id) ?? Infinity) < (bornOf(oldest) ?? Infinity)) oldest = id;
  const sidePath: { year: number; slot: number }[] = [];
  for (let id: string | undefined = oldest; id; id = id === focusId ? undefined : childOf.get(id)) {
    const y = bornOf(id);
    if (y !== undefined) sidePath.push({ year: y, slot: slotOf.get(id)! });
  }
  const slots = [...personSlot.values(), ...lines.flatMap((l) => l.points.map((p) => p.slot))];
  const width = Math.ceil(Math.max(0.5, ...slots.map(Math.abs)) * 2) + 2;
  return {
    layout: { lines, eventSlot, personSlot, homeSlot: new Map(personSlot), width },
    people: new Set([focusId]),
    events: shownEvents,
    quiet,
    virtual,
    branches,
    window: { start: first - PAD, end: Math.min(now + 1, end + PAD) },
    sidePath: sidePath.sort((a, b) => a.year - b.year),
  };
}
