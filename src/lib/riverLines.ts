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
export const DEFAULT_HIDDEN: Field[] = ['sports', 'viral'];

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

/** Show or hide a line. The last line showing can't be hidden. */
export function toggleLine(p: LinePrefs, f: Field): LinePrefs {
  if (p.hidden.includes(f)) return { ...p, hidden: p.hidden.filter((x) => x !== f) };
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

/** The lines on the river, in order: those not hidden, plus any shown "for now". */
export function visibleLines(p: LinePrefs, peek: Field[] = []): Field[] {
  return p.order.filter((f) => !p.hidden.includes(f) || peek.includes(f));
}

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
