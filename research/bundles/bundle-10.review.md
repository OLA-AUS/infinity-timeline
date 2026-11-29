# Bundle 10 review: alliances and aid (30 Nov 2026)

Imported `bundle-10-alliances-and-aid.json` (identical to the JSON in the research's reading edition): 97 events, 95 sources, 9 links, 11 groups, 11 debates (33 claims). Companion data: `bundle-10-us-aid-rankings.csv` (top five US recipients by nominal obligations for every period FY1946–FY2023 and the 1976 transition quarter, 395 rows).

## Checked on import
- **US aid ledger:** the country-summary file (GitHub blob `aabe887…`, 2,326,202 characters) was read from the public repository. Every CSV row, the nominal cumulative top five (Israel, Afghanistan, Egypt, Iraq, Ukraine) and the constant-dollar top five (Israel, Egypt, Afghanistan, South Vietnam, Iraq) recompute exactly (obligations, transaction type 2, regional aggregates left out, FY2024 left out of the totals because it is partial).
- **DataLumos archive:** linked by DOI (10.3886/E220227V2), as in bundle 8.

## Same events already on the timeline (paired in `research/same-events.json`)
- `aid_egy_treaty` = `egypt_treaty`, `aid_egy_fin` = `treaty_finance`, `aid_tai_review` = `taiwan_review` (bundle 8)
- `aid_ukr_bud` = `budapest_assurances`, `aid_pak_press` = `pressler_cutoff` (bundle 9)
- Not paired: `aid_egy26` (the FY2026 act's Egypt provisions) and bundle 8's `appropriation_2026` (its Israel provisions) describe different parts of the same law.

## Worth knowing
- Later releases (CRS FY2023, the FY2024 tabulation, Pew and USAFacts FY2025) use different vintages or measure disbursements, so they are separate events, not corrections of the ledger.
- Relevance scores are all 0.8 (editorial fit, not probabilities). Many funders arrays are empty: no item-level sponsor was found.
- Wikidata ids: none assigned.

## Hand checks of blocked links (30 Nov 2026)
- GAO-22-105988 ($54.6bn, mostly purchases), the OECD's April 2026 release and DCD(2026)8 ($174.3bn, 0.26% of GNI), Chatham House's Sri Lanka chapter and the JAMA PEPFAR study (OR 0.84) confirmed by search.
- The IMF Egypt staff report (Country Report 24/98) and the DataLumos DOI block the checker; both confirmed.
- Worth adding later: a 2020 PLOS ONE replication of the JAMA PEPFAR study that reached the same result for 2004–2008.
