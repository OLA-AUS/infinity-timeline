# Run J 13b (Great Replacement: spread, cited documents) — import review

Imported 3 Dec 2026: 12 new sources (+3 added by review), 20 events, 3 topics, 1 group.

## Changes made at import
- The pasted bundle had citation links inside 23 JSON keys (`"field"`, `"sources"`, `"falsifiableBy"`, `"claimant"`); the stored copy has those keys repaired so it re-imports cleanly.
- `src_gr13b_statcan_2022` was the same URL as `src_mig_canproj`: repointed to the existing source.
- Links the importer drops across bundles restored: `gr_ev_statcan_2041 → mig_projcan`, `gr_ev_insee_2021 → mig_frlaw` (part_of).
- Group `great_replacement_spread` gets back `unite_the_right_rally` (movements-2000s-2020s-6b-online-culture).
- Claim text of `gr_claim_deliberate` no longer carries the chat's "(conspiracy claim)" label; the topic summary still points to `mig_claim_plot`.
- Checked by search and added as sources:
  - Gendron state sentence on 15 Feb 2023 by Judge Susan Eagan (NPR) — event date now day-precise.
  - Tarrant: life without parole, first in New Zealand (RNZ).
  - Crusius state plea and sentence on 21 Apr 2025, Judge Sam Medrano (Texas Tribune).

## Still open (from the bundle's openQuestions)
- No opened source says the Christchurch or El Paso attackers cited the "great replacement"; Buffalo's federal complaint (rifle inscription) is snippet-only. Event texts don't claim it.
- Carlson's 8 Apr 2021 words, the ADL letter, Lachlan Murdoch's reply, the NYT "American Nationalist" counts: snippet-only.
- Biden 2015 exact words (C-SPAN, 17 Feb 2015 summit).
- US Census 2020 57.8%, ONS 74.4%/81.7%, Eurostat 9.9%, Zemmour 7.07%: held back. (UN report: the un.org PDF now 404s; source repointed to the UN Digital Library record, which gives ESA/P/WP.160, 21 Mar 2000, so the event date is now day-precise.)
- Scholarship for `gr_topic_orchestrated` (Obaidi 2022, Ekman 2022, Freeman 1995, de Haas 2023) left for 13c.
- `gr_claim_deliberate` (gr_topic_orchestrated) and `mig_claim_plot` (mig_topic_intent) are both Carlson's deliberate-change claim. Keep both for now; a later PR can merge the topics or cross-link the claims.
- Wikidata Q-ids for the three attacks not set yet, so bulk copies may show twice until Run G adds them.
