Run G Wikidata ids for bundles 7a and 7b

I found and checked 15 Wikidata ids that can be set (6 in 7a, 9 in 7b). Five more events need a manual look, and the rest have no item of their own or were not searched. I checked every Q-id against the wikidata.org item page as it showed up in site:wikidata.org search results. Opening the pages directly failed because the fetcher treats wikidata.org as cache-only, so dates are as they appeared on the item pages.

```json
{
  "bundle": "cultural-shifts-7a-tv-pill-music-devices",
  "researchedAt": "2026-12-03",
  "scope": "delta: Run G Wikidata ids for bundle 7a; sets wikidata only, no other fields changed; Q-ids confirmed against wikidata.org item pages as shown in site:wikidata.org search results",
  "sources": [],
  "events": [],
  "links": [],
  "groups": [],
  "topics": [],
  "claims": [],
  "openQuestions": [
    "set wikidata of b7_griswold to Q1053373 (Griswold v. Connecticut, opened https://www.wikidata.org/wiki/Q1053373) (case item; decision 7 June 1965 matches)", [wikidata](https://www.wikidata.org/wiki/Q1053373)
    "set wikidata of b7_eisenstadt to Q4058832 (Eisenstadt v. Baird, opened https://www.wikidata.org/wiki/Q4058832) (case item; publication date and decision 22 March 1972 match)", [wikidata](https://www.wikidata.org/wiki/Q4058832)
    "set wikidata of b7_walkman_launch to Q15298306 (Sony Walkman TPS-L2, opened https://www.wikidata.org/wiki/Q15298306) (product item; inception 1979, year precision, matches)", [wikidata](https://www.wikidata.org/wiki/Q15298306)
    "set wikidata of b7_ipod_announced to Q9479 (iPod, opened https://www.wikidata.org/wiki/Q9479) (product line item; inception 23 October 2001 matches the introduction; no separate first-generation iPod item found)", [wikidata](https://www.wikidata.org/wiki/Q9479)
    "set wikidata of b7_tcn9_first_broadcast to Q7669731 (TCN, opened https://www.wikidata.org/wiki/Q7669731) (station item; inception 1956, year precision, matches)", [wikidata](https://www.wikidata.org/wiki/Q7669731)
    "set wikidata of b7_hsv7_first_broadcast to Q4755670 (HSV, opened https://www.wikidata.org/wiki/Q4755670) (station item; inception 1956, year precision, matches)", [wikidata](https://www.wikidata.org/wiki/Q4755670)
    "no own Wikidata item found for: b7_zworykin_iconoscope_patent_1923, b7_baird_selfridges_1925, b7_baird_demo_1926, b7_farnsworth_electronic_1927, b7_farnsworth_press_demo_1928, b7_farnsworth_public_demo_1934, b7_rca_nbc_worlds_fair_1939, b7_rca_farnsworth_royalties_1939, b7_us_tv_households_1950, b7_melbourne_olympics_televised, b7_enovid_1957_approval, b7_searle_files_contraceptive_1959, b7_us_tv_households_1960, b7_us_enovid_users_1965, b7_us_tv_households_1970, b7_whitlam_pill_tax_removed, b7_enovid_discontinued_1988, walkman_cumulative_shipments_fy1998, b7_ipod_on_sale, b7_ipod_100m, b7_ipod_discontinued",
    "not searched this run, no Q-id given (search budget exhausted): b7_farnsworth_patent_ruling_1935, b7_bbc_tv_service_1936, bbc_drops_baird_system_1937, ntsc_colour_standard_1953, b7_abc_tv_first_broadcast, b7_enovid_contraceptive_approval_1960, b7_pill_australia_1961, pill_nhs_uk_1961, philips_cd100_europe_1983"
  ]
}
```

