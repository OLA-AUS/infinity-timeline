// Bringing photos into a family tree (spec docs/specs/gedcom-photos-import.md): what a tree
// links, what came in the upload, and who each photo shows.
//
//   planPhotos   media the tree or bundle names (GEDCOM OBJE / bundle `media`) + uploaded image
//                paths + the people → photos to add (each stored once, on everyone it names),
//                "listed, no image yet" placeholders, placeholders an image now fills in, and
//                issues for anything uncertain (who is this? a file the tree names is missing).
//   readPhotoList  photos/photo-list.csv from an AI chat's zip, to double-check the tree's links.
//
// Nothing is stored here: the caller stages the plan on a copy of the space (importStage.ts), and
// only on commit are the images written to the existing photo store (attachmentFiles.ts).
// Living people are never tagged without the user confirming (an issue with a suggestion).
//
// Pure; tested in photoImport.test.ts.
import { titleFromFileName } from './attachments';
import { linkFile, matchFileName, nameForms, type PersonMatch } from './photoMatch';
import type { ImportIssue, PersonalAttachment, PersonalPerson } from './personal';

export interface MediaRef {
  file?: string;
  title?: string;
  page?: string;
  note?: string;
  personIds: string[];
}

export interface UploadImage {
  /** Path inside the zip, or the picked file's name. Used as its key. */
  path: string;
  size: number;
  type?: string;
}

export interface PhotoListRow {
  file: string;
  page?: string;
  caption?: string;
  /** GEDCOM ids (I12) or bundle ids (P3) of the people in it. */
  personIds: string[];
  names?: string;
}

export interface PhotoCounts {
  /** Linked by the tree (FILE) and found in the upload. */
  linked: number;
  /** Placed by file name (or filled a placeholder by name). */
  matched: number;
  /** Still to place: an issue card each. */
  unmatched: number;
  /** Listed by the tree with no image (placeholders), including files that weren't uploaded. */
  listed: number;
}

export interface PhotoPlan {
  /** New photos (with a file) and new placeholders. */
  attachments: PersonalAttachment[];
  /** Existing placeholders that an uploaded image now fills (updated copies). */
  fills: PersonalAttachment[];
  /** Attachment id → upload path, for every attachment that gets an image. */
  files: Map<string, string>;
  issues: ImportIssue[];
  counts: PhotoCounts;
}

interface PlanInput {
  media: MediaRef[];
  images: UploadImage[];
  /** Everyone in the tree after the import (to match names against and label choices). */
  people: PersonalPerson[];
  /** Placeholders already in the space (from an earlier import), which images may fill. */
  placeholders?: PersonalAttachment[];
  /** photos/photo-list.csv, if the upload had one. */
  photoList?: PhotoListRow[];
  now: string;
  importId?: string;
  newId: (prefix: string) => string;
}

