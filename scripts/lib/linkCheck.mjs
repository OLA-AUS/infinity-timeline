// Does a link's direction fit its events' dates? "A caused B" and "A led to B" need A to come
// first. Wikidata sometimes has these the wrong way round (e.g. "follows" and "followed by"
// swapped along a series of elections), and the importer copies what it says. Rather than drop
// such links or quietly flip them, they're kept with a plain-English "review" note: the site
// shows them as needing review, with their source, and they count for nothing in link strength
// until a person checks them (src/lib/related.ts).
//
// A reviewer who decides a flagged link is right (or fixes it) edits the file, removes "review",
// and sets provenance.manualEdits: true so the next import leaves it alone.
//
// Pure, tested in linkCheck.test.mjs. Used by the importer, the data checker and
// scripts/flag-link-dates.mjs.

const ORDERED = new Set(['caused', 'led_to']);

/** 1583.5 → "1583", -43.2 → "44 BCE" (the same as formatYear in src/lib/dates.ts). */
export function yearText(y) {
  const n = Math.floor(y);
  return n < 0 ? `${-n} BCE` : String(n);
}

/**
 * Why a link from `from` to `to` doesn't fit their dates, or null if it's fine (or isn't the kind
 * of link that implies an order). `from` and `to` are events with { title, date, end? }.
 * Only clear cases count: the cause's earliest possible date is after the effect's latest
 * possible start, so uncertain dates that could be in the right order aren't flagged.
 */
export function linkDateProblem(from, to, type) {
  if (!ORDERED.has(type) || !from?.date || !to?.date) return null;
  if (!(from.date.earliest > to.date.latest)) return null;
  // "Battle of Aden (2015)" already says its year: don't add it twice.
  const named = (ev) => {
    const y = yearText(ev.date.earliest);
    return ev.title.includes(y) ? ev.title : `${ev.title} (${y})`;
  };
  const a = named(from);
  const b = named(to);
  if (to.end && from.date.earliest <= to.end.latest) {
    return `Dates run backwards: ${a} began after ${b} was already under way, so it may be part of it or have fed into it rather than ${type === 'caused' ? 'caused' : 'led to'} it.`;
  }
  return `Dates run backwards: ${a} is dated after ${b}, so it can't have ${type === 'caused' ? 'caused' : 'led to'} it. The link may be the wrong way round.`;
}

/**
 * Add or clear "review" notes on every ordered link among `events` (Map id → event object, as
 * in the data files). Links to events not in the map are left as they are. Returns how many
 * links are flagged and how many changed. Changes the event objects in place.
 */
export function flagLinkDates(events) {
  let flagged = 0;
  let changed = 0;
  for (const ev of events.values()) {
    for (const link of ev.links ?? []) {
      const target = events.get(link.to);
      if (!target) continue;
      const problem = linkDateProblem(ev, target, link.type);
      if (problem) flagged++;
      if (problem && link.review !== problem) {
        link.review = problem;
        changed++;
      } else if (!problem && link.review !== undefined) {
        delete link.review;
        changed++;
      }
    }
  }
  return { flagged, changed };
}
