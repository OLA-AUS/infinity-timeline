# Review notes: bundle 3 (history of gaming, 3a + 3b)

Imported together: 46 events, 35 sources, 3 debates (7 claims), 16 groups, 4 links.

## Repairs on import
- **JSON:** both files arrived broken. 121 citation links were pasted into the JSON, some inside field names, and three links used look-alike characters. The importer now repairs this itself (`repairBundleText`) and lists what it fixed. The repaired copies are what's saved here.
- **Odyssey Wikidata ID:** Q1474264 was dropped. Its Wikidata page couldn't be found, so it couldn't be confirmed.
- **Belgian loot-box penalties:** the event's sentence on penalties cited Engadget, which isn't among the opened sources, so it was taken out.
- **Empty group:** "Console generation 4" has no events yet, so it's left out.
- **Brown Box:** dates widened to 1967–1969, as the Smithsonian page says.
- **Sources:** all 35 exist. 24 passed the automatic check; the other 11 (sites that block robots, a slow CBC page, an expired certificate) were opened or found by hand.
- **Duplicates:** none of these events were already on the river from Wikidata, so nothing shows twice.

## Worth knowing
- **Firsts:** the "first video game" debate rests on museum and news sources. The Smithsonian, which holds Baer's prototypes, has a curatorial stake; the notes say so.
- **Sales figures:** these are company-reported sell-in (units shipped), not sales to players.
- **Weak sources:** several console dates rest on low-weight sources (course slides, a retailer blog, an esports site). They're marked low weight in the source notes.
- **Gaps:** the 16-bit era, Sega, Wii/Wii U/Switch dates, PC and online firsts, and many landmark releases are open. See openQuestions.

# 3a v2 (29 Nov 2026): merged with v1

Merged with `npm run merge:bundle` into `bundle-3a-gaming-firsts-consoles.merged.json`.

**Restored from v1:**
- 12 v1 sources that v2 listed without a URL keep their checked v1 records.
- The 4 sources v2 replaced (SLU slides, TalkEsport, PSNShop, Make Tech Easier) stay, alongside the stronger primary sources.
- Galaxy Game keeps September–November 1971.
- The Brown Box keeps 1967–1969, as the Smithsonian says.

**What v2 adds:**
- Firsts: Bertie the Brain, Nimrod, OXO, Pong, Maze War and MUD1.
- Consoles: Mega Drive, Saturn, Dreamcast, SNES, N64, GameCube, Wii and Steam Deck.
- Launch days from Sony, Nintendo and Microsoft releases.
- OXO and Nimrod as claims in the "first video game" debate.

**Still open:**
- 14 consoles and handhelds have no launch day.
- No primary source yet for home Pong or Atari 2600 units.
- PLATO and online firsts.
- Saturn and Dreamcast rest on a hobby blog.
- Wikidata IDs: only the Odyssey's is given.
