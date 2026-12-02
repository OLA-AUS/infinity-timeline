# Bundle 7 (cultural turning points): changes made at import

Re-importing a bundle rewrites its files, so these hand changes must be re-applied after any re-import.

## 7a (`cultural-shifts-7a-tv-pill-music-devices`, PR 63)
- **Zworykin's 1923 filing** (`b7_zworykin_iconoscope_patent_1923`): this was sourced only to Farnovision, an advocacy site. It is now dated 29 Dec 1923 from `s_google_patents_us2141059` and `s_britannica_tv_electronic`. A Britannica evidence item was added to `claim_zworykin_1923_inoperable`.
- **Whitlam's removal of the pill tax** (`b7_whitlam_pill_tax_removed`): dated 9 Dec 1972 from `s_conversation_pill_tax_2022`.
- **TCN-9 footage note** (`b7_tcn9_first_broadcast`): now says the familiar clip comes from a 1966 special or a re-creation the following year (NFSA), not 1957.
- **Bailey's study** (`pill_social_effects`): the evidence note now uses the published abstract, and the 2009 erratum (`s_bailey_erratum_2009`) has been added.
- **Goldin & Katz and Bailey links:** changed from Crossref search URLs to doi.org.

## 7b (`cultural-shifts-7b-digital-firsts`, this PR)
- **Livestream debate:** the bundle's `first_livestream` topic duplicated 5a's `first_internet_stream`, so its two claims and two events were merged into `first_internet_stream`. `first_livestream` was deleted. **On a re-import of either 5a or 7b, merge again rather than let one overwrite the other.**
- **First SMS:** HISTORY.com and Smithsonian Magazine were added as sources independent of Vodafone, both as event sources and as claim evidence.
- **First selfie:** a new event, `b7_cornelius_selfportrait_1839`, sourced to the Library of Congress record and blog. A new claim, `claim_cornelius_first_selfie`, was added to `first_selfie`, and the topic summary was rewritten.
- **Apollo 11:** NASA's 650 million estimate was added next to Britannica's 600 million.
- **ChatGPT:** OpenAI's announcement was added as a source; the day comes from HISTORY.com and ITIF.

## 7a Run C part 1 (delta, Dec 2026)
- **Importer:** the file was bare JSON followed by notes. `repairBundleText` now stops at the bundle's closing brace (new test).
- **Existing events:**
  - `b7_enovid_contraceptive_approval_1960`: its topic and earlier sources were restored. `src_fda_junod_1998` was mapped to the existing `s_fda_junod_enovid`. `src_pbs_amex_pill` is not on file, so it was dropped.
  - `b7_rca_nbc_worlds_fair_1939`: now dated 30 Apr 1939 from `src_rca_quarter_century_1944`. `s_census_farnsworth_tv` was kept. `src_ntia_its_1939` is not on file, so it was dropped.
