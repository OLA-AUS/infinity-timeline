// The shapes of every piece of data in the app. If you are new, start here.
// The prose version of this file is docs/DATA_MODEL.md — keep the two in sync.

/**
 * A moment in time as a decimal year. Negative numbers are BCE.
 * Example: 1939.67 is roughly 1 September 1939 (two-thirds of the way through 1939).
 * We use plain numbers so time maths (distances, sorting, scaling) stays simple.
 */
export type Year = number;

/** How finely a date is actually known. "day" = we know the exact day; "century" = only the century. */
export type DatePrecision = 'day' | 'month' | 'year' | 'decade' | 'century' | 'millennium';

/**
 * How a date was worked out. Shown to readers so they can judge it themselves.
 * Add new methods here (and a description in src/lib/dates.ts) rather than overloading old ones.
 */
export type DateMethod =
  | 'documented' // written down at the time (a dated letter, treaty, newspaper)
  | 'contemporary_accounts' // eyewitness accounts that roughly agree
  | 'archaeological' // dated from digs, layers or artefacts
  | 'radiocarbon' // carbon-14 or another lab dating technique
  | 'scholarly_estimate' // historians' best estimate from indirect clues
  | 'wikidata' // copied from Wikidata by an importer — check it against a primary source
  | 'community'; // proposed by an editor here, still to be backed by a source

/**
 * A date that admits how sure we are.
 * - `best` is the single most likely moment — it is where the event sits on the river.
 * - `earliest`/`latest` bound the honest range. When they are far apart the river draws a glowing span.
 * - `sources` are Source ids that back this date up. Empty means "nobody has cited this yet".
 * Rule: earliest <= best <= latest. The data validator (scripts/validate-data.mjs) checks this.
 */
export interface FuzzyDate {
  earliest: Year;
  latest: Year;
  best: Year;
  precision: DatePrecision;
  method: DateMethod;
  sources: string[];
}

/** The parallel strands ("lanes") of the river. Each event and entity lives in one lane. */
export type Field =
  | 'politics'
  | 'conflict' // wars, battles, sieges, massacres, armed operations
  | 'science'
  | 'medicine'
  | 'economics'
  | 'technology'
  | 'culture'
  | 'sports' // tournaments, games, records, athletes
  | 'viral' // viral moments: memes, viral videos and posts
  | 'business'; // verified businesses' founding dates, listed by the businesses themselves (src/lib/business.ts)

/** Every lane, in the standard order. Sports, viral moments and business start hidden (src/lib/riverLines.ts). */
export const FIELDS: Field[] = ['politics', 'conflict', 'science', 'medicine', 'economics', 'technology', 'culture', 'sports', 'viral', 'business'];

export type EntityKind = 'person' | 'institution' | 'company' | 'government' | 'funder' | 'publication';

/** Anyone or anything that can make a claim, write a source, or fund someone. */
export interface Entity {
  id: string;
  name: string;
  kind: EntityKind;
  field: Field;
  founded: FuzzyDate; // born / founded — its position on the river
  ended?: FuzzyDate; // died / dissolved, if it has
  description: string;
  /** Where an imported record came from (same shape as an event's). */
  provenance?: TimelineEvent['provenance'];
  demo?: boolean; // true = fictional placeholder; the UI says so
  /** No date of its own (e.g. a claimant known only by name): never drawn on the river. */
  undated?: boolean;
  /** Set only for people in a personal space (src/lib/personal.ts). Never in data/ files. */
  space?: SpaceTag;
}

/**
 * Marks something that comes from one of the user's personal spaces (Family, Friends, Work…).
 * Personal data lives only in this browser (IndexedDB) and is merged in at run time; it never
 * reaches the site build or a server. See docs/PERSONAL_SPACES.md.
 */
export interface SpaceTag {
  id: string; // the space's id
  name: string; // e.g. "Family"
  color: string; // the lane's colour
  lane: number; // 0 = the first personal lane beside the main river
  /** A person with no known birth date: listed in the space, but not drawn on the river. */
  undated?: boolean;
  /** For family moments: birth, marriage, divorce, death, arrival… (sets the marker's colour). */
  familyKind?: 'birth' | 'marriage' | 'divorce' | 'death' | 'arrival' | 'other';
  /** A person's photo, kept on this device: its file key ("<space id>/<attachment id>"). */
  photo?: string;
}

