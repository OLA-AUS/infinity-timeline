# Run K deep — COVID leftovers CL1 + CL1b (review)

Raw replies: `run-k-deep-covid-cl1.raw.md` (partial, its check step didn't run) and `run-k-deep-covid-cl1b.raw.md` (restores what CL1 cut, adds the rest). Harvested together: `run-k-deep-covid-cl1.harvest.json`.

## Imported (delta to `covid-19`)
- 25 new events: TOGETHER, ACTIV-6, the Cochrane ivermectin update, PRINCIPLE, RECOVERY dexamethasone and hydroxychloroquine, the Bryant Expression of Concern; WHO's January and June 2020 mask advice, the Surgeon General's "stop buying masks", CDC's cloth-covering advice, DANMASK-19, the Bangladesh trial and the Chikina–Pegden–Recht reanalysis, Cochrane's 2023 statement, Jefferson's reply and Cochrane's 2024 climb-down; Cavanaugh (MMWR); EO 14043 and the CMS staff rule; Makary's 2021 and 2022 op-eds and the 2025 FDA framework; ABIM's 2021 joint statement and misinformation policy.
- 21 claims on the existing topics (early treatment, masks, vaccine efficacy, mandates), each with its claimant: trial groups, Cochrane, Bryant/Lawrie, Jefferson, Merck, WHO, the Supreme Court majority, Makary, ABIM. Thirteen pieces of evidence added to existing claims (ivermectin, HCQ, masks, natural immunity, the Cochrane misreading).
- Group `cov_mask_policy_changes` (2020 mask advice as it changed).

## Changed
- Two events were already on file: RECOVERY stopping the HCQ arm (`cov_recovery_hcq_result_2020`) and Biden v. Missouri (`cov_biden_v_missouri_2022`). The new versions weren't added; their sources went on the existing events, and the ruling links to the CMS rule. Merck's statement text went on `cov_merck_ivermectin_statement_2021`.
- CL1's placeholder link wasn't imported. CL1b's links were mapped onto the four link types; "related" ones were left out.
- Fields "public_health" and "law_policy" don't exist: medicine and politics. ABIM's claim sits in the early-treatment topic, under the claim it answers.
- No dosing anywhere.

## Left as leads
ABIM's McCullough notice, revocation and response; the original Bryant meta-analysis; WHO's 6 April 2020 advice; RECOVERY's June 2020 announcement; Kory's molnupiravir claim (no first-hand source); NIHR funding for PRINCIPLE; BIRD/Lawrie interests; the Bangladesh trial's funders.
