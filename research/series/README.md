# Research series

Number series that came with research bundles. The site doesn't show them yet: there's no chart or series view. They're kept here as received, so a later importer can use them without anyone redoing the research.

## Bundle 12 (western immigration)
- `bundle-12-migration-and-violent-crime-series.csv`: 2,575 rows for 13 countries (AUS, CAN, DEU, DNK, ESP, FRA, GBR, IRL, ITA, NLD, NZL, SWE, USA).
  - Columns: `country_iso3, year, series, value, unit, origin, rank, source_id, source_url, definition`.
  - Series:
    - `net_migration`: World Bank WDI, 1960–2025.
    - `international_migrant_stock_share`: WDI, benchmark years 1990–2024.
    - `top_five_stock_origins`: UN DESA bilateral matrix.
    - `intentional_homicide_victim_rate`: WDI/UNODC.
    - `asylum_applications_level_*`: UNHCR, by procedure level.
  - Each row's `definition` says what it measures and what it can't be compared with. Asylum levels must not be added together as unique applicants.
  - The 1990 and 2024 migrant-stock benchmarks are also timeline events (`mig_stock_<country>_<year>`). The years in between are only here.
- `bundle-12-crime-recording-comparison.csv`: one row per country on how crime and origin are recorded, with dated changes, a violent-crime indicator and the limits of each comparison.
  - The `source_ids` match `data/sources/`.
  - Some `opened_urls` still carry tracking parameters or point to copies, for example the German PKS 2024 PDF. The cleaned links are in the source files.
