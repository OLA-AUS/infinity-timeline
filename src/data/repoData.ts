// Loads the real (non-demo) data that lives as JSON files in the repo's data/ folder.
//
// Why files? Every edit to the data is a pull request: reviewable, discussable, and kept
// forever in git history. See CONTRIBUTING.md → "Editing data".
//
//   data/events/<collection>/<id>.json   one event per file (e.g. data/events/ww2/Q8641370.json)
//   data/entities/<id>.json              one person / organisation per file
//   data/sources/<id>.json               one source (book, paper, archive record) per file
//
// An event file may list "links" to other events ({ to, type, note?, sources? }). They're
// turned into EventLink records here, with no votes yet (votes come from the site).
//
// Vite bundles these at build time (import.meta.glob), so the site stays fully static
// and can be hosted on any static host (Render, GitHub Pages) with no server.
import type { Business, Claim, Dataset, Entity, EventGroup, EventLink, Evidence, Source, TimelineEvent, Topic } from '../types';
import { mainRiverEvents } from '../lib/business';
import { dateFromMadeAt, inYear } from '../lib/dates';
import landmarkFile from '../../data/landmarks.json';

/** Wikidata Q-ids of landmark world events (data/landmarks.json). */
export const LANDMARK_QIDS = new Set<string>((landmarkFile as { landmarks: { qid: string }[] }).landmarks.map((l) => l.qid));

type EventFile = Omit<TimelineEvent, 'provenance'> & { $schema?: string; provenance?: TimelineEvent['provenance'] };
type EntityFile = Entity & { $schema?: string };
type SourceFile = Source & { $schema?: string };

const eventFiles = import.meta.glob<EventFile>('../../data/events/**/*.json', { eager: true, import: 'default' });
const entityFiles = import.meta.glob<EntityFile>('../../data/entities/*.json', { eager: true, import: 'default' });
const sourceFiles = import.meta.glob<SourceFile>('../../data/sources/*.json', { eager: true, import: 'default' });
const topicFiles = import.meta.glob<TopicFile>('../../data/topics/*.json', { eager: true, import: 'default' });
const groupFiles = import.meta.glob<EventGroup & { $schema?: string }>('../../data/groups/*.json', { eager: true, import: 'default' });
// Verified businesses that list themselves (docs/BUSINESSES.md): only their founding goes on the main river.
const businessFiles = import.meta.glob<Business & { $schema?: string }>('../../data/businesses/*.json', { eager: true, import: 'default' });

/** A topic file (data/schema/topic.schema.json): claims and their evidence live inside it. */
interface TopicFile {
  id: string;
  title: string;
  question?: string;
  summary?: string;
  eventIds: string[];
  claims: {
    id: string;
    parentClaimId?: string;
    stance?: Claim['stance'];
    text: string;
    claimant: { id: string; name: string; kind: Entity['kind']; description?: string; qid?: string; source?: string };
    madeAt?: number | string | null; // a year, or a date as text ("2021-03-31")
    steelman?: string;
    falsifiableBy?: string;
    evidence: { id: string; sourceId: string; direction: 'for' | 'against'; relevance: number; note: string }[];
  }[];
}

/** Turn the bundler's "../../data/x.json" key into the repo path "data/x.json". */
const repoPath = (key: string) => key.replace(/^(\.\.\/)+/, '');

/** Source ids that start with this prefix are made automatically from the Wikidata item id. */
export const WIKIDATA_SOURCE_PREFIX = 'wikidata:';

/** A Source record for a Wikidata item, so it shows up (and is trust-scored) like any other source. */
export function wikidataSource(id: string, ev: { title: string; provenance?: TimelineEvent['provenance'] }): Source {
  const qid = id.slice(WIKIDATA_SOURCE_PREFIX.length);
  const retrieved = ev.provenance?.retrievedAt ? Number(ev.provenance.retrievedAt.slice(0, 4)) : 2026;
  return {
    id,
    title: `Wikidata item ${qid}: ${ev.title}`,
    type: 'reference_work',
    publishedAt: retrieved,
    authorIds: [], // Wikidata is written by many anonymous / pseudonymous editors
    institutionId: 'e_wikidata',
    funderIds: [],
    url: `https://www.wikidata.org/wiki/${qid}`,
  };
}

type RepoData = Pick<Dataset, 'events' | 'entities' | 'sources' | 'links' | 'topics' | 'claims' | 'evidence' | 'groups' | 'businesses'>;

/**
 * Topic files → topics, claims, evidence, and an entity for each claimant. A claimant is known
 * only by name here (no birth or founding date), so it's marked undated and never drawn on the
 * river; it still shows as "who made the claim", with its description.
 */