export type PenaltyType = 'criminal_fraud' | 'civil_settlement' | 'regulatory_fine' | 'warning' | 'retraction';

/** A fine, settlement, warning or retraction against an entity. Lowers its trust score. */
export interface Penalty {
  id: string;
  entityId: string;
  type: PenaltyType;
  amountUSD: number;
  at: Year;
  regulator: string;
  summary: string;
  url?: string;
}

/** "Funder paid recipient." Trust flows (damped) along these edges. See docs/TRUST_MODEL.md §2. */
export interface FundingEdge {
  funderId: string;
  recipientId: string;
  share?: number; // 0..1 of recipient's funding, if known
  disclosed: boolean; // false = discovered after the fact
  from?: Year;
  to?: Year;
}

/** Where an event came from, when it was loaded from a file in data/ rather than the demo seed. */
export interface EventProvenance {
  importedFrom: 'wikidata' | 'manual' | 'research' | 'business';
  /** For researched items: the research bundle it came from (research/bundles/) and when. */
  bundle?: string;
  researchedAt?: string;
  qid?: string; // Wikidata item id, e.g. "Q8641370"
  retrievedAt?: string; // ISO date the importer ran
  wikipedia?: string; // English Wikipedia article, if any
  /** How many Wikipedia language editions cover it — one input to its importance score. */
  sitelinks?: number;
  /** Set to true when a person edits the file by hand, so the importer won't overwrite it. */
  manualEdits?: boolean;
  /** Wikidata itself listed more than one value for this date. The span covers all of them. */
  conflictingValues?: string[];
  /** Repo-relative path of the JSON file (added by the loader, not stored in the file). */
  file?: string;
}

/** Something that happened. A glowing node on the river. */
export interface TimelineEvent {
  id: string;
  title: string;
  date: FuzzyDate; // when it happened (or began)
  end?: FuzzyDate; // when it finished, for things that lasted a while (a battle, a war)
  field: Field;
  summary: string;
  topicIds: string[]; // debates hanging off this event
  provenance?: EventProvenance;
  /**
   * Links from this event to others, as written in a data file (data/events/…).
   * The loader turns these into EventLink records in Dataset.links.
   */
  links?: EventLinkSpec[];
  /** Where it happened, in words ("Ghent, Belgium"). */
  place?: string;
  /** Why the date is what it is: which source gives which date, what is unknown. */
  dateNote?: string;
  /** The same event recorded twice: kept as a record, but only the event named here is shown and counted. */
  sameAs?: string;
  /** Free tags from research, e.g. "expulsion", "geo:51.05,3.73". */
  tags?: string[];
  /**
   * On the landmark list (data/landmarks.json): one of the biggest events in history, shown on
   * the full river even before it is researched. Set when the data loads, never in a data file.
   */
  landmark?: boolean;
  /** People involved (entity ids). Events sharing a person are related — e.g. Grandad's life. */
  peopleIds?: string[];
  /** Set only for events in a personal space. They get their own lane and stay on this device. */
  space?: SpaceTag;
  /** Set only for events from a verified business's own listing (data/businesses/). */
  business?: { id: string; founding: boolean };
}

/**
 * How two events are related. Read it as "FROM <type> TO":
 *   caused       — the first event caused the second
 *   led_to       — the first came before and helped bring about the second (weaker than caused)
 *   part_of      — the first is a part of the second (a battle that is part of a campaign)
 *   response_to  — the first happened in response to the second
 */
export type LinkType = 'caused' | 'led_to' | 'part_of' | 'response_to';
export const LINK_TYPES: LinkType[] = ['caused', 'led_to', 'part_of', 'response_to'];

