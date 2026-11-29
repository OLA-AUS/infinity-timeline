// Small JPEG thumbnails of photos, made on the device (nothing is uploaded). Used for the round
// pictures beside people's bubbles and the photo grid, so phones never decode full-size scans
// just to draw a 40-pixel circle.
const THUMB_PX = 320;

/** A thumbnail for an image file, or null if this browser can't read it (e.g. HEIC on some phones). */
export async function makeThumbnail(file: Blob, size = THUMB_PX): Promise<Blob | null> {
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
