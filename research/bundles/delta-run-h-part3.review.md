# Review: Run H part 3 (uk-grooming-gangs, part 1 leftovers)

Imported from `delta-run-h-part3.md` on 3 Dec 2026.

## Added
- `cse_hac_cps_evidence_20121113`: Starmer and Afzal's evidence to the Home Affairs Committee (HC 494).
- `cse_oldham_council_motion_20240710`: Motion 1. "Carried unanimously" is now confirmed by search (LDRS report of the meeting), so it is in the summary. Linked `led_to` → `cse_oldham_letter_2024`.
- `cse_rotherham_sentencing_20161104`: eight men sentenced, per ITV. Linked `part_of` the Rotherham series. The operation name and ITV's "April 2016" date for the brothers (vs 26 Feb 2016 on file) are flagged as unresolved.
- Claims:
  - Starmer on credibility tests (refines `cse_claim_system`; reuses `claimant_keir_starmer`);
  - Katie Lam for a national inquiry;
  - the Government's Jan–Apr 2025 case for an audit plus local inquiries, which opposes Cooper's later statutory-inquiry claim. This is the same government's earlier position, kept as dated.
- Evidence: two Commons statements on `cse_claim_categories`; Afzal's 2012 remark on `cse_claim_national`.
- Part 1 events gained the primary sources (HC 494, the Span review PDF, both Commons statements).
- `cse_rochdale_cps_2009` is narrowed to July–August 2009, with the review's own conflict noted. The 26 Aug 2009 date stays unconfirmed (search didn't find para 5.40).

## Ownership (rule 7)
Notes added by publisher:
- **GB News** (four sources): Marshall and Legatum, £142m of losses.
- **Telegraph** (one, Apr 2025): in a Lloyds-controlled sale; Axel Springer since 30 Jun 2026.
- **Independent** (three): the 2019 CMA shareholdings, marked as 2019.
- **DMGT:** confirmed private (Press Gazette, Dec 2021; delisted Jan 2022). No Mail source is on file to attach it to yet.

## Fixed
- The importer replaced `uk_grooming_gang_inquiries` and `uk_grooming_gang_cases` with only the new events (and null titles). Both are restored from main, with the new events added.
- The Span review PDF is already on file as `src_cse_gmchr`.

## Still open
- Para 5.40's 26 Aug 2009.
- HC 68 ("charged in June 2011") and the BBC 2011 report.
- The verdict date and operation name for the Nov 2016 trial.
- Sageer Hussain's 2025 conviction and sentence date (7 vs 11 Nov).