/** A link as written inside an event's data file: always outgoing, from that event. */
export interface EventLinkSpec {
  to: string; // the other event's id
  type: LinkType;
  note?: string;
  sources?: string[]; // Source ids (or "wikidata:Q…") backing the link
  /** Why a person needs to check this link (e.g. its dates run backwards). See scripts/lib/linkCheck.mjs. */
  review?: string;
}

/**
 * A typed link between two events — the river's "this is connected to that".
 * Links are claims in their own right: "well sourced" votes change how strong the link
 * is (src/lib/related.ts → linkStrength), "agree" votes are public opinion and never do.
 */
export interface EventLink {
  id: string;
  from: string; // event id
  to: string; // event id
  type: LinkType;
  note?: string;
  sources: string[];
  origin: 'curated' | 'wikidata' | 'community' | 'personal'; // who drew it: hand-picked, importer, an editor, or you (a personal space, only on this device)
  claimantId?: string; // entity that proposed the link, if known
  /** Needs a person to check it (e.g. "caused" but its dates run backwards): shown with a warning, strength 0. */
  review?: string;
  wellSourced: { up: number; down: number }; // moves strength
  agree: { up: number; down: number }; // public opinion — never moves strength
  demo?: boolean;
}

/**
 * A debate hanging off an event ("Did the UK win WW2?").
 * If `dateOf` is set, the debate is about *when* that event happened, and its
 * claims each propose a date (see Claim.proposedDate).
 */
export interface Topic {
  id: string;
  eventId: string;
  title: string;
  /** The question the topic asks, and neutral background (researched topics). */
  question?: string;
  summary?: string;
  claimIds: string[];
  dateOf?: string; // event id whose date this topic disputes
}

export type Stance = 'supports' | 'opposes' | 'refines';

export type ClaimStatus = 'Established' | 'Contested' | 'Fringe' | 'Disproven' | 'Later confirmed';

/** A statement someone made. Its status is *earned* from evidence — see src/lib/status.ts. */
export interface Claim {
  id: string;
  topicId: string;
  parentClaimId?: string;
  stance?: Stance; // relative to parent claim
  text: string;
  claimantId: string; // who made the claim
  steelman?: string;
  falsifiableBy?: string;
  childClaimIds: string[];
  evidenceIds: string[];
  agree: { up: number; down: number }; // public opinion — never moves status
  statusHistory?: { at: Year; status: ClaimStatus }[];
  edits?: EditEvent[];
  /** For date-dispute topics: the date this claim says the event happened. */
  proposedDate?: FuzzyDate;
}

export type SourceType =
  | 'meta_analysis'
  | 'rct'
  | 'peer_reviewed'
  | 'book'
  | 'preprint'
  | 'journalism'
  | 'op_ed'
  | 'social_post'
  | 'primary_document'
  | 'reference_work'; // encyclopedias and knowledge bases such as Wikidata

/** A paper, book, article, dataset or post that evidence points to. */
export interface Source {
  id: string;
  title: string;
  type: SourceType;
  publishedAt: Year;
  authorIds: string[];
  institutionId?: string;
  funderIds: string[];
  conflictOfInterest?: string; // set when a funder benefits from the conclusion
  retracted?: boolean;
  url?: string;
  demo?: boolean;
  /** Authors / funders by name, until they have entity files (researched sources). */
  authorNames?: string[];
  funderNames?: string[];
  publisher?: string;
  doi?: string;
  isbn?: string;
  /** Affiliation, advocacy, documented reliability disputes, "undated page"… */
  notes?: string;
}

/** Links a source to a claim: "this source supports / opposes this claim, this much". */
export interface Evidence {
  id: string;
  claimId: string;
  sourceId: string;
  direction: 'for' | 'against';
  relevance: number; // 0..1
  note: string;
  wellSourced: { up: number; down: number }; // moves status
}

/** A saved, timestamped answer from an AI model about a claim, which others can try to reproduce. */
export interface AISnapshot {
  id: string;
  claimId: string;
  provider: string;
  model: string;
  askedAt: string; // ISO timestamp
  prompts: string[];
  output: string;
  submittedBy: string;
  reproductions: { by: string; at: string; result: 'match' | 'partial' | 'differs' }[];
}

