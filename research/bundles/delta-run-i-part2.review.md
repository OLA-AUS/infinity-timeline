# Review: Run I part 2 (western-immigration, checks)

Imported from `delta-run-i-part2.md` on 3 Dec 2026. The importer skipped the three re-sent partial events (no dates), so nothing on file was overwritten. All changes below were made by hand.

## Checks
- **ONS:** 77,000 is confirmed from the bulletin (already on file as `src_mig_onsreal`). `mig_onsfall` now gives inflow and outflow, the nationality split, and ONS's "official statistics in development" status. It does not call the figure final.
- **BKA:** `src_mig_de` now points at the BKA's PKS 2024 summary page. `mig_gcrime` now gives both shares (41.8% including immigration-law offences, 35.4% excluding them), the "Zuwanderer" figures and the BKA's own caveats. These are suspects, not convictions.
- **Police guidance:** `src_mig_gpdf` is merged into `src_cse_gpdf` (same PDF). References in `mig_ukpub` and `mig_topic_record` are repointed.
- **AIC:** confirmed as victims-only for place of birth; `mig_auviol` already said so. The note is added to the source.
- **StatCan:** `mig_cacri` notes that the table counts people accused, by racialized identity: not immigrant status, not convictions.

## Links
- **Folded into existing records:** the NMA, TSHA, CBP-7960, StatCan, SAGE, AIC, UNHCR and Council pages were re-sent under new ids and folded into the records already on file.
- **URLs updated:** IZA (to DP 10605; the number is 10605, not 9081) and BKA.
- **New sources:**
  - `src_mig_wpbump21`: Bump, 9 Apr 2021, a different column from the 13 Apr one on file. Added as evidence against `mig_claim_plot`, marked as opinion.
  - `src_mig_ssmsi24`: SSMSI's provisional 2024 report.
- **Unchanged:** CBP-10910, written evidence 155511 and the Bloomsbury page (still bot-blocked or unopened).

## Evidence
- Clemens & Hunt added for `mig_claim_wageflat`.

## Still open
- SSMSI's final 2024 report (homicide 18%, sexual violence 13%?), to attach to a France crime event.
- CBP-10910 (Windrush compensation: £127m, about 4,000 claims?).
- Murray's ISBNs.
- The Stanford "contracts vs people" point on the Bracero figure.
