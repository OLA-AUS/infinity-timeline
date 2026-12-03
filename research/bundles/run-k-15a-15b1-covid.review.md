# Run K 15a (origins) and 15b-1 (vaccines) — import review

Imported 4 Dec 2026 as the new bundle `covid-19`: 81 sources, 60 events, 3 topics (`cov_topic_origin`, `cov_topic_vax_efficacy`, `cov_topic_vax_safety`), 17 claims, 4 groups (`covid_origin_assessments`, `covid_origin_science`, `covid_vaccine_regulatory`, and the umbrella `covid_19_pandemic`).

Both files came from the "Research run H" chat. The "Run K" chat researched its own 15a/15b separately; those are not imported. Further COVID parts should reuse the ids here.

## Changes made at import
- **15a dates were damaged in the paste:** every event carried only its year. Each date was rebuilt from the event's own dateNote (e.g. WHO notification 31 Dec 2019, Proximal Origin 17 Mar 2020, SAGO 27 Jun 2025). The fixed copy is `run-k-15a-covid-origins.json`; the raw paste is kept alongside it.
- **Two links pointed backwards and were reversed:**
  - Biden's 90-day order (26 May 2021) led to the ODNI assessment (Aug 2021).
  - The EcoHealth suspension (May 2024) led to the debarment (Jan 2025).
- **Source URLs corrected:**
  - The Intercept's DEFUSE story now points to its own page (23 Sep 2021) instead of a mailing-list copy.
  - Worobey et al. now points to the Science DOI instead of a EurekAlert release.
- **Checked by search and added as sources:**
  - China's white paper (30 Apr 2025, full text).
  - Reuters via Malay Mail, which also dates the White House lab-leak page to 18 Apr 2025.
  - The Senate HSGAC hearing page for Erdman (13 May 2026).
  - ODNI News Release 11-26 (18 Jun 2026).

## Still open
- **cov_claim_deliberate:** the claimant is unnamed ("proponents of a deliberate-release hypothesis"). A named proponent in their own words is needed, e.g. the Yan et al. preprints.
- **cov_claim_lableak and cov_claim_zoonosis:** each has a combined claimant listing several bodies and people. They could be split into separate claims later.
- **Manual checks the chat listed:**
  - the House Select Subcommittee final report and the minority report;
  - the White House page itself;
  - Zhao Lijian's tweet;
  - DOE "low confidence" and Wray's 28 Feb 2023 remark;
  - the Lancet Commission wording;
  - EcoHealth grant totals and the funding of U.S. Right to Know, DRASTIC and Biosafety Now.
- **Rebuttal to note:** Lawfare (DiResta, 23 Jun 2026) argued the Gabbard documents don't prove ODNI's headline. Recorded in the source note.
- **15b-2:** mandates and courts, treatments, masks, compensation, excess mortality, and ACIP 2025–26.
