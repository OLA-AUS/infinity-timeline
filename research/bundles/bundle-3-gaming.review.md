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

## Run 1b delta (3a) and 3b v2 (29 Nov 2026)

**3a Run 1b** merged on top of the earlier merge (`bundle-3a-gaming-firsts-consoles.merged.json`): 11 new launches (Mark III/Master System, PC Engine, Wii U, Switch, Game & Watch, Game Gear, GBA, DS, PSP, 3DS, Vita), primary sources added for Saturn, Dreamcast, PS2 and Wii (earlier sources kept), groups combined with the stored ones, 6 URLs fixed to plain ASCII. 15 Wikidata candidates from the run's open questions are set on their events; CI's check:qids confirms each exists and matches the event's name.
- Weaker: PC Engine (one secondary article); GBA/DS/3DS days (IR PDF seen only as a mirror snippet); Wii day (NOA release, reprinted on a fan site).
- Still to do (Run 1c): Neo Geo, 3DO, Lynx, Home Pong, Atari 2600 units, Game & Watch day, online and home-computer firsts.

**3b v2** merged with v1: 39 events, 49 sources, 4 debates (12 claims). New: 8 releases, 8 ratings/regulation events (ESRB, PEGI, UKGC 2017, Dutch and Belgian loot-box rulings, Australia R18+ 2013 and 2024 rules, WHO ICD-11), debates on the 1983 crash and gaming disorder. Half-Life corrected to Nov 1998.
- The 20 events marked "Carried over from v1." keep v1's text and date (the merge tool now does this automatically).
- One evidence item said to be from v1 (src_ferguson_2015 under claim_ferguson_minimal) wasn't in v1's claim, so it was left out.
- Snippet-only sources to check by hand: Doom (Shacknews), Fortnite FAQ, PUBG (A.V. Club), Pokémon GO, Elden Ring, Mario Kart 8 Deluxe, Half-Life (Valve wiki), PEGI.
- Not yet in: Mortal Kombat, Myst, Super Mario 64, GoldenEye 007, Pokémon Red/Green (JP), Among Us. The 1983-crash debate has only one claimant so far.

## 3c part 1: online services, mobile, esports, streaming and cloud (30 Nov 2026)

Imported `bundle-3c-gaming-online-mobile-esports.json` (from the pasted report, citation links removed): 21 events (the report says 22), 41 sources, 6 links, 5 groups, 1 debate (3 claims).
- Cross-bundle: App Store → Angry Birds and Amazon buys Twitch → YouTube Gaming linked by id. `fortnite_battle_royale_f2p_2017` is the same event as 3b's `fortnite_release` (paired in `research/same-events.json`). The Zendle & Cairns paper uses 3b's `src_zendle_cairns_2018`.
- Wikidata candidates set and checked by CI: Steam Q337535, Xbox Live Q170073, PlayStation Network Q719629, Stadia Q60309635.
- Weaker: Steam's day (fan site), Angry Birds (month only, a coding-school blog), the 1980 Space Invaders final (Oct or Nov), PSN (month only). The mixer → xCloud `part_of` link is the loosest.
- Not yet in: League of Legends' 2009 launch. Worlds 2024 peak differs between sources (6,941,610 vs 6,856,769); the stored event keeps its figure.
- Importer note: importing an older bundle again rewrites shared source and event files with its older copy. Re-imports here were limited to the files this bundle changes.
- Hand checks (30 Nov): the six subagent-located sources passed the link check and web search confirmed what each is cited for. Both GameSpot pages confirmed by fetch. The Washington Post YouTube Gaming page is still unconfirmed (the event also cites TNW).

## 3d: VR, AR and mixed-reality headsets (30 Nov 2026)

