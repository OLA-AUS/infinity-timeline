# CLAUDE.md — context for continuing this build

## What this is
A 3D community-edited timeline of human history. Every claim shows who made it, the source, the author, their institution and who funded them, with an explainable trust score. Read `docs/VISION.md` and `docs/TRUST_MODEL.md` first.

## Non-negotiables
- 3D is core (React Three Fiber). Mobile gets its own 3D "dive" interaction, not a flat fallback.
- Transparency: every score must have an "Explain" breakdown. No hidden weights.
- "Well sourced" votes move claim status; "agree" votes are public opinion and never move status.
- Nothing is deleted; everything is versioned.
- Funding is context, not proof — always show evidence next to funding.
- Seed data must be clearly marked as demo until replaced with real cited data. Never invent real-world citations, fines or poll numbers.

- Dates are `FuzzyDate` {earliest, latest, best, precision, method, sources}. Disputed dates go through claims + evidence (`Topic.dateOf`, `Claim.proposedDate`), never votes.
- Event links (`Dataset.links`: caused / led_to / part_of / response_to) are votable like claims: "well sourced" moves link strength, "agree" never does. Every strength has an Explain breakdown.
- Real data lives in `data/` as one JSON file per item and changes only via pull requests. Real data must not reference demo seed entities. Imported files edited by hand get `provenance.manualEdits: true`.
- Code style and comment conventions: `CONTRIBUTING.md` (plain-English comments, pure logic in `src/lib` with tests).
- Personal spaces (`docs/PERSONAL_SPACES.md`) stay on the device: IndexedDB only, no network code, no personal ids (`p:…`) in `data/` or the build. They reuse FuzzyDate, date disputes, typed links and topic rivers rather than parallel systems. Living people and minors are private by default.