- **Farnsworth 1934** (`b7_farnsworth_public_demo_1934`, new): `src_ieee_marsh_2024` is not on file, so it was replaced by `src_fi_franklin_firsts_1934` (the Franklin Institute's own page). Dated 24–25 Aug 1934, ending in Sep 1934. The summary was limited to what the opened sources say.
- **Pill debate:** the delta's claims were dropped by the importer and added by hand to `pill_social_effects`:
  - Myers's two claims.
  - Beth Bailey, with `src_wood_review_bailey_1999` added as evidence.
  - The Health Foundation's UK gatekeeping claim.
  - `claim_pill_power_goldin_katz_contested` duplicated `claim_pill_drove_gains`, so its Myers evidence went onto `claim_pill_drove_gains` instead.
- **Hansard:** `src_hansard_pill_1961` (historic Hansard, found by search) added to `pill_nhs_uk_1961`.
- **Dropped link:** `b7_cd_launch` → `philips_cd100_europe_1983`. There is no Sony CD launch event yet.

## 7a Run C part 2 and 7b Run C part 1 (Dec 2026)
- **Duplicate sources** mapped to the ids already on file:
  - `src_abc_selfie_woty_2013` → `src_abc_selfie`.
  - `src_cern_web30_history` → `src_cern_web30`.
  - `src_goldin_katz_2002_jpe` → `s_goldin_katz_2002` (the DASH link was added to its notes).
  - `src_census_history_2023` → `s_census_farnsworth_tv`.
- **Dropped unsent sources:** `src_census_1950_table13` and `src_vocab_selfie` were cited but not sent.
- **Resent events** kept their earlier sources, topics and links: Enovid 1960, Enovid 1988, US TV 1950, first web server, CERN 1993, Mosaic and the selfie word.
  - **Enovid 1960:** kept the 9 May–23 Jun range at month precision.
  - **Enovid 1988:** kept its UPI month range.
- **Links the importer dropped** (their start event wasn't resent) were re-added:
  - `b7_first_sms` → `vodafone_sms_commercial_1994`.
  - `b7_web_announced_newsgroups` → `b7_mosaic_release`.
- **New events** for the two link starts the delta assumed existed:
  - `b7_bbc_tv_service_1936`: 2 Nov 1936, from Alexandra Palace's history and IEEE Spectrum.
  - `b7_walkman_launch`: 1 Jul 1979, from the Michigan business case quoting Sony.
- **Groups:**
  - `television_history`: + BBC 1936, Baird dropped 1937.
  - `personal_music_devices`: + Walkman launch, FY1998 shipments.
  - `world_wide_web`: + SLAC.
  - `firsts_in_digital_culture`: + Vodafone 1994.
  - `b7_web_spread_1990_1993`: newsgroups announcement put back.
- **Claims:**
  - The Goldin & Katz "claim" became evidence on `claim_pill_drove_gains`, which is already theirs.
  - `claim_selfie_word_2002` was updated to day precision, with Oxford Today evidence.
  - Added `claim_fitz_first_selfie` (opposes Cornelius) and `claim_harris_test_sms` (refines Papworth) by hand.
- **After CI:** Oxford Today's domain no longer resolves, so `src_oxford_today_selfie_2013` is linked through the Internet Archive. The Smithsonian Fitz record was hand-checked.

## 7b Run C part 2 (Dec 2026)
- **`src_savetz_mbone`:** the delta re-sent this id for a different chapter (7.3) of the same book. The old record (chapter 6.4, 1996, three authors) was restored, and chapter 7.3 is `src_savetz_mbone_ch7`.
- **Duplicate source:** `src_sfgate_1995_skycriesmary` → `src_sfgate_scm` (same URL).
- **Dropped unsent source:** `src_hoi_skycriesmary` was cited but not sent.
- **`b7_sky_cries_mary_1994`:** now dated 10 Nov 1994 (day). It kept its topic and old sources.
- **Wikipedia launch:** already on file as `b7_wikipedia_launch_2001`, so the new `wikipedia_launch_2001` was not kept. The topic and group point to the existing event.
- **`group_7b_viral_part2_additions`:** this was a note to the importer, not a real group, so it wasn't kept. Its six events were added to topic `first_viral_video`. Bert is Evil, Lazy Sunday and the 2007 finger-biting video were also added to `firsts_in_digital_culture`.
- **Claims added by hand** (their topics weren't re-sent), reworded to what each claimant actually said:
  - `claim_viral_requires_network_spread` (Goel et al.).
  - `claim_skycriesmary_nov10_1994` (Billboard; refines Starwave).
  - `claim_deth_specula_aug1994` (Alan Cross). It was sent as a child of `claim_deth_specula_first_concert`, which doesn't exist, so it is a top-level claim.
- **Not imported:** `claim_dancing_baby_viral_definition_refined`. It was the researchers' own reading, credited to Goel et al., who don't discuss the Dancing Baby.
- **Minors:** the finger-biting video events don't name the children. Keep it that way.
