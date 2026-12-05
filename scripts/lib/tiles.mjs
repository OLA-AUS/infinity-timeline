// Pure helpers that turn the bulk import (data/bulk/) into "tiles": small files the site fetches
// as you travel and expand, instead of building tens of thousands of items into the page.
// No file access here, so it's tested offline (tiles.test.mjs). scripts/build-tiles.mjs does the I/O.
//
// Items are split two ways:
//   • by importance into tiers (how many Wikipedias cover them):
//       tier 0 — the most-covered items of all history, always loaded (the river's skeleton)
//       tier 1 — the next band, loaded when you've expanded to a few centuries or less
//       tier 2 — everything else, loaded when you've expanded to a few decades or less
//   • by time inside each tier: tiles of roughly equal size, in date order.
// The site works out which tiles cover what's on screen (src/lib/bulk.ts) and fetches only those.

/**
 * Curated events win over their Wikidata copies. `curated` maps a Wikidata Q-id to the id of an
 * event in data/events that covers the same thing (a WW2 file, or a researched event with
 * provenance.qid). The bulk copy is left out of the tiles, and bulk links that pointed at it
 * point at the curated event instead, so nothing shows twice and no link is lost.
 */
export function withCurated(items, curated) {
  const hidden = [];
  const out = [];
  for (const item of items) {
    const qid = item.data.provenance?.qid;
    if (item.kind === 'event' && qid && curated.has(qid)) {
      hidden.push(item.data.id);
      continue;
    }
    const links = item.data.links;
    const moved = links?.some((l) => curated.has(l.to.replace(/^wd_/, '')));
    out.push(moved ? { ...item, data: { ...item.data, links: links.map((l) => {
      const to = curated.get(l.to.replace(/^wd_/, ''));
      return to ? { ...l, to } : l;
    }) } } : item);
  }
  return { items: out, hidden };
}

/** Default sizes. Tier 0 is split between events and people/organisations so both always show. */
export const TILE_DEFAULTS = { tier0Events: 1500, tier0Entities: 500, tier1: 15000, tileSize: 500 };

/** Where an item sits on the river: an event's date, or a person's birth / organisation's founding. */
export const yearOf = (item) => (item.kind === 'event' ? item.data.date.best : item.data.founded.best);
const sitelinksOf = (item) => item.data.provenance?.sitelinks ?? 0;
// Landmark events (data/landmarks.json) come first, so they're always in tier 0 (always loaded).
const byCoverage = (a, b) => (b.data.landmark ? 1 : 0) - (a.data.landmark ? 1 : 0) || sitelinksOf(b) - sitelinksOf(a) || a.data.id.localeCompare(b.data.id);

/**
 * Mark bulk events whose Q-id is on the landmark list (data/landmarks.json) with `landmark: true`,
 * so the site gives them the landmark importance factor and the tiles always load them.
 */
export function markLandmarks(items, qids) {
  return items.map((item) => (item.kind === 'event' && qids.has(item.data.provenance?.qid) ? { ...item, data: { ...item.data, landmark: true } } : item));
}

/** Drop what the site doesn't need ($schema, the manualEdits flag) to keep tiles small. */
export function compact(data) {
  const { $schema: _s, ...rest } = data;
  if (rest.provenance) {
    const { manualEdits: _m, ...p } = rest.provenance;
    rest.provenance = p;
  }
  return rest;
}

/** Split a date-sorted list into runs of about `size` items. */
function timeTiles(items, size) {
  const sorted = [...items].sort((a, b) => yearOf(a) - yearOf(b) || a.data.id.localeCompare(b.data.id));
  const out = [];
  for (let i = 0; i < sorted.length; i += size) out.push(sorted.slice(i, i + size));
  return out;
}

/**
 * items: [{ kind: 'event' | 'entity', data }] → { manifest, files: Map<fileName, json>, searchRows }.
 * Deterministic: the same input always gives the same tiles (so rebuilds don't churn caches).
 */
export function buildTiles(items, opts = {}) {
  const o = { ...TILE_DEFAULTS, ...opts };
  const events = items.filter((i) => i.kind === 'event').sort(byCoverage);
  const entities = items.filter((i) => i.kind === 'entity').sort(byCoverage);

  const tier0 = [...events.slice(0, o.tier0Events), ...entities.slice(0, o.tier0Entities)];
  const rest = [...events.slice(o.tier0Events), ...entities.slice(o.tier0Entities)].sort(byCoverage);
  const tier1 = rest.slice(0, o.tier1);
  const tier2 = rest.slice(o.tier1);

  const files = new Map();
  const manifest = { version: 1, counts: { events: events.length, entities: entities.length }, tiles: [] };
  const where = new Map(); // id → tile index, for search

  const pack = (list) => ({
    events: list.filter((i) => i.kind === 'event').map((i) => compact(i.data)),
    entities: list.filter((i) => i.kind === 'entity').map((i) => compact(i.data)),
  });

  [tier0, tier1, tier2].forEach((tier, t) => {
    // Tier 0 is one file: it's always loaded whole.
    const groups = t === 0 ? (tier.length ? [tier] : []) : timeTiles(tier, o.tileSize);
    for (const group of groups) {
      const index = manifest.tiles.length;
      const file = `t${t}-${String(index).padStart(4, '0')}.json`;
      const years = group.map(yearOf);
      manifest.tiles.push({ index, tier: t, from: Math.min(...years), to: Math.max(...years), count: group.length, file });
      files.set(file, pack(group));
      for (const i of group) where.set(i.data.id, index);
    }
  });

  // Search: one compact row per item — [id, title, kind, field, year, tile].
  const searchRows = items
    .map((i) => [i.data.id, i.kind === 'event' ? i.data.title : i.data.name, i.kind === 'event' ? 'event' : i.data.kind, i.data.field, Math.round(yearOf(i) * 100) / 100, where.get(i.data.id)])
    .sort((a, b) => a[0].localeCompare(b[0]));

  return { manifest, files, searchRows };
}
