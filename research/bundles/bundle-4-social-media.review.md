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
