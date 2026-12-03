# Infinity Timeline — 7a Run C part 2 (final automated pass): delta for `cultural-shifts-7a-tv-pill-music-devices`

**TL;DR**
- Two primary sources agree on the Baird dates. The last Baird 240-line transmission was on Sat 30 Jan 1937 (John Wyver). [illuminationsmedia](https://www.illuminationsmedia.co.uk/otd-in-early-british-television-30-january-1937/) The Postmaster General announced the single 405-line standard on 5 Feb 1937, and the Marconi-EMI system alone ran from 6 Feb 1937 (BBC 1958 booklet, p. 9). [my1950s](https://my1950s.com/wp-content/uploads/2022/02/BBCtv-Engineering-OCR.pdf) The new event and the date correction are below. No `led_to` link is sent: Wyver says the Baird contract was cancelled in mid-January, so the decision came before the last broadcast, not after it. [illuminationsmedia](https://www.illuminationsmedia.co.uk/otd-in-early-british-television-30-january-1937/)
- Philips' own heritage story confirms 1 March 1983 for the CD's European introduction, so `philips_cd100_europe_1983` moves to day precision. [philips](https://www.philips.nl/en/a-w/philips-museum/stories/music-box-for-the-future.html) No Sony primary page for the CDP-101 could be opened, so `b7_cd_launch` is not sent.
- No Sony page or opened major-news page gave the 50 million, 100 million or 385 million Walkman totals, so none of the three reserved milestone events is added. `b7_walkman_launch` gets a new summary and sources. Bailey (2006) is added as evidence. Hock, Watkins, Drugs@FDA, Hansard and the printed 1950 census tables (Table 13 and HSUS R 98) all go to the final manual-check list.

**Notes**
- **Opened in this pass:** Wyver's blog post; the BBC booklet (my1950s.com OCR PDF); the Philips "Music box for the future" page; the Afuah/University of Michigan "Sony Memory Stick Walkman" case PDF; the AP report on Gulf News; the RTÉ page (only its header and summary loaded); the 1950 Census of Housing Vol. I Part 1 PDF (only the introduction, pp. I–XXI, extracted); and Bailey's QJE author copy.
- **HSUS Part 2 chR PDF:** it opened but has no machine-readable text, so it is not listed as a source.
- **Blocked:** sony.net (blocklisted), NBC News, Hollywood Reporter, phys.org, H-Net, Semantic Scholar.
- **1950 TV households:** the census introduction confirms what was counted (occupied dwelling units with a set, from a 20% sample, as of 1 April 1950). [census](https://www2.census.gov/library/publications/decennial/1950/housing-volume-1/36965082v1p1.pdf) Neither I nor the helper could read the Table 13 numbers. The helper's findings are in openQuestions and are not listed as sources.
- **Walkman TPS-L2 price (¥33,000):** seen only in search snippets (TechRadar; AFP via Malay Mail), so it is not in the summary. [malaymail](https://www.malaymail.com/news/tech-gadgets/2019/08/11/hit-rewind-sony-walkman-triggers-nostalgia-on-40th-birthday/1779756) [techradar](https://www.techradar.com/audio/the-sony-walkman-turns-45-heres-why-its-still-the-most-iconic-gadget-of-all-time)

```json
{
  "bundle": "cultural-shifts-7a-tv-pill-music-devices",
  "researchedAt": "2026-12-03",
  "scope": "delta: Run C part 2 (final 7a). Mop-up after Run C part 1 (not yet imported): Baird 1937 dates, Philips CD100 day date, Walkman launch sources, 1950 US TV households note, Bailey 2006 evidence, final manual-check list.",
  "sources": [
    {
      "id": "src_b7_wyver_otd_19370130",
      "title": "OTD in early British television: 30 January 1937",
      "type": "journalism",
      "authors": ["John Wyver"],
      "publisher": "Illuminations",
      "publishedAt": 2025,
      "url": "https://www.illuminationsmedia.co.uk/otd-in-early-british-television-30-january-1937/",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Blog post (30 Jan 2025) by television historian John Wyver on the website of his production company, Illuminations. It says Saturday 30 January 1937 was the last day the Baird 240-line system was used, and that the Baird contract was cancelled in mid-January. Funding is not stated."
    },
    {
      "id": "src_b7_bbc_tv_engineering_1958",
      "title": "BBC Television: A British Engineering Achievement",
      "type": "primary_document",
      "authors": [],
      "publisher": "British Broadcasting Corporation",
      "publishedAt": 1958,
      "url": "https://my1950s.com/wp-content/uploads/2022/02/BBCtv-Engineering-OCR.pdf",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "BBC booklet (1958). An OCR copy is hosted by Transdiffusion's my1950s.com. Chapter II 'The Early Days', p. 9, 'Single Standard Adopted': the Postmaster General announced the single 405-line standard on 5 February 1937, and the Marconi-EMI system alone was used from 6 February 1937. [my1950s](https://my1950s.com/wp-content/uploads/2022/02/BBCtv-Engineering-OCR.pdf) This is the BBC's own institutional history."
    },
    {
      "id": "src_b7_philips_music_box_2023",
      "title": "\"Music box for the future\" – CD revolutionized music industry 40 years ago",
      "type": "primary_document",
      "authors": [],
      "publisher": "Koninklijke Philips N.V. (Philips Museum, Heritage Stories)",
      "publishedAt": 2023,
      "url": "https://www.philips.nl/en/a-w/philips-museum/stories/music-box-for-the-future.html",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Company heritage story dated 24 July 2023. It says the Compact Disc Digital Audio System was introduced to the European market by Philips on 1 March 1983, with full-page advertisements. Philips co-developed the CD, so this is the company's own account."
    },
    {
      "id": "src_b7_afuah_sony_walkman_case",
      "title": "Sony Memory Stick Walkman",
      "type": "reference_work",
      "authors": ["Umpai Hrimthepatip", "Nisanat Kulkollakarn", "Sang Yong Lee", "Mani Sethi"],
      "publisher": "University of Michigan Business School (teaching case supervised by Allan Afuah)",
      "publishedAt": null,
      "url": "https://public.websites.umich.edu/~afuah/cases/case27.pdf",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Student-written teaching case set in November 1999; no publication year is printed. pp. 2–3: TPS-L2 introduced 1 July 1979. Citing 'Sony's FY 1998 figures', it gives cumulative worldwide shipments of 186 million cassette, 46 million CD and 4.6 million MD Walkman units. [umich](https://public.websites.umich.edu/~afuah/cases/case27.pdf) These are Sony's own figures, reproduced secondhand. The Exhibit H timeline (cumulative shipments by year) was not reached in the opened text."
    },
    {
      "id": "src_b7_ap_gulfnews_walkman_2010",
      "title": "Sony retiring cassette Walkman in Japan",
      "type": "journalism",
      "authors": ["Associated Press"],
      "publisher": "Gulf News (Associated Press copy)",
      "publishedAt": 2010,
      "url": "https://gulfnews.com/technology/consumer-electronics/sony-retiring-cassette-walkman-in-japan-1.701501",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "AP report from October 2010 (the archive page shows 'last updated 2018'). Sony spokeswoman Hiroko Nakamura said Japanese production of the cassette Walkman stopped in April 2010 and that production would continue in China. It reports 220 million cassette Walkman players sold globally since July 1979; this is Sony's own sales claim." [gulfnews](https://gulfnews.com/technology/consumer-electronics/sony-retiring-cassette-walkman-in-japan-1.701501) [gulfnews](https://gulfnews.com/technology/consumer-electronics/sony-retiring-cassette-walkman-in-japan-1.701501)
    },
    {
      "id": "src_b7_rte_walkman_2010",
      "title": "Sony to cease walkman sales in Japan",
      "type": "journalism",
      "authors": [],
      "publisher": "RTÉ News",
      "publishedAt": 2010,
      "url": "https://www.rte.ie/news/special-reports/2010/1025/137234-sony/",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Dated 25 October 2010. Only the header and summary loaded: 'After three decades and more than 220 million units, Sony has stopped selling its Walkman player in Japan.' [rte](https://www.rte.ie/news/special-reports/2010/1025/137234-sony/) The body text did not load, so the '50 million within a decade' line seen in a search snippet is unverified."
    },
    {
      "id": "src_b7_census_housing_1950_v1p1",
      "title": "U.S. Census of Housing: 1950. Vol. I, General Characteristics, Part 1: United States Summary",
      "type": "primary_document",
      "authors": ["U.S. Bureau of the Census"],
      "publisher": "U.S. Government Printing Office",
      "publishedAt": 1953,
      "url": "https://www2.census.gov/library/publications/decennial/1950/housing-volume-1/36965082v1p1.pdf",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Opened, but text extraction covered only the front matter and introduction (to about p. XXI). Preface: census taken as of 1 April 1950. p. XI: television asked only of occupied dwelling units. p. XII: equipment items are based on a 20 percent sample. p. XX: television counts dwelling units that have a set. [census](https://www2.census.gov/library/publications/decennial/1950/housing-volume-1/36965082v1p1.pdf) Table 13 (p. 1-9), which holds the US count, was not reached." [census](https://www2.census.gov/library/publications/decennial/1950/housing-volume-1/36965082v1p1.pdf)
    },
    {
      "id": "src_b7_bailey_more_power_qje_2006",
      "title": "More Power to the Pill: The Impact of Contraceptive Freedom on Women's Life Cycle Labor Supply",
      "type": "peer_reviewed",
      "authors": ["Martha J. Bailey"],
      "publisher": "The Quarterly Journal of Economics",
      "publishedAt": 2006,
      "url": "https://public.websites.umich.edu/~baileymj/Bailey_Pill_QJE.pdf",
      "isbn": null,
      "doi": "10.1093/qje/121.1.289",
      "funders": ["Vanderbilt University Summer Research Awards Program in Arts and Science", "National Bureau of Economic Research (NBER)"],
      "notes": "Author copy opened; vol. 121(1), pp. 289–320. [oxfordjournals](http://qje.oxfordjournals.org/content/121/1/289.full.pdf+html) Uses state laws on legal age and medical consent to identify the effect of early pill access. [oxfordjournals](http://qje.oxfordjournals.org/content/121/1/289.full.pdf+html) [ssrn](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=652521) The funders are listed in the acknowledgement footnote on p. 289." [umich](https://public.websites.umich.edu/~baileymj/Bailey_Pill_QJE.pdf)
    }
  ],
  "events": [
    {
      "id": "b7_baird_last_broadcast_1937",
      "title": "Last BBC transmission using the Baird 240-line system",
      "summary": "On Saturday 30 January 1937 the Baird 240-line system was used for the last time at the BBC's Alexandra Palace station. From then on the service ran on the Marconi-EMI 405-line system only.", [illuminationsmedia](https://www.illuminationsmedia.co.uk/otd-in-early-british-television-30-january-1937/)
      "field": "technology",
      "kind": "milestone",
      "date": {"earliest": "1937-01-30", "latest": "1937-01-30", "precision": "day"},
      "end": null,
      "dateNote": "Wyver gives Saturday 30 January 1937 as the last day of Baird transmissions. The BBC 1958 booklet (p. 9) says the Marconi-EMI system alone was used from 6 February 1937. [my1950s](https://my1950s.com/wp-content/uploads/2022/02/BBCtv-Engineering-OCR.pdf) The two agree, because the systems ran in alternate weeks and the week after 30 January was a Marconi-EMI week.",
      "place": "Alexandra Palace, London, United Kingdom",
      "wikidata": null,
      "sources": ["src_b7_wyver_otd_19370130", "src_b7_bbc_tv_engineering_1958"],
      "tags": ["television", "bbc", "baird", "united_kingdom", "1930s"]
    },
    {
      "id": "bbc_drops_baird_system_1937",
      "date": {"earliest": "1937-02-05", "latest": "1937-02-06", "precision": "day"},
      "dateNote": "Range = announcement to effective date. The BBC 1958 booklet (p. 9) says the Postmaster General announced the single 405-line standard on 5 February 1937 and that the Marconi-EMI system alone was used from 6 February 1937. [my1950s](https://my1950s.com/wp-content/uploads/2022/02/BBCtv-Engineering-OCR.pdf) Wyver says the Baird contract was already cancelled in mid-January and the last Baird day was 30 January 1937. Later dates (11 or 13 February 1937) appear in some secondary accounts but no opened source supports them; treat them as outliers.",
      "sources": ["src_b7_bbc_tv_engineering_1958", "src_b7_wyver_otd_19370130"]
    },
    {
      "id": "philips_cd100_europe_1983",
      "date": {"earliest": "1983-03-01", "latest": "1983-03-01", "precision": "day"},
      "dateNote": "Philips Museum heritage story (24 July 2023): the CD system was introduced to the European market on 1 March 1983, with full-page advertisements. [philips](https://www.philips.nl/en/a-w/philips-museum/stories/music-box-for-the-future.html) This is Philips' own account. Part 1 used March 1983 at month precision; this pass refines it to the day.",
      "sources": ["src_b7_philips_music_box_2023"]
    },
    {
      "id": "b7_walkman_launch",
      "summary": "Sony put the first Walkman, the TPS-L2 portable stereo cassette player with lightweight headphones, on sale in Japan on 1 July 1979. [malaymail](https://www.malaymail.com/news/tech/gadgets/2019/07/01/the-sony-walkman-turns-40/1766972) [umich](https://public.websites.umich.edu/~afuah/cases/case27.pdf) It made personal listening through headphones on the move a mass-market habit.",
      "sources": ["src_b7_afuah_sony_walkman_case", "src_b7_ap_gulfnews_walkman_2010"]
    },
    {
      "id": "b7_us_tv_households_1950",
      "summary": "The 1950 Census of Housing, taken as of 1 April 1950, asked for the first time whether occupied dwelling units had a television set, using a 20 percent sample. [census](https://www2.census.gov/library/publications/decennial/1950/housing-volume-1/36965082v1p1.pdf) Census Bureau history pages give 5,030,270 households with a set (September 2023 page) and 12 percent of households owning a television (Jason G. Gauthier, 'April 2022: The 1950 Census').",
      "dateNote": "Reference date 1 April 1950 (census day). Counts occupied dwelling units (= households) with a set, even if it was temporarily out of order, from a 20% sample (Vol. I Part 1, pp. XI, XII, XX). [census](https://www2.census.gov/library/publications/decennial/1950/housing-volume-1/36965082v1p1.pdf) The 5,030,270 figure is from the Census Bureau's September 2023 history page (src_b7_census_tv_history_2023). The Census Bureau's April 2022 page (Jason G. Gauthier) does not give that count; it says '95.7 percent owned a radio, and 12 percent owned a television.' Table 13 (p. 1-9) could not be read. Broadcasting (11 June 1951) reported a preliminary census figure of 5,120,000 TV homes (12.3%); this was not opened. [worldradiohistory](https://www.worldradiohistory.com/Archive-All-BC/Broadcasting-Magazine/BC-1951/BC-1951-06-11.pdf) The 9 percent figure comes from a separate trade-based series and probably has a different date and base; this is unverified. A Library of Congress research guide (Laura Jenemann) says 'In 1950 only 9 percent of American households had a television set' but does not name its series, and the Census Bureau's 2023 page cites Historical Statistics (Part 2, Ch. R, p. 796) for it. The figures differ because they use different measures (households vs families), dates (April count vs year-end estimate) and stages (preliminary vs final). Do not average them.",
      "sources": ["src_b7_census_housing_1950_v1p1", "src_b7_census_tv_history_2023"]
    }
  ],
  "links": [],
  "groups": [],
  "topics": [],
  "claims": [],
  "openQuestions": [
    "add `b7_baird_last_broadcast_1937` to group `television_history`",
    "No link sent from `b7_baird_last_broadcast_1937` to `bbc_drops_baird_system_1937`. Wyver (src_b7_wyver_otd_19370130) says the Baird contract was cancelled in mid-January 1937, so the decision came before the last broadcast; neither opened source supports a led_to link. An editor may add part_of if wanted.",
    "add evidence `src_b7_bailey_more_power_qje_2006` to `claim_pill_drove_gains`: for, 0.8, p. 295 (Section I, Introduction), note: early legal pill access before 21 raised paid work among women aged 26–30. [oxfordjournals](http://qje.oxfordjournals.org/content/121/1/289.full.pdf+html) [umich](https://public.websites.umich.edu/~baileymj/Bailey_Pill_QJE.pdf) Quote: \"they are consistent with the notion that the pill catalyzed changes in labor-force participation through the mechanism of birth timing\" (p. 295).", [umich](https://public.websites.umich.edu/~baileymj/Bailey_Pill_QJE.pdf)
    "Bailey 2006 also records the opposing view (p. 290). She quotes Becker (1991) that the 'contraceptive revolution' was 'probably not been a major cause' of falling fertility. [umich](https://public.websites.umich.edu/~baileymj/Bailey_Pill_QJE.pdf) This is Becker's claim, not Bailey's; consider sourcing it separately if a Becker claimant is wanted.",
    "Hock, 'The Pill and the College Attainment of American Women and Men' (FSU Dept. of Economics working paper wp2007_10_01; SSRN 1023042): could not be opened (Semantic Scholar blocked the request). The snippet abstract says early pill access raised women's college enrollment and lowered dropout. [iwpr](https://iwpr.org/wp-content/uploads/2020/07/B381_Contraception-Access_Final.pdf) [iwpr](https://iwpr.org/the-economic-effects-of-contraceptive-access-a-review-of-the-evidence/) Not added as evidence.",
    "Watkins, On the Pill (Johns Hopkins UP, 1998): the book was not opened, and the H-Net review (h-net.org showrev id=3137) was blocked. Snippets say Watkins argues the pill did not cause the sexual revolution; the H-Net review quotes her as saying 'no one ever established a connection between these two phenomenon', but the page number is cut off. [amazon](https://www.amazon.co.uk/Pill-Social-History-Contraceptives-1950-1970/dp/0801858763) [h-net](https://www.h-net.org/reviews/showrev.php?id=3137) Not added as a claimant.",
    "Walkman milestones not added. 50 million (1989) and 100 million (1993): seen only in snippets. The Afuah case Exhibit H snippet gives 'Cumulative shipment: 50 million units in June' 1989 and '100 million units in January' 1993, citing www.world.sony.com. [umich](https://public.websites.umich.edu/~afuah/cases/case27.pdf) The RTÉ snippet says '50 million within a decade'. [rte](https://www.rte.ie/news/special-reports/2010/1025/137234-sony/) Neither was confirmed on an opened Sony or major-news page. 385 million: the Sony 'Time Capsule vol. 20' page (sony.net) is blocklisted, and the AP 30th-anniversary copies (NBC News, Hollywood Reporter) were blocked. The figure comes from an AP report by Yuri Kageyama (1–2 July 2009). The enricher's Bend Bulletin copy loaded only the byline and lead, so the figure comes from a search snippet: 'Sony has sold 385 million Walkman machines worldwide in 30 years as it evolved from playing cassettes to compact disks then minidisks, and finally digital files.' A Washington Times copy (6 July 2009, blocked) adds Sony spokeswoman Yuki Kobayashi. This is still not confirmed in full text. The reserved ids b7_walkman_50m_1989, b7_walkman_100m_1993 and b7_walkman_385m_2009 are left unused.",
    "What each Walkman total counts (from opened sources only): FY1998 = cumulative worldwide shipments of 186 million cassette, 46 million CD and 4.6 million MD units (Sony figures via src_b7_afuah_sony_walkman_case; already on file as walkman_cumulative_shipments_fy1998). [umich](https://public.websites.umich.edu/~afuah/cases/case27.pdf) Oct 2010 = '220 million cassette Walkman players' sold globally (Sony spokeswoman via AP, src_b7_ap_gulfnews_walkman_2010). [gulfnews](https://gulfnews.com/technology/consumer-electronics/sony-retiring-cassette-walkman-in-japan-1.701501) These are Sony's own sales/shipment claims. Shipments and sales are not reconciled.",
    "Possible new event (not sent, not reserved): Sony's announcement of 25 Oct 2010 that cassette Walkman production in Japan had ended (production stopped April 2010; continued in China), [abcnews](https://abcnews.com/WN/sony-retires-walkman-cassette-tape-player-world-news/story?id=11964566) [gulfnews](https://gulfnews.com/technology/consumer-electronics/sony-retiring-cassette-walkman-in-japan-1.701501) sourced to src_b7_ap_gulfnews_walkman_2010 and src_b7_rte_walkman_2010. Editor to decide.",
    "TPS-L2 launch price ¥33,000: seen only in snippets (TechRadar 2024; AFP via Malay Mail 2019); [malaymail](https://www.malaymail.com/news/tech-gadgets/2019/08/11/hit-rewind-sony-walkman-triggers-nostalgia-on-40th-birthday/1779756) [techradar](https://www.techradar.com/audio/the-sony-walkman-turns-45-heres-why-its-still-the-most-iconic-gadget-of-all-time) no Sony page was opened. Not added to the summary.",
    "Sony CDP-101 (1 Oct 1982, ¥168,000): [theregister](https://www.theregister.com/2012/10/01/compact_disc_is_30_years_old/) [semanticscholar](https://www.semanticscholar.org/topic/Sony-CDP-101/12366687) no Sony primary page opened. sony.net is blocklisted, and the sony.com history chapter did not appear in search. `b7_cd_launch` not sent in this part.",
    "Conflict to check: a snippet of the Philips Museum 'Compact disc: the audio revolution' page (philips.nl/en/a-w/philips-museum/stories/compact-disc.html) says CD was introduced in 'November 1982, first in the Japanese market'. [philips](https://www.philips.nl/en/a-w/philips-museum/stories/compact-disc.html) This conflicts with the 1 Oct 1982 Japan launch of the Sony CDP-101. [hifihalloffame](https://hifihalloffame.com/equipment/sony-cdp-101-compact-disc-player/) [theregister](https://www.theregister.com/2012/10/01/compact_disc_is_30_years_old/) It was not opened.",
    "1950 TV households, helper findings (not opened by me; not listed as sources): the Census Bureau history page 'April 2022: The 1950 Census' (Jason G. Gauthier) was opened by the enricher and confirms: '95.7 percent owned a radio, and 12 percent owned a television.' Broadcasting-Telecasting, 11 June 1951 (worldradiohistory BC-1951-06-11.pdf, snippet): preliminary census gives 5,120,000 TV homes, '12.3%' saturation, 42,520,000 occupied units. [worldradiohistory](https://www.worldradiohistory.com/Archive-All-BC/Broadcasting-Magazine/BC-1951/BC-1951-06-11.pdf) HSUS R 98 for 1950 is reportedly 3,880,000 households = 9.0%, but only from low-quality secondary tables; its definition (likely a trade estimate, not the April census count) is unverified.", [pdf4pro](https://pdf4pro.com/view/number-of-tv-households-in-america-the-1efeb6.html)
    "Enovid contraceptive approval: Drugs@FDA NDA 010976 was not opened, so `b7_enovid_contraceptive_approval_1960` is not changed. NLM's Circulating Now (Donna J. Drucker, 19 March 2020) confirms only the month: 'G.D. Searle's Enovid pill came on the market for married women in June 1960 when the U.S. Food and Drug Administration (FDA) approved it for contraceptive use.' Time (2015) says FDA 'cleared' Enovid in May 1960 and it was on the market by 23 June. Needs the FDA approval-history page for the exact day.",
    "MANUAL CHECK NEEDED (7a, Run C parts 1–2): (1) 1950 Census of Housing Vol. I Part 1, Table 13 p. 1-9, US count, number reporting and percent: https://www2.census.gov/library/publications/decennial/1950/housing-volume-1/36965082v1p1.pdf ; (2) HSUS Colonial Times to 1970, Part 2, Ch. R, series R 93–105 (R 98), p. 796 and series note (scanned, no text): https://www2.census.gov/library/publications/1975/compendia/hist_stats_colonial-1970/hist_stats_colonial-1970p2-chR.pdf ; (3) Broadcasting-Telecasting 11 June 1951: https://www.worldradiohistory.com/Archive-All-BC/Broadcasting-Magazine/BC-1951/BC-1951-06-11.pdf ; (4) Hansard, Commons vol. 319, Feb 1937 written answer on television standards: https://api.parliament.uk/historic-hansard/ ; (5) Drugs@FDA NDA 010976 approval history: https://www.accessdata.fda.gov/scripts/cder/daf/index.cfm?event=overview.process&ApplNo=010976 ; (6) Sony Time Capsule vol. 20 (385 million Walkman): https://sony.net/SonyInfo/CorporateInfo/History/capsule/20/index.html ; (7) Sony press release 99-059, 'Sony Celebrates Walkman 20th Anniversary' (1 Jul 1999): https://www.sony.com/en/SonyInfo/News/Press/199907/99-059/ ; (8) Sony History chapters 2-05 to 2-07 (Walkman) and the CD chapter, sony.com/en/SonyInfo/CorporateInfo/History/SonyHistory/ ; (9) AP 30th-anniversary report, 1 Jul 2009: https://www.nbcnews.com/id/wbna31698642 ; (10) AFP Oct 2010 report: https://phys.org/news/2010-10-sony-walkman-japan.html ; (11) Hock working paper (SSRN 1023042 / FSU wp2007_10_01): https://www.semanticscholar.org/paper/The-Pill-and-the-College-Attainment-of-American-and-Hock/9d39a5b34889126d53e8c431ee6085aca9eb7e11 ; (12) Watkins, On the Pill (JHU Press, 1998), page for the 'sexual revolution' argument, via H-Net review: https://www.h-net.org/reviews/showrev.php?id=3137 ; (13) Philips Museum 'Compact disc: the audio revolution' (Nov 1982 claim): https://www.philips.nl/en/a-w/philips-museum/stories/compact-disc.html ; (14) any Part 1 items still flagged unopened (carry forward from the Part 1 notes).",
    "7a complete for automated research."
  ]
}
```