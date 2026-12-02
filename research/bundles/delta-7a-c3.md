# Infinity Timeline delta: Run C 7a leftovers (cultural-shifts-7a-tv-pill-music-devices)

This run fixed two things for certain: the Hansard column range is cc922-3, and Baird's last day of transmission at Alexandra Palace was Saturday 30 January 1937. [illuminationsmedia](https://www.illuminationsmedia.co.uk/otd-in-early-british-television-30-january-1937/) Sony's own pages, the Enovid approval day and the 9%/12% television puzzle are still open, because the pages that would settle them could not be opened.

**TL;DR**
- **Settled:** Baird's system was last used on 30 Jan 1937 (John Wyver, Illuminations, 30 Jan 2025). The Hansard sitting index puts "Birth Control Pills" (4 Dec 1961, vol 650) at cc922-3; cc923-5 belongs to the next item. The Sony CDP-101 launched in Japan on 1 Oct 1982 (What Hi-Fi?, 2012).
- **Not settled:**
  - None of the Sony pages (SonyHistory 2-05 to 2-07, press release 99-059) could be fetched, so the 33,000 yen price and the 50M/100M/385M totals stay in openQuestions.
  - Drugs@FDA's NDA 010976 page and its June 1960 report blocked automated access. The May 1960 report opened but lists no Enovid action. Planned Parenthood's fact sheet "The Birth Control Pill: A History" dates contraceptive approval to 23 June 1960, but that is a secondary advocacy source, not an FDA record. The event therefore stays as a 9 May to 23 Jun 1960 range.
- **Pill debate:**
  - Bailey's 2005 working-paper abstract (published as QJE 2006) was opened, as was the 2013 JPAM reply by Bailey, Guldi and Hershbein. [ucla](http://www.econ.ucla.edu/bailey/Bailey_Guldi_Hershbein_Early_Legal_Access.pdf) Both are added as child claims.
  - Watkins (1998), Marks (2001), Hock (2007) and Myers & Welch (2021) were seen only in search snippets and are in openQuestions.

Notes: No Wayback captures were used, because the fetch tool rejects web.archive.org URLs that search did not return. Pages that refused automated access:
- sony.com (URL not permitted)
- accessdata.fda.gov NDA overview and June report (robots.txt)
- hifinews.com, H-Net and Project MUSE (bot checks)
- hansard.millbanksystems.com (robots.txt)
- PMC4075275 (rate-limited)

Two census PDFs were opened, but both copies were cut off before the key tables. The 1950 housing volume stopped before Table 13, and Historical Statistics chapter R stopped before series R 98. A helper's readings of both tables are recorded only in openQuestions.

