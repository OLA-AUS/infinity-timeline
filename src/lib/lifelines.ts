// Family lifelines: each person in a family space is a thread running along the river from birth
// to death. Partners' threads come together at marriage and run side by side; a divorce parts
// them again (both carry on); a child's thread branches off its parents' at birth. Threads are
// coloured by family name, so a surname reads as one colour fanning out over the generations and
// married-in families arrive in their own colours.
//
// Pure layout maths, tested in lifelines.test.ts. The river (River.tsx) turns these "slots"
// (sideways positions, in thread-widths) into 3D lines.
import type { PersonalEvent, PersonalPerson } from './personal';

export interface LifelinePoint {
  year: number;
  slot: number; // sideways position; 0 = the middle of the family, 1 = one thread-width to the right
}

export interface Lifeline {
  personId: string;
  name: string;
  color: string;
  points: LifelinePoint[];
  /** No death date and not marked living: the end is a guess, so it's drawn fading out. */
  openEnded: boolean;
  /** Drawn dashed before this year (a partner's life before they joined the family). */
  dashedUntil?: number;
  /** Drawn very lightly (brothers and sisters on a family-history river). */
  faint?: boolean;
}

export interface FamilyLayout {
  lines: Lifeline[];
  /** Where each event's marker sits: on its person's thread, or between a couple for a marriage. */
  eventSlot: Map<string, number>;
  /** Where each person's thread starts (their birth marker; for a child, between the parents). */
  personSlot: Map<string, number>;
  /** Each person's own column, once they've branched off. */
  homeSlot: Map<string, number>;
  /** How many threads wide the family is. */
  width: number;
}

/** How far partners' threads move towards each other when they marry (in thread-widths). */
const JOIN = 0.3;
/** How long (years) a bend takes: a child leaving its parents, a couple joining or parting. */
const BEND = 3;
/** A child's branch off its parents takes longer the further it goes: years per thread-width, and the most. */
const BRANCH_PER_THREAD = 0.6;
const BRANCH_MAX = 25;
export const branchYears = (threads: number) => Math.min(BRANCH_MAX, Math.max(BEND, threads * BRANCH_PER_THREAD));
/** Without a death date, how long to draw a life before fading it out. */
const ASSUMED_LIFESPAN = 75;

/** Colours for family names, in the order they first appear. */
export const SURNAME_COLORS = ['#5cc8ff', '#ff8fb1', '#b48cff', '#7ee0b0', '#ffb36b', '#e7e37a', '#8fa8ff', '#ff7a7a'];

