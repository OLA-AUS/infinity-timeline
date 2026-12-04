# Run K (deep research chat): Bundle 15 COVID-19, parts 15a–15e — review

Ten replies from the "Run K" deep-research chat (`run-k-deep-15*.raw.md`). It researched its own 15a and 15b with different ids from the version already on file (PR 103), then went on to 15b replies 2–3, 15c (two parts), 15d (two parts) and 15e (two parts). The ten bundles were merged into one (`run-k-deep-covid.harvest.json` holds only what was new) and mapped onto the ids on file.

## Mapped onto items already on file
- **29 events** were the same as events on file, so their sources were added to the existing events instead: first cases, WMHC notice (→ `cov_who_notification_2019`), market closure, Lancet statement and addendum, Zhao's tweet (→ `cov_zhao_fortdetrick_2020`), Proximal Origin, Facebook ban and reversal, WHO–China report, Tedros, Biden's 90-day review, DEFUSE, DOE and Wray (both → `cov_doe_fbi_2023`), ODNI 2023, Slack release 2023, Crits-Christoph, House final report, debarment, White House page, SAGO, the Pfizer and Moderna EUAs, ATAGI under-50s, ACIP myocarditis, the Lancet reinfection meta-analysis, Janine Small, Nordic Moderna.
- **Topics:** `cov_topic_vaccine_effectiveness` → `cov_topic_vax_efficacy`; `cov_topic_vaccine_safety` → `cov_topic_vax_safety`; `cov_topic_natural_immunity` → `cov_topic_vax_efficacy` (its claim duplicated `cov_claim_eff_natural`).
- **Claims merged** (evidence added to the claim on file): lab leak → `cov_claim_lableak`; engineered → `cov_claim_gof`; US origin → `cov_claim_usorigin`; unresolved → `cov_claim_root`; Polack 95% → `cov_claim_eff_root`; transmission untested (Roos) → `cov_claim_eff_transmission_lie`; myocarditis signal → `cov_claim_safe_myocarditis`; AstraZeneca TTS → `cov_claim_safe_tts`; prior infection protective → `cov_claim_eff_natural`.
- **Groups:** vaccine authorisations → `covid_vaccine_regulatory`; origin investigations → `covid_origin_assessments`; key papers → `covid_origin_science`.
- 13 sources matched sources on file by URL and were reused.

## Fixes made here
- **Backwards links:** the 15a reply had four `response_to` links pointing the wrong way (the earlier thing "responding to" the later one): Facebook ban → reversal, Lancet statement → addendum, White House page → China white paper, Biden review → Facebook reversal. All four flipped (two already existed the right way round on file and were merged). A duplicate `led_to` from the GBD to Collins's email was dropped (the `response_to` the other way is kept).
- **Dates checked by search (Dec 2026):** Missouri v. Biden consent decree filed 24 Mar 2026, accepted 25 Mar (was 23 Mar; DOJ and National Review sources added; 10-year term noted against MTSU's "permanent"); Rand Paul's Slack release 21 Jul 2026 (was 22 Jul); Bhattacharya confirmed 25 Mar 2025 and sworn in 1 Apr 2025 (NIH release added); FSMB licence statement 29 Jul 2021 (FSMB release added; was a two-year range); UK Covid Inquiry Module 2 report 20 Nov 2025 (Inquiry release added; was "November").
- **Claim wording:** `cov_claim_lancet_coi` said the editors claimed the statement "concealed" interests; reworded to what the addendum says (the competing interests should have been declared).
- `cov_claim_mandates_low_risk_unethical` (Bhattacharya and Kulldorff) moved to `cov_topic_mandates`, since its parent topic was merged.
- Two silencing-topic claims had parents in the early-treatment topic; cross-topic parents aren't allowed, so they stand on their own.
- Claimant sources set as the chat asked: Kory's Senate testimony for `cov_claim_ivermectin_effective`, the Gautret paper for `cov_claim_hcq_effective`.
- Duplicate evidence lines (same source, same direction) were merged, keeping both notes.
- Event `topicIds` brought in line with the topics' event lists (also fixed 22 missing ones on the Great Replacement topics from earlier harvests).
- One "add evidence" line (ODNI 2023 against Yan's bioweapon claim) was left out: the chat marked its locator unverified.

## Left for later (from the chat's own open questions)
Unopened leads stay out until opened: TOGETHER NEJM full text, ACTIV-6 400, PRINCIPLE, Cochrane Popp 2022, Bryant/Lawrie, the Bangladesh mask trial, DANMASK-19, RECOVERY dexamethasone; UK and Australian vaccine-injury scheme figures; Dowd's book; the John Snow Memorandum (event added from QMUL, link to the GBD still unsourced); the Alphabet letter text; the CHS Event 201 statement (24 Jan 2020); Crimson Contagion; Pfizer and Moderna 10-K revenue lines; the Great Reset book text; Oxfam's "economic violence" framing; Merck/molnupiravir claim (thin). See the raw files' openQuestions for the full list.
