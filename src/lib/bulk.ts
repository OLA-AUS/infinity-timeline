// The bulk import (tens of thousands of events, people and organisations from Wikidata) is too
// big to build into the page, so scripts/build-tiles.mjs splits it into "tiles" and the site
// fetches only the ones that cover what's on screen (src/lib/useBulkData.ts does the fetching).
//
// This file is the pure logic, tested in bulk.test.ts:
//   • visibleRange   — which years are on screen right now
//   • tilesFor       — which tiles to load for those years (more detail the narrower the view)
//   • neighbourTiles — the tiles just ahead of and behind those, to fetch quietly in the background
//   • tilesToData    — loaded tiles → events, entities, links and sources the river understands
//   • searchBulk     — search every item, loaded or not
import type { Dataset, Entity, EventLink, Field, Source, TimelineEvent, Year } from '../types';
import type { TimeScale, TimeWindow } from './timeScale';
import { linkId, wikidataSource, WIKIDATA_SOURCE_PREFIX } from '../data/repoData';
import { normalise, score, type SearchResult } from './search';
import { formatYear } from './dates';

export interface BulkTileInfo {
  index: number;
  tier: 0 | 1 | 2; // 0 = always loaded, 1 = a few centuries or less on screen, 2 = a few decades or less
  from: Year;
  to: Year;
  count: number;
  file: string;
}

export interface BulkManifest {
  version: number;
  counts: { events: number; entities: number };
  tiles: BulkTileInfo[];
}

type EventFile = Omit<TimelineEvent, 'topicIds'> & { topicIds?: string[] };
export interface BulkTileFile {
  events: EventFile[];
  entities: Entity[];
}

/** One search row per item: [id, title, kind ('event' or an entity kind), field, year, tile]. */
export type SearchRow = [string, string, string, Field, number, number];

/** Load a tier's tiles once the years on screen span at most this many. */
export const TIER_SPAN: Record<1 | 2, number> = { 1: 300, 2: 40 };
/** A tile already on the river is kept as if it were this much nearer (see tilesFor). */
export const KEEP_BIAS = 0.7;
/** Never keep more than this many tiles active at once (each holds up to ~500 items). */
export const MAX_ACTIVE_TILES = 16;

export interface YearRange {
  from: Year;
  to: Year;
  /** The moment you're looking at (the followed point). When tiles have to be dropped, the ones
   *  furthest from here go first. Without it, the middle of the range. */
  focus?: Year;
}

/**
 * Which years are on screen. Inside an expanded period it's that period (plus a little either
 * side). On the full river it's from a little behind the camera to well ahead of it, since the
 * camera looks forward along the river.
 */
export function visibleRange(scale: TimeScale, cameraS: number, window: TimeWindow | null): YearRange {
  const here = scale.toYear(Math.min(scale.sMax, Math.max(scale.sMin, cameraS)));
  if (window) {
    const pad = (window.end - window.start) * 0.1;
    const from = window.start - pad, to = window.end + pad;
    return { from, to, focus: Math.min(to, Math.max(from, here)) };
  }
  const from = scale.toYear(Math.max(scale.sMin, cameraS - 10));
  const to = scale.toYear(Math.min(scale.sMax, cameraS + 70));
  return { from: Math.min(from, to), to: Math.max(from, to), focus: here };
}

/**
 * The tiles to have loaded for a range of years: tier 0 always; tier 1 when the range is a few
 * centuries or less; tier 2 when it's a few decades or less. If that's more than MAX_ACTIVE_TILES
 * (a very busy period), keep the finer tier's tiles nearest the point you're looking at
 * (`range.focus`). The range runs far ahead of the camera, so sorting by its middle used to drop
 * the tiles right in front of you and leave the near end of the lanes empty; now the ones dropped
 * are far up the river, in the fog. Tiles in `current` (already on the river) get a head start so
 * the set doesn't churn as you scroll.
 */
export function tilesFor(manifest: BulkManifest | null, range: YearRange, current: Iterable<number> = []): number[] {
  if (!manifest) return [];
  const span = range.to - range.from;
  const overlaps = (t: BulkTileInfo) => t.to >= range.from && t.from <= range.to;
  const mid = range.focus ?? (range.from + range.to) / 2;
  // Tiles already on the river count as a little nearer, so small moves don't swap tiles in and
  // out at the edge of the cap (each swap rebuilds the river's data).
  const have = new Set(current);
  const dist = (t: BulkTileInfo) => Math.abs((t.from + t.to) / 2 - mid) * (have.has(t.index) ? KEEP_BIAS : 1);
  const out = manifest.tiles.filter((t) => t.tier === 0).map((t) => t.index);
  for (const tier of [1, 2] as const) {
    if (span > TIER_SPAN[tier]) break;
    const room = MAX_ACTIVE_TILES - out.length;
    if (room <= 0) break;
    const tiles = manifest.tiles
      .filter((t) => t.tier === tier && overlaps(t))
      .sort((a, b) => dist(a) - dist(b));
    out.push(...tiles.slice(0, room).map((t) => t.index));
  }
  return out.sort((a, b) => a - b);
}

