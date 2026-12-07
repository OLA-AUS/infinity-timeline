# Run G part 1: Wikidata ids. Every bundle is held, with no ids set

**None of the 54 events in this run can take a `wikidata` value yet.** I could not open any Wikidata item page myself. Every `web_fetch` of a wikidata.org page (www and m. routes, e.g. Q216995, Q36248530, Q94501) failed with "page not cached and its site is cache-only". Under your verification rule, an id I only saw in search results is not verified. So all five bundles below have `events: []` and `sources: []`, and every candidate is logged as NOT OPENED.

## TL;DR
- **Ids set:** none. No Wikidata item could be opened directly, so no `wikidata` field is set and no `src_g1_wd_` sources are created.
- **Strong candidates found:** search results returned the item page text (label, description, statements) for 21 candidates. The clearest matches are the games Super Mario 64 Q216995, Final Fantasy VII Q214232, Grand Theft Auto Q94501, StarCraft Q165929, Ocarina of Time Q213911, Half-Life 2 Q193581 and Breath of the Wild Q17185964. The others are Unite the Right rally Q36248530, Charlottesville car attack Q36230388, Sines v. Kessler Q109308446, Stop WOKE Act Q116947670, The Myth of Male Power Q7752955, AlternativeRight.com Q19872123 and Adolescence Q127774333.
- **Next step:** rerun with a route that can open wikidata.org (EntityData JSON or the wbsearchentities API) and confirm these ids. Several events have only a broader-topic item, such as the BBC One channel, NTSC, the Enovid drug, the CD-100 product and Gamergate. Those should stay without an id.

## Notes
- **How the candidates were found:** each candidate's label, description and key statements come from a wikidata.org/wiki/Qxxx result page in web_search. None was opened.
- **Helper candidates:** ids reported by the helper subagent are marked "helper" in openQuestions.
- **Weakest leads:** four ids the helper recalled from memory, and did not see on any page, are marked "helper recall".
- **Not reached:** the search budget ran out before I could check Farnsworth v. RCA, the BBC dropping Baird, the first ABC broadcast, the pill in Australia and on the NHS, the Cornelius self-portrait, the Apollo 11 broadcast, the first SMS, the CERN public-domain release, Britannica's "Fatally Flawed" response, Honeyfund, Pernell, the Clinton Reno speech, the NPI conference, the Tate arrest, the Gamergate sub-events, and several older games. These are listed under G STATUS.

```json
{
  "bundle": "cultural-shifts-7a-tv-pill-music-devices",
  "researchedAt": "2026-12-07",
  "scope": "delta Run G part 1: Wikidata ids for TV, pill and music-device events (none verified; candidates only)",
  "sources": [],
  "events": [],
  "links": [],
  "groups": [],
  "topics": [],
  "claims": [],
  "openQuestions": [
    "NOT OPENED: Q191472 candidate for b7_bbc_tv_service_1936 (search-rendered page: label BBC One, description flagship television channel of the BBC, alias BBC Television Service, inception 2 November 1936; this is the channel, not the opening event, so probably no own event item)", [wikidata](https://www.wikidata.org/wiki/Q191472)
    "NOT OPENED: Q185796 candidate for ntsc_colour_standard_1953 (search-rendered page: label NTSC, description analog television system, instance of broadcast television system; this is the standard itself, not the December 1953 FCC approval)", [wikidata](https://www.wikidata.org/wiki/Q185796)
    "NOT OPENED: Q6822155 candidate for b7_enovid_contraceptive_approval_1960 (search-rendered page: label mestranol/norethynodrel, svwiki sitelink Enovid; this is the drug, not the 1960 approval)", [wikidata](https://www.wikidata.org/wiki/Q6822155)
    "NOT OPENED: Q60172469 candidate for philips_cd100_europe_1983 (search-rendered page: label CD-100 Compact Disc Player, description By Philips and Co., Eindhoven, 1982, instance of CD player, inception 1982, MoMA collection; this is the product, not the 1983 European release)", [wikidata](https://www.wikidata.org/wiki/Q60172469)
    "not checked (search budget exhausted): b7_farnsworth_patent_ruling_1935, bbc_drops_baird_system_1937, b7_abc_tv_first_broadcast, b7_pill_australia_1961, pill_nhs_uk_1961; each is likely to have no own item",
    "G STATUS: 7a has no verified ids. All 9 events need a rerun that can open wikidata.org; 4 have candidates, 5 were not checked"
  ]
}
```

```json
{
  "bundle": "cultural-shifts-7b-digital-firsts",
  "researchedAt": "2026-12-07",
  "scope": "delta Run G part 1: Wikidata ids for digital-firsts events (none verified; not reached)",
  "sources": [],
  "events": [],
  "links": [],
  "groups": [],
  "topics": [],
  "claims": [],
  "openQuestions": [
    "not checked (search budget exhausted; helper also ran out before reaching them): b7_cornelius_selfportrait_1839, b7_apollo11_broadcast_1969, b7_first_sms, b7_cern_web_release_1993, britannica_fatally_flawed_2006",
    "G STATUS: 7b has no verified ids. All 5 events are still to be searched and opened"
  ]
}
```