export function topicsFromFiles(files: TopicFile[]): Pick<Dataset, 'topics' | 'claims' | 'evidence' | 'entities'> {
  const topics: Topic[] = [];
  const claims: Claim[] = [];
  const evidence: Evidence[] = [];
  const claimants = new Map<string, Entity>();
  for (const t of files) {
    topics.push({ id: t.id, eventId: t.eventIds[0], title: t.title, ...(t.question ? { question: t.question } : {}), ...(t.summary ? { summary: t.summary } : {}), claimIds: t.claims.map((c) => c.id) });
    for (const c of t.claims) {
      if (!claimants.has(c.claimant.id)) {
        claimants.set(c.claimant.id, {
          id: c.claimant.id,
          name: c.claimant.name,
          kind: c.claimant.kind,
          field: 'politics',
          founded: dateFromMadeAt(c.madeAt, { sources: c.claimant.source ? [c.claimant.source] : [] }) ?? inYear(2000, { sources: c.claimant.source ? [c.claimant.source] : [] }),
          description: c.claimant.description ?? '',
          undated: true,
          ...(c.claimant.qid ? { provenance: { importedFrom: 'research' as const, qid: c.claimant.qid } } : {}),
        });
      }
      claims.push({
        id: c.id,
        topicId: t.id,
        ...(c.parentClaimId ? { parentClaimId: c.parentClaimId } : {}),
        ...(c.stance ? { stance: c.stance } : {}),
        text: c.text,
        claimantId: c.claimant.id,
        ...(c.steelman ? { steelman: c.steelman } : {}),
        ...(c.falsifiableBy ? { falsifiableBy: c.falsifiableBy } : {}),
        childClaimIds: t.claims.filter((x) => x.parentClaimId === c.id).map((x) => x.id),
        evidenceIds: c.evidence.map((e) => e.id),
        agree: { up: 0, down: 0 },
      });
      for (const e of c.evidence) evidence.push({ id: e.id, claimId: c.id, sourceId: e.sourceId, direction: e.direction, relevance: e.relevance, note: e.note, wellSourced: { up: 0, down: 0 } });
    }
  }
  return { topics, claims, evidence, entities: [...claimants.values()] };
}

/** A stable id for a link from a data file, so votes and edits can refer to it. */
export const linkId = (from: string, type: string, to: string) => `${from}>${type}>${to}`;

export function loadRepoData(): RepoData {
  // An event marked "sameAs" another is a second record of it (its sources are already cited by
  // the event it points at), so it stays in data/ but isn't put on the river or counted.
  const events: TimelineEvent[] = Object.entries(eventFiles)
    .filter(([, file]) => !file.sameAs)
    .map(([key, file]) => {
      const { $schema: _schema, ...ev } = file;
      const landmark = !!ev.provenance?.qid && LANDMARK_QIDS.has(ev.provenance.qid);
      return { ...ev, topicIds: ev.topicIds ?? [], ...(landmark ? { landmark } : {}), provenance: { importedFrom: 'manual' as const, ...ev.provenance, file: repoPath(key) } };
    })
    .sort((a, b) => a.date.best - b.date.best);

  const entities: Entity[] = Object.values(entityFiles).map(({ $schema: _schema, ...en }) => en);

  // Hand-written sources first, then a Source record for every "wikidata:Q…" id a date or link points to.
  const sources = new Map<string, Source>(Object.values(sourceFiles).map(({ $schema: _schema, ...s }) => [s.id, s]));
  for (const ev of events) {
    for (const id of [...ev.date.sources, ...(ev.end?.sources ?? []), ...(ev.links ?? []).flatMap((l) => l.sources ?? [])]) {
      if (id.startsWith(WIKIDATA_SOURCE_PREFIX) && !sources.has(id)) sources.set(id, wikidataSource(id, ev));
    }
  }

  // Links written inside event files. A link whose only sources are Wikidata came from the importer.
  const links: EventLink[] = events.flatMap((ev) =>
    (ev.links ?? []).map((l) => {
      const srcs = l.sources ?? [];
      const fromWikidata = ev.provenance?.importedFrom === 'wikidata' && srcs.length > 0 && srcs.every((x) => x.startsWith(WIKIDATA_SOURCE_PREFIX));
      return {
        id: linkId(ev.id, l.type, l.to),
        from: ev.id,
        to: l.to,
        type: l.type,
        note: l.note,
        ...(l.review ? { review: l.review } : {}),
        sources: srcs,
        origin: fromWikidata ? ('wikidata' as const) : ('community' as const),
        wellSourced: { up: 0, down: 0 },
        agree: { up: 0, down: 0 },
      };
    }),
  );
  const fromTopics = topicsFromFiles(Object.values(topicFiles));
  const groups: EventGroup[] = Object.values(groupFiles).map(({ $schema: _schema, ...g }) => g);
  const businesses: Business[] = Object.values(businessFiles).map(({ $schema: _schema, ...b }) => b);
  events.push(...mainRiverEvents(businesses));
  events.sort((a, b) => a.date.best - b.date.best);
  return { businesses, events, entities: [...entities, ...fromTopics.entities], sources: [...sources.values()], links, topics: fromTopics.topics, claims: fromTopics.claims, evidence: fromTopics.evidence, groups };
}

/** Add repo data on top of the demo seed. Ids must not clash — the data validator checks this. */
export function mergeDatasets(base: Dataset, extra: Pick<Dataset, 'events' | 'entities' | 'sources' | 'links'> & Partial<RepoData>): Dataset {
  return {
    ...base,
    events: [...base.events, ...extra.events],
    entities: [...base.entities, ...extra.entities],
    sources: [...base.sources, ...extra.sources],
    links: [...base.links, ...extra.links],
    topics: [...base.topics, ...(extra.topics ?? [])],
    claims: [...base.claims, ...(extra.claims ?? [])],
    evidence: [...base.evidence, ...(extra.evidence ?? [])],
    groups: [...(base.groups ?? []), ...(extra.groups ?? [])],
    businesses: [...(base.businesses ?? []), ...(extra.businesses ?? [])],
  };
}
