// Research bundles → data files. A bundle (docs/research-prompt.md) is one JSON object with
// sources, events, links, groups, topics and claims, written by a research chat and checked by a
// person. This turns it into the one-file-per-item layout in data/:
//
//   data/sources/<id>.json                    a source (authors and publisher by name)
//   data/events/research/<bundle>/<id>.json   an event, with its place, date note and tags
//   data/topics/<id>.json                     a topic with its claims and their evidence
//   data/groups/<id>.json                     a set of events to open as their own river
//
// Pure (no file access), tested in research.test.mjs. scripts/import-research.mjs does the
// reading and writing. Several bundles can be converted together: groups with the same id are
// merged, and links/topics may point at events from any of them.
//
// Same event twice: when two bundles record one expulsion (a researched entry and a dataset row,
// say), research/same-events.json pairs them. Both files are kept, so the dataset stays whole:
// the duplicate gets `sameAs: <the event kept>`, the kept event cites the duplicate's sources and
// says so in its date note, and groups, topics and links use the kept event, so it's counted once.

// ---- Repairing pasted bundles ---------------------------------------------------------------

/**
 * Research chats often return bundles with citation links pasted into the JSON, which breaks it:
 * `"summary":"…"," [cbc](https://…) field":"technology"` or `}, [nature](https://…)`. Look-alike
 * characters also turn up in links ("https∶//www·site"). This strips every markdown link (the
 * sources list is what counts), trims the keys the links left spaces in, and puts plain ":" and "."
 * back in links. It returns the JSON text of each bundle found (a .md file with ```json blocks
 * may hold several) and what it fixed, so a person can check.
 */
