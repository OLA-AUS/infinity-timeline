// Staging and reviewing a family document import (spec sections 1, 5–7).
//
//   stageImport   adds what was read (people, events, sources, stories) to a copy of the space,
//                 marked "imported, not yet checked", with the document's own issues and an
//                 import record. Nothing reaches the real tree until the user commits that copy.
//   reviewIssues  the list to work through: the document's issues (stored) plus the app's own
//                 checks (recomputed every time from the tree, so fixing a date clears them).
//   applyAction   one tap on an issue card: use this version, edit, keep both, not a problem,
//                 later. Every change goes through the space's history (nothing is deleted).
//
// Pure; tested in importStage.test.ts.
import type { FuzzyDate } from '../types';
import { formatPrecise } from './dates';
import { checkTree, type TreeCheck } from './familyChecks';
import { livingStatus } from './familyLiving';
import { importGedcom } from './gedcom';
import { countFamilies, type StagedItems } from './importBundle';
import type { PhotoPlan } from './photoImport';
import { addMany, archive, dismiss, newId, upsert, type ImportIssue, type ImportRecord, type IssueSeverity, type PersonalAttachment, type PersonalSource, type PersonalSpace } from './personal';

export interface StageInput {
  /** photos: an upload of images only, added to the tree that's there. */
  kind: 'bundle' | 'gedcom' | 'photos';
  fileName: string;
  fileHash?: string;
  title?: string;
  items: StagedItems;
  /** The file as a family record: a source every imported fact cites (see recordSource). */
  record?: PersonalSource;
  /** Photos: new ones, placeholders, placeholders filled, and photo issues (photoImport.ts). */
  photos?: Pick<PhotoPlan, 'attachments' | 'fills' | 'issues' | 'counts'>;
}

/**
 * The uploaded file as a family record: one source ("Family record: The Hartwell Family Story")
 * that every event from the import cites, so each fact can be traced back to the document it
 * came from. The file itself is kept in Photos & files once it's committed (attachRecordFile).
 */
export function recordSource(input: { kind: StageInput['kind']; fileName: string; title?: string; documentKind?: string; year?: string | number; author?: string }, at: string, id = newId('src')): PersonalSource {
  const year = Number(String(input.year ?? '').match(/\d{4}/)?.[0]);
  const what = input.kind === 'gedcom' ? 'family-tree file (GEDCOM)' : input.documentKind ? `${input.documentKind}, read by an AI chat` : 'document, read by an AI chat';
  return {
    id,
    title: `Family record: ${input.title || input.fileName}`,
    type: input.documentKind === 'book' ? 'book' : 'primary_document',
    ...(year ? { year } : {}),
    note: [`Imported ${at.slice(0, 10)} from ${input.fileName} (${what}).`, input.author && `By ${input.author}.`, 'The file is kept in Photos & files.'].filter(Boolean).join(' '),
  };
}

/** Keep a stored copy of the uploaded file with its import record (shows in Family records). */
export function attachRecordFile(space: PersonalSpace, importId: string, file: PersonalAttachment, now: string): PersonalSpace {
  const next = upsert(space, 'attachment', file, now, `Kept “${file.fileName}” as a family record`);
  return { ...next, imports: (next.imports ?? []).map((r) => (r.id === importId ? { ...r, attachmentIds: [...(r.attachmentIds ?? []), file.id] } : r)) };
}

/** A GEDCOM file as staged items (the existing parser; no second one). */
export function gedcomItems(text: string, thisYear: number, now: string, importId?: string): StagedItems {
  const r = importGedcom(text, thisYear, now);
  const people = importId ? r.people.map((p) => ({ ...p, importId, checked: false })) : r.people;
  return { people, events: r.events, sources: r.sources, stories: r.stories, issues: [], skipped: r.skipped, families: countFamilies(people), media: r.media };
}

/** SHA-256 of a file's bytes as hex (browser and Node both have crypto.subtle). */
export async function fileHash(bytes: ArrayBuffer): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

/** The earlier import of this same file, if there was one. */
export const sameFileImported = (space: PersonalSpace, hash?: string) => (hash ? (space.imports ?? []).find((i) => i.fileHash === hash) : undefined);