Imported `bundle-3d-vr-ar-headsets.md` (notes before the JSON skipped; the importer now does this itself): 18 events from Heilig's Sensorama patent (1962) to Valve's Steam Frame (2026), 50 sources, 6 links, 2 debates (6 claims): minimum ages for VR (Meta 10+, Sony 12+, Apple 13+, three child studies) and whether consumer VR has succeeded (Reality Labs losses, IDC shipments).
- New to the timeline: Virtual Boy (3a has none). Pokémon GO stays in 3b. The "Landmark VR games" group is empty, so it was left out until Beat Saber and Half-Life: Alyx arrive.
- Weaker: Steam Frame (VR.org and a reseller, no Valve source); PS VR's launch day cites an SIEA release that isn't a source record yet; Galaxy XR's day is a 21–31 Oct range.
- Studies: Tychsen 2020 read from its PubMed abstract only; Kelly 2025 authors work for Exponent (consultancy). Funding unchecked for both.
- Not yet in: Glass, HoloLens 1/2, Ray-Ban Stories/Meta/Display, Orion, Quest 3S, Valve Index, Virtuality, Sega VR, Beat Saber, Half-Life: Alyx, the headset-privacy debate. Wikidata ids all empty.
- Hand checks (30 Nov): Meta's FY2025 10-K and Facebook's 2014 8-K opened and match; Sutherland's paper, the Mobile World Live IDC report and VentureBeat's Magic Leap article confirmed by search. Not opened: the two Kickstarter pages (the campaign totals match other reports), Fast Company (Oculus's own blog confirms 21 May, $399), ARCompare (Samsung's newsroom gives 21 Oct US / 22 Oct Korea; BGR gives shipping 31 Oct), and IDC's paid-report abstract (IDC's public releases confirm the 2025 decline and forecast rebound).

## 3e: Gamergate, 2014–2017 (30 Nov 2026)

Imported `bundle-3e-gamergate.json` (from `bundle-3e-gamergate.report.md`; 101 escaped footnote markers removed, which the importer now does itself): 11 events, 14 sources, 7 links, 1 group, 1 debate ("What was Gamergate about?") with three top-level claims (harassment campaign, ethics movement, alt-right catalyst) and four child claims.
- Two sources arrived without links and unopened. The NPR Intel report was found by search and given its URL. The Engadget FBI-file report could not be found; MCV/Develop's report of the same 173-page file (confirmed by search) replaces it.
- The August 2014 blog post is described in neutral terms only; no private allegations are repeated.
- Wikidata: Gamergate Q18114445 on `gamergate_begins_2014` (checked in CI).
- Not yet in: The Escapist's ethics policy, the FBI Vault file itself, Massanari 2017, Mortensen 2018, Chess & Shaw 2015, supporter-side reports of threats (e.g. the May 2015 DC meetup bomb threat), and independent evidence against the alt-right-catalyst claim.

## 3e-b: Gamergate delta (30 Nov 2026)

From `bundle-3e-gamergate.delta-3e-b.md` (101 pasted citation links removed). Prepared as `…delta-3e-b.json` and merged with the imported 3e bundle into `bundle-3e-gamergate.merged.json`. Nothing from 3e was dropped.
- **New events (7):**
  - The Escapist's ethics policy (8 Sep 2014, via CinemaBlend).
  - Threats against Brianna Wu (10–11 Oct 2014).
  - Adobe's Gawker statement (week of 20 Oct 2014).
  - Rep. Clark's appropriations request (Mar 2015).
  - The DC meetup bomb threat (1 May 2015) and the SPJ AirPlay evacuation (15 Aug 2015).
  - The UN Broadband Commission report (24 Sep 2015).
- **Corrected:**
  - Kotaku's post is dated 26 Aug 2014, 19:45 UTC (primary). Polygon's post is still unopened.
  - The FBI file is "posted in the FOIA reading room". 173 pages per Boing Boing and MCV; the reported 179 (The Register) is in openQuestions only. The investigation-period line and the old tags are kept.
- **New claims:** Massanari (supports the alt-right claim), Soave (opposes it; his quote is about the DC meetup, so it fits loosely) and Macris (supports the ethics claim). New evidence from Massanari 2017 and 2018, Mortensen 2018, Chess & Shaw 2015 and Wells et al. 2024.
- **Added on import:** Ferguson & Glasgow 2021 (doi 10.1037/ppm0000280), from the publisher's abstract read via search: 725 self-identified members, who don't fit the stereotype and lean more liberal than the general population. It's evidence against the alt-right claim and for Soave's. The full text was not read and funding wasn't checked.
- **Checks on import:**
  - **DiGRA direction:** the stored claim is the supporters' allegation, so "against" is right.
  - **Chess & Shaw:** confirmed from the abstract (it analyses GamerGate "conspiracy documents" as conspiracy theory); the locator is now "abstract".
  - **Mortensen:** both quotes confirmed in the CORE copy.
  - **Massanari 2018 and Wells et al.:** quotes not found by search; still to spot-check.
