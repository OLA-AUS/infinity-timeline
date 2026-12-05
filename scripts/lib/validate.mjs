import { linkDateProblem } from './linkCheck.mjs';
import { domainOf, LIMITS, registryFor, reviewSite } from './businessRules.mjs';
// Checks for the JSON data files in data/. Used by scripts/validate-data.mjs (and CI on
// every pull request) so that a typo in a data edit is caught before it reaches the site.
// Each check returns plain-English messages; an empty list means the file is fine.
// The same rules are written as JSON Schema in data/schema/ for editor autocomplete.

export const FIELDS = ['politics', 'conflict', 'science', 'medicine', 'economics', 'technology', 'culture', 'sports', 'viral'];
export const PRECISIONS = ['day', 'month', 'year', 'decade', 'century', 'millennium'];
export const METHODS = ['documented', 'contemporary_accounts', 'archaeological', 'radiocarbon', 'scholarly_estimate', 'wikidata', 'community'];
export const ENTITY_KINDS = ['person', 'institution', 'company', 'government', 'funder', 'publication'];
export const LINK_TYPES = ['caused', 'led_to', 'part_of', 'response_to'];
export const SOURCE_TYPES = ['meta_analysis', 'rct', 'peer_reviewed', 'book', 'preprint', 'journalism', 'op_ed', 'social_post', 'primary_document', 'reference_work'];

const EVENT_KEYS = ['$schema', 'id', 'title', 'summary', 'field', 'date', 'end', 'topicIds', 'links', 'provenance', 'place', 'dateNote', 'tags', 'sameAs'];
const LINK_KEYS = ['to', 'type', 'note', 'sources', 'review'];
const ENTITY_KEYS = ['$schema', 'id', 'name', 'kind', 'field', 'founded', 'ended', 'description', 'provenance'];
const SOURCE_KEYS = ['$schema', 'id', 'title', 'type', 'publishedAt', 'authorIds', 'institutionId', 'funderIds', 'conflictOfInterest', 'retracted', 'url', 'authorNames', 'publisher', 'funderNames', 'doi', 'isbn', 'notes'];
const PROVENANCE_KEYS = ['importedFrom', 'qid', 'retrievedAt', 'wikipedia', 'sitelinks', 'manualEdits', 'conflictingValues', 'bundle', 'researchedAt'];
const TOPIC_KEYS = ['$schema', 'id', 'title', 'question', 'summary', 'eventIds', 'claims'];
const CLAIM_KEYS = ['id', 'parentClaimId', 'stance', 'text', 'claimant', 'madeAt', 'steelman', 'falsifiableBy', 'evidence'];
const GROUP_KEYS = ['$schema', 'id', 'title', 'description', 'eventIds'];

const isStr = (v) => typeof v === 'string' && v.trim().length > 0;
const isNum = (v) => typeof v === 'number' && Number.isFinite(v);
const isStrArray = (v) => Array.isArray(v) && v.every((x) => typeof x === 'string');
const ID = /^[a-z][a-z0-9_]*$/i;

/** Warn about keys we don't recognise — usually a typo like "summery". */
function unknownKeys(obj, allowed, where) {
  return Object.keys(obj)
    .filter((k) => !allowed.includes(k))
    .map((k) => `${where}: unknown field "${k}" (typo? allowed: ${allowed.filter((a) => a !== '$schema').join(', ')})`);
}

/**
 * Personal spaces (Family, Work…) live only in one person's browser, and their ids start with
 * "p:" (src/lib/personal.ts). None may ever appear in data/ — a link or source pointing at one
 * would mean private data had leaked into a pull request.
 */
export function personalIdErrors(obj, where = '') {
  if (typeof obj === 'string') return obj.startsWith('p:') ? [`${where || 'value'} is a personal-space id ("${obj}"). Personal spaces stay on one device and can't be added to data/.`] : [];
  if (Array.isArray(obj)) return obj.flatMap((x, i) => personalIdErrors(x, `${where}[${i}]`));
  if (obj && typeof obj === 'object') return Object.entries(obj).flatMap(([k, v]) => personalIdErrors(v, where ? `${where}.${k}` : k));
  return [];
}

