// Matching photos to people (spec docs/specs/gedcom-photos-import.md sections 2 and 4):
//   linkFile          a GEDCOM `FILE` path (or a bundle media `file`) → the uploaded image it names:
//                     exact path, then the file name alone, case-insensitive, ignoring folders and
//                     \ vs /, then the name without its extension (jpg vs jpeg vs png).
//   fileNameWords     a file name as words: no extension, accents or copy markers; camel case,
//                     _ - . split; "+", "&" and "and" kept as separators; years pulled out.
//   matchFileName     "john_smith01.jpg", "john_james_smith.jpg", "john_smithatsuperbowl.jpg",
//                     "john_smith+mary_brown.jpg", "kevin_hart_1929.jpg" → who is in it, and how
//                     sure: sure (exact full name, one person), likely (given + surname of someone
//                     with a middle name), ask (several people fit), or a one-letter-off suggestion.
// Living people are never matched as "sure": the caller asks first (section 4.6).
//
// Pure; tested in photoMatch.test.ts.
import type { PersonalPerson } from './personal';

// ---- File paths ----------------------------------------------------------------------------------

export const IMAGE_EXT = /\.(jpe?g|png|webp|gif|heic|heif|tiff?|bmp)$/i;
/** Junk in uploads and zips: Mac resource forks, Finder and Windows thumbnails. */
export const isJunkPath = (path: string) => /(^|\/)(__MACOSX|\.DS_Store|Thumbs\.db|desktop\.ini|thumbs?|thumbnails)(\/|$)|(^|\/)\._/i.test(path.replace(/\\/g, '/'));

