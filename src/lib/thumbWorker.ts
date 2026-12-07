// Makes photo thumbnails off the main thread, so saving a big import doesn't freeze the river or
// the buttons. images.ts sends it a picture and gets back a small JPEG (or null if it can't read it).
const ctx = self as unknown as {
  onmessage: ((e: MessageEvent<{ id: number; blob: Blob; size: number }>) => void) | null;
  postMessage: (msg: { id: number; blob: Blob | null }) => void;
};

ctx.onmessage = async (e) => {
  const { id, blob, size } = e.data;
  try {
    const bmp = await createImageBitmap(blob);
    const scale = Math.min(1, size / Math.max(bmp.width, bmp.height));
    const w = Math.max(1, Math.round(bmp.width * scale));
    const h = Math.max(1, Math.round(bmp.height * scale));
    const canvas = new OffscreenCanvas(w, h);
    canvas.getContext('2d')?.drawImage(bmp, 0, 0, w, h);
    bmp.close();
    ctx.postMessage({ id, blob: await canvas.convertToBlob({ type: 'image/jpeg', quality: 0.82 }) });
  } catch {
    ctx.postMessage({ id, blob: null });
  }
};