```json
{
  "bundle": "movements-2000s-2020s-6b-online-culture",
  "researchedAt": "2026-12-07",
  "scope": "delta Run G part 1: Wikidata ids for online-culture movement events (none verified; candidates only)",
  "sources": [],
  "events": [],
  "links": [],
  "groups": [],
  "topics": [],
  "claims": [],
  "openQuestions": [
    "NOT OPENED: Q36248530 candidate for unite_the_right_rally (search-rendered page: label Unite the Right rally, description 2017 white supremacist rally in Charlottesville, Virginia, instance of demonstration, country United States, start time 11 August 2017, end time 12 August 2017; Q36313589 redirects here)", [wikidata](https://www.wikidata.org/wiki/Q36248530) [wikidata](https://www.wikidata.org/wiki/Q36313589)
    "NOT OPENED: Q36230388 candidate for unite_the_right_car_attack_2017 (search-rendered page: label Charlottesville car attack, description vehicle-ramming attack in the United States, enwiki sitelink; possible duplicates are Q48796123 with only an eswiki sitelink and Q36698500, an unlabelled frwiki item marked different from the car attack)", [wikidata](https://www.wikidata.org/wiki/Q48796123) [wikidata](https://www.wikidata.org/wiki/Q36230388) [wikidata](https://www.wikidata.org/wiki/Q36698500)
    "NOT OPENED: Q109308446 candidate for sines_v_kessler_verdict (search-rendered page: label Sines v. Kessler, description civil rights lawsuit decided in 2021, instance of lawsuit, country United States, court W.D. Va.)", [wikidata](https://www.wikidata.org/wiki/Q109308446)
    "NOT OPENED: Q116947670 candidate for stop_woke_act_signed (search-rendered page: label Stop WOKE Act, description Florida state law, alias Individual Freedom Act, instance of statute and U.S. state law, signatory Ron DeSantis)", [wikidata](https://www.wikidata.org/wiki/Q116947670)
    "NOT OPENED: Q7752955 candidate for myth_of_male_power_1993 (search-rendered page: label The Myth of Male Power, description essay by Warren Farrell, instance of literary work, publication date 1993, country United States)", [wikidata](https://www.wikidata.org/wiki/Q7752955)
    "NOT OPENED: Q19872123 candidate for alternativeright_com_launch_2010 (search-rendered page: label AlternativeRight.com, no description, instance of website, enwiki sitelink Alternative Right)", [wikidata](https://www.wikidata.org/wiki/Q19872123)
    "NOT OPENED: Q127774333 candidate for adolescence_netflix_2025 (search-rendered page: label Adolescence, description 2025 British crime drama television series, Netflix, 13 March 2025)", [wikidata](https://www.wikidata.org/wiki/Q127774333)
    "not checked (search budget exhausted): honeyfund_district_ruling_2022, pernell_eleventh_circuit_2026, clinton_reno_altright_speech, npi_hail_trump_conference_2016, tate_arrest_romania_2022",
    "G STATUS: 6b has no verified ids. 7 events have candidates to open; 5 were not checked"
  ]
}
```

```json
{
  "bundle": "gaming-history-3e-gamergate",
  "researchedAt": "2026-12-07",
  "scope": "delta Run G part 1: Wikidata ids for Gamergate events (none verified; not reached)",
  "sources": [],
  "events": [],
  "links": [],
  "groups": [],
  "topics": [],
  "claims": [],
  "openQuestions": [
    "NOT OPENED: Q18114445 is the broader topic, not an event item, so do not set it on any 3e event (helper: label Gamergate, description mostly-online harassment campaign, inception 2014)", [wikidata](https://www.wikidata.org/wiki/Q18114445)
    "not checked (search budget exhausted): wu_threats_2014, sarkeesian_usu_cancel_2014, digra_statement_2014, un_cyberviolence_report_2015, sxsw_panels_2015, fbi_file_release_2017, chatzakou_measurement_2017 (the last might have a scholarly-article item)",
    "G STATUS: 3e has no verified ids. All 7 events are still to be searched; most are likely to have no own item"
  ]
}
```

