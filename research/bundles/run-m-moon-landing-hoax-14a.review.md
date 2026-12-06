# Review: Bundle 14a, Moon-landing hoax claims

Imported from `run-m-moon-landing-hoax-14a.raw.md` as the new bundle `moon-landing-hoax-claims`.

## Added
- 19 events: Apollo 12, 14, 15, 16 and 17 landings; the Apollo 11 retroreflector; Jodrell Bank tracking Eagle and Luna 15; Parkes and Honeysuckle Creek receiving the TV; the last sample container (1973); Kaysing's book (1976); Capricorn One (1978); the Fox special (2001); Aldrin and Sibrel (2002); SELENE's Apollo 15 halo (2008); the lost-tapes report (2009); LRO's first look (Jul 2009) and low passes (2011); Chandrayaan-2 (2021); Rogozin (2023).
- 15 sources, 2 topics (`ml_topic_happened`, `ml_topic_belief`), 30 claims, 7 links, 3 groups (`ml_apollo_landings`, `ml_hoax_claim_history`, `ml_independent_evidence`).
- Every hoax argument has its named counter beside it (flag, shadows, stars, Van Allen belts, crater, tapes, "C" rock, capability, tracking, LM balance).

## Changed from the reply (checked today)
- **Apollo 11** is the landmark event `lm_apollo_11` (added last week), so it joins the landings group and the main topic, with the reflector linked to it (`part_of`). The broadcast events `b7_apollo11_broadcast_1969` and `apollo11_tv_audience_1969` stay in the group too. Apollo 11 now has a debate, so its "not researched yet" note no longer shows.
- **Rogozin:** VOA's fact check (9 May 2023, opened) dates his Telegram post to 7 May 2023 and rates it False. It's added as a source, both for the claim and against it, and the event is now dated to the day. VOA is US-government funded, as its source entry says.
- **SELENE (2008):** VOA confirms JAXA's May 2008 Apollo 15 halo image, so the event no longer rests only on a Wikipedia passage tagged "citation needed".
- **New event `ml_lro_first_look_2009`:** VOA confirms LRO imaged the Apollo 11, 14, 15, 16 and 17 sites in 2009 (imaged 11–15 Jul; NASA's 17 Jul release not opened).
- **Grimes (2016):** the PLOS ONE paper is opened and added as a source. It reports no funding. The Moon figures (411,000 people, 3.68 years) are in tables that didn't render, so they stay attributed to Wikipedia.
- Each claim's `madeAt` is now text, not a number.

## Also fixed in this PR
- An earlier import's source matching treated two TheyWorkForYou pages with different `?id=` as the same page. The 16 June 2025 Commons statement (`src_cse_twfy_casey_2025`) had been merged into the 8 April 2025 one. It's restored, and its evidence on `cse_claim_widerscope` points back at it. The matching now keeps query strings. An audit of every earlier bundle found only one other such merge (a 2024 FEC page), which was only cited in open questions, so no data changed.

## Leads (not entered)
Oberg's 2002 book and its cancellation; the decision not to charge Aldrin and the 9 Sep 2002 date; NASA's "Great Moon Hoax" (2001); MythBusters (27 Aug 2008); Rogozin's 2018 "fly and verify" (AP); the YouGov US/UK, E&T 2009 and VTsIOM 2018 polls; the Luna–Apollo sample exchange; Chang'e 5; Apache Point and Côte d'Azur ranging pages; Swami et al.; Lewandowsky's funding and the Recursive Fury retraction; platform removals; a primary source (ISRO) for Chandrayaan-2's 2 Apr 2021 image and its 3 Sep 2021 release.
