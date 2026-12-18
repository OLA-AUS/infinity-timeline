# Roadmap

Status marks (updated 5 Dec 2026): ✅ implemented · 🟡 partly · ⬜ not yet. Nothing has been removed from the original plan; items carry their status instead. The owner's own list of wants, with the same marks, is at the end ("Asked for by the owner").

## Phase 0 — Prototype (this repo) ✅
- 3D river with field lanes and events; mobile "dive" mode
- Claim map (event → topics → claims → evidence / counter-claims)
- Source panel: authors, institution, funders, penalties, trust breakdown
- "Jump on timeline" to any entity's founding
- Trust scoring + earned status labels (tested)
- Opinion-over-time chart with correlated events
- AI snapshot viewer
- Demo seed data only

## Phase 0.5 — Open data workflow ✅
- Uncertain dates (`FuzzyDate`) with glowing spans on the river; dates disputable like claims
- Claim map: force layout (labels never on lines), drag / pinch / scroll zoom, large mobile sizing
- Real data as JSON files in `data/`, edited through pull requests, validated in CI
- Wikidata importer: 250 WW2 events; monthly re-import opens a pull request
- Static site on Render, built from `main` (GitHub Pages available as a manual alternative)
- CONTRIBUTING.md, issue templates (bug, idea, data correction, date dispute), PR template

