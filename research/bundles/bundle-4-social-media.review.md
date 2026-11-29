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