/** A FuzzyDate: { earliest, latest, best, precision, method, sources }. */
export function checkFuzzyDate(d, where) {
  if (!d || typeof d !== 'object') return [`${where} is missing or not an object`];
  const errs = [];
  for (const k of ['earliest', 'latest', 'best']) if (!isNum(d[k])) errs.push(`${where}.${k} must be a number (a decimal year, e.g. 1944.43)`);
  if (!errs.length && !(d.earliest <= d.best && d.best <= d.latest)) {
    errs.push(`${where}: must have earliest ≤ best ≤ latest (got ${d.earliest} / ${d.best} / ${d.latest})`);
  }
  if (!PRECISIONS.includes(d.precision)) errs.push(`${where}.precision must be one of ${PRECISIONS.join(', ')}`);
  if (!METHODS.includes(d.method)) errs.push(`${where}.method must be one of ${METHODS.join(', ')}`);
  if (!isStrArray(d.sources)) errs.push(`${where}.sources must be a list of source ids (can be empty: [])`);
  errs.push(...unknownKeys(d, ['earliest', 'latest', 'best', 'precision', 'method', 'sources'], where));
  return errs;
}

/** Where an imported record came from (events and entities share the same shape). */
function checkProvenance(p) {
  const errs = [];
  if (p === undefined) return errs;
  if (!['wikidata', 'manual', 'research'].includes(p.importedFrom)) errs.push('provenance.importedFrom must be "wikidata", "manual" or "research"');
  if (p.importedFrom === 'research' && !isStr(p.bundle)) errs.push('provenance.bundle is required for researched items (the bundle it came from)');
  if (p.importedFrom === 'wikidata' && !/^Q\d+$/.test(p.qid ?? '')) errs.push('provenance.qid must look like Q12345');
  if (p.manualEdits !== undefined && typeof p.manualEdits !== 'boolean') errs.push('provenance.manualEdits must be true or false');
  if (p.sitelinks !== undefined && !(Number.isInteger(p.sitelinks) && p.sitelinks >= 0)) errs.push('provenance.sitelinks must be a whole number');
  errs.push(...unknownKeys(p, PROVENANCE_KEYS, 'provenance'));
  return errs;
}

export function checkEvent(ev, fileBase) {
  const errs = [];
  if (!isStr(ev.id) || !ID.test(ev.id)) errs.push('id must be letters, digits and underscores, starting with a letter');
  if (typeof ev.id === 'string' && ev.id.startsWith('biz_')) errs.push('ids starting "biz_" are kept for business listings (data/businesses/)');
  if (!isStr(ev.title)) errs.push('title is required');
  if (typeof ev.summary !== 'string') errs.push('summary must be text (it can be empty: "")');
  if (!FIELDS.includes(ev.field)) errs.push(`field must be one of ${FIELDS.join(', ')}`);
  errs.push(...checkFuzzyDate(ev.date, 'date'));
  if (ev.end !== undefined) {
    errs.push(...checkFuzzyDate(ev.end, 'end'));
    if (isNum(ev.end?.best) && isNum(ev.date?.best) && ev.end.best < ev.date.best) errs.push('end.best is before date.best');
  }
  if (ev.topicIds !== undefined && !isStrArray(ev.topicIds)) errs.push('topicIds must be a list of ids');
  if (ev.links !== undefined) {
    if (!Array.isArray(ev.links)) errs.push('links must be a list');
    else
      ev.links.forEach((l, i) => {
        const where = `links[${i}]`;
        if (!l || typeof l !== 'object') return errs.push(`${where} must be an object like { "to": "other_event_id", "type": "led_to" }`);
        if (!isStr(l.to)) errs.push(`${where}.to must be the id of another event`);
        if (l.to === ev.id) errs.push(`${where} links the event to itself`);
        if (!LINK_TYPES.includes(l.type)) errs.push(`${where}.type must be one of ${LINK_TYPES.join(', ')}`);
        if (l.sources !== undefined && !isStrArray(l.sources)) errs.push(`${where}.sources must be a list of source ids`);
        if (l.note !== undefined && typeof l.note !== 'string') errs.push(`${where}.note must be text`);
        errs.push(...unknownKeys(l, LINK_KEYS, where));
      });
  }
  const p = ev.provenance;
  errs.push(...checkProvenance(p));
  // The file name must match the id (or the Wikidata id for imports) so files are easy to find.
  const expected = [ev.id, p?.qid].filter(Boolean);
  if (fileBase && !expected.includes(fileBase)) errs.push(`file name should be ${expected.map((e) => e + '.json').join(' or ')}`);
  errs.push(...unknownKeys(ev, EVENT_KEYS, 'event'));
  errs.push(...personalIdErrors(ev));
  return errs;
}

