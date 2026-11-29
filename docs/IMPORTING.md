# Importing from Wikidata

Two importers fill the river with real dates. Both open a pull request rather than changing `main`, so every import is reviewed.

| | WW2 collection | All history |
|---|---|---|
| Command | `npm run import:ww2` | `npm run import:all` |
| Picks | events linked to World War II | every kind of thing listed in `data/import/wikidata-all.json` |
| Writes to | `data/events/ww2/` (loaded by the site today) | `data/bulk/` (loaded by the site once it streams data by period — see below) |
| Runs on GitHub | monthly, `import-wikidata.yml` | by hand, `import-wikidata-all.yml` |
| Never import | `data/import/wikidata-ww2.exclude.txt` | `data/import/wikidata-all.exclude.txt` |

## How the all-history import chooses things

`data/import/wikidata-all.json` has one line per kind of thing: battles, treaties, earthquakes, universities, foundations, physicists, writers… Each line says:

- **class** (or **occupation** for people): the Wikidata id, e.g. `Q178561` = battle.
- **label**: its English name. The importer checks this first and **skips the line with a warning if the id's name doesn't match**, so a typo can't import the wrong things.
- **minSitelinks**: how many Wikipedia (and other wiki) language editions must cover an item for it to count. This is the "notability" bar, and it's also stored on each file to drive the importance score.
- **limit**: the most items of that kind, most-covered first.
- **field** (and **kind** for organisations): where it sits on the river.

An item that fits several lines is filed under the first. Every Wikidata item lives in exactly one place (curated events, bulk events, organisations or people), so ids never clash.

Dates: events use "point in time" or "start time" (whichever is more precise), else "inception"; "end time" is the end, or "dissolved" for states, empires and dynasties (so they show as spans). A line with `"property"` instead of `"class"` (e.g. P575, time of discovery or invention) picks every item with that date and uses it. People sit at birth and end at death; organisations at founding and end when dissolved. Deprecated values are ignored, preferred ones win, and "earliest/latest date" qualifiers widen the glowing span. Anything before `minYear` (3500 BCE) is skipped for now: the river doesn't reach deep time yet.

**Calendars.** Wikidata stores many older dates in the Julian calendar. Following Wikipedia's convention, dates before the Gregorian reform (15 October 1582) stay as written (the Battle of Hastings is 14 October 1066), and Julian dates after it are converted to the modern calendar, so later dates all line up (Jacob Bernoulli: 27 December 1654 Julian → 6 January 1655).

### Centuries and millennia

Wikidata counts centuries the strict way: any year from 1801 to 1900 at century precision means the 19th century (1801–1900), and "19th century" itself is stored as 1900 (Wikidata Help:Dates). The importers read it that way. Before November 2026 they read 1900 as 1900–1999, which put those dates a century late. Re-importing fixes any files made before then. Decades are plain ("1940s" is stored as 1940).

### Links that run backwards

Wikidata's "has effect", "has cause", "follows" and "followed by" become `caused` / `led_to` links. They're sometimes the wrong way round on Wikidata, for example "follows" and "followed by" swapped along a series of elections. Both importers check each link against the events' dates. A link whose cause is dated after its effect is kept with a `"review"` note, not dropped or flipped. See CONTRIBUTING.md → Linking events.

## Running it

On GitHub: **Actions → "Import all history from Wikidata" → Run workflow**, choose what (all / events / organisations / people) and a scale (start with `0.1` for a trial). It takes about 20–40 minutes for the full config and opens a pull request into `data/bulk/`.

Locally: `npm run import:all -- --scale 0.1 --dry-run` shows what would happen without writing anything.

Things to know:
- **Bias.** "Covered by many Wikipedias" favours what Wikipedia editors write about, which leans towards Europe, North America and recent history. Lower `minSitelinks` for under-covered kinds of thing rather than raising everything.
- **Wikidata is a source like any other.** Each date's source is its Wikidata item (shown as a reference work with an Explain breakdown), and dates can be disputed with evidence like any claim.
- **Hand corrections stick.** Set `"manualEdits": true` in a file's provenance and the importer won't overwrite it.

## How `data/bulk/` gets onto the river

Building tens of thousands of items into the page would make it far too heavy for phones, so `data/bulk/` is **streamed**:

1. `scripts/build-tiles.mjs` (runs automatically before `npm run dev` and `npm run build`) splits it into tiles in `public/tiles/` (generated, not committed):
   - **tier 0**: the 1,500 most-covered events and 500 most-covered people/organisations of all history, in one file that always loads (the river's skeleton);
   - **tier 1**: the next 15,000, in date-ordered tiles of about 500, loaded when the view spans **300 years or less**;
   - **tier 2**: everything else, loaded when the view spans **40 years or less**;
   - `search.json`: every item's title, fetched the first time search opens.
2. The site (`src/lib/useBulkData.ts`, logic in `src/lib/bulk.ts`) works out which years are on screen, fetches the tiles for them once the view settles, keeps recently used tiles in a small cache, and never has more than 16 active at once.
3. On screen, at most 60 bubbles (150 on desktop) and 30 labels (50) are drawn at once, the most important first; the rest are faint dots until you zoom in. Only the 25 most-covered imported people/organisations in view (60 when expanded) get a full diamond; the rest are faint markers (hover or click on desktop; on phones, find them through search).
4. Searching finds every item, loaded or not. Picking one that isn't loaded fetches its tile first, then flies there.

Tested with 60,000 generated items on a phone-sized screen: the page stayed responsive, expanding fetched only that period's tiles, and a search result from 642 AD loaded and opened.

## Researched bundles

Researched bundles (made with `docs/research-prompt.md` in another chat) are saved in `research/bundles/` as JSON, then turned into data files:

```
npm run import:research -- --dry-run research/bundles/bundle-1-expulsions.v2.json research/bundles/bundle-1c-city-expulsions-ajk-2017.json
npm run import:research -- research/bundles/…        # writes the files
npm run validate:data
npm run check:sources -- --changed origin/main        # checks every new or changed source link exists
```

What each part of a bundle becomes:

| Bundle part | Data files |
| --- | --- |
| `sources` | `data/sources/<id>.json` (authors, publisher, funders, DOI/ISBN, notes) |
| `events` | `data/events/research/<bundle>/<id>.json` with `provenance.importedFrom: "research"`, `place`, `dateNote`, `tags`, typed links |
| `topics` (claims, claimants, evidence) | `data/topics/<id>.json`; each claimant becomes an undated entity so its funding and sources can be shown |
| `groups` | `data/groups/<id>.json`; searching for a group offers "🌊 <group>" to open it as its own river |

Bundles that aren't clean JSON are repaired automatically and the repairs are listed. This covers citation links pasted into the JSON, look-alike characters in links, and a .md file with ```json blocks. Save the repaired copy in `research/bundles/`.

A **revised bundle** (v2) is merged with the earlier version first, so nothing checked before is lost:

```
npm run merge:bundle -- research/bundles/old.json research/bundles/new.json research/bundles/merged.json
npm run import:research -- research/bundles/merged.json
```

The newer version is the base. Items it dropped come back; sources it lists without a URL keep the earlier record; events keep both versions' sources (and the earlier date if the newer one is only vaguer); claims keep both versions' evidence. Sources are never dropped for their stance.

Rules:
- Every source must be opened and checked before merging. CI runs `check:sources` on the sources a pull request changes: a 404 or unknown host fails; 401/403/429 only warns (some sites block robots), so check those by hand.
- Advocacy organisations appear as claimants, never as the only evidence for a contested fact (see rule 2a in `docs/research-prompt.md`).
- The same event recorded twice (a researched entry and a dataset row) is paired in `research/same-events.json`: both files stay, the duplicate gets `sameAs`, and only the kept event is shown and counted. The validator stops groups, topics and links from pointing at a duplicate.
- CI also runs `check:qids`: every Wikidata Q-id a researched event names must exist, and its name should look like the event (a mismatch is flagged to check by hand). A wrong Q-id would hide an unrelated Wikidata event.
- If a researched event is also a Wikidata item already imported, give it the Q-id (`wikidata` in the bundle → `provenance.qid`). The tile builder then leaves the Wikidata copy out and points links at the researched event, and re-imports won't bring it back.
- A topic with no `eventIds` is left out (the importer lists it) until it has an event or group to sit on.
- Re-running the importer replaces the files it wrote before; hand edits need `provenance.manualEdits: true`.