const slashes = (p: string) => p.replace(/\\/g, '/').replace(/^\.?\//, '').toLowerCase();
const baseName = (p: string) => slashes(p).split('/').pop() ?? '';
const stem = (p: string) => baseName(p).replace(/\.[a-z0-9]{1,5}$/, '');

/** The uploaded path a GEDCOM FILE value names, if any. */
export function linkFile(file: string, paths: string[]): string | undefined {
  const want = slashes(file);
  const exact = paths.find((p) => slashes(p) === want || slashes(p).endsWith(`/${want}`));
  if (exact) return exact;
  const byName = paths.filter((p) => baseName(p) === baseName(file));
  if (byName.length) return byName[0];
  const byStem = paths.filter((p) => stem(p) === stem(file));
  return byStem[0];
}

// ---- File names as words ------------------------------------------------------------------------

const JUNK = new Set(['copy', 'final', 'img', 'image', 'dsc', 'dscn', 'dcim', 'pic', 'photo', 'scan', 'scanned', 'edited', 'edit', 'version', 'new', 'jpg', 'jpeg', 'png']);
const SEPARATORS = new Set(['+', '&', 'and']);

export interface FileNameWords {
  /** Words and separators ("+") in order, lower case. */
  words: string[];
  /** Four-digit years found (1500–2099), including "b1917". */
  years: number[];
  /** A book page if the name says one ("p017", "page_17"). */
  page?: number;
}

const strip = (s: string) => s.normalize('NFKD').replace(/[̀-ͯ]/g, '');

export function fileNameWords(fileName: string): FileNameWords {
  let s = strip((fileName.replace(/\\/g, '/').split('/').pop() ?? '').replace(/\.[a-z0-9]{1,5}$/i, ''));
  s = s.replace(/\(\d+\)/g, ' '); // "photo (1)"
  s = s.replace(/([a-z])([A-Z])/g, '$1 $2'); // camelCase
  s = s.toLowerCase().replace(/([+&])/g, ' $1 ');
  const years: number[] = [];
  let page: number | undefined;
  const raw = s.split(/[\s_.\-,;]+/).filter(Boolean);
  const words: string[] = [];
  for (const w0 of raw) {
    // Letters and digits glued together ("smith01", "b1917", "p017"): split them.
    for (const w of w0.match(/[a-z']+|\d+|[+&]/g) ?? []) {
      if (/^\d+$/.test(w)) {
        const n = Number(w);
        if (w.length === 4 && n >= 1500 && n <= 2099) years.push(n);
        else if (words[words.length - 1] === 'p' || words[words.length - 1] === 'page') {
          page = n;
          words.pop();
        }
        continue; // counters ("01") and years are not name words
      }
      if (w === 'b' || w === 'c') continue; // "b1917", "c1920"
      words.push(w.replace(/'/g, ''));
    }
  }
  // Junk words anywhere, and leftover single letters at the ends.
  const clean = words.filter((w) => !JUNK.has(w));
  return { words: clean, years, ...(page !== undefined ? { page } : {}) };
}

// ---- People's names ------------------------------------------------------------------------------

export interface NameForm {
  personId: string;
  /** The name as words ("john", "james", "smith"). */
  words: string[];
  /** Given + surname only, while the person's full name has more given names. */
  partial: boolean;
}

const nameWords = (s: string) => strip(s).toLowerCase().replace(/[^a-z' ]+/g, ' ').replace(/'/g, '').split(/\s+/).filter(Boolean);

/** Other names kept in a person's note by the importers ("Also known as: …"). */
export function otherNamesOf(p: PersonalPerson): string[] {
  const line = (p.note ?? '').split('\n').find((l) => /^Also known as:/i.test(l));
  return line ? line.replace(/^Also known as:\s*/i, '').split(/\s*,\s*/).map((x) => x.replace(/\s*\([^)]*\)\s*$/, '').trim()).filter(Boolean) : [];
}

/** Every way a person's name might be written in a file name. */
export function nameForms(people: PersonalPerson[]): NameForm[] {
  const out: NameForm[] = [];
  for (const p of people) {
    if (p.archived) continue;
    const full = nameWords(p.name);
    const seen = new Set<string>();
    const add = (words: string[], partial: boolean) => {
      const key = words.join(' ');
      if (words.length < 2 || seen.has(key)) return;
      seen.add(key);
      out.push({ personId: p.id, words, partial });
    };
    if (full.length) add(full, false);
    if (full.length > 2) add([full[0], full[full.length - 1]], true);
    const surname = full[full.length - 1];
    for (const other of otherNamesOf(p)) {
      const w = nameWords(other);
      if (w.length >= 2) {
        add(w, false);
        if (w.length > 2) add([w[0], w[w.length - 1]], true);
      } else if (w.length === 1 && surname) add([w[0], surname], false); // a nickname + surname
    }
  }
  return out;
}

// ---- Matching -----------------------------------------------------------------------------------

export type MatchLevel = 'sure' | 'likely' | 'ask' | 'suggest';

export interface PersonMatch {
  /** Everyone who fits this name (one if it's clear). */
  personIds: string[];
  level: MatchLevel;
  /** The words matched, for the issue card ("john smith"). */
  name: string;
}

export interface FileNameMatch {
  matches: PersonMatch[];
  years: number[];
  page?: number;
  /** Words after the last name that weren't a name or separator. */
  leftover: string[];
}

/** One letter added, removed or changed. */
function oneOff(a: string, b: string): boolean {
  if (a === b || Math.abs(a.length - b.length) > 1 || Math.min(a.length, b.length) < 3) return false;
  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  return a.slice(i + 1) === b.slice(i + 1) || a.slice(i) === b.slice(i + 1) || a.slice(i + 1) === b.slice(i);
}

/** Born within two years of a year in the file name. */
const bornNear = (p: PersonalPerson | undefined, year: number) => p?.born !== undefined && Math.abs(Math.floor(p.born.best) - year) <= 2;
/** Alive in that year (the photo may be dated rather than a birth year). */
const aliveIn = (p: PersonalPerson | undefined, year: number) => {
  const b = p?.born?.best;
  return b !== undefined && year >= b && year <= (p?.died?.best ?? b + 100);
};

/**
 * Who a file name names. Finds the longest name at the start of the words (allowing the last
 * name to run straight into junk: "smithatsuperbowl"), then after each "+", "&" or "and" the next.
 */
export function matchFileName(fileName: string, people: PersonalPerson[], forms: NameForm[] = nameForms(people)): FileNameMatch {
  const { words, years, page } = fileNameWords(fileName);
  const byId = new Map(people.map((p) => [p.id, p]));
  const matches: PersonMatch[] = [];
  let i = 0;
  let leftover: string[] = [];
  while (i < words.length) {
    if (SEPARATORS.has(words[i])) {
      i++;
      continue;
    }
    // Longest name form that matches words[i…], the last word allowed to be a prefix of the word.
    let best: { len: number; forms: NameForm[]; glued: boolean } | null = null;
    for (const f of forms) {
      const n = f.words.length;
      if (i + n > words.length) continue;
      let ok = true;
      let glued = false;
      for (let k = 0; k < n && ok; k++) {
        const w = words[i + k];
        if (w === f.words[k]) continue;
        if (k === n - 1 && w.startsWith(f.words[k]) && w.length - f.words[k].length >= 2) glued = true;
        else ok = false;
      }
      if (!ok) continue;
      if (!best || n > best.len || (n === best.len && !glued && best.glued)) best = { len: n, forms: [f], glued };
      else if (n === best.len && glued === best.glued) best.forms.push(f);
    }
    if (best) {
      // Exact full names first; anyone whose given + surname also fits makes it a question.
      const exact = best.forms.filter((f) => !f.partial);
      const pick = exact.length ? exact : best.forms;
      let ids = [...new Set([...exact, ...best.forms].map((f) => f.personId))];
      let settledByYear = false;
      // A year in the name settles a tie.
      if (ids.length > 1 && years.length) {
        const born = ids.filter((id) => years.some((y) => bornNear(byId.get(id), y)));
        const alive = ids.filter((id) => years.some((y) => aliveIn(byId.get(id), y)));
        if (born.length) ids = born;
        else if (alive.length) ids = alive;
        settledByYear = ids.length === 1;
      }
      // A year that picks out one person makes it sure ("kevin_hart_1929" is the elder Kevin).
      const level: MatchLevel = ids.length > 1 ? 'ask' : settledByYear || exact.some((f) => f.personId === ids[0]) ? 'sure' : 'likely';
      matches.push({ personIds: ids, level, name: pick[0].words.join(' ') });
      i += best.len;
      leftover = [];
      continue;
    }
    // One letter off ("jon smith", "john smyth"): a suggestion, never automatic.
    const near = forms.filter((f) => i + f.words.length <= words.length && f.words.every((fw, k) => fw === words[i + k] || oneOff(fw, words[i + k])));
    if (near.length && !matches.length) {
      const n = near[0].words.length;
      matches.push({ personIds: [...new Set(near.map((f) => f.personId))], level: 'suggest', name: words.slice(i, i + n).join(' ') });
      i += n;
      continue;
    }
    leftover.push(words[i]);
    i++;
  }
  return { matches, years, ...(page !== undefined ? { page } : {}), leftover };
}