export function checkEntity(en, fileBase) {
  const errs = [];
  if (!isStr(en.id) || !ID.test(en.id)) errs.push('id must be letters, digits and underscores, starting with a letter');
  if (!isStr(en.name)) errs.push('name is required');
  if (!ENTITY_KINDS.includes(en.kind)) errs.push(`kind must be one of ${ENTITY_KINDS.join(', ')}`);
  if (!FIELDS.includes(en.field)) errs.push(`field must be one of ${FIELDS.join(', ')}`);
  if (typeof en.description !== 'string') errs.push('description must be text');
  errs.push(...checkFuzzyDate(en.founded, 'founded'));
  if (en.ended !== undefined) {
    errs.push(...checkFuzzyDate(en.ended, 'ended'));
    if (isNum(en.ended?.best) && isNum(en.founded?.best) && en.ended.best < en.founded.best) errs.push('ended.best is before founded.best');
  }
  errs.push(...checkProvenance(en.provenance));
  if (fileBase && fileBase !== en.id) errs.push(`file name should be ${en.id}.json`);
  errs.push(...unknownKeys(en, ENTITY_KEYS, 'entity'));
  errs.push(...personalIdErrors(en));
  return errs;
}

export function checkSource(s, fileBase) {
  const errs = [];
  if (!isStr(s.id) || !ID.test(s.id)) errs.push('id must be letters, digits and underscores, starting with a letter');
  if (!isStr(s.title)) errs.push('title is required');
  if (!SOURCE_TYPES.includes(s.type)) errs.push(`type must be one of ${SOURCE_TYPES.join(', ')}`);
  if (!isNum(s.publishedAt)) errs.push('publishedAt must be a year (number)');
  if (!isStrArray(s.authorIds)) errs.push('authorIds must be a list of entity ids (can be empty)');
  if (!isStrArray(s.funderIds)) errs.push('funderIds must be a list of entity ids (empty = funding unknown, which is flagged)');
  if (s.url !== undefined && !/^https?:\/\/[^\s∶·]+$/.test(s.url)) errs.push('url must start with http:// or https:// and have no spaces or look-alike characters');
  for (const k of ['authorNames', 'funderNames']) if (s[k] !== undefined && !isStrArray(s[k])) errs.push(`${k} must be a list of names`);
  if (fileBase && fileBase !== s.id) errs.push(`file name should be ${s.id}.json`);
  errs.push(...unknownKeys(s, SOURCE_KEYS, 'source'));
  errs.push(...personalIdErrors(s));
  return errs;
}

/**
 * A topic file: a question about one or more events, with its claims (who said what) and each
 * claim's evidence (which source supports or opposes it). Claimants are named here; they don't
 * need an entity file. See docs/research-prompt.md and scripts/lib/research.mjs.
 */