export function stageImport(space: PersonalSpace, input: StageInput, importId: string, now: string, thisYear: number): PersonalSpace {
  const { items, record: recordSrc } = input;
  const people = items.people.map((p) => ({ ...p, importId, checked: false }));
  const events = recordSrc ? items.events.map((e) => ({ ...e, sourceIds: [...e.sourceIds, recordSrc.id] })) : items.events;
  const sources = recordSrc ? [recordSrc, ...items.sources] : items.sources;
  // Living: the family rule over the whole tree, applied to the newcomers only (existing people
  // may have been set by hand).
  const verdicts = livingStatus([...space.people, ...people], [...space.events, ...events], thisYear);
  for (const p of people) if (!p.living) p.living = verdicts.get(p.id)?.living ?? false;
  const issues = [...items.issues, ...(input.photos?.issues ?? [])].map((q) => ({ ...q, importId }));
  const record: ImportRecord = {
    id: importId,
    at: now,
    fileName: input.fileName,
    ...(input.fileHash ? { fileHash: input.fileHash } : {}),
    ...(input.title ? { title: input.title } : {}),
    kind: input.kind,
    counts: { people: people.length, events: events.length, sources: items.sources.length, stories: items.stories.length, families: items.families, issues: issues.length },
    ...(recordSrc ? { sourceId: recordSrc.id } : {}),
    ...(input.photos ? { photos: input.photos.counts } : {}),
  };
  const photos = input.photos?.attachments ?? [];
  const what = people.length ? `${people.length} people, ${events.length} events, ${items.stories.length} stories, ${items.sources.length} source(s)` : '';
  const pics = photos.length + (input.photos?.fills.length ?? 0);
  let next = addMany(space, { person: people, event: events, source: sources, story: items.stories, attachment: photos }, now, `Imported ${input.fileName}: ${[what, pics ? `${pics} photo(s)` : ''].filter(Boolean).join(', ')}`);
  for (const f of input.photos?.fills ?? []) next = upsert(next, 'attachment', f, now, `Added the image for “${f.title}”`);
  return { ...next, imports: [...(next.imports ?? []), record], importIssues: [...(next.importIssues ?? []), ...issues] };
}

// ---- The review list -------------------------------------------------------------------------

export interface ReviewIssue extends ImportIssue {
  /** Recomputed by the app (a check), rather than stored from the document. */
  live?: boolean;
}

const SEVERITY: Record<TreeCheck['level'], IssueSeverity> = { problem: 'warning', check: 'check', info: 'info' };

function fromCheck(c: TreeCheck, space: PersonalSpace): ReviewIssue {
  const evs = (c.eventIds ?? []).map((id) => space.events.find((e) => e.id === id)).filter((e) => !!e);
  const options = c.type === 'conflict' && evs.length > 1 ? evs.map((e) => ({ label: formatPrecise(e.date), date: e.date })) : undefined;
  return {
    id: c.id,
    type: c.type,
    severity: SEVERITY[c.level],
    message: c.text,
    personIds: c.personIds,
    eventIds: c.eventIds ?? (c.eventId ? [c.eventId] : []),
    ...(options ? { options } : {}),
    status: 'open',
    live: true,
  };
}

/** Everything to look at: stored document issues still open (or put off), then the checks. */
export function reviewIssues(space: PersonalSpace, thisYear: number, opts: { importId?: string; includeLater?: boolean } = {}): ReviewIssue[] {
  const stored = (space.importIssues ?? []).filter((q) => (q.status === 'open' || (opts.includeLater !== false && q.status === 'later')) && (!opts.importId || q.importId === opts.importId));
  const checks = checkTree(space, thisYear).map((c) => fromCheck(c, space));
  const rank = { warning: 0, check: 1, info: 2 } as const;
  return [...stored, ...checks].sort((a, b) => rank[a.severity] - rank[b.severity]);
}

/** Open issues per person, for the "2 to check" badges (group notices left out). */
export function issueCounts(issues: ReviewIssue[]): Map<string, number> {
  const m = new Map<string, number>();
  for (const q of issues) {
    if (q.status !== 'open' || q.severity === 'info' || q.personIds.length > 6) continue;
    for (const id of q.personIds) m.set(id, (m.get(id) ?? 0) + 1);
  }
  return m;
}

