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

Dates: events use "point in time" or "start time" (whichever is more precise), else "inception"; "end time" is the end. People sit at birth and end at death; organisations at founding and end when dissolved. Deprecated values are ignored, preferred ones win, and "earliest/latest date" qualifiers widen the glowing span. Anything before `minYear` (3500 BCE) is skipped for now: the river doesn't reach deep time yet.

## Running it

On GitHub: **Actions → "Import all history from Wikidata" → Run workflow**, choose what (all / events / organisations / people) and a scale (start with `0.1` for a trial). It takes about 20–40 minutes for the full config and opens a pull request into `data/bulk/`.

Locally: `npm run import:all -- --scale 0.1 --dry-run` shows what would happen without writing anything.

Things to know:
- **Bias.** "Covered by many Wikipedias" favours what Wikipedia editors write about, which leans towards Europe, North America and recent history. Lower `minSitelinks` for under-covered kinds of thing rather than raising everything.
- **Wikidata is a source like any other.** Each date's source is its Wikidata item (shown as a reference work with an Explain breakdown), and dates can be disputed with evidence like any claim.
- **Hand corrections stick.** Set `"manualEdits": true` in a file's provenance and the importer won't overwrite it.

## Why `data/bulk/` isn't on the river yet

Today every event is built into the page. With tens of thousands of events, people and organisations, that would make the site far too heavy for phones. The next step is to build `data/bulk/` into per-period files that the site fetches as you travel and expand, with the most important items always shown and the rest appearing as you zoom in.
