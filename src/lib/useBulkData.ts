// Fetches the bulk import's tiles (built by scripts/build-tiles.mjs into /tiles/) as you travel
// and expand, and hands back the loaded part as ordinary river data. See src/lib/bulk.ts.
//
//   • manifest + tier 0 (the most important items of all history) load at start-up
//   • as the years on screen change, the tiles for them are fetched (more detail the narrower)
//   • once the view settles, the tiles just ahead of and behind it are fetched quietly in the
//     background (one at a time, when the browser is idle), so scrolling on doesn't wait
//   • tiles no longer needed stay in a small cache for a while, so going back is instant
//   • the search list (every item's title) loads the first time search opens
//   • ensureTile() fetches a specific tile, e.g. for a search result that isn't loaded yet
//
// If there's no bulk data (or a fetch fails) the river simply shows what it already has.
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { neighbourTiles, tilesFor, tilesToData, type BulkManifest, type BulkTileFile, type SearchRow, type YearRange } from './bulk';

const BASE = `${import.meta.env.BASE_URL}tiles/`;
/** Tiles kept in memory beyond the ones on screen (most recently used kept). */
const CACHE_TILES = 32;
/** How long the view must stay put before fetching (avoids fetching mid-swipe). */
const SETTLE_MS = 250;
const EMPTY = { events: [], entities: [], sources: [], links: [] };
/** Run `fn` when the browser has a spare moment (or soon, where requestIdleCallback is missing). */
const whenIdle = (fn: () => void): (() => void) => {
  const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number; cancelIdleCallback?: (id: number) => void };
  if (w.requestIdleCallback) {
    const id = w.requestIdleCallback(fn, { timeout: 2000 });
    return () => w.cancelIdleCallback?.(id);
  }
  const id = window.setTimeout(fn, 200);
  return () => window.clearTimeout(id);
};

export function useBulkData(range: YearRange, known: Set<string>) {
  const [manifest, setManifest] = useState<BulkManifest | null>(null);
  const cache = useRef(new Map<number, BulkTileFile>()); // insertion order = least recently used first
  const inFlight = useRef(new Map<number, Promise<void>>());
  const [active, setActive] = useState<number[]>([]); // tiles whose items are on the river
  const pinned = useRef<number[]>([]); // tiles opened from search, kept on the river
  const [searchRows, setSearchRows] = useState<SearchRow[] | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch(`${BASE}manifest.json`)
      .then((r) => (r.ok ? r.json() : null))
      .then((m: BulkManifest | null) => m && setManifest(m))
      .catch(() => {}); // no bulk data: fine
  }, []);

  const fetchTile = useCallback(
    (index: number): Promise<void> => {
      if (cache.current.has(index)) {
        const t = cache.current.get(index)!; // mark as recently used
        cache.current.delete(index);
        cache.current.set(index, t);
        return Promise.resolve();
      }
      const info = manifest?.tiles[index];
      if (!info) return Promise.resolve();
      if (!inFlight.current.has(index)) {
        const p = fetch(BASE + info.file)
          .then((r) => (r.ok ? r.json() : Promise.reject(new Error(`HTTP ${r.status}`))))
          .then((tile: BulkTileFile) => {
            cache.current.set(index, tile); // shown when the set it belongs to goes active, all at once
          })
          .catch(() => {})
          .finally(() => inFlight.current.delete(index));
        inFlight.current.set(index, p);
      }
      return inFlight.current.get(index)!;
    },
    [manifest],
  );

  // Work out which tiles the view needs once it settles, fetch them, then trim the cache.
  const wanted = useMemo(() => tilesFor(manifest, range, active), [manifest, range, active]);
  const wantedKey = wanted.join(',');
  useEffect(() => {
    if (!manifest) return;
    const timer = setTimeout(() => {
      const need = [...new Set([...wanted, ...pinned.current])];
      setLoading(need.some((i) => !cache.current.has(i)));
      Promise.all(need.map(fetchTile)).then(() => {
        setLoading(false);
        setActive((prev) => (prev.join(',') === need.join(',') ? prev : need)); // same set: no rebuild
        // Trim: drop least recently used tiles that aren't needed now.
        const keep = new Set(need);
        for (const i of cache.current.keys()) {
          if (cache.current.size <= CACHE_TILES + keep.size) break;
          if (!keep.has(i)) cache.current.delete(i);
        }
      });
    }, SETTLE_MS);
    return () => clearTimeout(timer);
  }, [manifest, wantedKey, fetchTile]); // eslint-disable-line react-hooks/exhaustive-deps

  // Once the river has what it needs, quietly fetch the stretches either side of it, one tile at
  // a time while the browser is idle. They go in the cache only (nothing on the river changes), so
  // scrolling into them later doesn't wait for the network.
  const activeKeyForPrefetch = active.join(',');
  const rangeRef = useRef(range);
  rangeRef.current = range;
  useEffect(() => {
    if (!manifest || loading || !active.length) return;
    const queue = neighbourTiles(manifest, rangeRef.current).filter((i) => !cache.current.has(i) && !inFlight.current.has(i));
    let cancel = () => {};
    let stopped = false;
    const next = () => {
      const i = queue.shift();
      if (i === undefined || stopped) return;
      cancel = whenIdle(() => {
        if (stopped) return;
        fetchTile(i).then(() => {
          // Keep the cache from growing past its limit with tiles nobody has looked at.
          if (cache.current.size > CACHE_TILES + active.length) cache.current.delete(i);
          else next();
        });
      });
    };
    next();
    return () => { stopped = true; cancel(); };
  }, [manifest, loading, activeKeyForPrefetch, fetchTile]); // eslint-disable-line react-hooks/exhaustive-deps

  /** Load one tile and keep it on the river (e.g. to open a search result). */
  const ensureTile = useCallback(
    async (index: number) => {
      if (!pinned.current.includes(index)) pinned.current = [...pinned.current, index].slice(-3);
      await fetchTile(index);
      setActive((a) => (a.includes(index) ? a : [...a, index]));
    },
    [fetchTile],
  );

  /** The search list is big, so it's only fetched the first time search opens. */
  const loadSearch = useCallback(() => {
    if (searchRows || !manifest) return;
    fetch(`${BASE}search.json`)
      .then((r) => (r.ok ? r.json() : []))
      .then((rows: SearchRow[]) => setSearchRows(rows))
      .catch(() => setSearchRows([]));
  }, [searchRows, manifest]);

  const activeKey = active.join(',');
  const data = useMemo(() => {
    const files = active.map((i) => cache.current.get(i)).filter((f): f is BulkTileFile => !!f);
    return files.length ? tilesToData(files, known) : EMPTY;
  }, [activeKey, known]); // eslint-disable-line react-hooks/exhaustive-deps

  return { data, manifest, loading, searchRows, loadSearch, ensureTile };
}
