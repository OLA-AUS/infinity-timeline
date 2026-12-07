// The Import Bundle: the one format every family document becomes before it reaches a tree
// (spec claude/pdf-family-import-spec.md section 3). A book read by an AI chat, a certificate,
// a GEDCOM file: each turns into a bundle of people, relationships, events, sources, page
// references and issues, so the same checks and review screen work for all of them.
//
// This file: the bundle's types, reading one or more bundles out of pasted text or a file
// (a long book comes back in parts), checking a bundle's shape with plain-English errors,
// merging parts, and turning a bundle into the people, events, sources and stories of a space.
// The JSON schema the AI chat is given is prompts/family-document/schema.v1.json.
//
// Rules it keeps (section 3): every fact keeps where it came from (page and quote); stated vs
// inferred is kept, and inferred links become issues to check; two versions of a fact are both
// kept; dates are kept as written, never given a day or month they didn't have.
//
// Pure; tested in importBundle.test.ts.
import type { FuzzyDate, SourceType } from '../types';
import { parseDateText } from './dateInput';
import type { MediaRef } from './photoImport';
import { newId, type FamilyEventKind, type ImportIssue, type IssueRef, type IssueSeverity, type IssueType, type PersonalEvent, type PersonalPerson, type PersonalSource, type PersonalStory } from './personal';

export const BUNDLE_VERSION = '1.0';

export interface BundleName { given?: string; surname?: string; type?: 'birth' | 'married' | 'aka' | 'religious' | 'misspelling'; source_refs?: string[] }
export interface BundlePerson {
  id: string;
  names: BundleName[];
  nicknames?: string[];
  sex?: 'M' | 'F' | 'U';
  living?: 'yes' | 'no' | 'unknown';
  notes?: { text: string; kind?: 'story' | 'summary' | 'quote'; source_refs?: string[] }[];
  confidence?: number;
}
export interface BundleRelationship {
  id: string;
  /** parent-child: a is the parent, b the child. */
  type: 'parent-child' | 'partner' | 'sibling';
  a: string;
  b: string;
  pedigree?: 'birth' | 'adopted' | 'step' | 'foster' | 'unknown';
  basis?: 'stated' | 'inferred';
  reason?: string;
  source_refs?: string[];
}
export interface BundleDate { text_as_written?: string; value?: string; qualifier?: 'exact' | 'about' | 'before' | 'after' | 'between'; end?: string | null }
export interface BundleEvent {
  id: string;
  type: 'birth' | 'baptism' | 'marriage' | 'divorce' | 'death' | 'burial' | 'residence' | 'occupation' | 'arrival' | 'emigration' | 'education' | 'military' | 'religious-vows' | 'land' | 'award' | 'other';
  label?: string;
  people: { id: string; role?: string }[];
  date?: BundleDate | null;
  place?: { text_as_written?: string; normalised?: string } | null;
  value?: string;
  age?: string;
  cause?: string;
  notes?: string;
  basis?: 'stated' | 'inferred';
  source_refs?: string[];
}
export interface BundleSource { id: string; title: string; kind?: string; citation?: string; url?: string; author?: string; year?: string | number }
export interface BundleSourceRef { id: string; source?: string; page?: number | string; region?: [number, number, number, number]; quote?: string }
export interface BundleMedia { id: string; page?: number | string; region?: [number, number, number, number]; caption?: string; people?: string[]; kind?: string; /** The cropped image's path in the zip ("photos/john_smith_p017_1.jpg"), when the chat made one. */ file?: string }
export interface BundleIssue {
  id: string;
  type: IssueType;
  severity?: IssueSeverity;
  people?: string[];
  events?: string[];
  message: string;
  options?: { label: string; source_refs?: string[] }[];
  suggested?: number;
  source_refs?: string[];
}
export interface ImportBundle {
  bundle_version: string;
  document?: { title?: string; author?: string; year?: string | number; kind?: string; pages?: number; page_numbering?: string; file_hash?: string };
  people: BundlePerson[];
  relationships?: BundleRelationship[];
  events?: BundleEvent[];
  sources?: BundleSource[];
  source_refs?: BundleSourceRef[];
  media?: BundleMedia[];
  issues?: BundleIssue[];
}