- **Importer fix:** a delta that sends an existing claim with only new evidence now keeps that claim's text, claimant and other fields. Before, they were dropped.
- **Still open:**
  - The FBI Vault itself (and its Parts 01–03) and the Polygon post.
  - An independent date for the August 2014 blog post, and the Escapist's own page.
  - Bezio 2018.
  - Gawker advertisers other than Adobe, and the SPJ threat count (6 vs 10).
  - The UN report's withdrawal, and the Twitter Trust and Safety Council.
  - Sommers, Yiannopoulos and Koretzky as claimants.
  - Wikidata ids (helper-reported, unverified).
- **Link checks (30 Nov):**
  - Confirmed by search: Boing Boing, Forbes, GameSpot, UN Women and Wells et al. Massanari 2018 (SAGE) and the Hawaii copy of Massanari 2017 weren't found by search and stay as warnings.
  - Clark's own press release (10 Mar 2015) was found and added, so her request now has a day date.
  - The ITU's revised release (12 Oct 2015) calls the UN report a "discussion paper". This bears on the withdrawal question.
  - MuckRock shows the FOIA requests behind the FBI file were filed in December 2016.
  - Breitbart reports SPJ organisers counted ten threats; Forbes relays six.

## Run E part 1 (deltas to 3a and 3c, Dec 2026): hand changes at import
- **Groups:** the delta re-sent `consoles`, `handheld_consoles` and `online_multiplayer_firsts` with ids that partly didn't exist. Each was merged with its earlier members, keeping only ids that exist.
- **Atari 2600** (`console_atari_2600_launch`): the earlier Sep–Oct 1977 date and `src_slu_lecture` were restored, as the delta itself asked. The Strong's 30 million figure (`src_strong_wvghof_asteroids`) was added as a second source.
- **Game & Watch** (`handheld_game_and_watch_launch`): the delta's April 1980 date was kept. The earlier sources (`src_nintendo_corp_history`, `src_nintendo_eu_history`) were kept with it. The delta's `src_nintendo_history_uk` duplicated `src_nintendo_eu_history` (same URL), so it was removed.
- **League of Legends:** added to the `free_to_play` and `esports_history` groups.

## Run E part 2 (3a and 3c, Dec 2026)
- **Draft ids** the delta used for events already on file were merged into the existing events (sources added; summary/date/dateNote as noted) and the drafts removed:
  - `game_and_watch_jp_launch` → `handheld_game_and_watch_launch` (+43.4M units, Iwata Asks p4).
  - `console_home_pong_na_launch` → `console_home_pong_launch` (+150,000 units, The Strong; the earlier 1975–76 year range kept).
  - `atari_lynx_launch` → `handheld_lynx_launch` (date now the 1 Sep–21 Nov 1989 range).
  - `meridian_59_launch` → `meridian_59_1996`.
  - `ultima_online_launch` → `ultima_online_1997` (+EA's own 24 Sep 1997).
  - `league_of_legends_launch` → `league_of_legends_launch_2009` (+Riot's July 2011 release). The importer had put this in a new folder, `gaming-history-3c-online-pc`, because the delta used a different bundle name; the folder was removed.
- **Groups the importer overwrote** (`console_generation_1`, `_4`) were restored. Home Pong was added to gen 1, Neo Geo and Lynx to gen 4, and 3DO to gen 5.
- **`src_kirmse_m59_history`:** kept on its meridian59.com copy. The delta's Google Sites copy of the same memoir is noted in it.
- **Link** `pong_arcade_1972` → `console_home_pong_launch` added by hand.
- **Topics:**
  - Britannica's "more than 30 million" claim was added to the existing `topic_atari_2600_lifetime_units`. The delta's own `atari_2600_lifetime_units` topic was left out by the importer, and no source for 40 million was found.
  - `lol_player_figures_2011` points to `league_of_legends_launch_2009`.
- **New:** Microchess (18 Dec 1976), The Devil's Dungeon (1977–Feb 1978) and Adventureland (1978), in new group `home_computer_game_firsts`.