## Layout
- `src/types.ts` — data model types
- `src/data/seed.ts` — demo data; `src/data/repoData.ts` — loads `data/**.json` at build time
- `src/lib/trust.ts` — trust scoring + funding propagation; `src/lib/status.ts` — claim status
- `src/lib/dates.ts` — FuzzyDate helpers/formatting; `src/lib/dateDispute.ts` — resolve disputed dates
- `src/lib/forceLayout.ts` — claim map layout (labels off lines); `src/lib/usePanZoom.ts` — drag/pinch/wheel
- `src/lib/timeScale.ts` — scale levels (full · period · years · months · weeks · days), windows, linear-inside/squeezed-outside scale, blended scales for animation; `src/lib/viewStack.ts` — breadcrumb of expanded periods + anchoring rules (scale bar, cluster expansion, Continue, Collapse); `src/lib/cameraAnchor.ts` — camera pose + transition maths (no jumps, lands exactly on the anchor); `src/lib/importance.ts` — event importance + LOD thresholds; `src/lib/cluster.ts` — label planning, overlap stacks, direct overlaps for a click, clockwise fan-ring positions (no merging on the main river); `src/lib/search.ts`; `src/lib/trending.ts` — "what's hot" lists for the search panel (busiest debates, contested claims, disputed dates; by votes, not views, until there's a backend); `src/lib/related.ts` — link strength, relatedness graph (links, shared entities, shared people), topic rivers + branch points; `src/lib/personal.ts` — personal spaces (model, versioned edits, `withSpaces` → river data, votes, export/import checks; family event kinds incl. divorce, `parentIds`); `src/lib/lifelines.ts` — family lifelines (thread order, partners join/part, children branch at birth, surname colours); `src/lib/laneLayout.ts` — where every lane sits, normal or focused on one space (focused space full width, world + other spaces collapsed to single lines on their side); `src/lib/personalStore.ts` + `usePersonalSpaces.ts` — IndexedDB (stores `spaces` + `files`); `src/lib/attachments.ts` — photos/files in spaces (kinds, per person/event lists, person photo, .zip backup pack/unpack via fflate) + `attachmentFiles.ts` (store picked files, read/restore for backups), `images.ts` (thumbnails), `useFileUrl.ts` (object URLs); `src/lib/dateInput.ts` — typed dates ("around 1920"); `src/lib/gedcom.ts` — family-tree import; `src/lib/bulk.ts` — which tiles cover the view (tier 0 always, tier 1 ≤ 300 years, tier 2 ≤ 40 years, ≤ 16 active), tiles → river data, search over every item; `src/lib/useBulkData.ts` — fetches/caches tiles, lazy search list, `ensureTile` for search picks
- `src/components/River.tsx` — 3D timeline (individual bubbles, hover magnifier, date-sorted fan-out ring with dimmed scene + "Expand these N events" button, end caps with Continue/Collapse, faded outside the window, animated anchored level changes, LOD planner, faint dots, ≥44px hit areas, personal-space lanes on the right bank with floating names; on phones a fanned-out cluster is `FanSheet` — a curved list that scrolls (rows swing out along an arc from a hub on the left edge) with the yellow "Expand these N events" box in the middle, centred on open — and the river is locked while any fan is open); `RiverSpans.tsx` — uncertainty spans + `place()`; `HitArea.tsx`; `TimeNav.tsx` — ScaleBar (Full river · Period · Years · Months · Weeks · Days), Breadcrumb (Full river › May 1939 – Jun 1943 › …) + overview bar. The view stack lives in App.tsx; River animates each change it's given.
- Camera during expand/collapse is applied in a layout effect in the same React update that moves the meshes (see `pending` in River.tsx) — moving it in useFrame first causes one-frame jitter. `SearchBar.tsx` — the search dock along the bottom (closed = one bar; open = hot lists + help before typing, results + field filters once you type; "/" opens it); `ClaimMap.tsx` — mind map; `DateExplain.tsx`; `SourcePanel.tsx` — provenance; `OpinionChart.tsx`; `AISnapshots.tsx`; `SpacesPanel.tsx` — My rivers drawer (opens at a space + Add form via `start`; quick ＋ Event / ＋ Person / ＋ Source; a new space opens straight away); `ResourcesHub.tsx` — a space's Photos & files hub (upload, describe, tag people/events, set a person's photo, viewer; also in the event side panel), `PersonAvatar`; `SuggestEvent.tsx` + `src/lib/suggest.ts` — "Suggest a world event": builds the event + source files and opens a prefilled GitHub issue for a maintainer to turn into a PR (no network code; world data still only changes by PR); `PersonalEventPanel.tsx` — stories, world links, date proposals for a personal event (in the claim map side panel)
- Topic rivers: `TopicRiver.tsx` (3D, shown instead of the main river while a claim map is open), `TopicStrip.tsx` (glide strip + relevance slider), `EventLinks.tsx` (link list + votes). State (anchor, topicPos, trail) lives in App.tsx.
- Screen budget: at most 60 bubbles / 30 labels on phones (150 / 50 desktop), most important first; imported people/orgs beyond the top few in view are an instanced `EntityDots` mesh. Never draw one React component per bulk item.
- Every 3D position goes through the current `TimeScale` (`place()` in RiverSpans.tsx) — never call `yearToS` directly in the scene. Sideways positions come from the lane layout (`useLaneX()` / `props.lanes.xOf` in River.tsx), never `laneX` directly, so the focus view works everywhere.
- `scripts/` — `import-wikidata-ww2.mjs` (+ `lib/wikidata.mjs`), `import-wikidata-all.mjs` (+ `lib/wikidataBulk.mjs`; config `data/import/wikidata-all.json`; writes `data/bulk/`), `build-tiles.mjs` (+ `lib/tiles.mjs`: data/bulk → `public/tiles/` tiers + time tiles + search list; runs before dev/build; generated, not committed), `validate-data.mjs` (+ `lib/validate.mjs`), `make-date.mjs`
- `.github/workflows/` — `ci.yml` (PRs), `import-wikidata.yml` (monthly re-import PR), `import-wikidata-all.yml` (manual all-history import PR), `deploy.yml` (optional GitHub Pages, manual only)
- Hosting: Render static site built from `main` (`npm ci && npm run build`, publish `dist`). Keep `base` at `/` for Render.

## Screen layout (keep the river's room)
- Main river: header = brand + big date on one line, slim see-through ScaleBar, Breadcrumb only when expanded. Bottom = one-line legend (swipes sideways on phones), OverviewBar (tap or drag), then [＋ Mine / ＋ Add] [search dock]. The search panel's empty state starts with the two Contribute buttons (add to my rivers · suggest a world event); a focused space adds "＋ Add to <space>" and "📎 <space> resources" chips to the legend. Desktop also keeps the fine scrubber. New controls should go in the search panel or a sheet, not on the river.
- Claim map on phones: opens zoomed out to fit every bubble; details live in a bottom sheet that starts tucked away and slides up over the strip when a bubble (or the centre) is tapped.

## Commands
`npm run dev` · `npm test` · `npm run build` · `npm run check` (validate + test + build) · `npm run validate:data` · `npm run import:ww2` · `npm run import:all -- --scale 0.1 --dry-run` · `npm run date -- 1944-06-06`
On Windows Git Bash, set `MSYS_NO_PATHCONV=1` when passing `BASE_PATH=/repo/` to a build, or the path gets mangled.

## Next tasks (Phase 1)
1. Add backend (Postgres + append-only edit log) and API.
2. Voting with separate agree / well-sourced signals.
3. Edit history UI and "view as of date".
4. OpenAlex importer (Wikidata WW2 importer done); topics/claims as data files so date disputes can be opened by PR.
5. Streaming of the bulk import is done (see `docs/IMPORTING.md`). Possible next steps: deep time before 3500 BCE; links from people/organisations to events and funding (P1027/P8324 etc.).