// ---- Reading bundles out of text ----------------------------------------------------------------

/** Every JSON object in the text: each ```json block, or the whole text if it is JSON. */
export function bundlesInText(text: string): unknown[] {
  const clean = (s: string) => s.replace(/[“”]/g, '"').replace(/,\s*([}\]])/g, '$1');
  const blocks = [...text.matchAll(/```(?:json)?\s*([\s\S]*?)```/gi)].map((m) => m[1]);
  const pieces = blocks.length ? blocks : [text.slice(text.indexOf('{'), text.lastIndexOf('}') + 1)];
  const out: unknown[] = [];
  for (const p of pieces) {
    if (!p.trim()) continue;
    try {
      out.push(JSON.parse(clean(p)));
    } catch {
      throw new Error('Part of that file isn’t valid JSON. Paste or upload the whole reply, including each ```json … ``` block.');
    }
  }
  if (!out.length) throw new Error('No JSON found. The reply should end with a ```json block.');
  return out;
}

const isObj = (x: unknown): x is Record<string, unknown> => !!x && typeof x === 'object' && !Array.isArray(x);
const list = <T>(x: unknown): T[] => (Array.isArray(x) ? (x as T[]) : []);

/** Plain-English problems with a bundle's shape (empty when it can be imported). */
export function bundleErrors(b: unknown): string[] {
  if (!isObj(b)) return ['That isn’t a family document bundle.'];
  const errs: string[] = [];
  if (!Array.isArray(b.people)) errs.push('The bundle has no “people” list.');
  const ids = new Set<string>();
  const people = new Set<string>();
  for (const p of list<Record<string, unknown>>(b.people)) {
    if (!isObj(p) || typeof p.id !== 'string') { errs.push('A person has no id.'); continue; }
    if (ids.has(p.id)) errs.push(`The id “${p.id}” is used twice.`);
    ids.add(p.id);
    people.add(p.id);
    if (!Array.isArray(p.names) || !p.names.length) errs.push(`${p.id} has no name.`);
  }
  for (const r of list<Record<string, unknown>>(b.relationships)) {
    if (!isObj(r) || !['parent-child', 'partner', 'sibling'].includes(String(r.type))) { errs.push('A relationship has no type (parent-child, partner or sibling).'); continue; }
    for (const end of [r.a, r.b]) if (!people.has(String(end))) errs.push(`Relationship ${String(r.id)} points at “${String(end)}”, who isn’t in the people list.`);
  }
  for (const e of list<Record<string, unknown>>(b.events)) {
    if (!isObj(e) || typeof e.id !== 'string') { errs.push('An event has no id.'); continue; }
    for (const who of list<Record<string, unknown>>(e.people)) if (!people.has(String(who?.id))) errs.push(`Event ${e.id} names “${String(who?.id)}”, who isn’t in the people list.`);
  }
  return errs.slice(0, 20);
}

/**
 * Merge bundle parts (a long book read in several replies) into one. Ids are shared across
 * parts, so a person found again in a later part gains the new names, notes and so on.
 */
