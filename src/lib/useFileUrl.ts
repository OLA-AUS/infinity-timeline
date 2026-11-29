// React hook: a temporary URL for a photo or file kept on this device (IndexedDB), for <img>
// and "Open". The URL is released when the component goes away. Nothing is fetched from a server.
import { useEffect, useState } from 'react';
import { getFile } from './personalStore';

const cache = new Map<string, { url: string; users: number }>();

export function useFileUrl(key: string | undefined, which: 'thumb' | 'full' = 'thumb'): string | null {
  const [url, setUrl] = useState<string | null>(null);
  useEffect(() => {
    if (!key) {
      setUrl(null);
      return;
    }
    const id = `${which}:${key}`;
    let alive = true;
    const hit = cache.get(id);
    if (hit) {
      hit.users++;
      setUrl(hit.url);
    } else {
      getFile(key)
        .then((f) => {
          const blob = which === 'thumb' ? f?.thumb ?? f?.blob : f?.blob;
          if (!blob || !alive) return;
          const entry = cache.get(id) ?? { url: URL.createObjectURL(blob), users: 0 };
          entry.users++;
          cache.set(id, entry);
          setUrl(entry.url);
        })
        .catch(() => setUrl(null));
    }
    return () => {
      alive = false;
      const e = cache.get(id);
      if (e && --e.users <= 0) {
        URL.revokeObjectURL(e.url);
        cache.delete(id);
      }
    };
  }, [key, which]);
  return url;
}

/** Forget cached URLs for a file (after it's replaced). */
export function dropFileUrl(key: string) {
  for (const which of ['thumb', 'full']) {
    const e = cache.get(`${which}:${key}`);
    if (e) {
      URL.revokeObjectURL(e.url);
      cache.delete(`${which}:${key}`);
    }
  }
}