export function checkTopic(t, fileBase) {
  const errs = [];
  if (!isStr(t.id) || !ID.test(t.id)) errs.push('id must be letters, digits and underscores, starting with a letter');
  if (!isStr(t.title)) errs.push('title is required');
  if (!isStrArray(t.eventIds) || !t.eventIds.length) errs.push('eventIds must list at least one event');
  if (!Array.isArray(t.claims)) errs.push('claims must be a list');
  const claimIds = new Set((t.claims ?? []).map((c) => c?.id));
  for (const c of Array.isArray(t.claims) ? t.claims : []) {
    const where = `claim ${c?.id ?? '?'}`;
    if (!isStr(c?.id) || !ID.test(c.id)) errs.push(`${where}: id must be letters, digits and underscores`);
    if (!isStr(c?.text)) errs.push(`${where}: text is required`);
    if (!isStr(c?.claimant?.name) || !isStr(c?.claimant?.id)) errs.push(`${where}: claimant needs a name and id`);
    if (c?.claimant?.kind && !ENTITY_KINDS.includes(c.claimant.kind)) errs.push(`${where}: claimant kind must be one of ${ENTITY_KINDS.join(', ')}`);
    if (c?.madeAt != null && !(isNum(c.madeAt) || (typeof c.madeAt === 'string' && /^-?\d{1,4}(-\d{2}(-\d{2})?)?$/.test(c.madeAt)))) errs.push(`${where}: madeAt must be a year (2021) or a date as text ("2021", "2021-03", "2021-03-31")`);
    if (c?.stance !== undefined && !['supports', 'opposes', 'refines'].includes(c.stance)) errs.push(`${where}: stance must be supports, opposes or refines`);
    if (c?.parentClaimId && !claimIds.has(c.parentClaimId)) errs.push(`${where}: parentClaimId "${c.parentClaimId}" isn't a claim in this topic`);
    for (const e of Array.isArray(c?.evidence) ? c.evidence : []) {
      if (!isStr(e?.sourceId)) errs.push(`${where}: evidence needs a sourceId`);
      if (!['for', 'against'].includes(e?.direction)) errs.push(`${where}: evidence direction must be for or against`);
      if (!isNum(e?.relevance) || e.relevance < 0 || e.relevance > 1) errs.push(`${where}: evidence relevance must be 0–1`);
    }
    errs.push(...unknownKeys(c ?? {}, CLAIM_KEYS, where));
  }
  if (fileBase && fileBase !== t.id) errs.push(`file name should be ${t.id}.json`);
  errs.push(...unknownKeys(t, TOPIC_KEYS, 'topic'));
  errs.push(...personalIdErrors(t));
  return errs;
}

/** A group file: a set of events someone would want to open as their own river. */
export function checkGroup(g, fileBase) {
  const errs = [];
  if (!isStr(g.id) || !ID.test(g.id)) errs.push('id must be letters, digits and underscores, starting with a letter');
  if (!isStr(g.title)) errs.push('title is required');
  if (!isStrArray(g.eventIds) || !g.eventIds.length) errs.push('eventIds must list at least one event');
  if (fileBase && fileBase !== g.id) errs.push(`file name should be ${g.id}.json`);
  errs.push(...unknownKeys(g, GROUP_KEYS, 'group'));
  errs.push(...personalIdErrors(g));
  return errs;
}

const BUSINESS_KEYS = ['$schema', 'id', 'name', 'kind', 'country', 'registry', 'charityRegister', 'domain', 'verification', 'founded', 'place', 'status', 'map', 'plan', 'website', 'events', 'submittedAt', 'issue'];
const BUSINESS_EVENT_KEYS = ['id', 'title', 'date', 'summary', 'link', 'ideas'];
const DAY = /^\d{4}-\d{2}-\d{2}$/;
const isHttps = (v) => typeof v === 'string' && /^https:\/\/\S+$/i.test(v);

/**
 * A verified business listing (data/businesses/, docs/BUSINESSES.md). It must name a real
 * register entry (number passes its check digit), the domain it proved it controls, the dates
 * both were checked, and stay within the limits every business shares. Review links must be on
 * verified review sites.
 */
