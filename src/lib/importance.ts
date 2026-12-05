// How important an event is — used to decide what to show when the river is crowded.
//
// On the full river, only the more important events get a bubble; the rest are drawn as
// faint dots until you expand time (any other level on the scale bar shows them all). Like every score on this site,
// importance comes with its reasons ("factors"), so the UI can explain it.
//
//   importance = 10 × debates              (topics people are arguing about)
//              +  3 × links                (opinion charts that point at it)
//              +  2 × sources              (distinct sources backing its date)
//              +  4 × log2(1 + sitelinks)  (Wikipedia language editions, for Wikidata imports)
//              + 40 if a landmark          (on the landmark list, data/landmarks.json — always shown)
//              + 25 if hand-picked         (demo events in the seed)
//              + 25 if it is yours         (an event in one of your personal spaces — always shown)
//
// Mostly it measures how much there is to explore here, not how much the event "mattered" to
// history. The one exception is the short landmark list: the very biggest events (the world
// wars, the Black Death, the Moon landing…) are shown even before anyone has researched them,
// so the river never hides them just because nobody has argued about them here yet. Changing these weights is a governance decision, like the trust weights.
import type { Dataset, TimelineEvent } from '../types';
import type { Factor } from './trust';
import type { ScaleLevel } from './timeScale';

export interface ImportanceResult {
  score: number;
  factors: Factor[];
}

export const IMPORTANCE_WEIGHTS = { debate: 10, link: 3, source: 2, sitelinks: 4, landmark: 40, curated: 25, personal: 25 };

/**
 * The minimum importance for an event to get its own bubble at each level of the scale bar.
 * Below it, the event is a faint dot. At any level other than the full river, everything
 * gets a bubble. Tuned on the WW2 import: the full river keeps the ~17 most-covered WW2 events.
 */
export const LOD_THRESHOLD: Record<ScaleLevel, number> = { full: 25, period: 0, years: 0, months: 0, weeks: 0, days: 0 };

export function eventImportance(ev: TimelineEvent, data: Dataset, opinionLinks?: Map<string, number>): ImportanceResult {
  const w = IMPORTANCE_WEIGHTS;
  const factors: Factor[] = [];
  const debates = ev.topicIds.length;
  if (debates) factors.push({ label: `${debates} debate${debates > 1 ? 's' : ''}`, delta: debates * w.debate });
  const links = opinionLinks ? opinionLinks.get(ev.id) ?? 0 : data.opinions.filter((o) => o.linkedEventIds.includes(ev.id)).length;
  if (links) factors.push({ label: `Linked from ${links} opinion chart${links > 1 ? 's' : ''}`, delta: links * w.link });
  const sources = new Set([...ev.date.sources, ...(ev.end?.sources ?? [])]).size;
  if (sources) factors.push({ label: `${sources} source${sources > 1 ? 's' : ''} for its date`, delta: sources * w.source });
  const sitelinks = ev.provenance?.sitelinks;
  if (sitelinks) factors.push({ label: `In ${sitelinks} Wikipedia language editions`, delta: round(Math.log2(1 + sitelinks) * w.sitelinks) });
  if (ev.landmark) factors.push({ label: 'Landmark world event (on the landmark list)', delta: w.landmark });
  if (ev.business) factors.push({ label: 'Listed by the business itself (verified): paying never raises this', delta: 0 });
  else if (ev.space) factors.push({ label: `Your own event (${ev.space.name} personal space)`, delta: w.personal });
  else if (!ev.provenance) factors.push({ label: 'Hand-picked demo event', delta: w.curated });
  if (!factors.length) factors.push({ label: 'Nothing links here yet', delta: 0 });
  return { score: round(factors.reduce((a, f) => a + f.delta, 0)), factors };
}

/** Importance for every event at once (an id → result map), for the river. */
export function importanceMap(data: Dataset): Map<string, ImportanceResult> {
  // Count opinion-chart links once, rather than scanning every chart for every event.
  const opinionLinks = new Map<string, number>();
  for (const o of data.opinions) for (const id of new Set(o.linkedEventIds)) opinionLinks.set(id, (opinionLinks.get(id) ?? 0) + 1);
  return new Map(data.events.map((e) => [e.id, eventImportance(e, data, opinionLinks)]));
}

const round = (n: number) => Math.round(n * 10) / 10;
