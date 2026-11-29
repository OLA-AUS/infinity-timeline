# Review notes: bundle 1c (city expulsions, Anderson–Johnson–Koyama 2017 data)

Imported with `npm run import:research` together with bundle 1 v2.

- 821 city events, 24 groups (one per present-day country, plus "cities and towns"), 113 links, 4 sources.
- Every event is dated to the single year the dataset codes. Decree/deadline dates still need the Encyclopaedia Judaica city entries.
- 11 records the authors themselves excluded (no Jewish community coded that year) are kept and say so in their date note; they should not be counted as confirmed expulsions.
- 65 city names were corrected for damaged characters; the original spelling is in each event's date note.
- Country labels are present-day countries (Strasbourg → France, Breslau → Poland), not the ruler at the time. Code 25 → Slovenia is inferred from coordinates.
- National clusters (England 1290, France 1306, …) aren't yet linked as `part_of` the national expulsion except Spain 1492 and Portugal 1497.
- Left out for now: topic `ajk_city_expulsion_counts` (785 / 795 / 821 totals). It belongs to the whole dataset, not one event, so it needs a group panel to sit on.
- Pogrom totals differ between the paper and its appendix (545 / 614 / 616 / 704); not reconciled.

## Duplicates found after merging (PR after #37)

Checking researched entries against dataset rows found two expulsions recorded twice:
- Cologne 1424: `expulsion_cologne_1424` and the dataset row `ajk_expulsion_cologne_1424`.
- Prague 1744/45: `expulsion_prague_1745` (decree December 1744, deadline 31 January 1745) and the dataset row `ajk_expulsion_prague_1745` (coded 1745).

They are paired in `research/same-events.json`. Both files stay; the dataset row is marked `sameAs` and the researched entry cites both. The groups now count 842 (all) and 826 (cities and towns).

Not duplicates, but worth knowing when reading the totals: a national expulsion (e.g. England 1290) and the expulsions of its towns (20 English towns in 1290) are separate records by design, one per place. Only Spain 1492 and Portugal 1497 link their towns with part_of so far. No other city appears twice within two years in the dataset.