```json
{
  "bundle": "cultural-shifts-7a-tv-pill-music-devices",
  "researchedAt": "2026-12-02",
  "scope": "delta: Run C 7a leftovers - Hansard column range, Baird last day, Sony CDP-101 launch, Philips CD100 sourcing, 1950 TV households sourcing, Enovid FDA record check, pill-debate child claims",
  "sources": [
    {
      "id": "src_hansard_sitting_1961_12_04",
      "title": "Sitting of 4 December 1961 (Hansard)",
      "type": "primary_document",
      "authors": [],
      "publisher": "UK Parliament, Historic Hansard",
      "publishedAt": 1961,
      "url": "https://api.parliament.uk/historic-hansard/sittings/1961/dec/04",
      "isbn": null,
      "doi": null,
      "funders": null,
      "notes": "Opened directly (sitting index). Commons Series 5 Vol. 650. Lists 'Birth Control Pills', 142 words, under Ministry of Health oral answers. [parliament](https://api.parliament.uk/historic-hansard/sittings/1961/dec/04) [parliament](https://api.parliament.uk/historic-hansard/sittings/1961/dec/04) The index prints each column reference before its item title, giving cc922-3 for this item; the text extraction shifts that reference onto the previous line. The item page itself (commons/1961/dec/04/birth-control-pills) was refused by the fetch tool."
    },
    {
      "id": "src_wyver_illuminations_2025_01_30",
      "title": "OTD in early British television: 30 January 1937",
      "type": "journalism",
      "authors": ["John Wyver"],
      "publisher": "Illuminations",
      "publishedAt": 2025,
      "url": "https://www.illuminationsmedia.co.uk/otd-in-early-british-television-30-january-1937/",
      "isbn": null,
      "doi": null,
      "funders": null,
      "notes": "Opened directly; published 30 Jan 2025. A blog post by the television historian John Wyver, quoting BBC staff memos and recollections. It says 30 Jan 1937 was 'the last day on which the Baird system' was used, and that the contract was 'cancelled in mid-January'." [illuminationsmedia](https://www.illuminationsmedia.co.uk/otd-in-early-british-television-30-january-1937/)
    },
    {
      "id": "src_whathifi_cd30_2012",
      "title": "The CD is 30 years old today",
      "type": "journalism",
      "authors": ["Andrew Everard"],
      "publisher": "What Hi-Fi?",
      "publishedAt": 2012,
      "url": "https://www.whathifi.com/news/cd-30-years-old-today",
      "isbn": null,
      "doi": null,
      "funders": null,
      "notes": "Opened directly; published 1 Oct 2012. States first CD players 'announced in Japan on October 1st, 1982' and Sony 'launched its first player, the CDP-101'; format 'officially rolled out worldwide, in March 1983'; UK prices 'From GBP 450 for the Philips to GBP 549 for the Sony'." [whathifi](https://www.whathifi.com/news/cd-30-years-old-today)
    },
    {
      "id": "src_fda_junod_1998_pdf",
      "title": "FDA's Approval of the First Oral Contraceptive, Enovid (PDF)",
      "type": "reference_work",
      "authors": ["Suzanne White Junod"],
      "publisher": "U.S. Food and Drug Administration",
      "publishedAt": 1998,
      "url": "https://www.fda.gov/media/110456/download",
      "isbn": null,
      "doi": null,
      "funders": null,
      "notes": "Opened directly. This is the fda.gov PDF of the article first published in FDLI Update, July-August 1998. [fda](https://www.fda.gov/media/110456/download) It is a different URL from src_fda_junod_1998. The extracted text appears cut off after the opening section. It says that only in 1960 was the drug submitted specifically as an oral contraceptive, and it gives no approval day." [fda](https://www.fda.gov/media/110456/download)
    },
    {
      "id": "src_drugsatfda_report_1960_05",
      "title": "Drugs@FDA: All Approvals and Tentative Approvals May 1960",
      "type": "primary_document",
      "authors": [],
      "publisher": "U.S. Food and Drug Administration",
      "publishedAt": 2026,
      "url": "https://www.accessdata.fda.gov/scripts/cder/daf/index.cfm?event=reportsSearch.process&rptName=0&reportSelectMonth=5&reportSelectYear=1960",
      "isbn": null,
      "doi": null,
      "funders": null,
      "notes": "Opened directly (report generated 2 Dec 2026). It lists five May 1960 approvals (Vosol, Carbocaine, Trancopal, Equagesic, Numorphan) and no entry for Enovid or NDA 010976. [fda](https://www.accessdata.fda.gov/scripts/cder/daf/index.cfm?event=reportsSearch.process&rptName=0&reportSelectMonth=5&reportSelectYear=1960) Drugs@FDA's legacy records for 1960 supplements may be incomplete, so this absence does not settle the contraceptive-indication date."
    },
    {
      "id": "src_census_1950_housing_v1p1_ch1",
      "title": "1950 Census of Housing, Vol. I General Characteristics, Part 1 United States Summary (summary of findings and tables)",
      "type": "primary_document",
      "authors": [],
      "publisher": "U.S. Bureau of the Census",
      "publishedAt": null,
      "url": "https://www2.census.gov/library/publications/decennial/1950/housing-volume-1/36965082v1p1ch1.pdf",
      "isbn": null,
      "doi": null,
      "funders": null,
      "notes": "Opened directly. The fetched copy was cut off at Table 5 and did not reach Table 13. On p. XXXIV it says 'Approximately five million sets were reported, mostly in urban homes'. Table H gives 42,826,281 occupied dwelling units. Table R shows that 1950 percentages use the 'number reporting' base and come from a 20-percent sample." [census](https://www2.census.gov/library/publications/decennial/1950/housing-volume-1/36965082v1p1.pdf) [census](https://www2.census.gov/library/publications/decennial/1950/housing-volume-1/36965082v1p1ch1.pdf)
    },
    {
      "id": "src_hist_stats_1957_chR",
      "title": "Historical Statistics of the United States, Colonial Times to 1957, Chapter R: Communications",
      "type": "reference_work",
      "authors": [],
      "publisher": "U.S. Bureau of the Census",
      "publishedAt": 1960,
      "url": "https://www2.census.gov/library/publications/1960/compendia/hist_stats_colonial-1957/hist_stats_colonial-1957-chR.pdf",
      "isbn": null,
      "doi": null,
      "funders": null,
      "notes": "Opened directly, but the fetched copy was cut off in the telephone and telegraph tables (series R 1-89, printed pp. 471-484). [census](https://www2.census.gov/library/publications/1960/compendia/hist_stats_colonial-1957/hist_stats_colonial-1957-chR.pdf) It did not reach the radio and television notes or series R 90-98. No R 98 figure is taken from this copy."
    },
    {
      "id": "src_bailey_2005_ssrn_wp",
      "title": "More Power to the Pill: The Impact of Contraceptive Freedom on Women's Labor-Force Participation (Vanderbilt Economics Working Paper 04-WG01R)",
      "type": "preprint",
      "authors": ["Martha J. Bailey"],
      "publisher": "SSRN",
      "publishedAt": 2005,
      "url": "https://papers.ssrn.com/sol3/papers.cfm?abstract_id=652521",
      "isbn": null,
      "doi": null,
      "funders": null,
      "notes": "Opened directly (abstract page; dated July 2005). [ssrn](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=652521) This is the working-paper version of Bailey, QJE 121(1):289-320 (2006). The QJE article itself was not opened. Its DOI appears as 10.1162/qjec.2006.121.1.289 and as 10.1093/qje/121.1.289 in search results." [researchgate](https://www.researchgate.net/publication/24091932_More_Power_to_the_Pill_The_Impact_of_Contraceptive_Freedom_on_Women's_Life_Cycle_Labor_Supply) [oxfordjournals](http://qje.oxfordjournals.org/content/121/1/289.full.pdf+html)
    },
    {
      "id": "src_bgh_2013_jpam",
      "title": "Further Evidence on the Internal Validity of the Early Legal Access Research Design",
      "type": "peer_reviewed",
      "authors": ["Martha J. Bailey", "Melanie Guldi", "Brad J. Hershbein"],
      "publisher": "Journal of Policy Analysis and Management (Point/Counterpoint)",
      "publishedAt": 2013,
      "url": "http://www.econ.ucla.edu/bailey/Bailey_Guldi_Hershbein_Early_Legal_Access.pdf",
      "isbn": null,
      "doi": null,
      "funders": null,
      "notes": "Opened directly (author-hosted PDF, pp. 899-904). This is a reply to Ted Joyce's critique, and it tests Myers (2012) IZA DP 6661 coding. [ucla](http://www.econ.ucla.edu/bailey/Bailey_Guldi_Hershbein_Early_Legal_Access.pdf) The fetched copy begins with the tail of Joyce's piece. [ucla](http://www.econ.ucla.edu/bailey/Bailey_Guldi_Hershbein_Early_Legal_Access.pdf) The PMC copy (PMC4075275) was rate-limited and not opened."
    }
  ],
  "events": [
    {
      "id": "b7_cd_launch",
      "title": "Sony CDP-101, first commercial CD player, launched in Japan",
      "summary": "On 1 October 1982 Sony launched its first compact disc player, the drawer-loading CDP-101, in Japan. Billy Joel's 52nd Street went on sale the same day as the first album on the format. What Hi-Fi? dates the announcement of the world's first CD players in Japan to that day. Philips' top-loading CD100 followed when the format was rolled out more widely in March 1983. UK prices then ran from about GBP 450 for the Philips to GBP 549 for the Sony.", [whathifi](https://www.whathifi.com/news/cd-30-years-old-today)
      "field": "technology",
      "kind": "release",
      "date": {"earliest": "1982-10-01", "latest": "1982-10-01", "precision": "day"},
      "end": null,
      "dateNote": "What Hi-Fi? (src_whathifi_cd30_2012) says players were announced in Japan on 1 Oct 1982 and that Sony launched the CDP-101 that day. For the list price, a research helper reported that the enthusiast site Technostalgism ('The First CD Players: Philips CD100 vs. Sony CDP-101', 14 Aug 2026) says the CDP-101 'launched in Japan on 1 October 1982 at 168,000 yen'. I did not open that page, so the price is not asserted here; see openQuestions. src_gramophone_cd_2012 was not reopened in this run, so it is not listed.",
      "place": "Japan",
      "wikidata": null,
      "sources": ["src_whathifi_cd30_2012"],
      "tags": ["compact disc", "Sony", "CDP-101", "music devices"]
    },
    {
      "id": "philips_cd100_europe_1983",
      "title": "Philips CD100 and the European launch of the compact disc",
      "summary": "Philips' top-loading CD100 was among the first CD players sold outside Japan when the compact disc format was rolled out in Europe in March 1983. [Wikipedia](https://en.wikipedia.org/wiki/CD_players) [hifinews](https://www.hifinews.com/content/philips-cd100-vintage) What Hi-Fi? gives its UK price as about GBP 450 and calls the Marantz CD-63 'Philips CD100-derived'. [whathifi](https://www.whathifi.com/news/cd-30-years-old-today) Philips' own account (src_philips_cd_media_2019) is the company's version; What Hi-Fi? independently supports the March 1983 timing.",
      "field": "technology",
      "kind": "release",
      "date": {"earliest": "1983-03-01", "latest": "1983-03-31", "precision": "month"},
      "end": null,
      "dateNote": "What Hi-Fi? (src_whathifi_cd30_2012) says the format was 'officially rolled out worldwide, in March 1983'. No opened source supports a November 1982 European launch of the CD100. The November 1982 figure may refer to the Japanese Marantz CD-63; see openQuestions. A precise 1 March 1983 day was seen only in snippets and is not asserted.",
      "place": "Europe",
      "wikidata": null,
      "sources": ["src_philips_cd_media_2019", "src_whathifi_cd30_2012"],
      "tags": ["compact disc", "Philips", "CD100", "music devices"]
    },
    {
      "id": "bbc_drops_baird_system_1937",
      "title": "BBC stops using the Baird 240-line system at Alexandra Palace",
      "summary": "Saturday 30 January 1937 was the last day the Baird Television Ltd 240-line system was used for the BBC's 'high definition' service at Alexandra Palace. From then on the service relied solely on the Marconi-EMI 405-line system. John Wyver writes that the Baird contract was cancelled in mid-January 1937, after director of television Gerald Cock reported poor and inconsistent transmission quality. Baird's studio B was then largely moth-balled until autumn 1938.", [illuminationsmedia](https://www.illuminationsmedia.co.uk/otd-in-early-british-television-30-january-1937/)
      "field": "technology",
      "kind": "milestone",
      "date": {"earliest": "1937-01-30", "latest": "1937-02-06", "precision": "day"},
      "end": null,
      "dateNote": "Earliest is Wyver's (src_wyver_illuminations_2025_01_30) last day of Baird use, 30 Jan 1937; he says the contract was cancelled in mid-January. Latest is the 6 Feb 1937 decision date. A research helper reported that the National Science and Media Museum timeline 'History of British television: Timeline, 1926-2017' (blog, 7 Apr 2011) dates it so: 'The Baird system is abandoned on the advice of the Television Advisory Committee.' I did not open that page. Search snippets give other days: 5 Feb (TAC announcement), 8 Feb and 13 Feb. The existing sources src_ieee_marsh_2024 and src_alexandra_palace_bbc_2018 are retained but were not reopened.",
      "place": "Alexandra Palace, London, United Kingdom",
      "wikidata": null,
      "sources": ["src_ieee_marsh_2024", "src_alexandra_palace_bbc_2018", "src_wyver_illuminations_2025_01_30"],
      "tags": ["television", "BBC", "Baird", "Marconi-EMI", "405-line"]
    },
    {
      "id": "pill_nhs_uk_1961",
      "title": "Commons answer: birth control pills prescribable on the NHS (4 Dec 1961)",
      "summary": "On 4 December 1961 the House of Commons took an oral question headed 'Birth Control Pills' during Ministry of Health questions (HC Deb 4 December 1961, vol 650, cc922-3; 142 words). [millbanksystems](http://hansard.millbanksystems.com/commons/1961/dec/04/birth-control-pills) [parliament](https://api.parliament.uk/historic-hansard/sittings/1961/dec/04) The Health Foundation source on file treats this exchange as the point at which the pill became available through the NHS.", [macaudailytimes](https://macaudailytimes.com.mo/day-history-1961-birth-control-pill-available.html) [bclm](https://bclm.com/2021/07/23/five-facts-about-the-nhs-in-1961/)
      "field": "medicine",
      "kind": "law",
      "date": {"earliest": "1961-12-04", "latest": "1961-12-04", "precision": "day"},
      "end": null,
      "dateNote": "The date, volume and item come from the Historic Hansard sitting index (src_hansard_sitting_1961_12_04). The index prints each column reference before its item title. That gives cc922-3 for 'Birth Control Pills'; cc923-5 belongs to the next item, 'Medical Students'. The item page itself was not opened.",
      "place": "House of Commons, London, United Kingdom",
      "wikidata": null,
      "sources": ["src_health_foundation_pill_nhs", "src_hansard_sitting_1961_12_04"],
      "tags": ["contraception", "NHS", "Hansard", "pill"]
    },
    {
      "id": "b7_us_tv_households_1950",
      "title": "About 12% of US homes had a television set (1950 Census of Housing)",
      "summary": "The 1950 Census of Housing, the first to ask about television, counted about five million homes with a set, mostly in urban areas. [census](https://www2.census.gov/library/publications/decennial/1950/housing-volume-1/36965082v1p1.pdf) The census found 42,826,281 occupied dwelling units. [census](https://www2.census.gov/library/publications/decennial/1950/housing-volume-1/36965082v1p1.pdf) Its published percentages divide by the number of units that answered each question, not by all occupied units. [census](https://www2.census.gov/library/publications/decennial/1950/housing-volume-1/36965082v1p1.pdf) [census](https://www2.census.gov/library/publications/decennial/1950/housing-volume-1/36965082v1p1ch1.pdf) The Table 13 figure on file is about 12 percent of homes.", [census](https://www2.census.gov/library/publications/decennial/1950/housing-volume-1/36965082v1p1ch1.pdf)
      "field": "culture",
      "kind": "adoption",
      "date": {"earliest": "1950-04-01", "latest": "1950-04-30", "precision": "month"},
      "end": null,
      "dateNote": "The 12% figure is the census count in Table 13 (src_census_1950_table13), based on April 1950 enumeration. [census](https://www2.census.gov/library/publications/decennial/1950/housing-volume-1/36965082v1p1.pdf) The census summary opened in this run says 'Approximately five million sets were reported' against 42,826,281 occupied units. [census](https://www2.census.gov/library/publications/decennial/1950/housing-volume-1/36965082v1p1ch1.pdf) That is about 11.7% of all occupied units; the published percentage uses units reporting. [census](https://www2.census.gov/library/publications/decennial/1950/housing-volume-1/36965082v1p1.pdf) The lower 9% figure is said to come from the NBC estimate in Historical Statistics series R 98. [census](https://www2.census.gov/library/publications/1960/compendia/hist_stats_colonial-1957/hist_stats_colonial-1957-chR.pdf) The opened copy of that chapter was cut off before R 98, so the reconciliation is pending; see openQuestions.",
      "place": "United States",
      "wikidata": null,
      "sources": ["src_census_history_2022_1950", "src_census_history_2019_thanksgiving", "src_census_1950_table13", "src_census_history_2023", "src_census_1950_housing_v1p1_ch1", "src_hist_stats_1957_chR"],
      "tags": ["television", "census", "household adoption"]
    }
  ],
  "links": [
    {
      "from": "bbc_drops_baird_system_1937",
      "to": "b7_bbc_tv_service_1936",
      "type": "part_of",
      "note": "The 1936 service ran the two systems in alternate weeks; dropping Baird ended that arrangement.", [illuminationsmedia](https://www.illuminationsmedia.co.uk/otd-in-early-british-television-30-january-1937/)
      "sources": ["src_wyver_illuminations_2025_01_30"]
    }
  ],
  "groups": [],
  "topics": [],
  "claims": [
    {
      "id": "claim_pill_bailey_2005_first_birth_labor",
      "topicId": "pill_social_effects",
      "parentClaimId": "claim_pill_power_goldin_katz_2002",
      "stance": "supports",
      "text": "Legal access to the pill before age 21 significantly reduced the likelihood of a first birth before age 22. [ucla](http://www.econ.ucla.edu/bailey/Bailey_Guldi_Hershbein_Early_Legal_Access.pdf) It also increased paid work, annual hours and weeks worked among women in their twenties.", [ssrn](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=652521)
      "claimant": {"name": "Martha J. Bailey", "kind": "person", "wikidata": null, "description": "Economist (then Vanderbilt; later Michigan and UCLA)", "source": "src_bailey_2005_ssrn_wp"},
      "madeAt": "2005-07",
      "steelman": "State consent laws changed at different times for reasons unrelated to women's work plans. That makes early legal access a plausibly exogenous shock to pill availability, so the timing differences in first births and labor supply can be read causally.", [ucla](http://www.econ.ucla.edu/bailey/Bailey_Guldi_Hershbein_Early_Legal_Access.pdf) [ssrn](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=652521)
      "falsifiableBy": "Re-estimation with corrected state legal coding, or with controls for abortion legalization, that finds no drop in first births before 22 or no labor-supply gain among early-access cohorts.",
      "evidence": [
        {"sourceId": "src_bailey_2005_ssrn_wp", "direction": "supports", "relevance": 0.8, "locator": "abstract", "note": "Working-paper abstract; the published QJE 2006 version was not opened in this run."}
      ]
    },
    {
      "id": "claim_pill_bgh_2013_ela_robust",
      "topicId": "pill_social_effects",
      "parentClaimId": "claim_pill_other_causes_myers",
      "stance": "opposes",
      "text": "Estimates of the pill's effect on first births are statistically indistinguishable between Bailey's 2006 legal coding and Myers's 2012 revised coding. They are not weaker for women too old to have obtained a legal abortion before 21, so abortion's effects have not been misattributed to the pill.", [ucla](http://www.econ.ucla.edu/bailey/Bailey_Guldi_Hershbein_Early_Legal_Access.pdf) [ucla](http://www.econ.ucla.edu/bailey/Bailey_Guldi_Hershbein_Early_Legal_Access.pdf) [nih](https://pmc.ncbi.nlm.nih.gov/articles/PMC4075275/)
      "claimant": {"name": "Martha J. Bailey, Melanie Guldi and Brad J. Hershbein", "kind": "group", "wikidata": null, "description": "Economists replying in JPAM Point/Counterpoint (2013)", "source": "src_bgh_2013_jpam"},
      "madeAt": "2013",
      "steelman": "If abortion legalization drove the results, early-access effects should vanish among women who turned 21 before 1970. Instead they are slightly larger for those cohorts. [ucla](http://www.econ.ucla.edu/bailey/Bailey_Guldi_Hershbein_Early_Legal_Access.pdf) [nber](https://www.nber.org/system/files/working_papers/w23465/revisions/w23465.rev0.pdf) Distance to New York, a proxy for abortion travel cost, is also uncorrelated with when unmarried women gained pill access.", [ucla](http://www.econ.ucla.edu/bailey/Bailey_Guldi_Hershbein_Early_Legal_Access.pdf)
      "falsifiableBy": "A coding or cohort analysis showing that early-access effects disappear once abortion access is controlled for, or that they are confined to cohorts exposed to legal abortion.",
      "evidence": [
        {"sourceId": "src_bgh_2013_jpam", "direction": "supports", "relevance": 0.85, "locator": "pp. 900-902, Figures 1-3", "note": "The reply is addressed to Joyce's critique; Myers (2012) IZA DP 6661 is the revised coding tested."} [ucla](http://www.econ.ucla.edu/bailey/Bailey_Guldi_Hershbein_Early_Legal_Access.pdf)
      ]
    },
    {
      "id": "claim_pill_bgh_2013_coding_difficulty",
      "topicId": "pill_social_effects",
      "parentClaimId": "claim_pill_other_causes_myers",
      "stance": "refines",
      "text": "Dating state legal changes in young women's pill access is genuinely difficult. But modest misclassification would make studies understate, not overstate, the pill's effects.", [ucla](http://www.econ.ucla.edu/bailey/Bailey_Guldi_Hershbein_Early_Legal_Access.pdf) [ucla](http://www.econ.ucla.edu/bailey/Bailey_Guldi_Hershbein_Early_Legal_Access.pdf) [nih](https://pmc.ncbi.nlm.nih.gov/articles/PMC4075275/)
      "claimant": {"name": "Martha J. Bailey, Melanie Guldi and Brad J. Hershbein", "kind": "group", "wikidata": null, "description": "Economists replying in JPAM Point/Counterpoint (2013)", "source": "src_bgh_2013_jpam"},
      "madeAt": "2013",
      "steelman": "With a binary access indicator, random misclassification biases estimates toward zero. So coding disputes like those raised by Myers and Joyce cannot by themselves produce spurious positive effects.", [ucla](http://www.econ.ucla.edu/bailey/Bailey_Guldi_Hershbein_Early_Legal_Access.pdf)
      "falsifiableBy": "Evidence that coding errors are systematically correlated with state fertility trends, which would bias estimates upward.",
      "evidence": [
        {"sourceId": "src_bgh_2013_jpam", "direction": "supports", "relevance": 0.7, "locator": "p. 900", "note": "The authors concede the coding difficulty, which partly supports the premise of the parent claim."} [ucla](http://www.econ.ucla.edu/bailey/Bailey_Guldi_Hershbein_Early_Legal_Access.pdf)
      ]
    }
  ],
  "openQuestions": [
    "Sony pages: sony.com SonyHistory 2-05/2-06/2-07 and Press_Archive/199907/99-059 were refused by the fetch tool (URLs not returned by search), and no Wayback capture could be fetched. The 33,000-yen Walkman price is still unverified. It appears only in snippets: nippon.com Walkman Story; an AP story of July 2009 in Hollywood Reporter/NBC News; TechRadar ('33,000 yen / $150 / GBP 219'); butsuyoku.net (TPS-L2 'Standard Price' 33,000 yen, as of 1979). The TechRadar fetch returned only site navigation. The AP story also says Sony has sold 385 million Walkman machines in 30 years. The 50M (1989) and 100M (1993) totals were not found. Label all of these company-reported shipments (sell-in) once a Sony page is opened.",
    "A University of Michigan Afuah case snippet (src_umich_afuah_walkman_case on file) quotes the 99-059 press release: cumulative cassette Walkman shipments of 186 million units, CD Walkman 46 million and MD Walkman 4.6 million. [umich](https://public.websites.umich.edu/~afuah/cases/case27.pdf) Verify against 99-059 itself.",
    "b7_cd_launch: the CDP-101 list price of 168,000 yen has a helper report but no page I opened. The helper says the enthusiast site Technostalgism ('The First CD Players: Philips CD100 vs. Sony CDP-101', 14 Aug 2026) states the CDP-101 'launched in Japan on 1 October 1982 at 168,000 yen'. It lists the CD100's Japanese counterpart as the Marantz CD-63B at 189,000 yen, 1983. Open that page, or a Sony page, before asserting the price. Check whether src_gramophone_cd_2012 supports the 1 Oct 1982 launch; if it does, add it to the sources of b7_cd_launch.",
    "philips_cd100_europe_1983: a research helper reports the enthusiast site Technostalgism (14 Aug 2026; I did not open it): 'in early March 1983, the Philips CD100 appeared in shops' in France, West Germany, the Netherlands and the UK. Its device card contradicts this, giving the CD100 a launch date of 1 October 1982. These snippets, from pages not opened, also point to March 1983:\n- Philips museum page 'Music box for the future': launched in Europe on 1 March 1983.\n- Hi-Fi News vintage review: 'It was in March 1983 that the compact disc system officially arrived in Europe.'\n- Hi-Fi News 'CD: the story so far': CD100 'appearing on these shores in March 1983'.\n- Radiomuseum: the CD100/05 was a UK March 1983 release; the same player was sold in Japan in Oct 1982 as the Marantz CD-63.\nThe 'Nov 1982' figure probably conflates the Marantz CD-63 or a pre-launch showing. Hi-Fi News blocked the bot.",
    "bbc_drops_baird_system_1937: a research helper reports that the National Science and Media Museum timeline (blog, 7 Apr 2011; I did not open it) gives 6 February 1937 for the date 'The Baird system is abandoned on the advice of the Television Advisory Committee'. Snippets disagree on the day: BVWS gives a TAC announcement on 5 Feb; Television Heaven gives 13 Feb as the last Baird programme; the Scotland On Air wiki says Marconi-EMI was used exclusively 'from 8 February 1937'. A snippet of Wyver's 'Radio Times welcomes television' post says the Baird set-up was 'decommissioned in February 1937', but that post was not opened. [illuminationsmedia](https://www.illuminationsmedia.co.uk/radio-times-welcomes-television/) The BBC History of the BBC pages were not fetched. If 6 Feb cannot be sourced, replace the date of bbc_drops_baird_system_1937 with earliest 1937-01-30, latest 1937-01-30.",
    "b7_enovid_contraceptive_approval_1960: Drugs@FDA overview for NDA 010976 and the June 1960 monthly report were blocked by robots.txt. The May 1960 report opened and lists no Enovid action. A research helper reports that the Planned Parenthood fact sheet 'The Birth Control Pill: A History' (p. 4) says 'On June 23, 1960, the FDA approved the sale of Enovid' as a contraceptive, citing Chesler 1992, FDA 2000, Grimes 2000 and Lange 2007. That is a secondary advocacy source, probably src_ppfa_pill_history, not an FDA record. The 9 May 1960 announcement date appears only in snippets (ABA Journal; a criticalskillsblog post of Oct 2026 saying approvable on 9 May, approval signed 23 June). Keep the 9 May to 23 Jun range until an FDA primary record (e.g. an approval letter in the FDA History Office files) is opened.",
    "1950 TV households (helper-reported, not opened by me; verify before use):\n- Table 13 (36965082v1p1ch1.pdf, printed p. 1-9): 5,030,270 homes with TV out of 42,029,730 reporting = 12.0%.\n- Historical Statistics chapter R, series R 98 'Families with television sets' (printed p. 491): 3,875 thousand for 1950, source 'National Broadcasting Company, records', with a census italic row of 5,030; notes on p. 488. [census](https://www2.census.gov/library/publications/1960/compendia/hist_stats_colonial-1957/hist_stats_colonial-1957-chR.pdf) The R 98 notes give no reference date for the NBC estimates.\n- 3,875,000 / 42.8 million is about 9.0%. That would explain the 9% vs 12% gap: an NBC estimate (date unstated, possibly earlier in 1950) versus the April 1950 census count.",
    "pill_nhs_uk_1961: confirm cc922-3 by opening the Historic Hansard item page (commons/1961/dec/04/birth-control-pills). A millbanksystems snippet reads 'HC Deb 04 December 1961 vol 650 cc922-3'.", [millbanksystems](http://hansard.millbanksystems.com/commons/1961/dec/04/birth-control-pills)
    "Pill debate, not opened (snippets only):\n- Watkins, On the Pill (JHU Press 1998, ISBN 0-8018-5876-3). Publisher blurb and H-Net review snippets say she argues the pill did not instigate the sexual revolution. [h-net](https://www.h-net.org/reviews/showrev.php?id=3137) [amazon](https://www.amazon.co.uk/Pill-Social-History-Contraceptives-1950-1970/dp/0801858763) Candidate child claim supporting claim_pill_sexual_revolution_myers, claimant Elizabeth Siegel Watkins.\n- Marks, Sexual Chemistry (Yale UP 2001). Reviews include NEJM 2001 (DOI 10.1056/NEJM200110113451519) and Bulletin of the History of Medicine 77.4 (2003), with PMC copies PMC1251658 and PMC116648.\n- Hock (2007), FSU WP wp2007_10_01. Snippet: pill access raised female college enrollment and cut dropout.\n- Myers & Welch, Brookings, 30 Nov 2021, 'What can economic research tell us about the effect of abortion access on women's lives?'.\nAll still need opening before claims are sent."
  ]
}
```