export function repairBundleText(text) {
  const fixes = [];
  const blocks = [...text.matchAll(/```json\s*\n([\s\S]*?)```/g)].map((m) => m[1]);
  // No ```json block: the bundle may still follow some notes, so start at the line that opens it.
  const start = text.search(/^\s*\{\s*"bundle"/m);
  if (!blocks.length && start > 0) fixes.push('skipped the notes before the bundle');
  let parts = blocks.length ? blocks : [start > 0 ? text.slice(start) : text];
  // No ```json block: notes may also follow the bundle, so stop where its outer braces close.
  if (!blocks.length) {
    const end = jsonObjectEnd(parts[0]);
    if (end > 0 && parts[0].slice(end).trim()) {
      fixes.push('skipped the notes after the bundle');
      parts = [parts[0].slice(0, end)];
    }
  }
  return {
    bundles: parts.map((part) => {
      let t = part;
      // Footnote markers pasted from a Markdown export, e.g. `\[5\]\[11\]`.
      const notes = t.match(/\\\[\d+\\\]/g) ?? [];
      if (notes.length) fixes.push(`removed ${notes.length} footnote marker(s)`);
      t = t.replace(/\\\[\d+\\\]/g, '');
      const links = t.match(/\s*\[[^\][\n{}"]{1,80}\]\(https?:\/\/[^)\s]+\)/g) ?? [];
      if (links.length) fixes.push(`removed ${links.length} pasted citation link(s)`);
      t = t.replace(/\s*\[[^\][\n{}"]{1,80}\]\(https?:\/\/[^)\s]+\)/g, '');
      const keys = t.match(/"\s+[A-Za-z_]+"\s*:/g) ?? [];
      if (keys.length) fixes.push(`trimmed ${keys.length} key(s)`);
      t = t.replace(/"\s+([A-Za-z_]+)"(\s*:)/g, '"$1"$2');
      const lookAlike = t.match(/https?[∶:]\/\/[^"\s]*[·∶][^"\s]*|https?∶\/\//g) ?? [];
      if (lookAlike.length) fixes.push(`fixed look-alike characters in ${lookAlike.length} link(s)`);
      t = t.replace(/(https?)∶\/\//g, '$1://').replace(/(https?:\/\/[^"\s]*)/g, (u) => u.replace(/·/g, '.').replace(/∶/g, ':'));
      return t;
    }),
    fixes,
  };
}

/** Index just after the brace that closes the first JSON object in `t` (strings respected), or -1. */
function jsonObjectEnd(t) {
  let depth = 0, inString = false, escaped = false, opened = false;
  for (let i = 0; i < t.length; i++) {
    const c = t[i];
    if (inString) {
      if (escaped) escaped = false;
      else if (c === '\\') escaped = true;
      else if (c === '"') inString = false;
    } else if (c === '"') inString = true;
    else if (c === '{') { depth++; opened = true; }
    else if (c === '}' && opened && --depth === 0) return i + 1;
  }
  return -1;
}

/** Bundle ids are lower_snake_case already; folder names use dashes. */
export const bundleFolder = (bundle) => bundle.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// ---- Dates --------------------------------------------------------------------------------

/** "1290-07-18" / "1290-07" / "1290" / "-0139" → { y, m?, d? } (BCE as a negative year). */
export function parseDatePart(s) {
  const m = /^(-?\d{1,6})(?:-(\d{2}))?(?:-(\d{2}))?$/.exec(String(s).trim());
  if (!m) return null;
  return { y: Number(m[1]), m: m[2] ? Number(m[2]) : undefined, d: m[3] ? Number(m[3]) : undefined };
}

const isLeap = (y) => (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
const daysIn = (y, m) => [31, isLeap(y) ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][m - 1];
const dayOfYear = (y, m, d) => {
  let n = d - 1;
  for (let i = 1; i < m; i++) n += daysIn(y, i);
  return n;
};
/** A calendar day → a fractional year (the start of that day), as in src/lib/dates.ts. */
export const ymdToYear = (y, m = 1, d = 1) => y + dayOfYear(y, m, d) / (isLeap(y) ? 366 : 365);

/** Start of a date part, and the end of the unit it names (a day, a month or a year). */
function partRange({ y, m, d }) {
  if (d) return [ymdToYear(y, m, d), ymdToYear(y, m, d) + 1 / (isLeap(y) ? 366 : 365)];
  if (m) return [ymdToYear(y, m, 1), m === 12 ? y + 1 : ymdToYear(y, m + 1, 1)];
  return [y, y + 1];
}

const round = (n) => Math.round(n * 1e6) / 1e6;

/**
 * A bundle date { earliest, latest, precision } → our FuzzyDate. The range runs from the start of
 * `earliest` to the end of `latest` ("1423" – "1424" is all of both years). "best" is the middle,
 * except for a single day, where it's that day.
 */
export function toFuzzyDate(date, sources) {
  if (!date) return null;
  const a = parseDatePart(date.earliest);
  const b = parseDatePart(date.latest ?? date.earliest);
  if (!a || !b) return null;
  const [earliest] = partRange(a);
  const [, latest] = partRange(b);
  if (!(latest > earliest)) return null;
  const precision = ['day', 'month', 'year', 'decade', 'century', 'millennium'].includes(date.precision) ? date.precision : 'year';
  // A day-precise range (e.g. a decree issued over several days) is still day precision; its
  // middle is the best guess.
  return { earliest: round(earliest), latest: round(latest), best: round((earliest + latest) / 2), precision, method: 'documented', sources };
}

// ---- Items ------------------------------------------------------------------------------------

const KIND_MAP = { person: 'person', institution: 'institution', company: 'company', government: 'government', publication: 'publication', group: 'institution', organization: 'institution' };

/** "Anti-Defamation League" → "claimant_anti_defamation_league". */
export const claimantId = (name) => `claimant_${name.toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '').slice(0, 60)}`;

function sourceFile(s, researchedAt) {
  const year = typeof s.publishedAt === 'number' ? s.publishedAt : Number(String(s.publishedAt ?? '').slice(0, 4)) || null;
  const accessed = Number(String(researchedAt).slice(0, 4));
  const notes = [s.notes, year ? null : `Undated page; the year shown is when it was accessed (${researchedAt}).`].filter(Boolean).join(' ');
  return {
    $schema: '../schema/source.schema.json',
    id: s.id,
    title: s.title,
    type: s.type,
    publishedAt: year ?? accessed,
    authorIds: [],
    funderIds: [],
    ...(s.authors?.length ? { authorNames: s.authors } : {}),
    ...(s.publisher ? { publisher: s.publisher } : {}),
    ...(s.funders?.length ? { funderNames: s.funders } : {}),
    ...(s.url ? { url: s.url } : {}),
    ...(s.doi ? { doi: s.doi } : {}),
    ...(s.isbn ? { isbn: s.isbn } : {}),
    ...(notes ? { notes } : {}),
  };
}

/**
 * Convert bundles to data files. Returns { files: Map<path, object>, problems: string[] }.
 * Anything that can't be converted cleanly is listed in `problems`, never silently dropped.
 */
/**
 * Research chats write the direction of a piece of evidence in several ways ("for"/"against",
 * "supports"/"opposes", sometimes "contradicts"). Anything that argues against the claim is
 * "against"; everything else, including "refines" and "mixed", is filed as "for".
 */
export function evidenceDirection(d) {
  return /^(against|opposes|oppose|contradicts|refutes|undermines)$/i.test(String(d ?? '').trim()) ? 'against' : 'for';
}

export function convertBundles(bundles, { sameEvents = [] } = {}) {
  const files = new Map();
  const problems = [];
  const eventIds = new Set(bundles.flatMap((b) => b.events.map((e) => e.id)));
  const sourceIds = new Set(bundles.flatMap((b) => b.sources.map((s) => s.id)));
  const groups = new Map();
  const topicsByEvent = new Map();
  const linksByEvent = new Map();
  const eventPath = new Map();
  // Duplicate id → the event kept in its place (only pairs whose two events are both here).
  const canon = new Map();
  for (const p of sameEvents) {
    if (!eventIds.has(p.duplicate) && !eventIds.has(p.sameAs)) continue; // a pair from other bundles
    if (!eventIds.has(p.duplicate) || !eventIds.has(p.sameAs)) {
      problems.push(`Same event ${p.duplicate} = ${p.sameAs}: one of them isn't in these bundles; ignored.`);
      continue;
    }
    canon.set(p.duplicate, p.sameAs);
  }
  const kept = (id) => canon.get(id) ?? id;
  const keptAll = (ids) => [...new Set(ids.map(kept))];

  for (const b of bundles) {
    for (const s of b.sources) {
      const path = `data/sources/${s.id}.json`;
      if (files.has(path)) continue; // the same source in two bundles: the first wins
      files.set(path, sourceFile(s, b.researchedAt));
    }
    for (const l of b.links ?? []) {
      if (!eventIds.has(l.from) || !eventIds.has(l.to)) {
        problems.push(`Link ${l.from} → ${l.to}: one end isn't in these bundles.`);
        continue;
      }
      const list = linksByEvent.get(l.from) ?? [];
      list.push({ to: kept(l.to), type: l.type, ...(l.note ? { note: l.note } : {}), sources: (l.sources ?? []).filter((x) => sourceIds.has(x)) });
      linksByEvent.set(l.from, list);
    }
    for (const t of b.topics ?? []) for (const id of keptAll(t.eventIds ?? [])) topicsByEvent.set(id, [...(topicsByEvent.get(id) ?? []), t.id]);
    for (const g of b.groups ?? []) {
      const had = groups.get(g.id);
      groups.set(g.id, had ? { ...had, eventIds: [...new Set([...had.eventIds, ...g.eventIds])], description: had.description } : { ...g, eventIds: [...g.eventIds] });
    }
  }

  for (const b of bundles) {
    const folder = bundleFolder(b.bundle);
    for (const e of b.events) {
      const date = toFuzzyDate(e.date, e.sources);
      if (!date) {
        problems.push(`${e.id}: couldn't read its date ${JSON.stringify(e.date)}; left out.`);
        continue;
      }
      const end = e.end ? toFuzzyDate(e.end, e.sources) : null;
      const missing = e.sources.filter((x) => !sourceIds.has(x));
      if (missing.length) problems.push(`${e.id}: cites unknown sources ${missing.join(', ')}.`);
      const path = `data/events/research/${folder}/${e.id}.json`;
      eventPath.set(e.id, path);
      files.set(path, {
        $schema: '../../../schema/event.schema.json',
        id: e.id,
        title: e.title,
        summary: e.summary,
        field: e.field,
        date,
        ...(end && end.latest > date.earliest ? { end } : {}),
        topicIds: topicsByEvent.get(e.id) ?? [],
        ...(linksByEvent.get(e.id)?.length ? { links: linksByEvent.get(e.id) } : {}),
        ...(e.place ? { place: e.place } : {}),
        ...(e.dateNote ? { dateNote: e.dateNote } : {}),
        ...(e.tags?.length ? { tags: e.tags } : {}),
        provenance: { importedFrom: 'research', bundle: b.bundle, researchedAt: b.researchedAt, ...(e.wikidata ? { qid: e.wikidata } : {}) },
      });
    }
  }

  // Pair up the same event recorded twice (see the note at the top).
  for (const p of sameEvents) {
    if (canon.get(p.duplicate) !== p.sameAs) continue;
    const dup = files.get(eventPath.get(p.duplicate));
    const main = files.get(eventPath.get(p.sameAs));
    if (!dup || !main) continue;
    dup.sameAs = p.sameAs;
    if (dup.links) {
      // Its links belong to the kept event now (a link from the duplicate would be counted twice).
      main.links = [...(main.links ?? []), ...dup.links.filter((l) => l.to !== p.sameAs && !(main.links ?? []).some((m) => m.to === l.to && m.type === l.type))];
      if (!main.links.length) delete main.links;
      delete dup.links;
    }
    main.date = { ...main.date, sources: [...new Set([...main.date.sources, ...dup.date.sources])] };
    const also = `Also recorded as ${p.duplicate}${p.note ? `: ${p.note}` : '.'}`;
    main.dateNote = main.dateNote ? `${main.dateNote} ${also}` : also;
  }

  // Topics: claims and evidence inside the topic's file; claimants by name.
  for (const b of bundles) {
    for (const t of b.topics ?? []) {
      const onRiver = keptAll(t.eventIds ?? []).filter((id) => eventPath.has(id));
      if (!onRiver.length) {
        problems.push(`Topic ${t.id}: none of its events are in these bundles; left out.`);
        continue;
      }
      const claims = (b.claims ?? []).filter((c) => c.topicId === t.id);
      files.set(`data/topics/${t.id}.json`, {
        $schema: '../schema/topic.schema.json',
        id: t.id,
        title: t.title,
        ...(t.question ? { question: t.question } : {}),
        ...(t.summary ? { summary: t.summary } : {}),
        eventIds: onRiver,
        claims: claims.map((c) => ({
          id: c.id,
          ...(c.parentClaimId ? { parentClaimId: c.parentClaimId } : {}),
          ...(['supports', 'opposes', 'refines'].includes(c.stance) ? { stance: c.stance } : {}),
          text: c.text,
          claimant: {
            id: claimantId(c.claimant.name),
            name: c.claimant.name,
            kind: KIND_MAP[c.claimant.kind] ?? 'institution',
            description: c.claimant.description ?? '',
            ...(c.claimant.wikidata ? { qid: c.claimant.wikidata } : {}),
            ...(c.claimant.source && sourceIds.has(c.claimant.source) ? { source: c.claimant.source } : {}),
          },
          ...(c.madeAt ? { madeAt: c.madeAt } : {}),
          ...(c.steelman ? { steelman: c.steelman } : {}),
          ...(c.falsifiableBy ? { falsifiableBy: c.falsifiableBy } : {}),
          evidence: (c.evidence ?? [])
            .filter((x) => {
              if (sourceIds.has(x.sourceId)) return true;
              problems.push(`Claim ${c.id}: evidence cites unknown source ${x.sourceId}; left out.`);
              return false;
            })
            .map((x, i) => ({
              id: `${c.id}_ev${i + 1}`,
              sourceId: x.sourceId,
              direction: evidenceDirection(x.direction),
              relevance: Math.max(0, Math.min(1, Number(x.relevance) || 0.5)),
              // A relevance written in words (not 0–1) is kept at the front of the note, not lost.
              note: [typeof x.relevance === 'string' && !Number.isFinite(Number(x.relevance)) ? `${x.relevance.trim().replace(/[.:]?$/, ':')}` : '', x.note, x.locator ? `(${x.locator})` : ''].filter(Boolean).join(' '),
            })),
        })),
      });
    }
  }

  for (const g of groups.values()) {
    const ids = keptAll(g.eventIds).filter((id) => eventPath.has(id));
    if (!ids.length) {
      problems.push(`Group ${g.id}: no events; left out.`);
      continue;
    }
    if (ids.length < keptAll(g.eventIds).length) problems.push(`Group ${g.id}: ${g.eventIds.length - ids.length} events not in these bundles; left out of the group.`);
    files.set(`data/groups/${g.id}.json`, { $schema: '../schema/group.schema.json', id: g.id, title: g.title, description: g.description ?? '', eventIds: ids });
  }
  return { files, problems };
}

// ---- Merging a revised bundle with the earlier version ---------------------------------------

/**
 * A research chat's revised bundle (v2) often drops what it couldn't re-open, and lists earlier
 * sources with no URL ("keep the v1 URL"). Nothing that was checked when the earlier version was
 * imported should be lost, so this merges the two, with the newer one as the base:
 *   • items only in the older version come back;
 *   • a source the newer version lists without a URL keeps the older record;
 *   • an event in both keeps the newer fields plus the older sources and Wikidata id, and the
 *     older date when the newer one is only a vaguer version of it (otherwise the older date is
 *     noted in dateNote);
 *   • a claim in both keeps the older evidence too; topics, groups and links are combined.
 * Returns { bundle, notes } — notes say what was restored or kept, for the review file.
 */
export function mergeBundleVersions(older, newer) {
  const by = (xs = []) => new Map(xs.map((x) => [x.id, x]));
  const out = JSON.parse(JSON.stringify(newer));
  const notes = [];
  const restore = (key) => {
    const have = by(out[key]);
    const back = (older[key] ?? []).filter((x) => !have.has(x.id));
    if (back.length) notes.push(`restored ${back.length} ${key} from the earlier version: ${back.map((x) => x.id).join(', ')}`);
    out[key] = [...(out[key] ?? []), ...back];
  };

  // Sources: a URL-less copy in the newer version means "unchanged, keep the earlier record".
  const oldSources = by(older.sources);
  const keptSources = [];
  out.sources = (out.sources ?? []).map((s) => {
    const o = oldSources.get(s.id);
    if (o && !s.url && o.url) {
      keptSources.push(s.id);
      return o;
    }
    return s;
  });
  if (keptSources.length) notes.push(`kept the earlier record (with its URL) for ${keptSources.length} source(s): ${keptSources.join(', ')}`);
  restore('sources');

  // Events.
  const oldEvents = by(older.events);
  const show = (d) => (d.earliest === d.latest ? d.earliest : `${d.earliest} to ${d.latest}`);
  const carried = [];
  for (const e of out.events ?? []) {
    const o = oldEvents.get(e.id);
    if (!o) continue;
    e.sources = [...new Set([...(e.sources ?? []), ...(o.sources ?? [])])];
    // "Carried over from v1": the newer run didn't recheck it, so the earlier text and date stand.
    if (/^\s*carried over from v\d+\.?\s*$/i.test(e.dateNote ?? '')) {
      for (const k of ['title', 'summary', 'date', 'end', 'dateNote', 'place']) if (k in o) e[k] = o[k];
      carried.push(e.id);
      continue;
    }
    if (!e.wikidata && o.wikidata) e.wikidata = o.wikidata;
    const a = toFuzzyDate(o.date, []);
    const b = toFuzzyDate(e.date, []);
    if (!a || !b || (a.earliest === b.earliest && a.latest === b.latest)) continue;
    const vaguer = b.earliest <= a.earliest && b.latest >= a.latest;
    if (vaguer) {
      e.date = o.date;
      if (o.dateNote) e.dateNote = o.dateNote;
      notes.push(`${e.id}: kept the earlier, more precise date (${show(o.date)})`);
    } else {
      e.dateNote = `${e.dateNote ? `${e.dateNote} ` : ''}The earlier version gave ${show(o.date)}.`;
    }
  }
  if (carried.length) notes.push(`kept the earlier text and date for ${carried.length} event(s) marked "carried over": ${carried.join(', ')}`);
  restore('events');

  // Claims: keep the earlier evidence too.
  const oldClaims = by(older.claims);
  for (const c of out.claims ?? []) {
    const o = oldClaims.get(c.id) ?? { evidence: [] };
    // A delta may send an existing claim with only its new evidence: fields it leaves out stay.
    for (const [k, v] of Object.entries(o)) if (!(k in c)) c[k] = v;
    // A newer item that only points back at the earlier version ("v1 locator", or "existing 4b
    // source" in a delta) wasn't checked in the newer run, so the earlier, checked evidence stands
    // in for it. If the earlier version never had that item for this claim (or the claim is new),
    // it was never checked at all and is left out.
    const oldFrom = new Set((o.evidence ?? []).map((x) => x.sourceId));
    const placeholder = (x) => /\bv\d+ locator\b|^\s*v\d+\s*$|^\s*existing [\w-]+ source\s*$/i.test(x.locator ?? '');
    const kept = (c.evidence ?? []).filter((x) => !placeholder(x));
    const unchecked = (c.evidence ?? []).filter((x) => placeholder(x) && !oldFrom.has(x.sourceId));
    const stoodIn = (c.evidence ?? []).length - kept.length - unchecked.length;
    if (stoodIn) notes.push(`${c.id}: used the earlier evidence for ${stoodIn} item(s) that only pointed back to it`);
    if (unchecked.length) notes.push(`${c.id}: left out ${unchecked.length} item(s) said to come from the earlier version that it doesn't have (${unchecked.map((x) => x.sourceId).join(', ')})`);
    const seen = new Set(kept.map((x) => `${x.sourceId}|${x.note}`));
    c.evidence = [...kept, ...(o.evidence ?? []).filter((x) => !seen.has(`${x.sourceId}|${x.note}`))];
  }
  restore('claims');

  // Topics and groups: combine their events; links: combine.
  for (const key of ['topics', 'groups']) {
    const old = by(older[key]);
    for (const x of out[key] ?? []) if (old.has(x.id)) x.eventIds = [...new Set([...(x.eventIds ?? []), ...(old.get(x.id).eventIds ?? [])])];
    restore(key);
  }
  const linkKey = (l) => `${l.from}|${l.type}|${l.to}`;
  const seenLinks = new Set((out.links ?? []).map(linkKey));
  out.links = [...(out.links ?? []), ...(older.links ?? []).filter((l) => !seenLinks.has(linkKey(l)))];
  // A delta (a run that only adds to a bundle) leaves the earlier open questions standing.
  const delta = /\bdelta\b/i.test(newer.scope ?? '');
  const earlierQs = delta ? (older.openQuestions ?? []).filter((q) => !(out.openQuestions ?? []).includes(q)) : [];
  out.openQuestions = [...(out.openQuestions ?? []), ...earlierQs, `Merged with the earlier version on import: ${notes.join('; ') || 'nothing needed restoring'}.`];
  return { bundle: out, notes };
}
