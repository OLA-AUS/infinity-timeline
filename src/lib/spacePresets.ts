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
  /** One sentence: what it's for. */
  blurb: string;
  /** What you get, as short bullets for the explanation under the dropdown. */
  includes: string[];
  /** The hint in the name box. */
  namePlaceholder: string;
  /** Opened full width: one line down the middle (true) or people as threads/lifelines. */
  line: boolean;
  /** How things are added: quick entries (text + photos) or full events (people, kinds, sources). */
  add: 'entry' | 'event';
  /** The main add button and the list's heading, e.g. "Entry" / "Entries". */
  item: string;
  items: string;
  /** People section heading, or null for none (a diary). */
  people: string | null;
  sources: boolean;
  gedcom: boolean;
  /** Entries may open to the public N years after they were written (diary, life story). */
  release: boolean;
  /** Entries have a place ("Kyoto, Japan"). */
  place: boolean;
  /** Entries are letters sealed for someone until a date. */
  sealed: boolean;
  /** Prompts shown in an empty entry box. */
  prompt?: string;
}

const base = { line: false, add: 'event' as const, item: 'Event', items: 'Events', people: 'People', sources: true, gedcom: false, release: false, place: false, sealed: false };
const entries = { line: true, add: 'entry' as const, people: null, sources: false, gedcom: false, release: false, place: false, sealed: false };

/** Family, diary and friends first (the most used), then the rest. */
export const SPACE_PRESETS: SpacePreset[] = [
  { ...base, kind: 'family', icon: '👪', label: 'Family tree', blurb: 'Your family history, with each person as a lifeline.', namePlaceholder: 'e.g. “The Smith family”', gedcom: true,
    includes: ['Lifelines that join at marriage, part at divorce and branch off at birth', 'A photo beside each person', 'Births, marriages, deaths, arrivals', 'Certificates, letters and books as sources', 'Import a family tree (GEDCOM) from Ancestry and others'] },
  { ...entries, kind: 'diary', icon: '📔', label: 'Diary', blurb: 'A journal: one line of dated entries.', namePlaceholder: 'e.g. “My diary”', item: 'Entry', items: 'Entries', release: true, prompt: 'What happened today, and how it felt…',
    includes: ['One line of entries, today’s date filled in', 'Photos and files with each entry', 'Choose for entries to open to the public 25–100 years after you wrote them'] },
  { ...base, kind: 'friends', icon: '🤝', label: 'Friends', blurb: 'Trips, milestones and shared moments with your friends.', namePlaceholder: 'e.g. “Uni friends”',
    includes: ['Events with who was there', 'Each friend as a thread', 'Photos and files'] },
  { ...entries, kind: 'life', icon: '🧭', label: 'My life story', blurb: 'Your memoir, told moment by moment beside world history.', namePlaceholder: 'e.g. “My story”', item: 'Moment', items: 'Moments', release: true, prompt: 'Where were you when…? First day of school, first job, the day the news broke…',
    includes: ['One line of moments: school, homes, jobs, turning points', 'Link a moment to a world event from its panel (“where I was when…”)', 'Photos and files', 'Choose for moments to open to the public years later'] },
  { ...entries, kind: 'capsule', icon: '⏳', label: 'Time capsule', blurb: 'Letters sealed for someone until a date, like a child’s 18th birthday.', namePlaceholder: 'e.g. “Letters for Mia”', item: 'Letter', items: 'Letters', sealed: true, prompt: 'Dear Mia, by the time you read this…',
    includes: ['Letters with who they’re for and the day they open', 'Sealed letters show only “sealed until …” on the river', 'Photos and files inside each letter', 'Kept on this device: give the person the backup when the day comes'] },
  { ...entries, kind: 'memorial', icon: '🕯️', label: 'Memorial', blurb: 'Remembering someone who has died, in memories and photos.', namePlaceholder: 'e.g. “Remembering Nan”', item: 'Memory', items: 'Memories', people: 'Who we remember', prompt: 'A memory of them…',
    includes: ['One line of memories, each with a date (exact or “around 1975”)', 'Photos and files', 'The person remembered, with their photo', 'Shared editing with family comes later'] },
  { ...entries, kind: 'travel', icon: '✈️', label: 'Travel log', blurb: 'Trips and places, with photos.', namePlaceholder: 'e.g. “Our travels”', item: 'Trip', items: 'Trips', place: true, prompt: 'Where we went and what we did…',
    includes: ['Trips with a place and dates (“May 2019..June 2019”)', 'Photos and files', 'One line, so you can glide along your travels'] },
  { ...base, kind: 'place', icon: '🏠', label: 'House or place', blurb: 'The history of one building, street or town.', namePlaceholder: 'e.g. “12 Smith St”', people: 'Owners and residents',
    includes: ['Events: built, sold, renovated, flooded…', 'Owners and residents as threads', 'Old photos, plans and deeds as sources'] },
  { ...base, kind: 'club', icon: '🏉', label: 'Club or organisation', blurb: 'A team, school, church or business through the years.', namePlaceholder: 'e.g. “Football club”', people: 'Members',
    includes: ['Events: founding, seasons, wins, moves', 'Members as threads', 'Photos, minutes and newsletters as sources'] },
  { ...base, kind: 'research', icon: '🔎', label: 'Research notebook', blurb: 'A topic you’re digging into, with sources you can trust-check.', namePlaceholder: 'e.g. “My grandfather’s regiment”', people: 'People involved',
    includes: ['Events with the sources behind them, trust worked out like the main river', 'Links to world events', 'When it’s solid, suggest events for the world river'] },
  { ...base, kind: 'work', icon: '💼', label: 'Work', blurb: 'Jobs, projects and milestones in your working life.', namePlaceholder: 'e.g. “My career”', people: 'Colleagues',
    includes: ['Events: jobs, projects, promotions', 'Colleagues as threads', 'Photos and files'] },
  { ...base, kind: 'custom', icon: '✨', label: 'Your own', blurb: 'An empty river for anything else.', namePlaceholder: 'e.g. “My garden”',
    includes: ['Events, people, sources, photos and files', 'Set it up however you like'] },
];

/** How many presets are "the most used", shown first in the dropdown. */
export const TOP_PRESETS = 3;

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

/** A time-capsule letter is sealed until the day it opens. */
export function isSealed(e: { opensOn?: FuzzyDate }, now = new Date()): boolean {
  return !!e.opensOn && e.opensOn.earliest > today(now).best;
}

/** Plain words for the setting's effect on one entry, e.g. in a confirmation. */
export function releaseExample(years: number, now = new Date()): string {
  const y = opensIn(today(now), years);
  return y === null ? 'Entries stay private.' : `An entry written today (${formatDate(today(now))}) could open in ${y}.`;
}
