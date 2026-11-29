// The ready-made kinds of personal river offered when you make a new one ("presets"). Each sets
// the space's kind, which decides how its river is drawn when opened full width and which
// "＋" buttons come first: a family tree draws people as lifelines; a diary is one line of
// entries. Pure logic only, so it can be tested.
import type { FuzzyDate } from '../types';
import type { SpaceKind } from './personal';
import { formatDate, onDay } from './dates';

export interface SpacePreset {
  kind: SpaceKind;
  icon: string;
  label: string;
  /** One or two sentences on the card: what you get. */
  blurb: string;
  /** The hint in the name box. */
  namePlaceholder: string;
}

export const SPACE_PRESETS: SpacePreset[] = [
  { kind: 'family', icon: '👪', label: 'Family tree', blurb: 'People as lifelines that join at marriage, part at divorce and branch off at birth. A photo beside each person; import a GEDCOM tree.', namePlaceholder: 'e.g. “The Smith family”' },
  { kind: 'diary', icon: '📔', label: 'Diary', blurb: 'One line of journal entries, each with photos and files. You can choose for entries to open to the public many years after you wrote them.', namePlaceholder: 'e.g. “My diary”' },
  { kind: 'friends', icon: '🤝', label: 'Friends', blurb: 'Trips, milestones and shared moments with the people you choose.', namePlaceholder: 'e.g. “Uni friends”' },
  { kind: 'work', icon: '💼', label: 'Work', blurb: 'Jobs, projects and milestones in your working life.', namePlaceholder: 'e.g. “My career”' },
  { kind: 'custom', icon: '✨', label: 'Your own', blurb: 'An empty river for anything else: a club, a house, a hobby.', namePlaceholder: 'e.g. “Football club”' },
];

export const presetFor = (kind: SpaceKind): SpacePreset => SPACE_PRESETS.find((p) => p.kind === kind) ?? SPACE_PRESETS[SPACE_PRESETS.length - 1];

// ---- Diary: entries and when they may open -------------------------------------------------

/** "29 Nov 2026" for a date, the way the date box reads it back. */
export function dayText(d: Date): string {
  return `${d.getDate()} ${d.toLocaleString('en-GB', { month: 'short' })} ${d.getFullYear()}`;
}

/** Today as a diary date (to the day). */
export function today(d = new Date()): FuzzyDate {
  return onDay(d.getFullYear(), d.getMonth() + 1, d.getDate(), { method: 'documented' });
}

/** A short title for an entry with none: its first few words. */
export function entryTitle(text: string, given = ''): string {
  if (given.trim()) return given.trim();
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (!words.length) return 'Diary entry';
  const first = words.slice(0, 7).join(' ');
  return words.length > 7 ? `${first}…` : first;
}

/** How long after it was written an entry may be opened to the public. 0 = never (the default). */
export const RELEASE_CHOICES = [0, 25, 50, 75, 100] as const;
export const MAX_RELEASE_YEARS = 500;

export function releaseLabel(years: number): string {
  return years > 0 ? `${years} years after each entry was written` : 'Never: always private';
}

/**
 * The year an entry may open to the public: the end of the year it was written plus the chosen
 * number of years (an entry written in 2026 with 50 years opens in 2077, the start of the 51st
 * year). null = it stays private.
 */
export function opensIn(written: FuzzyDate, years: number | undefined): number | null {
  if (!years || years <= 0) return null;
  return Math.floor(written.latest) + years + (Number.isInteger(written.latest) ? 0 : 1);
}

/** "🔒 Private until 2077" / "Private" for an entry, for its row and panel. */
export function sealText(written: FuzzyDate, years: number | undefined): string {
  const y = opensIn(written, years);
  return y === null ? 'Private' : `🔒 Private until ${y}`;
}

/** Plain words for the setting's effect on one entry, e.g. in a confirmation. */
export function releaseExample(years: number, now = new Date()): string {
  const y = opensIn(today(now), years);
  return y === null ? 'Entries stay private.' : `An entry written today (${formatDate(today(now))}) could open in ${y}.`;
}