export function mergeBundles(parts: ImportBundle[]): ImportBundle {
  if (parts.length === 1) return parts[0];
  const byId = <T extends { id: string }>(key: keyof ImportBundle, merge?: (a: T, b: T) => T): T[] => {
    const m = new Map<string, T>();
    for (const part of parts) for (const x of list<T>(part[key])) m.set(x.id, m.has(x.id) && merge ? merge(m.get(x.id)!, x) : x);
    return [...m.values()];
  };
  const nameKey = (n: BundleName) => `${n.given ?? ''}|${n.surname ?? ''}|${n.type ?? ''}`.toLowerCase();
  const people = byId<BundlePerson>('people', (a, b) => ({
    ...a,
    ...b,
    names: [...new Map([...a.names, ...b.names].map((n) => [nameKey(n), n])).values()],
    nicknames: [...new Set([...(a.nicknames ?? []), ...(b.nicknames ?? [])])],
    notes: [...(a.notes ?? []), ...(b.notes ?? [])],
    sex: b.sex && b.sex !== 'U' ? b.sex : a.sex,
  }));
  const rels = new Map<string, BundleRelationship>();
  for (const part of parts) for (const r of part.relationships ?? []) rels.set(`${r.type}|${r.a}|${r.b}`, r);
  return {
    bundle_version: parts[0].bundle_version,
    document: { ...parts[0].document, pages: Math.max(...parts.map((p) => p.document?.pages ?? 0)) || parts[0].document?.pages },
    people,
    relationships: [...rels.values()],
    events: byId<BundleEvent>('events'),
    sources: byId<BundleSource>('sources'),
    source_refs: byId<BundleSourceRef>('source_refs'),
    media: byId<BundleMedia>('media'),
    issues: byId<BundleIssue>('issues'),
  };
}

/** Read bundles from a pasted reply or a .json file: check each part, then merge them. */
export const readBundleText = (text: string): ImportBundle => readBundleTexts([text]);

/** The same for several files (one per part of a long book), in any order. */
export function readBundleTexts(texts: string[]): ImportBundle {
  const parts = texts.flatMap((t) => bundlesInText(t));
  const errs = parts.flatMap((p, i) => bundleErrors(p).map((e) => (parts.length > 1 ? `Part ${i + 1}: ${e}` : e)));
  // References across parts are checked after merging, so only shape errors stop it here.
  const fatal = errs.filter((e) => !/isn’t in the people list/.test(e));
  if (fatal.length) throw new Error(fatal.slice(0, 4).join(' '));
  const merged = mergeBundles(parts as ImportBundle[]);
  const after = bundleErrors(merged);
  if (after.length) throw new Error(after.slice(0, 4).join(' '));
  return merged;
}

// ---- Bundle → space items ----------------------------------------------------------------------

export interface StagedItems {
  people: PersonalPerson[];
  events: PersonalEvent[];
  sources: PersonalSource[];
  stories: PersonalStory[];
  /** Issues from the document itself (conflicts, unreadable parts, inferred links). */
  issues: ImportIssue[];
  skipped: string[];
  /** Families (partner pairs, parent sets, sibling groups), for the summary. */
  families: number;
  /** Photos the document names (with the image file, if it came with one): see photoImport.ts. */
  media: MediaRef[];
}

const SOURCE_TYPE: Record<string, SourceType> = { certificate: 'primary_document', register: 'primary_document', newspaper: 'journalism', book: 'book', oral: 'primary_document', photo: 'primary_document', other: 'reference_work' };

/** A bundle date → the words dateInput reads ("ABT 1855", "BET 1853 and 1854", "14 Jun 1855"). */
export function bundleDateText(d: BundleDate | null | undefined): string | null {
  if (!d) return null;
  const v = (d.value ?? '').trim();
  if (!v) return d.text_as_written?.trim() || null;
  switch (d.qualifier) {
    case 'about': return `ABT ${v}`;
    case 'before': return `BEF ${v}`;
    case 'after': return `AFT ${v}`;
    case 'between': return d.end ? `BET ${v} and ${d.end}` : v;
    default: return v;
  }
}

const OTHER_LABEL: Partial<Record<BundleEvent['type'], string>> = { education: 'Education', military: 'Military service', 'religious-vows': 'Religious profession', land: 'Land', award: 'Award', other: 'Event' };
const fullName = (n?: BundleName) => [n?.given, n?.surname].filter(Boolean).join(' ').trim() || 'Unknown';

/** Count families: partner pairs, sets of parents with children, and groups of siblings with no parents named. */
export function countFamilies(people: PersonalPerson[]): number {
  const keys = new Set<string>();
  for (const p of people) {
    for (const q of p.partnerIds ?? []) keys.add([p.id, q].sort().join('+'));
    if ((p.parentIds ?? []).length) keys.add([...p.parentIds!].sort().join('+'));
    if (!(p.parentIds ?? []).length && (p.siblingIds ?? []).length) keys.add(`sib:${[p.id, ...p.siblingIds!].sort().join('+')}`);
  }
  return keys.size;
}

