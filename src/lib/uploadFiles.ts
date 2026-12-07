// What the person picked for an import: a zip (a tree plus a photos/ folder), a GEDCOM or JSON
// reply plus several images, or images on their own. Opens zips on the device (fflate, already
// used for backups) and sorts everything into text files, images and the AI chat's photo list.
// Nothing is sent anywhere.
//
// sortUpload is pure (tested in uploadFiles.test.ts); expandUpload is the browser glue.
import { unzip } from 'fflate';
import { IMAGE_EXT, isJunkPath } from './photoMatch';

export type UploadKind = 'text' | 'image' | 'photo-list' | 'zip' | 'skip';

/** What one picked file or zip entry is. */
export function uploadKind(path: string): UploadKind {
  if (isJunkPath(path) || path.endsWith('/')) return 'skip';
  if (/\.zip$/i.test(path)) return 'zip';
  if (IMAGE_EXT.test(path)) return 'image';
  if (/photo[-_ ]?list\.csv$/i.test(path)) return 'photo-list';
  if (/\.(ged|gedcom|json|txt|md)$/i.test(path)) return 'text';
  return 'skip';
}

export interface UploadSet {
  texts: { name: string; text: string }[];
  images: { path: string; blob: Blob; size: number; type: string }[];
  photoList?: string;
  /** Files left out (not a tree, reply or image), for the summary. */
  skipped: string[];
}

const TYPES: Record<string, string> = { jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', webp: 'image/webp', gif: 'image/gif', heic: 'image/heic', heif: 'image/heif', tif: 'image/tiff', tiff: 'image/tiff', bmp: 'image/bmp' };
const typeOf = (path: string) => TYPES[path.split('.').pop()?.toLowerCase() ?? ''] ?? 'application/octet-stream';

/** Sort zip entries (path → bytes) into the upload set. */
export function sortUpload(entries: [string, Uint8Array][], into: UploadSet = { texts: [], images: [], skipped: [] }): UploadSet {
  const dec = new TextDecoder();
  for (const [path, bytes] of entries) {
    const kind = uploadKind(path);
    if (kind === 'text') into.texts.push({ name: path, text: dec.decode(bytes) });
    else if (kind === 'image') into.images.push({ path, blob: new Blob([bytes as Uint8Array<ArrayBuffer>], { type: typeOf(path) }), size: bytes.length, type: typeOf(path) });
    else if (kind === 'photo-list') into.photoList = dec.decode(bytes);
    else if (kind !== 'skip' || !(isJunkPath(path) || path.endsWith('/'))) into.skipped.push(path);
  }
  return into;
}

const unzipAsync = (bytes: Uint8Array) => new Promise<Record<string, Uint8Array>>((resolve, reject) => unzip(bytes, (err, out) => (err ? reject(err) : resolve(out))));

/** Open the picked files (and any zips among them) into one upload set. */
export async function expandUpload(files: File[]): Promise<UploadSet> {
  const set: UploadSet = { texts: [], images: [], skipped: [] };
  for (const f of files) {
    const kind = uploadKind(f.name);
    if (kind === 'zip') {
      let out: Record<string, Uint8Array>;
      try {
        out = await unzipAsync(new Uint8Array(await f.arrayBuffer()));
      } catch {
        throw new Error(`“${f.name}” couldn’t be opened as a zip file.`);
      }
      sortUpload(Object.entries(out), set);
    } else if (kind === 'text') set.texts.push({ name: f.name, text: await f.text() });
    else if (kind === 'image') set.images.push({ path: f.name, blob: f, size: f.size, type: f.type || typeOf(f.name) });
    else if (kind === 'photo-list') set.photoList = await f.text();
    else set.skipped.push(f.name);
  }
  return set;
}