/** "John William Smith" → "smith"; "Mary (Polly) Brown née Jones" → "jones". */
export function familyName(name: string): string {
  const nee = /\bn[ée]e\s+(\S+)/i.exec(name);
  const clean = (nee ? nee[1] : name).replace(/\(.*?\)/g, '').trim().split(/\s+/);
  return (clean[clean.length - 1] ?? '').toLowerCase().replace(/[^a-z'-]/g, '');
}

interface Partnership {
  a: string;
  b: string;
  from: number;
  to?: number; // divorce, or the first death
}

/** Value of a polyline at a year (flat before the first point and after the last). */
function slotAt(points: LifelinePoint[], year: number): number {
  if (year <= points[0].year) return points[0].slot;
  for (let i = 1; i < points.length; i++) {
    const p = points[i - 1];
    const q = points[i];
    if (year <= q.year) return q.year === p.year ? q.slot : p.slot + ((q.slot - p.slot) * (year - p.year)) / (q.year - p.year);
  }
  return points[points.length - 1].slot;
}

export function familyLayout(peopleIn: PersonalPerson[], eventsIn: PersonalEvent[], now: number): FamilyLayout {
  const people = peopleIn.filter((p) => !p.archived);
  const events = eventsIn.filter((e) => !e.archived);
  const byId = new Map(people.map((p) => [p.id, p]));
  const ofKind = (k: PersonalEvent['kind']) => events.filter((e) => e.kind === k).sort((x, y) => x.date.best - y.date.best);
  const pairKey = (a: string, b: string) => [a, b].sort().join('|');

  // ---- Partnerships: from marriages; ended by a divorce of the same pair, or a death ----
  const partnerships: Partnership[] = [];
  for (const m of ofKind('marriage')) {
    const [a, b] = m.peopleIds.filter((id) => byId.has(id));
    if (!a || !b) continue;
    const div = ofKind('divorce').find((d) => d.date.best >= m.date.best && pairKey(d.peopleIds[0] ?? '', d.peopleIds[1] ?? '') === pairKey(a, b));
    const deaths = [byId.get(a)!.died?.best, byId.get(b)!.died?.best].filter((y): y is number => y !== undefined && y >= m.date.best);
    const ends = [div?.date.best, ...deaths].filter((y): y is number => y !== undefined);
    partnerships.push({ a, b, from: m.date.best, to: ends.length ? Math.min(...ends) : undefined });
  }
  const partnersOf = (id: string) => partnerships.filter((p) => p.a === id || p.b === id).map((p) => (p.a === id ? p.b : p.a));

  // ---- Who is whose child ----
  const parentsOf = (p: PersonalPerson) => (p.parentIds ?? []).filter((id) => byId.has(id));
  const kidsOf = (id: string) => people.filter((p) => parentsOf(p).includes(id));
  const born = (p: PersonalPerson) => p.born?.best ?? Infinity;

  // ---- Order the threads side by side ----
  // A couple sits together with their children either side of them (older half on the left,
  // younger half on the right), each child's own family nested the same way, and a child's
  // partner on the side away from the parents. Siblings stay close to where they branch off.
  const placed = new Set<string>();
  const arrange = (id: string, side: 'left' | 'right'): string[] => {
    if (placed.has(id)) return [];
    placed.add(id);
    const partners = partnersOf(id).filter((q) => !placed.has(q));
    partners.forEach((q) => placed.add(q));
    const kids = [...new Set([id, ...partners].flatMap(kidsOf))].filter((k) => !placed.has(k.id)).sort((x, y) => born(x) - born(y));
    const half = Math.ceil(kids.length / 2);
    const leftKids = kids.slice(0, half).flatMap((k) => arrange(k.id, 'left'));
    const rightKids = kids.slice(half).flatMap((k) => arrange(k.id, 'right'));
    const core = side === 'left' ? [...partners, id] : [id, ...partners];
    return [...leftKids, ...core, ...rightKids];
  };
  const order: string[] = [];
  [...people].filter((p) => parentsOf(p).length === 0).sort((x, y) => born(x) - born(y)).forEach((p) => order.push(...arrange(p.id, 'right')));
  people.forEach((p) => order.push(...arrange(p.id, 'right'))); // anyone left over (e.g. a loop in bad data)
  // ---- Columns: near your parents, shared over time ----
  // Each person takes the free column nearest their parents (older children on the left, younger
  // on the right) or, for someone who married in, next to their partner on the side away from
  // the partner's parents. A column is free once its last thread has ended, so the family is only
  // as wide as the most people alive at once, and a child's thread branches off its parents'
  // with a short step instead of a long sideways line (with one column per person ever recorded,
  // a 262-person tree was hundreds of threads wide).
  const span = new Map<string, [number, number]>();
  for (const id of order) {
    const p = byId.get(id)!;
    const s0 = p.born?.best ?? Math.min(...events.filter((e) => e.peopleIds.includes(id)).map((e) => e.date.best));
    if (!Number.isFinite(s0)) continue;
    const e0 = p.died?.best ?? (p.living ? now : Math.min(now, s0 + ASSUMED_LIFESPAN));
    span.set(id, [s0 - BEND, Math.max(s0, e0) + BEND]);
  }
  const column = new Map<string, number>();
  const occupants = new Map<number, [number, number][]>();
  const free = (col: number, sp: [number, number]) => !(occupants.get(col) ?? []).some(([f, t]) => f < sp[1] && sp[0] < t);
  const take = (id: string, col: number) => {
    column.set(id, col);
    const sp = span.get(id);
    if (sp) occupants.set(col, [...(occupants.get(col) ?? []), sp]);
  };
  /** The first free column going one way from `from` (not including it), or both ways nearest first. */
  const nearest = (from: number, sp: [number, number], dir: -1 | 1 | 0): number => {
    if (dir === 0 && free(from, sp)) return from;
    for (let k = 1; ; k++) {
      if (dir !== -1 && free(from + k, sp)) return from + k;
      if (dir !== 1 && free(from - k, sp)) return from - k;
    }
  };
  const placing = new Set<string>();
  const place = (id: string): number => {
    const done = column.get(id);
    if (done !== undefined) return done;
    const sp = span.get(id) ?? [0, 0];
    if (placing.has(id)) return 0; // a loop in bad data
    placing.add(id);
    const p = byId.get(id)!;
    const ps = parentsOf(p).filter((q) => span.has(q) || column.has(q));
    let col: number;
    if (ps.length) {
      const cols = ps.map(place);
      const sibs = [...new Set(ps.flatMap(kidsOf))].sort((x, y) => born(x) - born(y));
      const older = sibs.findIndex((k) => k.id === id) < Math.ceil(sibs.length / 2);
      col = older ? nearest(Math.min(...cols), sp, -1) : nearest(Math.max(...cols), sp, 1);
    } else {
      const partner = partnersOf(id).find((q) => parentsOf(byId.get(q)!).length) ?? partnersOf(id).find((q) => column.has(q));
      if (partner) {
        const pc = place(partner);
        const theirParents = parentsOf(byId.get(partner)!).map((q) => column.get(q)).filter((c): c is number => c !== undefined);
        const away: -1 | 1 = theirParents.length && pc < theirParents.reduce((a, c) => a + c, 0) / theirParents.length ? -1 : 1;
        col = nearest(pc, sp, away);
      } else {
        col = nearest(0, sp, 0);
      }
    }
    take(id, col);
    return col;
  };
  [...order].sort((x, y) => born(byId.get(x)!) - born(byId.get(y)!)).forEach(place);
  const cols = [...column.values()];
  const lo = Math.min(...cols);
  const hi = Math.max(...cols);
  const columns = hi - lo + 1;
  const home = new Map(order.map((id) => [id, column.get(id)! - (lo + hi) / 2]));

  // ---- Surname colours, oldest first (the founding family gets the first colour) ----
  const colorOfName = new Map<string, string>();
  for (const id of [...order].sort((x, y) => born(byId.get(x)!) - born(byId.get(y)!))) {
    const f = familyName(byId.get(id)!.name);
    if (!colorOfName.has(f)) colorOfName.set(f, SURNAME_COLORS[colorOfName.size % SURNAME_COLORS.length]);
  }

  // ---- Each thread: start (branching off parents), join partners, part, end ----
  const firstSeen = (id: string) => Math.min(...events.filter((e) => e.peopleIds.includes(id)).map((e) => e.date.best));
  const lines = new Map<string, Lifeline>();
  // Parents before children, so a child can branch off its parents' threads as already drawn.
  const byBirth = [...order].sort((x, y) => born(byId.get(x)!) - born(byId.get(y)!));
  for (const id of byBirth) {
    const p = byId.get(id)!;
    const start = p.born?.best ?? firstSeen(id);
    if (!Number.isFinite(start)) continue; // no dates at all: nothing to draw
    const own = home.get(id)!;
    const openEnded = !p.died && !p.living;
    const end = p.died?.best ?? (p.living ? now : Math.min(now, start + ASSUMED_LIFESPAN));

    const pts: LifelinePoint[] = [];
    const parentLines = parentsOf(p).map((q) => lines.get(q)).filter((l): l is Lifeline => !!l);
    if (parentLines.length && p.born) {
      const from = parentLines.reduce((s, l) => s + slotAt(l.points, start), 0) / parentLines.length;
      // A long step sideways takes longer, so it reads as a branch sweeping out across the river,
      // not a flat line across the screen.
      pts.push({ year: start, slot: from }, { year: Math.max(start, Math.min(end, start + branchYears(Math.abs(own - from)))), slot: own });
    } else {
      pts.push({ year: start, slot: own });
    }
    // Moves towards partners and back, in date order.
    const changes = partnerships
      .filter((m) => m.a === id || m.b === id)
      .flatMap((m) => {
        const other = home.get(m.a === id ? m.b : m.a)!;
        const toward = own + Math.sign(other - own) * JOIN;
        return [{ year: m.from, slot: toward }, ...(m.to !== undefined ? [{ year: m.to, slot: own }] : [])];
      })
      .filter((c) => c.year >= start && c.year < end)
      .sort((x, y) => x.year - y.year);
    for (const c of changes) {
      const last = pts[pts.length - 1];
      const y0 = Math.max(c.year, last.year);
      pts.push({ year: y0, slot: last.slot }, { year: Math.min(end, y0 + BEND), slot: c.slot });
    }
    pts.push({ year: end, slot: pts[pts.length - 1].slot });
    lines.set(id, { personId: id, name: p.name, color: colorOfName.get(familyName(p.name))!, points: dedupe(pts), openEnded });
  }

  // ---- Markers ----
  const at = (id: string, year: number) => {
    const l = lines.get(id);
    return l ? slotAt(l.points, year) : home.get(id) ?? 0;
  };
  const eventSlot = new Map<string, number>();
  for (const e of events) {
    const ids = e.peopleIds.filter((x) => byId.has(x));
    if (!ids.length) {
      eventSlot.set(e.id, 0);
      continue;
    }
    if ((e.kind === 'marriage' || e.kind === 'divorce') && ids.length >= 2) {
      eventSlot.set(e.id, (at(ids[0], e.date.best + BEND) + at(ids[1], e.date.best + BEND)) / 2);
    } else if (e.kind === 'birth') {
      eventSlot.set(e.id, lines.get(ids[0])?.points[0].slot ?? at(ids[0], e.date.best));
    } else {
      eventSlot.set(e.id, at(ids[0], e.date.best));
    }
  }
  const personSlot = new Map([...lines.values()].map((l) => [l.personId, l.points[0].slot]));
  return { lines: [...lines.values()], eventSlot, personSlot, homeSlot: home, width: columns };
}

/** Drop repeated points (same year and slot) so lines stay clean. */
function dedupe(pts: LifelinePoint[]): LifelinePoint[] {
  return pts.filter((p, i) => i === 0 || p.year !== pts[i - 1].year || p.slot !== pts[i - 1].slot);
}