/** How far ahead and behind to prefetch, as a share of the span of years on screen. */
const PREFETCH_SHIFT = 0.6;

/** The tiles for the stretches just ahead of and behind `range` (nearest first). */
export function neighbourTiles(manifest: BulkManifest, range: YearRange): number[] {
  const span = range.to - range.from;
  const shift = span * PREFETCH_SHIFT;
  const focus = range.focus ?? (range.from + range.to) / 2;
  const ahead = tilesFor(manifest, { from: range.from + shift, to: range.to + shift, focus: focus + shift });
  const behind = tilesFor(manifest, { from: range.from - shift, to: range.to - shift, focus: focus - shift });
  return [...new Set([...ahead, ...behind])];
}

/**
 * Loaded tiles → the same shapes repoData.ts gives the rest of the app. Links are kept only when
 * both ends are loaded (or already on the river, `known`), so nothing points at a missing event.
 */
export function tilesToData(files: BulkTileFile[], known: Set<string> = new Set()): Pick<Dataset, 'events' | 'entities' | 'sources' | 'links'> {
  const parts = files.map(convertTile);
  const events = parts.flatMap((p) => p.events);
  const here = new Set(known);
  for (const e of events) here.add(e.id);
  const sources = new Map<string, Source>();
  for (const p of parts) for (const s of p.sources) if (!sources.has(s.id)) sources.set(s.id, s);
  return {
    events,
    entities: parts.flatMap((p) => p.entities),
    sources: [...sources.values()],
    links: parts.flatMap((p) => p.links.filter((l) => here.has(l.to))), // only links whose far end is loaded
  };
}

interface ConvertedTile {
  events: TimelineEvent[];
  entities: Entity[];
  sources: Source[];
  links: EventLink[]; // every link the tile has, before checking the far end is loaded
}

/** Each tile is converted once and remembered, so loading one more tile doesn't redo the rest. */
const converted = new WeakMap<BulkTileFile, ConvertedTile>();

function convertTile(f: BulkTileFile): ConvertedTile {
  const done = converted.get(f);
  if (done) return done;
  const events: TimelineEvent[] = f.events.map((e) => ({ ...e, topicIds: e.topicIds ?? [] }));
  const sources = new Map<string, Source>();
  const addSource = (id: string, owner: { title: string; provenance?: TimelineEvent['provenance'] }) => {
    if (id.startsWith(WIKIDATA_SOURCE_PREFIX) && !sources.has(id)) sources.set(id, wikidataSource(id, owner));
  };
  for (const e of events) for (const id of [...e.date.sources, ...(e.end?.sources ?? [])]) addSource(id, e);
  for (const en of f.entities) for (const id of [...en.founded.sources, ...(en.ended?.sources ?? [])]) addSource(id, { title: en.name, provenance: en.provenance });
  const links: EventLink[] = events.flatMap((e) =>
    (e.links ?? []).map((l) => ({
      id: linkId(e.id, l.type, l.to),
      from: e.id,
      to: l.to,
      type: l.type,
      note: l.note,
      ...(l.review ? { review: l.review } : {}),
      sources: l.sources ?? [],
      origin: 'wikidata' as const,
      wellSourced: { up: 0, down: 0 },
      agree: { up: 0, down: 0 },
    })),
  );
  const out = { events, entities: f.entities, sources: [...sources.values()], links };
  converted.set(f, out);
  return out;
}

const KIND_LABEL: Record<string, string> = { event: 'event', person: 'person · born', institution: 'institution · founded', company: 'company · founded', government: 'government body · founded', funder: 'funder · founded', publication: 'publication · founded' };

/** Search every bulk item by title, loaded or not. Results say which tile to fetch to open one. */
export function searchBulk(rows: SearchRow[], query: string, { fields, limit = 20 }: { fields?: Field[]; limit?: number } = {}): SearchResult[] {
  const words = normalise(query).split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  const out: SearchResult[] = [];
  for (const [id, title, kind, field, year, tile] of rows) {
    if (fields?.length && !fields.includes(field)) continue;
    const s = score(title, '', words);
    if (!s) continue;
    out.push({
      kind: kind === 'event' ? 'event' : 'entity',
      id,
      title,
      detail: `${KIND_LABEL[kind] ?? kind} ${formatYear(year)} · Wikidata`,
      field,
      date: { earliest: year, latest: year, best: year, precision: 'year', method: 'wikidata', sources: [] },
      score: s,
      tile,
    });
  }
  return out.sort((a, b) => b.score - a.score || a.title.localeCompare(b.title)).slice(0, limit);
}

/** Search results from loaded data first, then bulk ones not already listed. */
export function mergeResults(primary: SearchResult[], bulk: SearchResult[], limit = 20): SearchResult[] {
  const seen = new Set(primary.map((r) => r.id));
  return [...primary, ...bulk.filter((r) => !seen.has(r.id))].slice(0, limit);
}
