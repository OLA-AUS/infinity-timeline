# Review notes: bundle 4 (social media and the internet, 4a + 4b)

Imported together: 39 events, 46 sources, 2 debates (6 claims), 5 groups, 6 links.

## Repairs and changes
- **JSON:** 131 pasted citation links removed and 7 links with look-alike characters fixed, automatically by the importer.
- **Feeds debate:** "Do algorithmic feeds increase polarisation?" had no events, so it now sits on the two feed-experiment events (Meta–academic 2023, X 2026).
- **Odgers link:** Odgers's Nature review now links to the publisher via its DOI, not the university-hosted copy the research run read.
- **Wikidata IDs:** a new CI step (`npm run check:qids`) looks each one up on Wikidata. It found two wrong ones: Weibo's (Q16683 is Cardona, a town in Catalonia) and Snapchat's (Q1068473 is "educational technology"), so both were removed. App Store, Telegram and GDPR check out.
- **Duplicates:** none of these events were already on the river from Wikidata.

## Worth knowing
- **User numbers:** these are company-reported, and each company defines its metric differently (MAU, DAU, DAUq, members), so they can't be compared directly.
- **Litigation dates:** several 2026 litigation dates come from Meta's own 10-Q filings. These are primary sources, but Meta is a party to the cases.
- **National Academies funding:** the report's funders are listed. As always, funding is context next to the evidence, not proof.
- **App Store overlap:** the gaming follow-up (3c) also asks for the App Store (2008). When it arrives, pair it with `app_store_opens` in `research/same-events.json`, or ask the research chat to reuse that id.
- **Gaps:** pre-2004 precursors, Facebook/Twitter/Instagram/TikTok launches, Section 230, Cambridge Analytica and most US Supreme Court cases are still open. See openQuestions.

## Sources checked by hand
All 46 exist. The ones that blocked the automatic check were opened or found by hand:
- **SEC filings:** opened directly. The figures match, with one exception: Twitter's S-1 says more than 215 million monthly users, not 200 million, so that event is corrected.
- **Other pages:** the Australian fact sheet, eSafety, Axios, Forbes, Odgers's Substack and the Science paper were also confirmed.

## Leads for a follow-up
Meta's Q3 2026 10-Q also reports large later outcomes, none of them in this bundle yet:
- New Mexico public-nuisance judgment (6 Aug 2026, about $567m abatement, stayed).
- A $25 billion New Mexico Unfair Practices Act penalty (21 Oct 2026; Meta intends to appeal).
- A multistate attorneys-general agreement (August 2026, up to about $18.59bn).

They'd need adding with the 10-Q and an independent source.

## Bundle 4b v2 (29 Nov 2026)

Merged with v1 (`npm run merge:bundle`) into `bundle-4b-social-media-regulation.merged.json`; nothing from v1 was dropped.

