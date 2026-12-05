// "Show these results as their own river": every match for a search (e.g. "expulsion of the
// Jews", "Roman emperor", "chemical element"), on a river of their own that starts at the oldest
// and spreads them over their own span. You scroll through them like the main river, and leave
// it with ✕.
//
// Results come from what's loaded and from the bulk import's search list (src/lib/bulk.ts).
// Bulk items that aren't loaded yet are drawn from what the search list knows (name, date,
// field). Tapping one fetches its tile for the full details.
//
// Pure, tested in resultsRiver.test.ts.
import type { Dataset, EventGroup, Field, FuzzyDate, TimelineEvent } from '../types';
import { normalise } from './search';
import type { SearchResult } from './search';

/** Fewer than this and a river of their own isn't worth it: just pick them from the list. */
export const MIN_FOR_RIVER = 3;
/** The most results put on one river (beyond that, narrow the search). */
export const MAX_ON_RIVER = 2000;

export interface ResultsRiver {
  query: string;
  fields?: Field[];
  /** Events (and loaded people/organisations), oldest first. */
  results: SearchResult[];
  /** How many matched in all, before leaving out claims and anything over MAX_ON_RIVER. */
  total: number;
  /** Shown in the bar instead of "N results for …" (e.g. a cluster's "5 events · 1946 – 1949"). */
  label?: string;
  /** Events to show as they are, rather than looked up in the river data (a business's own river). */
  events?: TimelineEvent[];
  /** Set for a business's own river (src/lib/business.ts): the bar says it's run by the business. */
  business?: string;
}

/**
 * Which results go on the river, oldest first: events, and people/organisations. A claim
 * is shown through its event. Duplicates are dropped.
 */
export function riverResults(all: SearchResult[], query: string, fields?: Field[]): ResultsRiver {
  const seen = new Set<string>();
  const out: SearchResult[] = [];
  for (const r of all) {
    // Something with no usable date can't be placed on a river (one bad date once made the whole river blank).
    if (!Number.isFinite(r.date?.best) || r.date.best < -20000 || r.date.best > 3000) continue;
    const id = r.kind === 'claim' ? r.eventId : r.id;
    if (!id || seen.has(id)) continue;
    seen.add(id);
    out.push(r.kind === 'claim' ? { ...r, kind: 'event', id, title: r.detail || r.title } : r);
  }
  out.sort((a, b) => a.date.best - b.date.best || a.title.localeCompare(b.title));
  return { query, fields, results: out.slice(0, MAX_ON_RIVER), total: all.length };
}

/** A stand-in for a bulk event that isn't loaded yet, from what the search list knows. */
export function stubEvent(r: SearchResult): TimelineEvent {
  return { id: r.id, title: r.title, summary: r.detail, field: r.field, date: r.date, topicIds: [], provenance: { importedFrom: 'wikidata' } };
}

/**
 * The dataset for a results river: only the results (full versions where loaded, stand-ins for
 * the rest), and only the links between them. Claims, sources and the rest are kept, so a
 * result's map and sources still open.
 */
export function resultsDataset(base: Dataset, river: ResultsRiver): Dataset {
  const events = new Map([...base.events, ...(river.events ?? [])].map((e) => [e.id, e]));
  const entities = new Map(base.entities.map((e) => [e.id, e]));
  const outEvents: TimelineEvent[] = [];
  const outEntities: Dataset['entities'] = [];
  for (const r of river.results) {
    if (r.kind === 'event') outEvents.push(events.get(r.id) ?? stubEvent(r));
    else if (r.kind === 'entity' && entities.has(r.id)) outEntities.push(entities.get(r.id)!);
  }
  const ids = new Set(outEvents.map((e) => e.id));
  return { ...base, events: outEvents, entities: outEntities, links: base.links.filter((l) => ids.has(l.from) && ids.has(l.to)) };
}

/** The years to spread the river over: every result's date. */
export const resultYears = (river: ResultsRiver) => river.results.map((r) => r.date.best);

/** "109 results for “expulsion jews”" (+ "· politics" when filtered). */
export function riverLabel(river: ResultsRiver): string {
  if (river.label) return river.label;
  const n = river.results.length;
  const more = river.total > n ? ` (of ${river.total})` : '';
  return `${n.toLocaleString()} result${n === 1 ? '' : 's'}${more} for “${river.query}”${river.fields?.length ? ` · ${river.fields.join(', ')}` : ''}`;
}

