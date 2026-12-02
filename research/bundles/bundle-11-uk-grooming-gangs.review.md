# Bundle 11 (UK grooming gangs): changes made at import

Re-importing the bundle rewrites its files, so re-apply these after any re-import.

## Import (Dec 2026)
- **Danczuk source** (`src_cse_danc`): the bundle linked a re-upload of the GB News clip on Open.Video. Replaced with GB News's own article (June 2025), found by web search. The old link is kept in the source's notes.
- **New event** `cse_appoint` (9 Dec 2025): the Home Secretary appointed Baroness Longfield (Chair), Zoë Billingham and Eleanor Kelly and published the draft terms. Source: `src_gov_iigg_panel_letter` (GOV.UK letter). Added to `uk_grooming_gang_inquiries` and `cse_topic_response`, and linked to `cse_terms` (led_to).
- **Undated sources** (`src_cse_peter`, `src_cse_poldata`, `src_cse_ncanon`, `src_cse_central`, `src_cse_asian`, `src_cse_pressfund`, `src_cse_presscode`): the importer used the checked year (2026), as for other undated pages.
- **Checked by web search:**
  - The final terms of reference (31 Mar 2026, chair Baroness Longfield).
  - The Scottish Jay Inquiry (set up 11 Nov 2026, terms set out 5 Nov 2026).
  - Press reports of the audit giving "21% Asian" as the Greater Manchester figure, which is what the bundle's comparator question is about.

## Not changed
- **The comparator dispute:** the claim and open question (20.9% matches Manchester city, 13.6% is Greater Manchester in TS021) are kept as sent. The census figure comes from a housing provider's copy of the table (`src_cse_atlas`) and the ONS Manchester profile. ONS/Nomis TS021 opened directly is on the research list.
- **Open questions:** kept in the bundle file (they include the bundle's own evidence counts).

## After the first CI run
- **Jay report** (`src_cse_jay`): moved from a copy on Perth & Kinross Council's site to Rotherham council's own download page.
- **Drew Review** (`src_cse_central`): dated 23 March 2016, author John Drew (it had the checked year).
- **Hand-checked links** added to `research/link-checks.json`: Drew Review PDF, ITV Huddersfield and Newcastle pages, HCWS1492.
- **Still to open by hand:**
  - The Hansard debate of 16 Jun 2025.
  - Two Sky News pages.
  - The Commons Library CBP-10208 PDF.
  - Oxfordshire's cabinet pack of 26 Nov 2013.
  - Peterborough's overview PDF.