## Phase 1 — Real data, one field 🟡
- 🟡 Pick a launch field (suggestion: WW2 & its aftermath, or history of medicine) — no single field chosen; instead researched bundles cover many contested topics (COVID, Epstein, Great Replacement, grooming gangs, Gaza, US–Israel/AIPAC, online commentators, Pizzagate…)
- ⬜ Backend: Postgres + append-only edit log + REST/GraphQL API. Personal-space needs to design in from the start: encrypted sync relay and blob store for family rivers, invite links and roles, read-only sharing of family records ([PERSONAL_SPACES.md](PERSONAL_SPACES.md#sharing-family-records-read-only))
- ⬜ Auth (pseudonymous accounts), voting (agree vs well-sourced), edit history UI — voting works only as a local demo
- 🟡 Importers: ✅ Wikidata (WW2, then all of history as streamed tiles), ✅ researched bundles (`npm run import:research`), ⬜ OpenAlex (papers, authors, funders), ⬜ public enforcement records (penalties)
- ⬜ **Business setup for the working version (owner's to-do, do these when the backend is built):**
  - **Stripe payment link** for the A$10-a-year business subscription: create a Stripe Payment Link (or Stripe Checkout once there's a backend) and put its URL in `SUB_URL` in `src/lib/business.ts`. Until then the site says "payments open soon". With a backend, a Stripe webhook should set `plan.linksUntil` to a year from payment automatically (today a maintainer sets it by PR), and the 6-months-free start for new businesses can be applied at the same time.
  - **ABR_GUID** (Australian Business Register web-services key, free from https://abr.business.gov.au/Tools/WebServices): add it as a GitHub repository secret named `ABR_GUID` (Settings → Secrets and variables → Actions). CI's `npm run check:businesses` then checks each Australian listing's ABN/ACN is active under that name. With a backend, use the same key server-side to check ABNs when a business signs up, plus the email checks.
- ✅ ~500 hand-checked entities and claims — far more: thousands of researched events, ~150 topics and their claims, ~2,000 checked sources

## Personal spaces
- ✅ Version 1: Family / Friends / Work / custom spaces stored only on the device (IndexedDB). Each is a lane beside the river that clusters, expands and links to world history; fuzzy dates; date disputes decided by evidence; story mode; mind maps and life rivers; GEDCOM import; file export / import
- ✅ Since then: presets (Family tree · Diary · Friends · Life story · Time capsule · Memorial · Travel · House/place · Club · Research · Work · your own), family lifelines (partners join, children branch, divorce, surname colours), photos & files hub with .zip backups, sealed time-capsule letters, "open to the public N years after writing" (recorded only), "My rivers" line with a focus view
- ✅ Family tools (Dec 2026): a family book (PDF) → AI chat → import helper (now "Import a document", below); suggested links to the public river; the world in each person's lifetime; tree checks and a research to-do list; shared ships, units, schools and places; one-tap record searches (Trove, FamilySearch, AWM, NAA, AIF Project, CWGC…); AI research by copy-prompt with findings reviewed one by one as proposals, never overwrites, per person or for the whole tree's missing births and deaths at once (🔎, in parts of 30); "suggest as a world event" with living people removed; insights, on this day, journeys and interview questions — see [PERSONAL_SPACES.md](PERSONAL_SPACES.md#family-tools)
- 🟡 **Import a family document** ([spec](specs/pdf-family-import.md), Dec 2026): Phase 0 ✅ (scorer `npm run score:family`; the real answer key stays off this public repo and its test runs locally); Phase 1 ✅ (copy the versioned prompt + JSON schema, upload the chat's reply in parts or a GEDCOM, summary, review list with one-tap fixes, bulk actions and undo, commit now and check later with badges, living rule with by-hand override, re-import warning, import log); page snippets on issue cards and a branch filter ⬜; photos cropped by the chat into Photos & files ✅ (the With photos option, below); Phase 2 built-in reading ⬜ (owner chose to stay with bring-your-own-AI, 7 Dec 2026); Phase 3 joining onto an existing tree ✅ (Dec 2026: matches people with reasons, asks about likely ones, dates that differ become proposals, re-joining adds nobody twice)
- 🟡 **Trees with their photos** ([spec](specs/gedcom-photos-import.md), Dec 2026): a zip or a GEDCOM plus images ✅ (photos linked by `OBJE` stored once on everyone they name, `FAM` photos on both partners, captions and pages kept); photos the tree lists with no image kept as placeholders that fill in later ✅; matching a pile of photos by file name (several people, birth years, nicknames and married names, one letter off as a suggestion, never auto-attached to the living) ✅; photo cards in the review with "Someone else / several people" and "Accept all name matches" ✅; With photos / Without photos prompt options and "I'll add photos myself" ✅; checked on a real family's zip (262 people, 72 photos, 194 links, all on the right people; kept off this repo) ✅; HEIC converted on the device ✅ (original kept, JPEG copy via heic2any, loaded only when needed); progress for big zips 🟡 (message, count and Cancel, no percentage bar)
- 🟡 **Family research helpers** ([spec and build plan](specs/family-research-helpers.md), asked for 18 Dec 2026): look up Trove, Papers Past and WikiTree from a person's Find tab with the user's own free keys (Get a free key buttons, keys kept on the device), keep results as sources, leads or river events ✅; with the backend ⬜ a search proxy with the app's own keys, background hints, WikiTree date comparisons, shared family branches; FamilySearch partner access ⬜; interview mode with voice and next-best-step research ⬜
- ✅ **Family records** (Dec 2026): each imported file is kept as a family record (stored copy in Photos & files, a "Family record" source every imported fact cites) and listed with research, stories, sources and files in 🗂 Family records and on each person's page
- ⬜ **Sharing family records read-only with family members** (asked for 7 Dec 2026): needs accounts, end-to-end encrypted sync with Viewer/Contributor roles, "added by" on each record, a records-only share, encrypted file storage (paid: owner to decide), and a living-people check before the first share — full list in [PERSONAL_SPACES.md](PERSONAL_SPACES.md#sharing-family-records-read-only)
- ⬜ Family tools that need the backend: AI research run from the site (not copy-paste), a migration map of journeys (needs place lookup), and privacy-safe cousin matching across trees (shared ancestors, both sides opt in)
- ⬜ Next: end-to-end encrypted sync, river chat and private messages ([spec](specs/river-chat.md)), invite links with viewer / contributor / editor roles, revocation, consent rules for publishing (living people hidden unless they approve; minors always private), paid encrypted media storage — see [PERSONAL_SPACES.md](PERSONAL_SPACES.md)

## Phase 2 — Community 🟡
- ⬜ Open editing with versioning and "view as of date" — editing is by pull request (and "Suggest a world event" / "List your business", which open GitHub issues)
- ⬜ Reputation per field, brigading detection, vote cluster visualisation
- ⬜ Public moderation log and appeals
- ✅ Topic rivers: typed, votable event links (+ Wikidata relations), relevance slider, branch points, trail breadcrumb
- 🟡 Shareable rabbit-hole trails (the trail exists; next: a shareable URL for it)
- 🟡 AI snapshot submission + reproduction workflow — the viewer exists with demo data; no submission workflow

## Phase 3 — Time & opinion ⬜
- ⬜ Status snapshots → automatic "swing" graphs per claim (the opinion chart exists with demo data)
- 🟡 External poll imports with methodology — polls are imported by hand inside research bundles (field dates, n and wording kept), no automatic importer
- ⬜ Correlation tooling (lagged correlation between opinion series and events) with explicit "correlation ≠ causation" framing and causal-claim templates

## Phase 4 — Scale
- ✅ Scale bar (Full river · Period · Years · Months · Weeks · Days) with anchored, animated level changes; overlapping bubbles fan out by date and expand into nested periods with a breadcrumb, end caps and Continue; hover magnifier; importance-based level of detail; search
- 🟡 Level-of-detail *streaming* (load data per expanded period) and cosmic-time zoom — ✅ streaming done (bulk import split into tiles, fetched per view, neighbours prefetched when idle); ⬜ cosmic/deep time before 3500 BCE
- 🟡 More fields, translations — ✅ conflict, sports, viral moments and business lines added, each person choosing their lines (5 on phones, 7 on bigger screens); ⬜ translations
- 🟡 Public data dumps, API for researchers — the data is public JSON in the repo; ⬜ no API
- ⬜ Governance votes on model weights

## Also built (not in the original phases) ✅
- Search with "Show all N on their own river", "what's hot" lists, river lines chosen per device with "shown for now" chips
- Fanned-out clusters: "Expand these N events" (just those events on their own river) and "Expand everything in this period"
- Topic rivers, typed event links with votes and Explain breakdowns, date-reversal review notes
- Wikipedia intros for imported items (credited), "Suggest a world event" (opens a reviewed GitHub issue)
- Business rivers (docs/BUSINESSES.md): verified businesses' founding on a Business line, a 5-bubble founding map, their own river labelled as run by the business, paid links (charities free), "This business is mine" reports
- Speed: per-tile caching, lazy relatedness graph, idle prefetch

## Asked for by the owner (from the project notes), with status
- ✅ The biggest historical events (e.g. WW2) visible on the river even before they're researched, even with only a Wikipedia link — the landmark list (`data/landmarks.json`, 38 events) and `data/events/landmarks/` (Dec 2026)
- 🟡 **Filling the tree from inside the app** (asked 18 Dec 2026): record look-ups on a person (Trove, Papers Past, WikiTree) with key helper buttons ✅; the rest planned in phases (backend search proxy and hints, FamilySearch, interview mode, shared branches) — [plan](specs/family-research-helpers.md)
- ⬜ Rename the site to "EverRiver: An Infinity Timeline" (header and tab still say "Infinity Timeline — prototype")
- 🟡 **River chat and private messages** for shared rivers (asked for 18 Dec 2026): one chat per river, private one-to-one and group conversations within it, end-to-end encrypted, messages pinned to events and people, a guardian in any private chat with someone under 18 — model and encryption ✅ (`src/lib/chat.ts`), screens ⬜, relay, accounts and invites ⬜ (backend; hosting and push-notification keys are the owner's call) — [spec](specs/river-chat.md)
- 🟡 A human discussion and event board that records everything, including controversial and suppressed topics — recording ✅ (researched bundles), discussion and comments ⬜ (needs the backend)
- 🟡 Accounts; a never-deleted public river; private encrypted family/diary rivers shared by explicit permission with owner-set write access; family groups run by member moderators (2+ to approve invites, a majority for deletions) — never-delete ✅ (PRs + git history), private rivers ✅ on the device only, accounts/encryption/sharing/moderators ⬜
- ⬜ Accounts with no personal information but real-person (anti-bot) checks
- ⬜ Legally hidden items shown with a written notice (which law, where, why) plus links to related events and discussion
- 🟡 Images, videos, files, YouTube and journal links in both the main and private rivers — files and photos ✅ in private rivers, source links ✅ on the main river, media and YouTube on the main river ⬜
- 🟡 Backups so nobody loses everything — private-river .zip backup/restore ✅, monthly backup prompts ⬜, admin snapshot of the public river ⬜ (the repo itself is a full copy), blockchain anchoring ⬜
- ⬜ Per-country visibility (what's legal where), not one country's law for everyone
- 🟡 Family trees linked across married-in families, name changes, privacy-safe discovery, scoped access requests, records opening for the dead, a copyable AI research prompt whose output can be uploaded to a person — on-device trees with GEDCOM and lifelines ✅, the AI research prompt with its reply reviewed into a person ✅ (Dec 2026), cross-tree linking/discovery/access ⬜ (backend)
- 🟡 "Rivers in rivers": a family river shown one person at a time, locked to their years, with partners alongside and children branching off to dive into, a breadcrumb back up and "Whole family from here" (8 Dec 2026) — ✅ person rivers, dive in/out, whole family from any point, estimated births for undated people, search opens a person's river; ⬜ a person's river for both sides at once (both parents' families), and editing an estimated date straight from the river
- ✅ Easier family rivers (8 Dec 2026): partners dashed from their birth to the wedding, a marker for couples with no wedding recorded, birth dots for estimated births, children in columns of their own with unlabelled birth dots, a scale bar about the person (Whole life · Years · Months), and **🧬 Family history**: every known ancestor flowing into a person as one river, brothers and sisters shown lightly
- ✅ Family river review fixes (9 Dec 2026): name tags tied to their threads by colour, ⟲ back to the earliest ancestor, family history starting at the earliest ancestor and following the line down, the river's name in the header, and a person's page as a mind map (add or suggest a birth date, "this is me", questions in folding boxes). Questions asked by other family members wait for shared trees (backend)
- ✅ A copyable prompt to resolve as many unknown births and deaths in a tree as possible (8 Dec 2026): 🔎 Find missing births and deaths, for everyone who has died without them, in parts of 30, with the reply reviewed per person (accepted dates replace the river's estimates); living people stay out of it
- 🟡 A family tree coming in with its photos (a zip, or a GEDCOM plus images), photos matched to people by file name, and a with-photos / without-photos AI prompt (7 Dec 2026) — all ✅ except a percentage bar for big zips 🟡 ([spec](specs/gedcom-photos-import.md))
- ✅ Family rivers that scan what's entered and link out to public events (a war, a battle, a ship, a school, a club), tools to make a tree richer, and AI help to research and verify family facts (Dec 2026, "Family tools" in PERSONAL_SPACES.md); cross-tree cousin matching ⬜ (backend)
- 🟡 Import PDF books and research articles and pull the dates out — family history books ✅ via "Import a document" (an AI chat reads the PDF and returns a JSON bundle with page references and issues, checked and reviewed before it joins the tree; [spec](specs/pdf-family-import.md)); reading built into the site ⬜ (owner chose to stay with bring-your-own-AI for now); research articles for the public river ⬜
- 🟡 Organisation rivers (schools, clubs) side by side with family groups — on-device presets ✅, public business rivers ✅, shared member-run organisation rivers ⬜
- 🟡 Business sub: A$10/yr links, new businesses free for 6 months, email checks — links and limits ✅, payment link ⬜, 6-months-free ⬜, email checks ⬜ (backend), automatic ABN lookups ⬜ until the ABR_GUID secret is added