export function bundleToItems(b: ImportBundle, now: string, importId?: string): StagedItems {
  const skipped: string[] = [];
  const issues: ImportIssue[] = [];
  const sources: PersonalSource[] = [];
  const sourceId = new Map<string, string>();
  for (const s of b.sources ?? []) {
    const id = newId('src');
    sourceId.set(s.id, id);
    const year = Number(String(s.year ?? '').match(/\d{4}/)?.[0]);
    sources.push({ id, title: s.title || 'Untitled source', type: SOURCE_TYPE[s.kind ?? ''] ?? 'primary_document', ...(year ? { year } : {}), ...(s.url ? { url: s.url } : {}), note: [s.author && `Author: ${s.author}`, s.citation].filter(Boolean).join(' · ') || undefined });
  }
  // The document itself is a source too, if the bundle didn't list it.
  if (b.document?.title && !sources.some((s) => s.title === b.document!.title)) {
    const id = newId('src');
    sourceId.set('__doc', id);
    const year = Number(String(b.document.year ?? '').match(/\d{4}/)?.[0]);
    sources.push({ id, title: b.document.title, type: b.document.kind === 'book' ? 'book' : 'primary_document', ...(year ? { year } : {}), note: b.document.author ? `Author: ${b.document.author}` : undefined });
  }
  const docSource = sourceId.get('__doc') ?? sources[0]?.id;
  const refs = new Map((b.source_refs ?? []).map((r) => [r.id, r]));
  const refOf = (id: string): IssueRef | null => {
    const r = refs.get(id);
    if (!r) return null;
    const src = (b.sources ?? []).find((s) => s.id === r.source);
    return { ...(r.page !== undefined ? { page: r.page } : {}), ...(r.quote ? { quote: r.quote } : {}), ...(src ? { source: src.title } : {}), ...(r.region ? { region: r.region } : {}) };
  };
  const refsOf = (ids?: string[]) => (ids ?? []).map(refOf).filter((x): x is IssueRef => !!x);
  const sourcesOf = (ids?: string[]) => [...new Set((ids ?? []).map((id) => refs.get(id)?.source).map((s) => (s ? sourceId.get(s) : docSource)).filter((x): x is string => !!x))];
  const pagesText = (ids?: string[]) => {
    const pages = [...new Set(refsOf(ids).map((r) => r.page).filter((p) => p !== undefined))];
    return pages.length ? `Source: p. ${pages.join(', p. ')}.` : '';
  };

  // People.
  const people: PersonalPerson[] = [];
  const personId = new Map<string, string>();
  const profile = new Map<string, string[]>();
  const addProfile = (id: string, line: string) => profile.set(id, [...(profile.get(id) ?? []), line]);
  for (const p of b.people) {
    const id = newId('person');
    personId.set(p.id, id);
    const main = p.names.find((n) => !n.type || n.type === 'birth') ?? p.names[0];
    const name = fullName(main);
    const others = [...p.names.filter((n) => n !== main).map((n) => `${fullName(n)}${n.type && n.type !== 'aka' ? ` (${n.type})` : ''}`), ...(p.nicknames ?? [])].filter((x) => x !== name);
    if (others.length) addProfile(id, `Also known as: ${[...new Set(others)].join(', ')}`);
    people.push({ id, name, ...(p.sex === 'M' || p.sex === 'F' ? { sex: p.sex } : {}), ...(importId ? { importId, checked: false } : {}) });
    if (typeof p.confidence === 'number' && p.confidence < 0.5) {
      issues.push({ id: newId('issue'), type: 'inferred', severity: 'check', message: `The reader wasn’t sure ${name} is a real, separate person.`, personIds: [id], eventIds: [], status: 'open', ...(importId ? { importId } : {}) });
    }
  }
  const pid = (x: string) => personId.get(x);
  const byLocal = new Map(people.map((p) => [p.id, p]));

  // Relationships.
  for (const r of b.relationships ?? []) {
    const a = pid(r.a);
    const c = pid(r.b);
    if (!a || !c || a === c) continue;
    const pa = byLocal.get(a)!;
    const pc = byLocal.get(c)!;
    if (r.type === 'parent-child') {
      if ((pc.parentIds ?? []).length >= 2 && !pc.parentIds!.includes(a)) {
        issues.push({ id: newId('issue'), type: 'conflict', severity: 'check', message: `${pc.name} is given more than two parents (${pa.name} as well).`, personIds: [c, a, ...(pc.parentIds ?? [])], eventIds: [], refs: refsOf(r.source_refs), status: 'open', ...(importId ? { importId } : {}) });
        continue;
      }
      pc.parentIds = [...new Set([...(pc.parentIds ?? []), a])];
      if (r.pedigree && r.pedigree !== 'birth' && r.pedigree !== 'unknown') addProfile(c, `${r.pedigree === 'adopted' ? 'Adopted' : r.pedigree === 'step' ? 'Step-child' : 'Foster child'} of ${pa.name}`);
    } else if (r.type === 'partner') {
      pa.partnerIds = [...new Set([...(pa.partnerIds ?? []), c])];
      pc.partnerIds = [...new Set([...(pc.partnerIds ?? []), a])];
    } else {
      pa.siblingIds = [...new Set([...(pa.siblingIds ?? []), c])];
      pc.siblingIds = [...new Set([...(pc.siblingIds ?? []), a])];
    }
    if (r.basis === 'inferred') {
      const what = r.type === 'parent-child' ? `${pa.name} as a parent of ${pc.name}` : r.type === 'partner' ? `${pa.name} and ${pc.name} as partners` : `${pa.name} and ${pc.name} as brother or sister`;
      issues.push({ id: newId('issue'), type: 'inferred', severity: 'info', message: `Worked out, not stated: ${what}.${r.reason ? ` ${r.reason}` : ''}`, personIds: [a, c], eventIds: [], refs: refsOf(r.source_refs), status: 'open', ...(importId ? { importId } : {}) });
    }
  }

  // Events.
  const events: PersonalEvent[] = [];
  const eventId = new Map<string, string>();
  const KIND: Partial<Record<BundleEvent['type'], FamilyEventKind>> = { birth: 'birth', marriage: 'marriage', divorce: 'divorce', death: 'death', arrival: 'arrival' };
  const VERB: Partial<Record<BundleEvent['type'], string>> = { birth: 'Birth of', baptism: 'Baptism of', death: 'Death of', burial: 'Burial of', arrival: 'Arrival of', emigration: 'Emigration of', marriage: 'Marriage of', divorce: 'Divorce of' };
  for (const e of b.events ?? []) {
    const who = e.people.map((x) => pid(x.id)).filter((x): x is string => !!x);
    const principals = e.people.filter((x) => !x.role || x.role === 'principal' || x.role === 'spouse').map((x) => pid(x.id)).filter((x): x is string => !!x);
    const ids = principals.length ? principals : who;
    if (!ids.length) continue;
    const names = ids.map((id) => byLocal.get(id)!.name).join(' and ');
    const value = e.value?.trim();
    const label = e.label?.trim();
    const title =
      VERB[e.type] ? `${VERB[e.type]} ${names}`
      : e.type === 'occupation' ? `${names} works as ${value || 'a job'}`
      : e.type === 'residence' ? `${names} lives at ${e.place?.text_as_written || value || 'a new home'}`
      : `${label || OTHER_LABEL[e.type] || 'Event'}: ${names}${value && e.type !== 'other' ? ` (${value})` : ''}`;
    const place = e.place?.normalised || e.place?.text_as_written || undefined;
    const others = e.people.filter((x) => x.role && !['principal', 'spouse'].includes(x.role)).map((x) => `${x.role}: ${byLocal.get(pid(x.id) ?? '')?.name ?? '?'}`);
    const summary = [
      e.notes && (/[.!?]$/.test(e.notes) ? e.notes : `${e.notes}.`),
      e.date?.text_as_written && `Written as “${e.date.text_as_written}”.`,
      place && `At ${place}.`,
      e.age && `Aged ${e.age}.`,
      e.cause && `Cause: ${e.cause}.`,
      others.length && `${others.join('; ')}.`,
      e.basis === 'inferred' && 'Worked out, not stated outright.',
      pagesText(e.source_refs),
    ].filter(Boolean).join(' ');
    const text = bundleDateText(e.date);
    const date: FuzzyDate | null = text ? parseDateText(text.replace(/\bAND\b/i, 'and'), 'documented', sourcesOf(e.source_refs)) : null;
    if (!date) {
      // No usable date: keep it in their profiles, never invent one.
      for (const id of ids) addProfile(id, `${title.replace(` ${names}`, '')}${place ? ` at ${place}` : ''}${e.date?.text_as_written ? ` (${e.date.text_as_written})` : ''}${pagesText(e.source_refs) ? ` [${pagesText(e.source_refs).replace(/^Source: |\.$/g, '')}]` : ''}`);
      if (text) skipped.push(`${title}: couldn’t read the date “${text}”.`);
      continue;
    }
    const id = newId('event');
    eventId.set(e.id, id);
    events.push({ id, title, date, summary, ...(place ? { place } : {}), peopleIds: ids, sourceIds: sourcesOf(e.source_refs), kind: KIND[e.type] ?? 'other' });
    const p0 = byLocal.get(ids[0])!;
    if (e.type === 'birth' && !p0.born) p0.born = date;
    if (e.type === 'death' && !p0.died) p0.died = date;
  }

  // Notes: stories on the person's birth (or first) event, otherwise their profile.
  const stories: PersonalStory[] = [];
  const teller = b.document?.author || b.document?.title || 'Family document';
  for (const p of b.people) {
    const id = pid(p.id)!;
    const mine = events.filter((e) => e.peopleIds.includes(id)).sort((x, y) => x.date.best - y.date.best);
    const anchor = mine.find((e) => e.kind === 'birth') ?? mine[0];
    for (const n of p.notes ?? []) {
      const text = `${n.text.trim()}${pagesText(n.source_refs) ? ` [${pagesText(n.source_refs).replace(/^Source: |\.$/g, '')}]` : ''}`;
      if (anchor && n.kind !== 'summary') stories.push({ id: newId('story'), eventId: anchor.id, text, toldBy: teller, recordedAt: now });
      else addProfile(id, text);
    }
  }
  // Photos named on pages: photos (if the chat cropped them into the zip) or placeholders.
  const media: MediaRef[] = (b.media ?? []).map((m) => ({
    ...(m.file ? { file: m.file } : {}),
    title: m.caption ?? `Photo${m.page !== undefined ? ` on p. ${m.page}` : ''}`,
    ...(m.page !== undefined ? { page: `p. ${m.page}` } : {}),
    personIds: (m.people ?? []).map(pid).filter((x): x is string => !!x),
  }));
  for (const p of people) {
    const lines = profile.get(p.id);
    if (lines?.length) p.note = lines.join('\n');
  }

  // The document's own issues.
  for (const q of b.issues ?? []) {
    const options = (q.options ?? []).map((o) => {
      const d = parseDateText(o.label.replace(/\bAND\b/i, 'and'));
      return { label: o.label, ...(d ? { date: d } : {}), refs: refsOf(o.source_refs) };
    });
    issues.push({
      id: newId('issue'),
      type: q.type,
      severity: q.severity ?? (q.type === 'conflict' ? 'check' : 'info'),
      message: q.message,
      personIds: (q.people ?? []).map(pid).filter((x): x is string => !!x),
      eventIds: (q.events ?? []).map((x) => eventId.get(x)).filter((x): x is string => !!x),
      ...(options.length ? { options } : {}),
      ...(typeof q.suggested === 'number' ? { suggested: q.suggested } : {}),
      refs: refsOf(q.source_refs),
      status: 'open',
      ...(importId ? { importId } : {}),
    });
  }

  return { people, events, sources, stories, issues, skipped, families: countFamilies(people), media };
}