/** Public opinion over time for a topic (polls, on-site votes). Shown, never used to decide truth. */
export interface OpinionSeries {
  id: string;
  topicId: string;
  title: string;
  unit: string;
  points: { at: Year; value: number; source: string }[];
  linkedEventIds: string[];
  demo?: boolean;
}

/** One entry in the append-only edit log. Nothing is ever deleted; edits are added. */
export interface EditEvent {
  id: string;
  userId: string;
  at: string;
  summary: string;
}

/**
 * A memory told about an event (personal spaces' story mode): what was said, who told it, and when.
 * Stories are testimony, not evidence — they never change a date or a status by themselves.
 */
export interface Story {
  id: string;
  eventId: string;
  text: string;
  toldBy: string; // the teller's name as written
  toldById?: string; // their entity id, if they are a person in the space
  toldOn?: FuzzyDate; // when it was told ("Christmas 2019"), if known
  recordedAt: string; // ISO timestamp when it was typed in
}

/** Everything the app knows, in one bundle. Seed data and repo data files are merged into this. */
export interface Dataset {
  entities: Entity[];
  penalties: Penalty[];
  funding: FundingEdge[];
  events: TimelineEvent[];
  topics: Topic[];
  claims: Claim[];
  sources: Source[];
  evidence: Evidence[];
  aiSnapshots: AISnapshot[];
  opinions: OpinionSeries[];
  links: EventLink[];
  /** Personal stories (only from personal spaces on this device). */
  stories?: Story[];
  /** Sets of events to open as their own river ("Expulsions of Jewish communities"). */
  groups?: EventGroup[];
  /** Verified businesses that list themselves (data/businesses/, src/lib/business.ts). */
  businesses?: Business[];
}

/** What sort of organisation a listing is. Charities and not-for-profits get links free. */
export type BusinessKind = 'business' | 'not_for_profit' | 'charity';

/** A link a business adds: a licence, register entry, award, or (paid) its own pages. */
export interface BusinessLink {
  label: string;
  url: string;
}

/** One of the up-to-five ideas on an event's mind map in a business's own river (paid). */
export interface BusinessIdea {
  title: string;
  text: string;
  link?: string;
}

/** An event a business adds to its own river. Only shown inside that river, never on the main one. */
export interface BusinessEvent {
  id: string;
  title: string;
  date: FuzzyDate;
  summary: string;
  link?: string; // shown while links are active (paid, or free for charities)
  ideas?: BusinessIdea[]; // its mind map, shown while links are active
}

/**
 * A verified business, charity or not-for-profit that lists itself (data/businesses/<id>.json).
 * Its founding date goes on the main river's business line; everything else is its own river,
 * run by the business: its own story, not the sourced public record.
 */
export interface Business {
  id: string;
  name: string;
  kind: BusinessKind;
  country: string; // ISO code, e.g. "AU"
  /** The government register entry that proves it exists (ABN, ACN, NZBN, Companies House…). */
  registry: { type: string; number: string; name: string; checkedAt: string };
  /** For charities: the charity regulator's page (ACNC in Australia). */
  charityRegister?: string;
  /** The website domain the business proved it controls. */
  domain: string;
  verification: { method: 'file' | 'dns'; code: string; checkedAt: string };
  founded: FuzzyDate;
  place?: string;
  status: { state: 'operating' | 'closed' | 'unknown'; checkedAt: string; closed?: FuzzyDate };
  /** The founding mind map's bubbles. */
  map: { story: string; what: string; credentials: BusinessLink[]; reviews: BusinessLink[] };
  /** Paid links run until this date (YYYY-MM-DD); charities and not-for-profits have free: true. */
  plan?: { linksUntil?: string; free?: boolean };
  website?: string; // the link on the founding event (while links are active)
  events: BusinessEvent[];
  submittedAt: string;
  issue?: number; // the GitHub issue it came from
  demo?: boolean; // a made-up example (seed only)
}

/** A named set of events (data/groups/), found by search and opened as their own river. */
export interface EventGroup {
  id: string;
  title: string;
  description: string;
  eventIds: string[];
}