/** Groups (data/groups/) whose title contains every word of the query: "expulsion jews". */
export function matchingGroups(groups: EventGroup[] | undefined, query: string): EventGroup[] {
  const words = normalise(query).split(/\s+/).filter((w) => w.length > 1);
  if (!words.length) return [];
  return (groups ?? []).filter((g) => {
    const t = normalise(`${g.title} ${g.id.replace(/_/g, ' ')}`);
    return words.every((w) => t.includes(w));
  });
}

/** A group as a results river: its events that are loaded, oldest first. */
export function groupRiver(data: Dataset, g: EventGroup): ResultsRiver {
  const byId = new Map(data.events.map((e) => [e.id, e]));
  const results: SearchResult[] = g.eventIds
    .map((id) => byId.get(id))
    .filter((e): e is TimelineEvent => !!e)
    .map((e) => ({ kind: 'event' as const, id: e.id, title: e.title, detail: e.place ?? '', field: e.field, date: e.date, score: 1 }));
  return riverResults(results, g.title);
}

/**
 * "Expand these N events" on a fanned-out cluster: just those events on a river of their own,
 * each on its own line at its true date, starting at the earliest. `dates` are the dates the
 * river shows them at (after any date dispute), by event id.
 */
export function clusterRiver(events: TimelineEvent[], dates: Map<string, FuzzyDate>, label: string): ResultsRiver {
  const results: SearchResult[] = events.map((e) => ({ kind: 'event' as const, id: e.id, title: e.title, detail: e.place ?? '', field: e.field, date: dates.get(e.id) ?? e.date, score: 1 }));
  return { ...riverResults(results, ''), label };
}

/** Bundle names that need their own spelling when shown as a theme. */
const BUNDLE_NAMES: Record<string, string> = { 'covid-19': 'COVID-19' };
const SHORT_CAPS = new Set(['us', 'uk', 'eu', 'un', 'who', 'nato']);

/** "us-israel-relationship" → "US Israel Relationship". */
export function bundleName(slug: string): string {
  if (BUNDLE_NAMES[slug]) return BUNDLE_NAMES[slug];
  return slug.split('-').filter(Boolean).map((w) => (SHORT_CAPS.has(w) ? w.toUpperCase() : w.charAt(0).toUpperCase() + w.slice(1))).join(' ');
}

/**
 * What a cluster of events is about, for the bar over its own river ("COVID-19 · 3 events").
 * The first that fits: a group holding all of them, a debate most of them share, the research
 * bundle they all come from, the one line they're all on; otherwise the most important event's
 * title "and N more".
 */
export function clusterTheme(events: TimelineEvent[], data: Pick<Dataset, 'groups' | 'topics'>, fieldName: (f: Field) => string = (f) => f): string {
  const n = events.length;
  if (!n) return '';
  const ids = events.map((e) => e.id);
  const group = (data.groups ?? []).filter((g) => ids.every((id) => g.eventIds.includes(id))).sort((a, b) => a.eventIds.length - b.eventIds.length)[0];
  if (group) return group.title;
  const counts = new Map<string, number>();
  for (const e of events) for (const t of new Set(e.topicIds)) counts.set(t, (counts.get(t) ?? 0) + 1);
  const [topTopic, topCount] = [...counts.entries()].sort((a, b) => b[1] - a[1])[0] ?? [];
  if (topTopic && topCount! >= Math.max(2, Math.ceil(n / 2))) {
    const t = data.topics.find((x) => x.id === topTopic);
    if (t) return t.title;
  }
  const bundles = new Set(events.map((e) => e.provenance?.bundle));
  if (bundles.size === 1 && [...bundles][0]) return bundleName([...bundles][0]!);
  const fields = new Set(events.map((e) => e.field));
  if (fields.size === 1) {
    const f = fieldName(events[0].field);
    return f.charAt(0).toUpperCase() + f.slice(1);
  }
  return n === 1 ? events[0].title : `${events[0].title} and ${n - 1} more`;
}

/** The bar's text for a cluster's own river: "COVID-19 · 3 events" (its dates are on the breadcrumb). */
export const clusterLabel = (theme: string, n: number) => `${theme} · ${n} event${n === 1 ? '' : 's'}`;