/** Counts by type, for the summary card ("12 date conflicts · 5 unreadable…"). */
export function issueSummary(issues: ReviewIssue[]): { type: ImportIssue['type']; count: number; label: string }[] {
  const LABEL: Record<ImportIssue['type'], [string, string]> = {
    conflict: ['two versions of a fact', 'two versions of a fact'],
    unreadable: ['unreadable part', 'unreadable parts'],
    inferred: ['link worked out, not stated', 'links worked out, not stated'],
    missing: ['thing missing', 'things missing'],
    'possible-duplicate': ['possible duplicate', 'possible duplicates'],
    privacy: ['privacy note', 'privacy notes'],
    'out-of-range': ['date to check', 'dates to check'],
    photo: ['photo to place', 'photos to place'],
  };
  const counts = new Map<ImportIssue['type'], number>();
  for (const q of issues) counts.set(q.type, (counts.get(q.type) ?? 0) + (q.id === 'check:living' || q.id === 'check:unsourced' ? 0 : 1));
  return [...counts].filter(([, n]) => n > 0).map(([type, count]) => ({ type, count, label: `${count} ${LABEL[type][count === 1 ? 0 : 1]}` }));
}

// ---- Actions on an issue -----------------------------------------------------------------------

export type IssueAction =
  | { kind: 'use'; option: number }
  /** A photo: these are the people in it (chosen from the whole tree). */
  | { kind: 'people'; personIds: string[] }
  | { kind: 'edit'; eventId: string; date: FuzzyDate }
  | { kind: 'keep-both' }
  | { kind: 'not-a-problem' }
  | { kind: 'later' };

const setStored = (space: PersonalSpace, id: string, patch: Partial<ImportIssue>, now: string, summary: string): PersonalSpace => ({
  ...space,
  updatedAt: now,
  importIssues: (space.importIssues ?? []).map((q) => (q.id === id ? { ...q, ...patch } : q)),
  log: [...space.log, { at: now, kind: 'space', itemId: space.id, summary }],
});

/** Add a line to an event's details. */
const note = (space: PersonalSpace, eventId: string, line: string, now: string) => {
  const e = space.events.find((x) => x.id === eventId);
  return e ? upsert(space, 'event', { ...e, summary: [e.summary, line].filter(Boolean).join(' ') }, now, `Noted on “${e.title}”: ${line}`) : space;
};

/** Change an event's date, keeping its sources; a birth or death updates the person too. */
function setEventDate(space: PersonalSpace, eventId: string, date: FuzzyDate, now: string): PersonalSpace {
  const e = space.events.find((x) => x.id === eventId);
  if (!e) return space;
  let next = upsert(space, 'event', { ...e, date: { ...date, sources: e.date.sources } }, now, `Changed the date of “${e.title}” to ${formatPrecise(date)}`);
  if (e.kind === 'birth' || e.kind === 'death') {
    for (const id of e.peopleIds) {
      const p = next.people.find((x) => x.id === id);
      if (p) next = upsert(next, 'person', { ...p, [e.kind === 'birth' ? 'born' : 'died']: { ...date, sources: e.date.sources } }, now);
    }
  }
  return next;
}

/** Tag a photo with the people in it (an earlier tag is replaced). */
function setPhotoPeople(space: PersonalSpace, attachmentId: string, personIds: string[], now: string): PersonalSpace {
  const a = (space.attachments ?? []).find((x) => x.id === attachmentId);
  if (!a) return space;
  const names = personIds.map((id) => space.people.find((p) => p.id === id)?.name).filter(Boolean).join(', ');
  return upsert(space, 'attachment', { ...a, personIds: [...new Set(personIds)] }, now, `Tagged “${a.title}”: ${names || 'nobody'}`);
}