```json
{
  "bundle": "cultural-shifts-7b-digital-firsts",
  "researchedAt": "2026-12-03",
  "scope": "delta: Run G Wikidata ids for bundle 7b; sets wikidata only, no other fields changed; Q-ids confirmed against wikidata.org item pages as shown in site:wikidata.org search results",
  "sources": [],
  "events": [],
  "links": [],
  "groups": [],
  "topics": [],
  "claims": [],
  "openQuestions": [
    "set wikidata of b7_kdka_first_broadcast_1920 to Q1718482 (KDKA, opened https://www.wikidata.org/wiki/Q1718482) (radio station item; inception 2 November 1920 matches)", [wikidata](https://www.wikidata.org/wiki/Q1718482)
    "set wikidata of google_founding_1998 to Q95 (Google, opened https://www.wikidata.org/wiki/Q95) (company item; inception 4 September 1998 matches incorporation)", [wikidata](https://www.wikidata.org/wiki/Talk:Q95) [wikidata](https://www.wikidata.org/wiki/Q95)
    "set wikidata of b7_wikipedia_launch_2001 to Q52 (Wikipedia, opened https://www.wikidata.org/wiki/Q52) (website item; inception 15 January 2001 matches)", [wikidata](https://www.wikidata.org/wiki/Q52)
    "set wikidata of nature_wikipedia_britannica_2005 to Q24239902 (Internet encyclopaedias go head to head, opened https://www.wikidata.org/wiki/Q24239902) (scholarly-article item, DOI 10.1038/438900a; event is the article's publication; publication date 15 December 2005 matches)", [wikidata](https://www.wikidata.org/wiki/Q24239902)
    "set wikidata of lazy_sunday_snl_2005 to Q17064188 (Lazy Sunday, opened https://www.wikidata.org/wiki/Q17064188) (song/sketch item; publication date 17 December 2005 matches)", [wikidata](https://www.wikidata.org/wiki/Q17064188)
    "set wikidata of hasty_wikipedia_medical_2014 to Q28239067 (Wikipedia vs Peer-Reviewed Medical Literature for Information About the 10 Most Costly Medical Conditions, opened https://www.wikidata.org/wiki/Q28239067) (scholarly-article item, DOI 10.7556/jaoa.2014.035; event is the article's publication; publication date May 2014 matches)", [wikidata](https://www.wikidata.org/wiki/Q28239067)
    "set wikidata of kraenbring_wikipedia_drugs_2014 to Q21090592 (Accuracy and completeness of drug information in Wikipedia: a comparison with standard textbooks of pharmacology, opened https://www.wikidata.org/wiki/Q21090592) (scholarly-article item, DOI 10.1371/journal.pone.0106930; event is the article's publication; publication date 2014, shown as 24 September 2014, matches)", [wikidata](https://www.wikidata.org/wiki/Q21090592)
    "set wikidata of mesgari_systematic_review_2015 to Q22329083 (\"The sum of all human knowledge\": A systematic review of scholarly research on the content of Wikipedia, opened https://www.wikidata.org/wiki/Q22329083) (scholarly-article item, DOI 10.1002/asi.23172; event is the article's publication; publication date February 2015 matches)", [wikidata](https://www.wikidata.org/wiki/Q22329083)
    "set wikidata of b7_chatgpt_release_2022 to Q115564437 (ChatGPT, opened https://www.wikidata.org/wiki/Q115564437) (product item; publication date 30 November 2022 matches)", [wikidata](https://www.wikidata.org/wiki/Q115564437)
    "check manually: mtv_launch_1981 — candidates Q43359 (MTV channel, inception 1 August 1981), plus a separate 'MTV first broadcast day' item linked as main subject from Q5454224 whose Q-id could not be confirmed", [wikidata](https://www.wikidata.org/wiki/Q43359) [wikidata](https://www.wikidata.org/wiki/Q5454224)
    "check manually: b7_mosaic_release — candidates Q381047 (Mosaic; inception January 1993, first publication 23 January 1993, which does not match the Aug 1993 event date)", [wikidata](https://www.wikidata.org/wiki/Q381047)
    "check manually: b7_dancing_baby — candidates Q3401272 (Dancing baby meme/viral video item; no date statement to compare with 1996)", [wikidata](https://www.wikidata.org/wiki/Q3401272)
    "check manually: b7_web_proposal — candidates Q29163691 (Information Management: A Proposal; publication date May 1990, which does not match Mar 1989 or Oct 1990)", [wikidata](https://www.wikidata.org/wiki/Q29163691)
    "check manually: bert_is_evil_1998 — candidates Q827513 (Bert is Evil website; inception 1997, which is the site's creation, not the 1998 mirror-site spread and Webby)", [wikidata](https://www.wikidata.org/wiki/Q827513)
    "no own Wikidata item found for: apollo11_tv_audience_1969, b7_web_proposal_formal, b7_web_to_cern_users, b7_web_announced_newsgroups, slac_first_us_web_server_1991, b7_nokia_sms_feature_1993, vodafone_sms_commercial_1994, b7_sky_cries_mary_1994, b7_mariners_webcast_1995, b7_dancing_baby_ally_mcbeal, b7_sms_cross_network_1999, bert_binladen_poster_2001, b7_selfie_word_first_use, nbc_lazy_sunday_takedown_2006, nature_responds_britannica_2006, finger_biting_video_2007, b7_first_website_restored_2013, b7_selfie_word_of_year, sanger_badly_biased_2020, finger_biting_video_nft_2021, chatgpt_one_million_users_2022, b7_chatgpt_100m_users_2023, b7_first_web_server (only the broad Q1393866 'history of the World Wide Web' carries the alias info.cern.ch)", [wikidata](https://www.wikidata.org/wiki/Q1393866)
    "not searched this run, no Q-id given (search budget exhausted): b7_cornelius_selfportrait_1839, b7_apollo11_broadcast_1969, b7_first_sms, b7_cern_web_release_1993, britannica_fatally_flawed_2006"
  ]
}
```