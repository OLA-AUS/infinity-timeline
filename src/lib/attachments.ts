// Photos and files in personal spaces: what kind a file is, which ones belong with a person or
// an event, and a space's full backup as one .zip (the space plus every file), so a family can
// keep a complete offline copy or move it to another device.
//
// Pure (no browser storage here), tested in attachments.test.ts. The files themselves live in
// IndexedDB (personalStore.ts); thumbnails are made in images.ts.
import { strFromU8, strToU8, unzipSync, zipSync } from 'fflate';
import type { AttachmentKind, PersonalAttachment, PersonalPerson, PersonalSpace } from './personal';
import { EXPORT_FORMAT, EXPORT_VERSION } from './personal';

/** Biggest single file we'll keep (a scanned book can be large; phones have limited room). */
export const MAX_FILE_BYTES = 300 * 1024 * 1024;

export function kindOfFile(mime: string, name = ''): AttachmentKind {
  if (mime.startsWith('image/')) return 'photo';
  if (mime.startsWith('audio/')) return 'audio';
  if (mime.startsWith('video/')) return 'video';
  if (mime === 'application/pdf' || mime.startsWith('text/') || /(word|document|presentation|spreadsheet|rtf|epub)/.test(mime)) return 'document';
  if (/\.(jpe?g|png|gif|webp|heic|heif|tiff?)$/i.test(name)) return 'photo';
  if (/\.(pdf|docx?|odt|rtf|txt|epub|pages)$/i.test(name)) return 'document';
  return 'other';
}

export const KIND_ICON: Record<AttachmentKind, string> = { photo: '🖼', document: '📄', audio: '🎙', video: '🎞', other: '📎' };

/** 1536 → "1.5 KB", 5_000_000 → "4.8 MB". */
export function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const units = ['KB', 'MB', 'GB'];
  let v = bytes / 1024;
  let i = 0;
  while (v >= 1024 && i < units.length - 1) {
    v /= 1024;
    i++;
  }
  return `${v < 10 ? v.toFixed(1) : Math.round(v)} ${units[i]}`;
}

/** "Grandad's book.pdf" → "Grandad's book" (a starting title the person can change). */
export const titleFromFileName = (name: string) => name.replace(/\.[a-z0-9]{1,5}$/i, '').replace(/[_]+/g, ' ').trim() || 'Untitled';

/** Where a file is kept on the device. Includes the space id, so a copied space never clashes. */
export const fileKey = (spaceId: string, attachmentId: string) => `${spaceId}/${attachmentId}`;

const liveAttachments = (space: PersonalSpace) => (space.attachments ?? []).filter((a) => !a.archived);

/**
 * A space's photos and files, optionally only those about a person or an event. Photos first,
 * then by date (undated last), then by title.
 */
export function attachmentsOf(space: PersonalSpace, about: { personId?: string; eventId?: string } = {}): PersonalAttachment[] {
  return liveAttachments(space)
    .filter((a) => (!about.personId || a.personIds.includes(about.personId)) && (!about.eventId || a.eventIds.includes(about.eventId)))
    .sort((x, y) => Number(y.kind === 'photo') - Number(x.kind === 'photo') || (x.date?.best ?? Infinity) - (y.date?.best ?? Infinity) || x.title.localeCompare(y.title));
}

/** The picture shown beside a person's bubble: the one chosen, if it's still there and a photo. */
export function photoOf(space: PersonalSpace, person: PersonalPerson): PersonalAttachment | undefined {
  if (!person.photoId) return undefined;
  const a = liveAttachments(space).find((x) => x.id === person.photoId);
  return a?.kind === 'photo' ? a : undefined;
}

/** Total size of a space's files, for "uses 120 MB on this device". */
export const totalSize = (space: PersonalSpace) => liveAttachments(space).reduce((s, a) => s + a.size, 0);

// ---- Full backup: one .zip with the space and its files ---------------------------------------

export const ZIP_SUFFIX = '.infinity-space.zip';
const SPACE_JSON = 'space.json';
const FILES = 'files/';

/** Safe name inside the zip: files/<attachment id>/<original name>. */
const zipPath = (a: PersonalAttachment) => `${FILES}${a.id}/${a.fileName.replace(/[\\/:*?"<>|]+/g, '_') || 'file'}`;

/**
 * Pack a space and its files. `files` maps attachment id → bytes (anything missing on this device
 * is left out and listed in `missing`). Archived attachments are kept too: nothing is deleted.
 */
export function packSpace(space: PersonalSpace, files: Map<string, Uint8Array>, now: string): { zip: Uint8Array; missing: string[] } {
  const entries: Record<string, Uint8Array | [Uint8Array, { level: 0 }]> = {
    [SPACE_JSON]: strToU8(JSON.stringify({ format: EXPORT_FORMAT, version: EXPORT_VERSION, exportedAt: now, space }, null, 2)),
  };
  const missing: string[] = [];
  for (const a of space.attachments ?? []) {
    if (a.placeholder) continue; // listed by the tree, no image yet: nothing to pack
    const bytes = files.get(a.id);
    if (!bytes) {
      missing.push(a.title);
      continue;
    }
    // Photos and PDFs are already compressed: store them as they are (much faster on phones).
    entries[zipPath(a)] = a.kind === 'photo' || a.mime === 'application/pdf' ? [bytes, { level: 0 }] : bytes;
  }
  return { zip: zipSync(entries), missing };
}

/**
 * Unpack a backup: the space file's text (checked by importSpace, like a .json export) and the
 * files by attachment id.
 */
export function unpackSpace(zip: Uint8Array): { json: string; files: Map<string, Uint8Array> } {
  let all: Record<string, Uint8Array>;
  try {
    all = unzipSync(zip);
  } catch {
    throw new Error('That .zip file couldn’t be opened.');
  }
  if (!all[SPACE_JSON]) throw new Error('That .zip isn’t an Infinity Timeline backup (no space.json inside).');
  const files = new Map<string, Uint8Array>();
  for (const [name, bytes] of Object.entries(all)) {
    const m = /^files\/([^/]+)\/[^/]*$/.exec(name);
    if (m) files.set(m[1], bytes);
  }
  return { json: strFromU8(all[SPACE_JSON]), files };
}