export function applyAction(space: PersonalSpace, issue: ReviewIssue, action: IssueAction, now: string): PersonalSpace {
  const opts = issue.options ?? [];
  // Photo cards: choose who is in it, or skip (the photo stays in Photos & files, untagged).
  if (issue.type === 'photo' && issue.attachmentId) {
    const ids = action.kind === 'people' ? action.personIds : action.kind === 'use' ? opts[action.option]?.personIds : undefined;
    if (ids?.length) {
      const next = setPhotoPeople(space, issue.attachmentId, ids, now);
      return setStored(next, issue.id, { status: 'resolved', resolution: `Tagged ${ids.length} ${ids.length === 1 ? 'person' : 'people'}` }, now, `Placed a photo: ${issue.message}`);
    }
    if (action.kind === 'not-a-problem') return setStored(space, issue.id, { status: 'dismissed', resolution: 'Skipped' }, now, `Skipped a photo: ${issue.message}`);
  }
  if (action.kind === 'people') return space;
  if (action.kind === 'later') return issue.live ? space : setStored(space, issue.id, { status: 'later' }, now, `Left for later: ${issue.message}`);
  if (action.kind === 'not-a-problem') return issue.live ? dismiss(space, issue.id, now, `Checked: ${issue.message}`) : setStored(space, issue.id, { status: 'dismissed', resolution: 'Not a problem' }, now, `Not a problem: ${issue.message}`);

  if (action.kind === 'edit') {
    const next = setEventDate(space, action.eventId, action.date, now);
    return issue.live ? next : setStored(next, issue.id, { status: 'resolved', resolution: `Edited to ${formatPrecise(action.date)}` }, now, `Resolved: ${issue.message}`);
  }

  // Two events for one fact (two death records): "use" keeps one, "keep both" leaves both.
  const twoEvents = issue.type === 'conflict' && issue.eventIds.length > 1 && opts.length === issue.eventIds.length;
  if (action.kind === 'keep-both') {
    let next = space;
    if (twoEvents) next = note(next, issue.eventIds[0], `Another record gives ${opts.slice(1).map((o) => o.label).join(', ')}.`, now);
    else if (issue.eventIds[0] && opts.length) next = note(next, issue.eventIds[0], `The document also gives: ${opts.map((o) => o.label).join(' / ')}.`, now);
    return issue.live ? dismiss(next, issue.id, now, `Kept both: ${issue.message}`) : setStored(next, issue.id, { status: 'resolved', resolution: 'Kept both' }, now, `Kept both: ${issue.message}`);
  }

  // Use this one.
  const chosen = opts[action.option];
  if (!chosen) return space;
  const others = opts.filter((_, i) => i !== action.option).map((o) => o.label);
  let next = space;
  if (twoEvents) {
    const keep = issue.eventIds[action.option];
    for (const id of issue.eventIds) if (id !== keep) next = archive(next, 'event', id, now);
    next = note(next, keep, `Another record gave ${others.join(', ')} (set aside, still in the history).`, now);
    const e = next.events.find((x) => x.id === keep);
    if (e) next = setEventDate(next, keep, e.date, now); // refresh the person's born/died
  } else if (chosen.date && issue.eventIds[0]) {
    next = setEventDate(next, issue.eventIds[0], chosen.date, now);
    if (others.length) next = note(next, issue.eventIds[0], `The document also gives ${others.join(', ')}.`, now);
  }
  return issue.live ? next : setStored(next, issue.id, { status: 'resolved', resolution: `Used ${chosen.label}` }, now, `Resolved: ${issue.message} (used ${chosen.label})`);
}

/** Mark imported people as checked (their dashed "not yet checked" mark goes). */
export function markChecked(space: PersonalSpace, personIds: string[], now: string): PersonalSpace {
  let next = space;
  for (const id of personIds) {
    const p = next.people.find((x) => x.id === id);
    if (p && p.checked === false) next = upsert(next, 'person', { ...p, checked: true }, now, `Checked ${p.name}`);
  }
  return next;
}

/** "I know this person is alive" / "has died", by hand. */
export function setLiving(space: PersonalSpace, personId: string, living: boolean, now: string): PersonalSpace {
  const p = space.people.find((x) => x.id === personId);
  return p ? upsert(space, 'person', { ...p, living, livingSet: living ? 'yes' : 'no' }, now, `Marked ${p.name} as ${living ? 'living' : 'having died'}`) : space;
}

/** Bulk: mark every info-level item as seen (stored ones dismissed, checks dismissed). */
export function dismissAllInfo(space: PersonalSpace, issues: ReviewIssue[], now: string): PersonalSpace {
  let next = space;
  for (const q of issues.filter((x) => x.severity === 'info' && x.status === 'open')) next = applyAction(next, q, { kind: 'not-a-problem' }, now);
  return next;
}