export function checkBusiness(b, fileBase) {
  const errs = [];
  if (!isStr(b.id) || !ID.test(b.id)) errs.push('id must be letters, digits and underscores, starting with a letter');
  if (fileBase && fileBase !== b.id) errs.push(`file name should be ${b.id}.json`);
  if (!isStr(b.name)) errs.push('name is required');
  if (!['business', 'not_for_profit', 'charity'].includes(b.kind)) errs.push('kind must be business, not_for_profit or charity');
  const reg = registryFor(b.country, b.registry?.type);
  if (!reg) errs.push(`registry: "${b.registry?.type}" in "${b.country}" isn't a register we check (scripts/lib/businessRules.mjs)`);
  else if (!reg.check(b.registry.number)) errs.push(`registry.number isn't a valid ${reg.label}`);
  if (!isStr(b.registry?.name)) errs.push('registry.name: the name exactly as the register shows it');
  if (!DAY.test(b.registry?.checkedAt ?? '')) errs.push('registry.checkedAt: the day a reviewer confirmed it on the register (YYYY-MM-DD)');
  if (!isStr(b.domain) || domainOf(b.domain) !== b.domain) errs.push('domain must be a bare domain like acme.com.au');
  if (!['file', 'dns'].includes(b.verification?.method)) errs.push('verification.method must be file or dns');
  if (!isStr(b.verification?.code)) errs.push('verification.code is required');
  if (!DAY.test(b.verification?.checkedAt ?? '')) errs.push('verification.checkedAt: the day a reviewer saw the code live (YYYY-MM-DD)');
  errs.push(...checkFuzzyDate(b.founded, 'founded'));
  if (!['operating', 'closed', 'unknown'].includes(b.status?.state)) errs.push('status.state must be operating, closed or unknown');
  if (!DAY.test(b.status?.checkedAt ?? '')) errs.push('status.checkedAt must be a day (YYYY-MM-DD)');
  if (b.status?.closed) errs.push(...checkFuzzyDate(b.status.closed, 'status.closed'));
  const m = b.map ?? {};
  if (!isStr(m.story) || m.story.length > LIMITS.story) errs.push(`map.story is required (at most ${LIMITS.story} characters)`);
  if (!isStr(m.what) || m.what.length > LIMITS.what) errs.push(`map.what is required (at most ${LIMITS.what} characters)`);
  const creds = Array.isArray(m.credentials) ? m.credentials : [];
  if (creds.length > LIMITS.credentials) errs.push(`map.credentials: at most ${LIMITS.credentials}`);
  creds.forEach((c, i) => { if (!isStr(c?.label) || !isHttps(c?.url)) errs.push(`map.credentials[${i}] needs a label and an https:// url`); });
  const reviews = Array.isArray(m.reviews) ? m.reviews : [];
  if (reviews.length > LIMITS.reviews) errs.push(`map.reviews: at most ${LIMITS.reviews}`);
  reviews.forEach((r, i) => { if (!reviewSite(r?.url ?? '')) errs.push(`map.reviews[${i}]: ${r?.url} isn't on a verified review site`); });
  if (b.plan?.free && b.kind === 'business') errs.push('plan.free is only for charities and not-for-profits');
  if (b.plan?.linksUntil !== undefined && !DAY.test(b.plan.linksUntil)) errs.push('plan.linksUntil must be a day (YYYY-MM-DD)');
  if (b.kind === 'charity' && b.country === 'AU' && !isHttps(b.charityRegister ?? '')) errs.push('an Australian charity needs charityRegister: its ACNC register page');
  if (b.website !== undefined && b.website !== '' && !isHttps(b.website)) errs.push('website must start with https://');
  if (b.website && domainOf(b.website) !== b.domain) errs.push(`website must be on the verified domain ${b.domain}`);
  if (!DAY.test(b.submittedAt ?? '')) errs.push('submittedAt must be a day (YYYY-MM-DD)');
  const events = Array.isArray(b.events) ? b.events : [];
  if (!Array.isArray(b.events)) errs.push('events must be a list (can be empty: [])');
  if (events.length > LIMITS.events) errs.push(`events: at most ${LIMITS.events}`);
  events.forEach((e, i) => {
    const w = `events[${i}]`;
    if (!isStr(e?.id) || !ID.test(e.id) || !e.id.startsWith(`${b.id}_`)) errs.push(`${w}.id must start with "${b.id}_"`);
    if (!isStr(e?.title)) errs.push(`${w}.title is required`);
    if (!isStr(e?.summary) || e.summary.length > LIMITS.summary) errs.push(`${w}.summary is required (at most ${LIMITS.summary} characters)`);
    errs.push(...checkFuzzyDate(e?.date, `${w}.date`));
    if (e?.link !== undefined && !isHttps(e.link)) errs.push(`${w}.link must start with https://`);
    const ideas = Array.isArray(e?.ideas) ? e.ideas : [];
    if (ideas.length > LIMITS.ideas) errs.push(`${w}.ideas: at most ${LIMITS.ideas} (the same for every business)`);
    ideas.forEach((x, j) => {
      if (!isStr(x?.title) || !isStr(x?.text)) errs.push(`${w}.ideas[${j}] needs a title and text`);
      if (x?.link !== undefined && !isHttps(x.link)) errs.push(`${w}.ideas[${j}].link must start with https://`);
    });
    if (e && typeof e === 'object') errs.push(...unknownKeys(e, BUSINESS_EVENT_KEYS, w));
  });
  errs.push(...unknownKeys(b, BUSINESS_KEYS, 'business'));
  errs.push(...personalIdErrors(b));
  return errs;
}