const base = (p: string) => p.replace(/\\/g, '/').split('/').pop() ?? p;
const stem = (p: string) => base(p).toLowerCase().replace(/\.[a-z0-9]{1,5}$/, '');
const mimeOf = (path: string, type?: string) => type || ({ jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', webp: 'image/webp', gif: 'image/gif', heic: 'image/heic', heif: 'image/heif', tif: 'image/tiff', tiff: 'image/tiff' } as Record<string, string>)[base(path).split('.').pop()?.toLowerCase() ?? ''] || 'image/jpeg';
const pageIn = (s: string | undefined) => Number(/\bp(?:age)?\.?\s*(\d+)\b/i.exec(s ?? '')?.[1]) || undefined;

/** "Kevin Charles Hart, b. 1929 (child of Thomas and Rose)": enough to tell two people apart. */
export function personLabel(id: string, people: PersonalPerson[]): string {
  const byId = new Map(people.map((p) => [p.id, p]));
  const p = byId.get(id);
  if (!p) return '?';
  const born = p.born ? `, b. ${Math.floor(p.born.best)}` : '';
  const parents = (p.parentIds ?? []).map((x) => byId.get(x)?.name.split(' ')[0]).filter(Boolean);
  return `${p.name}${born}${parents.length ? ` (child of ${parents.join(' and ')})` : ''}${p.living ? ' · living' : ''}`;
}

export function planPhotos(input: PlanInput): PhotoPlan {
  const { images, people, now, importId, newId } = input;
  const living = new Set(people.filter((p) => p.living).map((p) => p.id));
  const paths = images.map((i) => i.path);
  const imageBy = new Map(images.map((i) => [i.path, i]));
  const used = new Set<string>();
  const attachments: PersonalAttachment[] = [];
  const fills: PersonalAttachment[] = [];
  const files = new Map<string, string>();
  const issues: ImportIssue[] = [];
  const counts: PhotoCounts = { linked: 0, matched: 0, unmatched: 0, listed: 0 };
  const stamp = { addedAt: now, ...(importId ? { importId } : {}) };

  const media = [...input.media];
  // The AI chat's photo list: links the tree left out, and a check on the ones it has.
  if (input.photoList?.length) {
    const byLocal = new Map(people.filter((p) => p.gedcomId).map((p) => [p.gedcomId!.replace(/@/g, ''), p.id]));
    for (const row of input.photoList) {
      const ids = row.personIds.map((x) => byLocal.get(x.replace(/@/g, ''))).filter((x): x is string => !!x);
      const m = media.find((x) => x.file && stem(x.file) === stem(row.file));
      if (!m) {
        if (ids.length) media.push({ file: row.file, title: row.caption, page: row.page, personIds: ids });
        continue;
      }
      const a = [...m.personIds].sort().join();
      const b = [...ids].sort().join();
      if (ids.length && a !== b) {
        issues.push({ id: newId('issue'), type: 'conflict', severity: 'info', message: `The photo list and the tree name different people for “${base(row.file)}”. The tree's links are used; check them.`, personIds: [...new Set([...m.personIds, ...ids])], eventIds: [], status: 'open', ...(importId ? { importId } : {}) });
      }
    }
  }

  const describe = (m: { title?: string; page?: string; note?: string }) => {
    const source = [m.page, m.note].filter(Boolean).join(' · ') || undefined;
    return { ...(source ? { source, description: source } : {}) };
  };

  // 1. What the tree links.
  const placeholders: PersonalAttachment[] = [];
  for (const m of media) {
    const path = m.file ? linkFile(m.file, paths.filter((p) => !used.has(p))) ?? linkFile(m.file, paths) : undefined;
    if (path) {
      const img = imageBy.get(path)!;
      const existing = attachments.find((a) => files.get(a.id) === path);
      if (existing) {
        existing.personIds = [...new Set([...existing.personIds, ...m.personIds])];
        continue;
      }
      const a: PersonalAttachment = { id: newId('file'), kind: 'photo', title: m.title || titleFromFileName(base(path)), fileName: base(path), mime: mimeOf(path, img.type), size: img.size, personIds: [...m.personIds], eventIds: [], ...(m.file ? { filePath: m.file } : {}), ...describe(m), ...stamp };
      attachments.push(a);
      files.set(a.id, path);
      used.add(path);
      counts.linked++;
      continue;
    }
    const ph: PersonalAttachment = { id: newId('file'), kind: 'photo', title: m.title || titleFromFileName(base(m.file ?? 'photo')), fileName: m.file ? base(m.file) : '', mime: '', size: 0, personIds: [...m.personIds], eventIds: [], placeholder: true, ...(m.file ? { filePath: m.file } : {}), ...describe(m), ...stamp };
    attachments.push(ph);
    placeholders.push(ph);
    counts.listed++;
    if (m.file && images.length) {
      issues.push({ id: newId('issue'), type: 'missing', severity: 'check', message: `Photo “${base(m.file)}” is named in the tree but wasn’t in the upload. Add it now or later; it stays listed on ${m.personIds.length === 1 ? 'the person' : 'everyone'} it names.`, personIds: m.personIds, eventIds: [], attachmentId: ph.id, status: 'open', ...(importId ? { importId } : {}) });
    }
  }

  // 2. Images nothing links: fill a placeholder by its file name, else by the people and page.
  const forms = nameForms(people);
  const open = [...placeholders, ...(input.placeholders ?? []).filter((p) => p.placeholder && !p.archived)];
  const filled = new Set<string>();
  const fill = (ph: PersonalAttachment, path: string) => {
    const img = imageBy.get(path)!;
    const done: PersonalAttachment = { ...ph, placeholder: undefined, fileName: base(path), mime: mimeOf(path, img.type), size: img.size };
    delete done.placeholder;
    const mine = attachments.findIndex((a) => a.id === ph.id);
    if (mine >= 0) attachments[mine] = done;
    else fills.push(done);
    files.set(ph.id, path);
    filled.add(ph.id);
    used.add(path);
    // Its "missing" issue, if any, is answered.
    const i = issues.findIndex((q) => q.attachmentId === ph.id && q.type === 'missing');
    if (i >= 0) issues.splice(i, 1);
  };

  // In name order, so "…_p102_1" fills before "…_p102_2" (the order the chat cropped them).
  for (const img of [...images].sort((x, y) => x.path.localeCompare(y.path, undefined, { numeric: true }))) {
    if (used.has(img.path)) continue;
    const byName = open.find((ph) => !filled.has(ph.id) && ph.filePath && stem(ph.filePath) === stem(img.path));
    if (byName) {
      fill(byName, img.path);
      if (placeholders.includes(byName)) {
        counts.listed--;
        counts.linked++;
      } else counts.matched++;
      continue;
    }
    const match = matchFileName(img.path, people, forms);
    const clear = match.matches.length > 0 && match.matches.every((m) => m.personIds.length === 1 && (m.level === 'sure' || m.level === 'likely'));
    if (clear) {
      const ids = match.matches.map((m) => m.personIds[0]);
      const page = match.page;
      const sameSet = (ph: PersonalAttachment) => ph.personIds.length === ids.length;
      const candidates = open
        .filter((ph) => !filled.has(ph.id) && ids.every((id) => ph.personIds.includes(id)) && (page === undefined || pageIn(ph.title) === page || pageIn(ph.source) === page))
        .sort((x, y) => Number(sameSet(y)) - Number(sameSet(x))); // a photo of just these people first
      if (candidates.length && (page !== undefined || candidates.length === 1)) {
        const ph = candidates[0];
        fill(ph, img.path);
        if (placeholders.includes(ph)) counts.listed--;
        counts.matched++;
        // Several listed photos fit: say which one it went to, so a swap is easy to spot.
        if (candidates.length > 1) {
          issues.push({ id: newId('issue'), type: 'photo', severity: 'info', message: `“${base(img.path)}” was put with “${ph.title}”. The tree also lists ${candidates.slice(1).map((c) => `“${c.title}”`).join(', ')} for the same people${page !== undefined ? ` on p. ${page}` : ''}: check it’s the right one.`, personIds: ph.personIds, eventIds: [], attachmentId: ph.id, status: 'open', ...(importId ? { importId } : {}) });
        }
        continue;
      }
    }
    // Two people share the name, but the page settles it: only one of them has a photo listed there.
    if (!clear && match.page !== undefined && match.matches.length && match.matches.every((m) => m.personIds.length)) {
      const page = match.page;
      const fits = open.filter((ph) => !filled.has(ph.id) && (pageIn(ph.title) === page || pageIn(ph.source) === page) && match.matches.every((m) => m.personIds.some((id) => ph.personIds.includes(id))));
      if (fits.length === 1) {
        fill(fits[0], img.path);
        if (placeholders.includes(fits[0])) counts.listed--;
        counts.matched++;
        continue;
      }
    }
    // 3. A new photo, placed by name when it's clear and nobody is living; otherwise ask.
    const a: PersonalAttachment = { id: newId('file'), kind: 'photo', title: titleFromFileName(base(img.path)), fileName: base(img.path), mime: mimeOf(img.path, img.type), size: img.size, personIds: [], eventIds: [], ...stamp };
    attachments.push(a);
    files.set(a.id, img.path);
    used.add(img.path);
    const sure = match.matches.length > 0 && match.matches.every((m) => m.level === 'sure' && m.personIds.length === 1 && !living.has(m.personIds[0]));
    if (sure) {
      a.personIds = match.matches.map((m) => m.personIds[0]);
      counts.matched++;
      continue;
    }
    issues.push(photoIssue(a, match.matches, people, living, newId, importId));
    counts.unmatched++;
  }
  return { attachments, fills, files, issues, counts };
}

/** The "who is in this photo?" card: a choice per candidate, or for everyone named together. */
function photoIssue(a: PersonalAttachment, matches: PersonMatch[], people: PersonalPerson[], living: Set<string>, newId: (p: string) => string, importId?: string): ImportIssue {
  const name = `“${a.fileName}”`;
  const options: NonNullable<ImportIssue['options']> = [];
  for (const m of matches) for (const id of m.personIds) options.push({ label: personLabel(id, people), personIds: [id] });
  if (matches.length > 1) options.unshift({ label: `All of them: ${matches.map((m) => people.find((p) => p.id === m.personIds[0])?.name).join(' + ')}`, personIds: matches.map((m) => m.personIds[0]) });
  const single = matches.length === 1 && matches[0].personIds.length === 1;
  const isLiving = matches.some((m) => m.personIds.some((id) => living.has(id)));
  const message = !matches.length ? `No one in the tree matches ${name}. Who is in it?`
    : matches.some((m) => m.level === 'ask') ? `${name} could be ${matches.flatMap((m) => m.personIds).length} people. Which one?`
    : matches.some((m) => m.level === 'suggest') ? `${name} is close to ${matches.map((m) => people.find((p) => p.id === m.personIds[0])?.name).join(' and ')} (one letter off). Is it them?`
    : isLiving ? `${name} names someone marked living. Check before adding: their photos stay private like the rest of their record.`
    : `${name} looks like ${matches.map((m) => people.find((p) => p.id === m.personIds[0])?.name).join(' and ')}.`;
  const suggested = matches.length && (single || matches.length > 1) && matches.every((m) => m.personIds.length === 1 && m.level !== 'suggest') ? 0 : undefined;
  return {
    id: newId('issue'),
    type: 'photo',
    severity: 'check',
    message,
    personIds: [...new Set(matches.flatMap((m) => m.personIds))],
    eventIds: [],
    ...(options.length ? { options } : {}),
    ...(suggested !== undefined ? { suggested } : {}),
    attachmentId: a.id,
    status: 'open',
    ...(importId ? { importId } : {}),
  };
}

// ---- photos/photo-list.csv ----------------------------------------------------------------------

/** CSV rows (with quotes) as arrays of fields. */
function csvRows(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = '';
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { field += '"'; i++; }
      else if (c === '"') quoted = false;
      else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ',') { row.push(field); field = ''; }
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') i++;
      row.push(field); field = '';
      if (row.some((x) => x.trim())) rows.push(row);
      row = [];
    } else field += c;
  }
  row.push(field);
  if (row.some((x) => x.trim())) rows.push(row);
  return rows;
}

/** photos/photo-list.csv: file, page, caption, person ids, person names (header names may vary). */
export function readPhotoList(text: string): PhotoListRow[] {
  const rows = csvRows(text.replace(/^﻿/, ''));
  if (!rows.length) return [];
  const head = rows[0].map((h) => h.trim().toLowerCase());
  const col = (...names: string[]) => head.findIndex((h) => names.some((n) => h.includes(n)));
  const f = col('file');
  const pg = col('page');
  const cap = col('caption', 'title');
  const ids = col('id');
  const names = col('name');
  if (f < 0) return [];
  return rows.slice(1).map((r) => ({
    file: r[f]?.trim() ?? '',
    ...(pg >= 0 && r[pg]?.trim() ? { page: r[pg].trim() } : {}),
    ...(cap >= 0 && r[cap]?.trim() ? { caption: r[cap].trim() } : {}),
    personIds: ids >= 0 ? (r[ids] ?? '').split(/[;|\s]+/).map((x) => x.trim()).filter(Boolean) : [],
    ...(names >= 0 && r[names]?.trim() ? { names: r[names].trim() } : {}),
  })).filter((r) => r.file);
}
