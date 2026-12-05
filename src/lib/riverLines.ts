// Which world lines (politics, science…) the river shows, and in what order.
//
// Each person chooses on their own device: hide lines they don't follow, and move the rest
// into the order they like. Hidden lines are left off the river only. Search, debate rivers
// and "Show all N on their own river" still cover every line. Opening a search result on a
// hidden line shows that line "for now" (a peek) until it's kept or hidden again, so one tap
// never changes the saved choice.
//
// A line added later (e.g. Sports) is appended to a saved order, and starts hidden if it's
// in DEFAULT_HIDDEN, so a new line never crowds a river someone has already set up.
//
// Pure, tested in riverLines.test.ts. useRiverLines.ts keeps the choice in localStorage.
import type { Field } from '../types';
import { FIELDS } from '../types';

export interface LinePrefs {
  /** Every world line, in the order it's drawn from left to right. */
  order: Field[];
  /** Lines left off the river. */
  hidden: Field[];
}

/** Lines that start hidden for everyone: shown once someone switches them on, or for now from search. */
export const DEFAULT_HIDDEN: Field[] = ['sports', 'viral', 'business'];

/**
 * Most world lines on the river at once: five on a phone, seven on a bigger screen. Your own
 * rivers add one more line ("My rivers" when there are several). Lines shown "for now" from
 * search are added on top until they're kept or hidden again.
 */
export const MAX_LINES = { mobile: 5, desktop: 7 } as const;
export const maxLines = (mobile: boolean) => (mobile ? MAX_LINES.mobile : MAX_LINES.desktop);

/** Space between neighbouring lines, in world units (the same as the original fixed lanes). */
export const LINE_GAP = 2.2;

export const DEFAULT_LINES: LinePrefs = { order: [...FIELDS], hidden: [...DEFAULT_HIDDEN] };

const isField = (x: unknown): x is Field => typeof x === 'string' && (FIELDS as string[]).includes(x);

/**
 * Turn whatever was saved (possibly from an older version, or nothing) into a valid choice:
 * only real lines, no repeats, every line present once, and at least one line showing.
 */
export function normaliseLines(raw: unknown): LinePrefs {
  const r = (raw && typeof raw === 'object' ? raw : {}) as { order?: unknown; hidden?: unknown };
  const saved = Array.isArray(r.order) ? r.order.filter(isField) : [];
  const order = [...new Set(saved)];
  const added = FIELDS.filter((f) => !order.includes(f));
  order.push(...added);
  const hidden = new Set(Array.isArray(r.hidden) ? r.hidden.filter(isField) : []);
  // A line this device hasn't seen yet (or every line, the first time) starts hidden only if
  // it's in DEFAULT_HIDDEN.
  for (const f of added) if (DEFAULT_HIDDEN.includes(f)) hidden.add(f);
  if (hidden.size >= order.length) hidden.delete(order[0]); // never hide everything
  return { order, hidden: order.filter((f) => hidden.has(f)) };
}

/**
 * Show or hide a line. The last line showing can't be hidden, and no more than `max` can be
 * switched on (the same object comes back unchanged, so the sheet can say why).
 */
export function toggleLine(p: LinePrefs, f: Field, max = Infinity): LinePrefs {
  if (p.hidden.includes(f)) {
    if (p.order.filter((x) => !p.hidden.includes(x)).length >= max) return p;
    return { ...p, hidden: p.hidden.filter((x) => x !== f) };
  }
  if (p.order.filter((x) => !p.hidden.includes(x)).length <= 1) return p;
  return { ...p, hidden: [...p.hidden, f] };
}

/** Move a line one place left (-1) or right (+1). */
export function moveLine(p: LinePrefs, f: Field, by: -1 | 1): LinePrefs {
  const i = p.order.indexOf(f);
  const j = i + by;
  if (i < 0 || j < 0 || j >= p.order.length) return p;
  const order = [...p.order];
  [order[i], order[j]] = [order[j], order[i]];
  return { ...p, order };
}

/**
 * The lines on the river, in order: the first `max` that are switched on, plus any shown
 * "for now". A set-up saved on a bigger screen shows only its first `max` lines on a phone.
 */
export function visibleLines(p: LinePrefs, peek: Field[] = [], max = Infinity): Field[] {
  const on = p.order.filter((f) => !p.hidden.includes(f)).slice(0, max);
  return p.order.filter((f) => on.includes(f) || peek.includes(f));
}

/** The standard set-up for a screen: switched-on lines past its limit start off (a phone's first visit). */
export function defaultLinesFor(max: number): LinePrefs {
  const extra = overLimit(DEFAULT_LINES, max);
  return extra.length ? { ...DEFAULT_LINES, hidden: DEFAULT_LINES.order.filter((f) => DEFAULT_LINES.hidden.includes(f) || extra.includes(f)) } : DEFAULT_LINES;
}

/** Lines switched on but beyond this screen's limit (they show on a bigger screen). */
export function overLimit(p: LinePrefs, max: number) { return p.order.filter((f) => !p.hidden.includes(f)).slice(max); }

/** Is this line off the river (hidden and not shown for now)? */
export const isOffRiver = (p: LinePrefs, peek: Field[], f: Field) => p.hidden.includes(f) && !peek.includes(f);

/** Sideways offset of each showing line, centred on the river; hidden lines get the centre. */
export function lineOffsets(visible: Field[]): Record<Field, number> {
  const out = Object.fromEntries(FIELDS.map((f) => [f, 0])) as Record<Field, number>;
  visible.forEach((f, i) => { out[f] = (i - (visible.length - 1) / 2) * LINE_GAP; });
  return out;
}

/** Is everything shown in the standard order (so "Reset" has nothing to do)? */
export const isDefaultLines = (p: LinePrefs) =>
  p.order.join() === DEFAULT_LINES.order.join() && [...p.hidden].sort().join() === [...DEFAULT_LINES.hidden].sort().join();