/**
 * Checks across all files: ids are unique, and every id a file points to exists.
 * Real data must only point at other real data in data/ — never at the demo seed.
 * `files` is a list of { path, kind: 'event'|'entity'|'source', data }.
 */
export function checkReferences(files) {
  const errs = [];
  const seen = new Map();
  for (const f of files) {
    const id = f.data?.id;
    if (!id) continue;
    if (seen.has(id)) errs.push({ path: f.path, message: `id "${id}" is also used by ${seen.get(id)}` });
    else seen.set(id, f.path);
  }
  // Every "caused" / "led to" link whose dates run backwards must carry a "review" note.
  const eventById = new Map(files.filter((f) => f.kind === 'event' && f.data?.id).map((f) => [f.data.id, f.data]));
  for (const f of files) {
    if (f.kind !== 'event') continue;
    for (const l of Array.isArray(f.data?.links) ? f.data.links : []) {
      const problem = linkDateProblem(f.data, eventById.get(l?.to), l?.type);
      if (problem && !l.review) errs.push({ path: f.path, message: `${problem} Add a "review" note to this link (npm run flag:links), or fix it.` });
    }
  }
  const ids = (kind) => new Set(files.filter((f) => f.kind === kind).map((f) => f.data?.id));
  const entities = ids('entity');
  const events = ids('event');
  const sources = ids('source');
  const sourceOk = (id) => sources.has(id) || /^wikidata:Q\d+$/.test(id);

  for (const f of files) {
    const d = f.data ?? {};
    if (f.kind === 'event') {
      const links = Array.isArray(d.links) ? d.links : [];
      for (const id of [...(d.date?.sources ?? []), ...(d.end?.sources ?? []), ...links.flatMap((l) => l?.sources ?? [])]) {
        if (!sourceOk(id)) errs.push({ path: f.path, message: `source "${id}" not found — add data/sources/${id}.json, or use "wikidata:Q…"` });
      }
      for (const l of links) {
        if (l?.to && !events.has(l.to)) errs.push({ path: f.path, message: `links to event "${l.to}", which isn't in data/events/` });
      }
    }
    if (f.kind === 'entity') {
      for (const id of [...(d.founded?.sources ?? []), ...(d.ended?.sources ?? [])]) if (!sourceOk(id)) errs.push({ path: f.path, message: `source "${id}" not found` });
    }
    if (f.kind === 'topic' || f.kind === 'group') {
      for (const id of d.eventIds ?? []) {
        if (!events.has(id)) errs.push({ path: f.path, message: `event "${id}" not found in data/events/` });
        else if (eventById.get(id)?.sameAs) errs.push({ path: f.path, message: `event "${id}" is the same as "${eventById.get(id).sameAs}"; list that one instead, so it isn't counted twice` });
      }
    }
    // "sameAs": the same event recorded twice. It must point at a real event that is itself kept.
    if (f.kind === 'event' && d.sameAs !== undefined) {
      const main = eventById.get(d.sameAs);
      if (typeof d.sameAs !== 'string' || d.sameAs === d.id) errs.push({ path: f.path, message: '"sameAs" must be the id of another event' });
      else if (!main) errs.push({ path: f.path, message: `sameAs "${d.sameAs}", which isn't in data/events/` });
      else if (main.sameAs) errs.push({ path: f.path, message: `sameAs "${d.sameAs}", which is itself the same as "${main.sameAs}"; point at that one` });
    }
    if (f.kind === 'event') {
      for (const l of Array.isArray(d.links) ? d.links : []) {
        if (l?.to && eventById.get(l.to)?.sameAs) errs.push({ path: f.path, message: `links to "${l.to}", which is the same as "${eventById.get(l.to).sameAs}"; link to that one` });
      }
    }
    if (f.kind === 'topic') {
      for (const c of d.claims ?? []) {
        for (const e of c.evidence ?? []) if (!sourceOk(e.sourceId)) errs.push({ path: f.path, message: `claim ${c.id}: source "${e.sourceId}" not found` });
        if (c.claimant?.source && !sourceOk(c.claimant.source)) errs.push({ path: f.path, message: `claim ${c.id}: claimant's source "${c.claimant.source}" not found` });
      }
    }
    if (f.kind === 'source') {
      for (const id of [...(d.authorIds ?? []), ...(d.funderIds ?? []), ...(d.institutionId ? [d.institutionId] : [])]) {
        if (!entities.has(id)) errs.push({ path: f.path, message: `entity "${id}" not found — add data/entities/${id}.json` });
      }
    }
  }
  return errs;
}

