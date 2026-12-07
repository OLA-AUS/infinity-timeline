// Saving picked files into a space, and reading them back for a backup. Browser-only glue
// between the file picker, IndexedDB (personalStore.ts) and the pure helpers in attachments.ts.
// Nothing here talks to a network.
import { fileKey, kindOfFile, MAX_FILE_BYTES, titleFromFileName } from './attachments';
import { makeThumbnail } from './images';
import { askToKeepStorage, getFile, putFile } from './personalStore';
import { newId, type PersonalAttachment, type PersonalSpace } from './personal';

/**
 * Keep one picked file on the device and describe it. Returns the attachment to add to the
 * space (the caller adds it with upsert, so it's in the space's history), or throws with a
 * plain-English reason.
 */
export async function storeFile(spaceId: string, file: File, about: { personIds?: string[]; eventIds?: string[] } = {}, now = new Date().toISOString()): Promise<PersonalAttachment> {
  if (file.size > MAX_FILE_BYTES) throw new Error(`“${file.name}” is too big to keep here (over ${Math.round(MAX_FILE_BYTES / 1024 / 1024)} MB). Try splitting it into parts.`);
  const kind = kindOfFile(file.type, file.name);
  const id = newId('file');
  const thumb = kind === 'photo' ? await makeThumbnail(file) : null;
  void askToKeepStorage(); // so the browser doesn't clear photos when the phone is low on space
  try {
    await putFile({ key: fileKey(spaceId, id), spaceId, blob: file, ...(thumb ? { thumb } : {}) });
  } catch (e) {
    throw new Error(`Couldn’t keep “${file.name}” on this device: ${(e as Error).message}. The phone may be low on space.`);
  }
  return {
    id,
    kind,
    title: titleFromFileName(file.name),
    fileName: file.name,
    mime: file.type || 'application/octet-stream',
    size: file.size,
    personIds: about.personIds ?? [],
    eventIds: about.eventIds ?? [],
    addedAt: now,
  };
}

/** Keep an image under an attachment id chosen by an import (with its thumbnail). */
export async function storeImageAs(spaceId: string, attachmentId: string, blob: Blob): Promise<void> {
  if (blob.size > MAX_FILE_BYTES) throw new Error('A photo is too big to keep here.');
  const thumb = await makeThumbnail(blob); // null if this browser can't read it (e.g. HEIC): the original is still kept
  void askToKeepStorage();
  await putFile({ key: fileKey(spaceId, attachmentId), spaceId, blob, ...(thumb ? { thumb } : {}) });
}

/** Every file of a space that's on this device, as bytes, for a .zip backup. */
export async function readSpaceFiles(space: PersonalSpace): Promise<Map<string, Uint8Array>> {
  const out = new Map<string, Uint8Array>();
  for (const a of space.attachments ?? []) {
    const f = await getFile(fileKey(space.id, a.id));
    if (f) out.set(a.id, new Uint8Array(await f.blob.arrayBuffer()));
  }
  return out;
}

/** After restoring a .zip backup: keep its files on the device under the (maybe new) space id. */
export async function restoreSpaceFiles(space: PersonalSpace, files: Map<string, Uint8Array>): Promise<number> {
  let n = 0;
  for (const a of space.attachments ?? []) {
    const bytes = files.get(a.id);
    if (!bytes) continue;
    const blob = new Blob([bytes as Uint8Array<ArrayBuffer>], { type: a.mime });
    const thumb = a.kind === 'photo' ? await makeThumbnail(blob) : null;
    await putFile({ key: fileKey(space.id, a.id), spaceId: space.id, blob, ...(thumb ? { thumb } : {}) });
    n++;
  }
  return n;
}