- **New Mexico:** two separate cases. Youth-safety: $375m jury penalty (24 Mar 2026, v1 stands) then a $567m abatement order (6 Aug 2026, later stayed). Privacy: jury verdict 25 Sep 2026, $25bn penalty 21 Oct 2026 (independent source: Insurance Journal / Bloomberg).
- **Multistate AG agreement:** August 2026, up to about $18.59bn per Meta's 10-Q; press figures lower ($16.7bn–$18bn), noted in the date note.
- **US v. Google:** final judgment 5 Dec 2025, appeal 16 Jan 2026, partial stay denied 7 May 2026, all from the court's own order.
- **Sources without URLs:** 20 v1 records restored by id. v1's TikTok, eSafety and X dates kept (v2 gave only the month or year).
- **Debate claims:** v2's evidence said "v1 locator" without re-checking. The checked v1 evidence is used instead; 4 v2 items that v1 never had were left out (the merge tool now does this automatically).
- **Party-only dates:** many 2026 litigation dates rest only on Meta's 10-Q (Meta is a party). Each is flagged in its date note; they need independent confirmation.
- **Not yet in:** Section 230, COPPA, PAFACA, KOSA (congress.gov blocked), Cambridge Analytica, UK OSA duty dates, Australian High Court challenges. Wikidata ids all empty in v2 (v1's ids kept).
- The research report says 44 events; the JSON has 40.
- **Checked by hand against Meta's Q3 2026 10-Q (legal note):** every 2026 litigation date and amount in the bundle matches it: NM privacy verdict 25 Sep and $25bn penalty 21 Oct; NM youth-safety $375m (24 Mar), $567m abatement (6 Aug), motions to vacate 8 Sep, stay (no date given); 52-AG agreement August, up to ~$18.59bn ($12.7bn over 10 years, $75m costs, ~$5.3bn contingent; excludes Florida, New Mexico, USVI); FTC ruling 18 Nov 2025, appeal 20 Jan 2026; JCCP first trial 27 Jan, verdict 25 Mar ($6m, 70/30), third dismissal 20 Aug, consolidated trial 28 Oct; school bellwether settled May 2026; DSA minors findings 29 Apr and 10 Jul; DMA appeal 4 Jul 2025. The 10-Q doesn't name K.G.M. (NBC does). These still rest on a party's filing.
- FTC 2019 release (24 Jul 2019) and Justia's Gonzalez v. Google page (18 May 2023) both confirmed.

## Run 4-B: 4a v2 and 4c (30 Nov 2026)

From `bundle-4-run4b.md` (two bundles; 94 escaped footnote markers and 2 look-alike-character links fixed by the importer).

**4a v2**, merged with v1 into `bundle-4a-social-media-platforms.merged.json`. v2 re-sent only 5 events; the 16 others and their 19 sources come from v1 unchanged.
- iPhone split in two: announced 9 Jan 2007 (`iphone_first_generation`) and on sale in the US 29 Jun 2007 (`iphone_us_sale_2007`, new). Apple releases plus CNBC.
- App Store: 10–11 Jul 2008 (iTunes on the 10th, on the phone on the 11th). The merge tool would have kept v1's single day; the range was put back by hand, as the report explains it. Apple's 10-million-downloads release and Computerworld added.
- Bluesky: invite beta 17 Feb 2023 (rests on data.ai via TechCrunch; no Bluesky post found), open to all 6 Feb 2024 (Bluesky's blog and post, Shacknews, TechCrunch).
- Wikidata: Weibo Q92526 (CI checks it). Snapchat stays empty (v1 had none stored). App Store and Telegram unchanged.
- Kept from v1: `src_digitaltrends_appstore_2018` stays on the iPhone event (v2 replaced it, not for its stance), v1's places, the 4b topic on the feed-experiment event and 3c's App Store → Angry Birds link (the re-import had dropped the last two; restored). v1 group titles and descriptions kept; new members added.
- v1 sources still not re-opened: Simon (TIME, CHM), Weibo F-1, Telegram FAQ, the S-1s and filings, Forbes Bluesky pieces, TechCrunch G1, NASEM, Science and Nature papers. Teen-smartphone figure could move to Pew's Dec 2024 teens report once opened.

**4c early social web** (new): 17 events, 26 sources, 1 link, 3 groups, 1 topic (`adoption_over_time`: Pew and ITU only).
- Facebook: Feb 2004 launch (month only, TIME), News Feed 5 Sep 2006 (some say 6 Sep), open to all 26 Sep 2006, Like button 9 Feb 2009 (Fast Company ME republication), 1 billion MAU 14 Sep–4 Oct 2012 (reached vs announced).
- Instagram: 6 Oct 2010; Facebook deal 9 Apr 2012 (release, S-1/A, press); ranked feed Mar–Jun 2016; newer posts first 22 Mar 2018 (`response_to` the 2016 change, per TechCrunch).
- Twitter: Musk's purchase closed 27 Oct 2022 (Twitter 8-K). Threads: 5 Jul 2023 Pacific time, 6 Jul in Asia.
- Independent figures: Pew 7% (2005) and 65% (2015) of US adults; Pew 2024 platform use; ITU 5.8bn (2024, revised from 5.5bn) and 6.0bn (2025 nowcast). Pew's 2005 figure is 5% in later fact sheets (only third-party copies seen); 7% used.
- Weaker: HuffPost contributor post (wording only; misdates the year), Fast Company Middle East, SixDegrees year only (boyd & Ellison read only in part), Facebook's launch day unconfirmed. Most user counts are company-reported.
- Not yet in: CBBS, Usenet, The WELL, AOL, Classmates, LiveJournal, Friendster, MySpace, LinkedIn's launch, Twitter 2006 and the X rename, Tumblr, WhatsApp, Pinterest, WeChat, Discord, Mastodon, Reddit, Musical.ly/TikTok, Twitter's 2016 and Facebook's 2018 feed changes, Threads 100m MAU. Wikidata ids all empty; no cross-bundle links.
- Link check (30 Nov): the @bsky.app post answered 404 and couldn't be found, so `src_bluesky_post_2024` now points to the blog post it linked (Join Bluesky Today (Bye, Invites!), 6 Feb 2024, confirmed by search). Nine blocked sites confirmed by search (`research/link-checks.json`). The Drum wasn't found; the 14 Sep 2012 figure it carries is confirmed by Reuters (via CSMonitor) and Al Jazeera. Wikipedia's Instagram timeline calls the 6 Oct 2010 app "Burbn beta" and dates the renamed stable release 12 Oct; MacStories and Britannica give 6 Oct.

## Run 4-C: 4b debates delta (30 Nov 2026)

From `bundle-4b-social-media-regulation.debates.md` (80 footnote markers removed). Prepared as `…debates.json` and merged into `…merged.json`, keeping all of v2.
- **Under-16 ban (new topic `under16_social_media_ban`):** 5 events, 3 new sources (NPR on Reddit, AHRC, ANU Reporter), 6 claims. For: the Australian Government and eSafety. Refines: eSafety's own compliance gaps. Against: AHRC, the academic open letter and Reddit (as claimant). No independent outcome study yet.
- **Duplicates:** the delta's eSafety PDF is v2's `src_esafety_compliance_mar2026`, so its id was mapped to that. `au_smma_rule_amended_2026_03_25` and `esafety_compliance_update_2026_03` repeat v2's `au_amendment_rules_2026` and `esafety_compliance_update_2026`, so they're paired in `research/same-events.json`.
- **Teen mental health:** adds the Surgeon General's 2023 advisory (`claim_sg_precautionary`) and Allcott et al. 2020 (`claim_allcott_deactivation_rct`; adults, not teens). No new sources on the no-harm side.
- **Feeds and polarisation:** adds the Nyhan (Nature), González-Bailón and Guess reshares (Science) 2020 Election Project papers (summary pages; full texts blocked) and Wagner's "independence by permission" interview.
- **Kept from v2:** the delta rewrote `claim_haidt_causal`, `claim_odgers_no_evidence` and `claim_guess_no_polarisation` from its brief. v2's checked text, steelman and "falsifiable by" are kept; only the new claimant descriptions (stake notes) and new evidence come from the delta. v2 topic titles and event lists are kept.
- **Evidence marked "existing 4b source":** this wasn't opened in the run. Where v2 has the same source on that claim, v2's checked item is used. Otherwise it's left out: Haidt's own post on his claim; Odgers' Nature piece, NASEM and her Substack on hers; NASEM on the Surgeon General claim; Orben on the Allcott claim. They can return once checked.
- **Fixes:**
  - The importer now keeps a relevance written in words at the front of the evidence note; it used to become 0.5 with the wording lost.
  - The feeds topic on the site was still v1, because the v2 import (PR 47) ran without bundle 4a, which holds that topic's events. This import includes 4a (only the topic file kept), so v2's and this run's changes now show.
- **Not cited, open questions only:**
  - eSafety's "Early days, early insights" evaluation (31 Jul 2026; 52.4% → 42.1%).
  - The High Court hearing (3–4 Nov 2026, judgment reserved).
  - The signatory-count conflict (150+ / about 140 / 140).
  - The penalty increase to $99m.
  - The Bursztyn et al. ban study.
  - Ferguson's meta-analysis and its reanalysis.
  - Stake notes for Twenge, Orben, Przybylski and Ferguson.
  - The Section 230 debate.

## Run D (deltas to 4c and 4b, Dec 2026): hand changes at import
Re-importing either delta rewrites these files, so re-apply the following.
- **Groups:** the delta's groups listed only Run D ids, so `early_social_web`, `feed_changes` and `social_platform_launches` were merged with their earlier members.
- **Gonzalez and Taamneh:** the delta replaced the earlier date sources of `gonzalez_v_google` and `twitter_v_taamneh`. `src_justia_gonzalez_2023` and `src_scotus_taamneh_2023` were added back next to the new ones.
- **Section 230's enactment** (`section_230_enacted`): dated 8 Feb 1996 from `src_govinfo_plaw_104_104` and `src_clinton_signing_telecom_1996`. A link to `reno_v_aclu` was added.
- **New event** `eo_14029_revokes_13925_2021` (`src_eo_14029`). The EO 13925 date note mentions EO 14148 (`src_eo_14148`) without claiming whether EO 13925 was revived.
- **New links:** `musk_acquires_twitter_2022` led to `twitter_renamed_x_2023` (CNBC). The new Section 230 events were added to `platform_law_us`.

## Run D part 1 (4c launches, Dec 2026)
- **All 12 events are new.** Nothing on file was overwritten except `src_linkedin_s1_2011`, which kept its earlier author and note.
- **`twitter_algorithmic_timeline`:** the delta used this id for the February 2016 opt-in timeline, which is on file as `twitter_ranked_timeline_2016`.
  - The topic `twitter_ranked_timeline_default` points to the existing event.
  - The link to `twitter_ranked_timeline_default_2016` was added by hand (the importer drops links whose start isn't re-sent).
  - That event's "default-on unverified" note now points to the March 2016 event.
- **Groups:** LinkedIn, Reddit, Twitter's public opening, Tumblr and WhatsApp were also added to the existing `social_platform_launches` group, as well as the delta's own two groups.
- **`the_well_launch_date`:** the topic has no claims yet. Neither February nor 1 April 1985 came from an opened page.
- **After CI:** the Forbes India link answered 404 (also when percent-encoded), so `src_forbes_2014_whatsapp` now points to Forbes's own 19 Feb 2014 profile by Parmy Olson, which gives the 24 Feb 2009 incorporation in California.

## Run D part 2 (4b Section 230, Dec 2026)
- **Events already on file under other ids** were merged into the existing events (sources added, dateNote replaced by the fuller 2 Dec 2026 status) and the new copies removed:
  - `eo_13925_signed_2020` → `eo_13925_2020`. It now has an end date (revoked 14 May 2021); revival after EO 14148 is still unresolved.
  - `eo_14029_revokes_2021` → `eo_14029_revokes_13925_2021`. End date 20 Jan 2025.
  - `sunset_section_230_act_introduced_2025` → `sunset_section_230_act_2025`. It got the BILLSTATUS status and the identical H.R.10332.
  - `cda_section_230_enacted` → `section_230_enacted` (link target).
- **Duplicate sources:** `fr_eo13925_2020` → `src_eo_13925` and `fr_eo14148_2025` → `src_eo_14148` (same URLs). Their notes were appended.
- **Topic:** the delta's `section_230_reform` is `section_230_fit_for_purpose`. Six new events and five claims were added to it by hand:
  - EFF (keep).
  - Trump EO 13925 (narrow).
  - Congress on FOSTA (carve-out), with GAO refining it.
  - Hageman (sunset), as a child of Graham's repeal claim.
  - The delta's combined Graham+Hageman claim was split. Graham's repeal claim already existed, so it got two new evidence items (BILLSTATUS for, GAO against).
- **Links** to Section 230's enactment were added by hand (the importer drops links whose end isn't re-sent).
- **`twitter_v_taamneh`** kept its earlier sources, topic and link to Gonzalez, and gained the slip-opinion PDF.