/**
 * data/landmarks.json: the short list of landmark world events (see its $comment). Each line is
 * { qid, title }; Q-ids look like Q123 and appear once; and each must be an event we actually have
 * (a data/events file or a bulk import with that Q-id), or the landmark would show nothing.
 * `knownQids` is every event Q-id in data/. Returns problem messages.
 */
export function checkLandmarks(file, knownQids) {
  const errs = [];
  if (!file || !Array.isArray(file.landmarks)) return ['must have a "landmarks" list'];
  const seen = new Set();
  file.landmarks.forEach((l, i) => {
    const at = `landmarks[${i}]`;
    if (!l || typeof l !== 'object') return errs.push(`${at} must be { qid, title }`);
    for (const k of Object.keys(l)) if (!['qid', 'title'].includes(k)) errs.push(`${at}: unknown field "${k}"`);
    if (!/^Q\d+$/.test(l.qid ?? '')) errs.push(`${at}: qid must look like Q12345`);
    if (!isStr(l.title)) errs.push(`${at}: title is required`);
    if (seen.has(l.qid)) errs.push(`${at}: ${l.qid} is listed twice`);
    seen.add(l.qid);
    if (/^Q\d+$/.test(l.qid ?? '') && !knownQids.has(l.qid)) errs.push(`${at}: no event in data/ has Q-id ${l.qid} (${l.title}). Add one (e.g. data/events/landmarks/) or remove the line.`);
  });
  return errs;
}
