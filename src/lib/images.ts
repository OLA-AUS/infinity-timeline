// Small JPEG thumbnails of photos, made on the device (nothing is uploaded). Used for the round
// pictures beside people's bubbles and the photo grid, so phones never decode full-size scans
// just to draw a 40-pixel circle.
const THUMB_PX = 320;

/** An iPhone-style HEIC/HEIF photo (by its type, or its name when the browser gives no type). */
export function isHeic(blob: Blob, name = ''): boolean {
  return /^image\/hei[cf]/i.test(blob.type) || /\.hei[cf]$/i.test(name);
}

/**
 * A JPEG copy of a HEIC photo, made on the device, or null if it can't be read. The converter
 * (heic2any, a free open-source library) is about 1.3 MB, so it's only downloaded the first
 * time someone adds a HEIC photo.
 */
export async function heicToJpeg(blob: Blob): Promise<Blob | null> {
  try {
    const { default: heic2any } = await import('heic2any');
    const out = await heic2any({ blob, toType: 'image/jpeg', quality: 0.9 });
    return Array.isArray(out) ? out[0] ?? null : out;
  } catch {
    return null;
  }
}

/**
 * The copies a photo needs to show anywhere: a thumbnail, plus (for a HEIC photo this browser
 * can't read) a full-size JPEG to view. The original is always kept as it is.
 */
export async function photoCopies(blob: Blob, name = ''): Promise<{ thumb?: Blob; view?: Blob }> {
  const thumb = await makeThumbnail(blob);
  if (thumb) return { thumb };
  if (!isHeic(blob, name)) return {};
  const view = await heicToJpeg(blob);
  if (!view) return {};
  const small = await makeThumbnail(view);
  return { view, ...(small ? { thumb: small } : {}) };
}

/** A thumbnail for an image file, or null if this browser can't read it (e.g. HEIC on some phones).
 *  Made in a background worker where the browser can (so a big import doesn't freeze the page),
 *  otherwise on the page itself. */
export async function makeThumbnail(file: Blob, size = THUMB_PX): Promise<Blob | null> {
  const fromWorker = await thumbInWorker(file, size);
  if (fromWorker) return fromWorker;
  return thumbOnPage(file, size);
}

async function thumbOnPage(file: Blob, size: number): Promise<Blob | null> {
  try {
    const bmp = await createImageBitmap(file);
    const scale = Math.min(1, size / Math.max(bmp.width, bmp.height));
    const w = Math.max(1, Math.round(bmp.width * scale));
    const h = Math.max(1, Math.round(bmp.height * scale));
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    canvas.getContext('2d')?.drawImage(bmp, 0, 0, w, h);
    bmp.close();
    return await new Promise((resolve) => canvas.toBlob((b) => resolve(b), 'image/jpeg', 0.82));
  } catch {
    return null;
  }
}

// One shared worker, started the first time it's needed. If it can't start (an old browser), every
// thumbnail is made on the page instead.
let worker: Worker | null | undefined;
let nextId = 1;
const waiting = new Map<number, (b: Blob | null) => void>();

function getWorker(): Worker | null {
  if (worker !== undefined) return worker;
  try {
    if (typeof Worker === 'undefined' || typeof OffscreenCanvas === 'undefined') return (worker = null);
    worker = new Worker(new URL('./thumbWorker.ts', import.meta.url), { type: 'module' });
    worker.onmessage = (e: MessageEvent<{ id: number; blob: Blob | null }>) => {
      waiting.get(e.data.id)?.(e.data.blob);
      waiting.delete(e.data.id);
    };
    worker.onerror = () => {
      // The worker broke: answer everything still waiting with null (they're redone on the page).
      for (const done of waiting.values()) done(null);
      waiting.clear();
      worker?.terminate();
      worker = null;
    };
  } catch {
    worker = null;
  }
  return worker;
}

function thumbInWorker(file: Blob, size: number): Promise<Blob | null> {
  const w = getWorker();
  if (!w) return Promise.resolve(null);
  const id = nextId++;
  return new Promise((resolve) => {
    waiting.set(id, resolve);
    w.postMessage({ id, blob: file, size });
  });
}
