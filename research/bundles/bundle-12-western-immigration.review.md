# Bundle 12 (western immigration): changes made at import

Re-importing the bundle rewrites its files, so re-apply these after any re-import.

## Import (Dec 2026)
- **Migrant-stock events trimmed:** the bundle had one event per country for each benchmark year (1990, 1995 … 2024): 104 events that are data points rather than events.
  - Kept: 1990 and 2024 for each of the 13 countries (26 events).
  - The 78 in between were not imported. Their numbers are in `research/series/bundle-12-migration-and-violent-crime-series.csv`, and the `migration_measurement` group description says so.
  - To restore them, re-import and skip this step.
- **German police statistics** (`src_mig_de`): the bundle linked a copy of the PKS 2024 PDF on a lock retailer's website. Replaced with the BKA's own page (www.bka.de/PKS2024). The old link is in the notes.
- **Pew 2017** (`src_mig_pewproj`): the bundle linked a copy on euro-islam.info. Replaced with Pew's own PDF (confirmed by web search). Pew's funding note was added: The Pew Charitable Trusts and the Pew-Templeton Global Religious Futures project.
- **Tracking parameters removed** from 11 source links: `?source=`, `?gc=`, `?trk=`, `?hl=`, `?mod=`, `?oref=`, `gaa_*`, `?st_source=ai_overview`, etc. Each old link is in its source's notes.
- **Schengen Agreement** (`mig_scheng`): set `provenance.qid` to Q2822795, so the Wikidata bulk copy of the same event is left out.
- **Carlson claim** (`mig_claim_plot`): the bundle had the ADL page as evidence *for*. The ADL argues against the claim and only confirms he made it, so it was changed to *against*.

## Not changed
- `src_mig_gpdf` is the same police guidance as bundle 11's `src_cse_gpdf`. Both are kept until one is chosen. Pairing them is on the research list.
- The ONS year-to-June-2026 figure (77,000) comes from the bundle. Search only found the release's announcement page, so CI's link check is the only check so far.
- **Open questions** are kept in the bundle file.

## After the first CI run
- **Dead links fixed:**
  - UN *Replacement Migration* (`src_mig_lag`): moved to the UN Digital Library record.
  - NZ Parliament chronology (`src_mig_nz`): linked through the Internet Archive.
  - Te Ara's "Immigration regulation" (`src_teara_immigration_regulation`) added as a second source for `mig_nz`.
- **Hand-checked links** added to `research/link-checks.json`:
  - Statistics Denmark comparability page.
  - Three UNHCR chapters.
  - Statistics Canada's 2025 crime release.
  - Two OECD IMO 2026 chapters.
  - SSMSI Info rapide 31.
  - GAO-26-107425.
- **Still to open by hand** (CI got 403 or timed out):
  - NMA White Australia page.
  - TSHA Bracero entry.
  - Commons Library CBP-7960 and CBP-10910.
  - Washington Post (Bump).
  - StatCan table 35-10-0207-01.
  - SSMSI "Mis en cause" page.
  - SAGE (Clemens & Hunt).
  - Bloomsbury (Murray).
  - IZA (Peri & Yasenov).
  - UNHCR Refugee Convention PDF.
  - Council of the EU history page.
  - Commons written evidence 155511.
  - AIC homicide report.