```json
{
  "bundle": "gaming-history-3b-releases-industry",
  "researchedAt": "2026-12-07",
  "scope": "delta Run G part 1: Wikidata ids for game release events, using the game items (none verified; candidates only)",
  "sources": [],
  "events": [],
  "links": [],
  "groups": [],
  "topics": [],
  "claims": [],
  "openQuestions": [
    "NOT OPENED: Q216995 candidate for g3b_e4_super_mario_64_release (search-rendered page: label Super Mario 64, description 1996 three-dimensional platform video game developed by Nintendo, instance of video game, 23 June 1996)", [wikidata](https://www.wikidata.org/wiki/Q216995)
    "NOT OPENED: Q214232 candidate for g3b_e4_final_fantasy_vii_release (search-rendered page: label Final Fantasy VII, description 1997 video game, release 31 January 1997; this is the original, not the Remake)", [wikidata](https://www.wikidata.org/wiki/Q214232)
    "NOT OPENED: Q94501 candidate for g3b_e4_gta_1997_release (search-rendered page: label Grand Theft Auto, description 1997 video game, instance of video game)", [wikidata](https://m.wikidata.org/wiki/Q94501)
    "NOT OPENED: Q165929 candidate for g3b_e4_starcraft_release (search-rendered page: label StarCraft, description 1998 video game, instance of video game, publication date 31 March 1998; Q290106 is the series)", [wikidata](https://www.wikidata.org/wiki/Q165929) [wikidata](https://www.wikidata.org/wiki/Q290106)
    "NOT OPENED: Q213911 candidate for g3b_e4_ocarina_of_time_release (search-rendered page: label The Legend of Zelda: Ocarina of Time, the 1998 N64 game; do not use Q140140365, which is the 2026 remake)", [wikidata](https://www.wikidata.org/wiki/Q140140365) [wikidata](https://www.wikidata.org/wiki/Q213911)
    "NOT OPENED: Q193581 candidate for g3b_e4_half_life_2_release (search-rendered page: label Half-Life 2, description 2004 first-person shooter video game, instance of video game)", [Wikipedia](https://en.wikipedia.org/wiki/Half-Life_2) [wikidata](https://www.wikidata.org/wiki/Q193581)
    "NOT OPENED: Q17185964 candidate for g3b_e4_botw_release (search-rendered page: label The Legend of Zelda: Breath of the Wild, description 2017 action-adventure video game developed by Nintendo, 3 March 2017)", [wikidata](https://www.wikidata.org/wiki/Q17185964)
    "NOT OPENED: Q220665 candidate for space_invaders_release (helper: 1978 video game)", [wikidata](https://www.wikidata.org/wiki/Q220665)
    "NOT OPENED: Q173626 candidate for pac_man_release (helper: 1980 video game, 22 May 1980; Q10343374 is the series)", [wikidata](https://www.wikidata.org/wiki/Q173626) [wikidata](https://www.wikidata.org/wiki/Q10343374)
    "NOT OPENED: Q12384 candidate for donkey_kong_release (helper: 1981 video game, 9 July 1981)", [wikidata](https://www.wikidata.org/wiki/Q12384)
    "NOT OPENED: Q71910 candidate for tetris_created (helper: item mixes the 1985 game and the series; check before use)", [wikidata](https://www.wikidata.org/wiki/Q71910)
    "NOT OPENED: Q11168 candidate for super_mario_bros_release (helper: 1985 platform video game, 13 September 1985)", [wikidata](https://www.wikidata.org/wiki/Q11168)
    "NOT OPENED: Q12393 for zelda_release is the video game SERIES per the helper; the 1986 game item has not been found", [wikidata](https://www.wikidata.org/wiki/Q12393)
    "NOT OPENED: Q189784 candidate for doom_release (helper: 1993 first-person shooter by id Software, 10 December 1993; Q1319860 is The Ultimate Doom)", [wikidata](https://www.wikidata.org/wiki/Q189784) [wikidata](https://www.wikidata.org/wiki/Q1319860)
    "NOT OPENED: Q279744 candidate for half_life_release (helper: 1998 first-person shooter video game, 19 November 1998)", [wikidata](https://www.wikidata.org/wiki/Q279744)
    "NOT OPENED: Q276217 candidate for halo_release (helper: 2001 video game for Xbox, 15 November 2001; Q1747150 is the franchise)", [wikidata](https://www.wikidata.org/wiki/Q276217) [wikidata](https://www.wikidata.org/wiki/Q1747150)
    "NOT OPENED: Q64441774 candidate for baldurs_gate_3_release (helper: 2023 role-playing video game by Larian Studios)", [wikidata](https://www.wikidata.org/wiki/Q64441774)
    "NOT OPENED: Q23648408 candidate for gta_vi_release (helper: 2026 video game by Rockstar Games; release date to confirm)", [Wikipedia](https://en.wikipedia.org/wiki/Grand_Theft_Auto) [wikidata](https://www.wikidata.org/wiki/Q23648408)
    "NOT OPENED: Q49740 candidate for minecraft_release (helper recall only, not seen on any page)",
    "NOT OPENED: Q17452 candidate for gta_v_release (helper recall only, not seen on any page)",
    "NOT OPENED: Q131007 candidate for world_of_warcraft_release (helper recall only, not seen on any page)",
    "NOT OPENED: Q64826862 candidate for elden_ring_release (helper recall only, not seen on any page)",
    "not checked: street_fighter_ii_release (helper found only spin-offs Q2913706, Q3504296, Q6134507), the_sims_release, pokemon_go_release, fortnite_release, red_dead_redemption_2_release, animal_crossing_new_horizons_release", [wikidata](https://www.wikidata.org/wiki/Q2913706) [wikidata](https://www.wikidata.org/wiki/Q3504296) [wikidata](https://www.wikidata.org/wiki/Q6134507)
    "G STATUS: Run G part 1 set no ids in any bundle, because no wikidata.org page could be fetched (cache-only). Left: open and confirm the candidates above in 3b, 6b and 7a; search all of 7b and 3e; finish the unchecked events in 6b and 7a. Use the EntityData JSON or the wbsearchentities API in the next run"
  ]
}
```