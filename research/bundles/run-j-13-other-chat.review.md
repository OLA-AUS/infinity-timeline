# Run J: the other chat's 13a, 13b and 13c — harvest review

The "Research run H" chat researched Bundle 13 in parallel with the chat whose 13a and 13b are already live (PRs 98 and 102), using different ids. This PR keeps everything already on file. It imports only what is new, maps duplicates onto the existing ids, and adds the duplicates' sources to the existing events.

## What's new
- **13a, 10 events:**
  - E. A. Ross (1901), Barrès (1893–1900), Raspail (1973);
  - Génération identitaire's founding (2012);
  - Camus's 2015 appeal, Auch conviction (2020), Agen appeal (2022) and Paris acquittal (2022);
  - the Poitiers convictions (7 Dec 2017);
  - the Conseil d'État interim ruling (3 May 2021).
- **13a, 11 claims:**
  - in `gr_topic_origins`: GWU continuity, J.-Y. Camus, Lebourg (Binet), Bergmann, T. C. Williams, ISD, Honsik ("Kalergi plan"), De Bruin;
  - in `gr_topic_orchestrated`: Renaud Camus's "replacist" elite agency, Freeman's client politics, Ekman.
  - The UN claim was merged into `gr_claim_un_not_a_plan`.
- **13b, 14 events:**
  - the NZ Royal Commission (26 Nov / 8 Dec 2020), which finds the Christchurch attacker's ideology was based on the Great Replacement theory;
  - Crusius's state plea (21 Apr 2025);
  - Zemmour's programme (Dec 2021), his first-round result (10 Apr 2022) and the Cassation ruling (2 Dec 2025);
  - the Harris/Challenges poll (Oct 2021);
  - Orbán at Tusványos (23 Jul 2022) and Lollobrigida (18–19 Apr 2023);
  - official data: US Census 2020, ABS 2021, StatCan 2021, ONS 2021, INSEE 2023, Eurostat 2024.
- **13b topic and claims:**
  - new topic `gr_topic_belief` (French poll);
  - new claims: Census Bureau on definitions; Zemmour's descriptive use; ADL ("cover"); Broder (mainstream use).
- **13c, all new:**
  - Stoddard (1920);
  - Sellner's UK refusal (2018), the Graz trial and appeal, the Swiss stop and the Potsdam ban and its suspension (2024);
  - Correctiv's Potsdam report, the protests, "Remigration" as Unwort 2023, and the Hamburg (2025) and Berlin (2026) rulings;
  - the federal Buffalo complaint (June 2022);
  - the Yahoo/YouGov poll (May 2022);
  - Tarrant's Court of Appeal ruling (30 Apr 2026);
  - new topic `gr_topic_value` with Biden, Legrain, Kaufmann and Sellner;
  - group `gr_identitarian_legal`.

## Corrections to events on file
- **`gr_ev_buffalo_attack`:** now records that the federal complaint and the NY Attorney General's report tie the attacker's motive to "replacement".
- **`gr_ev_biden_2015_remarks`:** now dated 17 Feb 2015, with a summary of what he said.

## Merged, not duplicated
- **Events:** the attacks and court cases, Carlson/ADL/Fox, Pécresse, AP-NORC, StatCan 2041, Grant, Roosevelt, Coudenhove-Kalergi, Lane, Eurabia, Camus's speech, book and conviction, the Poitiers occupation, GI's dissolution, and the Conseil d'État merits ruling.
- **Topics:** `gr_topic_demography` became `gr_topic_demographic_change`, and `gr_topic_usage` became `gr_topic_meaning`.
- **Claims:** two were dropped as repeats (StatCan projection; AP-NORC belief).
- **Sources:** those with the same URL as one on file were reused.

## Fixed at import
- **Self-links removed:** two pairs of duplicates mapped onto the same event, which produced links from an event to itself.
- **`gr_claim_elite_agency`:** its parent (`mig_claim_camus`) is in another topic, so it is now a top-level claim.

## Still open
- **Manual checks the chat listed:**
  - the full Royal Commission volumes at the cited pages;
  - Orbán's speech transcript;
  - the Zemmour posts mirrored on Goodreads, against the originals;
  - the Camus/Lebourg book page.
- **Reserved, not sent:** `gr_claim_un_blueprint`, because no named proponent was found citing the UN paper as proof of intent.
