# Infinity Timeline — Run C part 1 delta for `cultural-shifts-7a-tv-pill-music-devices`

This run can safely send five event corrections or additions, one new pill-debate claim and three evidence lines, but it cannot yet send the Sony Walkman items, the Baird dates or a day-precise Enovid date, because the primary pages for those either blocked automated access or were never returned by search.

## TL;DR
- Confirmed and sent: the 4 Dec 1961 Commons answer on the pill sits at HC Deb vol 650 **cc922–3** (cc923–5 is the next item, "Medical Students"); the Sony CDP-101 went on sale in Japan on 1 Oct 1982 at 168,000 yen; the Philips CD100 reached shops in France, West Germany, the Netherlands and the UK in early March 1983, and the Philips Museum's own heritage story ("Music box for the future", philips.nl, 24 Jul 2023) dates Philips' introduction of the system to the European market to 1 March 1983.
- Pill debate: Bailey, Guldi & Hershbein's reply in the Journal of Policy Analysis and Management (a reply to Ted Joyce, not to Myers) is added as evidence for `claim_pill_drove_gains` and against `claim_pill_other_causes_myers`; Lara Marks (Yale UP, 2001) is added as a new claimant arguing the pill "did not prove to be the social panacea envisioned by its inventors".
- Not sent (manual check needed): Sony History 2-05 to 2-07 and press release 99-059 (Walkman price and the 50m/100m/385m milestones), the Baird last broadcast and the 1937 announcement, Drugs@FDA NDA 010976, census Table 13 and HSUS R 98, Bailey 2006 (QJE), Hock, and Watkins.

## Key Findings

**Hansard (task 7).** The Historic Hansard sitting index for 4 December 1961 lists, under Ministry of Health oral answers, "Group Practice Centres" (184 words), "Birth Control Pills" (142 words), then "Medical Students". [parliament](https://api.parliament.uk/historic-hansard/sittings/1961/dec/04) [parliament](https://api.parliament.uk/historic-hansard/sittings/1961/dec/04) In that index each column reference comes before its item, so "Birth Control Pills" = cc922–3, and cc923–5 belongs to "Medical Students". A search snippet of the Millbank Hansard copy gives the same reference ("HC Deb 04 December 1961 vol 650 cc922-3"). [millbanksystems](http://hansard.millbanksystems.com/commons/1961/dec/04/birth-control-pills) **Use cc922–3.**

**CD launch (tasks 1 and 2).** I could not open Sony's own page. The only page I opened, an enthusiast history site (Technostalgism, 2026), says the CDP-101 went on sale in Japan on 1 Oct 1982 at 168,000 yen and that the Philips CD100 "appeared in shops in France, West Germany, the Netherlands and the UK" in early March 1983. [technostalgism](https://technostalgism.com/articles/philips-cd100-vs-sony-cdp-101/) [technostalgism](https://technostalgism.com/articles/philips-cd100-vs-sony-cdp-101/) That page contradicts itself, because its device blurb dates the CD100 to 1 Oct 1982. [technostalgism](https://technostalgism.com/articles/philips-cd100-vs-sony-cdp-101/) The November 1982 date is explained by a 2007 Philips 25th-anniversary press release, seen only as a snippet on DutchAudioClassics.nl: "The first CDs and CD players – including Philips' CD100 – were introduced in Japan in November, followed by a US and European market introduction in March of 1983." The Philips Museum's heritage story (philips.nl, 2023) gives 1 March 1983 for the European introduction. The IEEE Milestone you suggested is not a 1982 launch milestone: the IEEE/ETHW list (snippet) shows "Compact Disc Audio Player, 1979", which honours Philips' 8 March 1979 press demonstration. [ethw](https://ethw.org/Milestones:List_of_IEEE_Milestones) [ethw](https://ethw.org/Milestones:List_of_Milestones)

**Enovid (task 4).** The FDA historian's article (Junod, first published in FDLI *Update*, July–August 1998, now an FDA PDF) confirms only that the contraceptive application came in 1960; it gives no day. [fda](https://www.fda.gov/media/110456/download) Drugs@FDA refused automated access. The 9 May–23 Jun 1960 range therefore stays, and only the dateNote and sources change.

**1950 TV figures (task 5).** The Census Bureau's own history story (Sept 2023) gives both numbers without reconciling them. It says the 1950 Census "reported that 5,030,270 of households owned a television", and elsewhere says ownership "jumped from 9 percent of American households in 1950". It also points to the 1950 Census of Housing Vol. I, Table 13, and to HSUS (1970) Part 2, Chapter R, p. 796. [census](https://www.census.gov/about/history/stories/monthly/2023/september-2023.html) [census](https://www.census.gov/about/history/stories/monthly/2023/september-2023.html) The census was taken as of 1 April 1950. [census](https://www2.census.gov/library/publications/decennial/1950/housing-volume-1/36965082v1p6.pdf) [census](https://www2.census.gov/library/publications/decennial/1950/housing-volume-1/36965082v1p4.pdf) I did not open the basis of the 9% figure, so the explanation that it reflects a different series (such as HSUS R 98, an estimate of *families* with sets) is an untested hypothesis.

**Pill debate (task 6).** In their JPAM reply, Bailey, Guldi and Hershbein argue that the effects of early legal access (ELA) are "statistically indistinguishable" between Bailey's 2006 coding and Myers' 2012 revision. They also argue that abortion legalization does not explain the ELA effects: the effects were slightly larger for cohorts too old to have had legal abortion before age 21. The piece is formally a counterpoint to Ted Joyce. It names Myers (2012, IZA DP 6661, "Power of the Pill or Power of Abortion?") as the coding it compares against. [ucla](http://www.econ.ucla.edu/bailey/Bailey_Guldi_Hershbein_Early_Legal_Access.pdf) I could not confirm a Myers & Welch BPEA 2021 paper and did not use it.

## Caveats
- **Source quality:** Technostalgism is an enthusiast site, not a primary source. It is used only because Sony's and Philips' own pages could not be opened. Treat `b7_cd_launch` and the Philips month as provisional until a Sony or Philips page is checked.
- **Walkman figures conflict across secondary sources:** an 8ravens blog (snippet) says Sony "marked 50 million cassette Walkman units by 1989, 100 million by 1993"; [8ravens](https://8ravens.com/how-the-walkman-taught-us-to-curate-reality/) Wikipedia (snippet) says "over 100 million" by 1989. [Wikipedia](https://en.wikipedia.org/wiki/Walkman) Neither is citable. No milestone events were sent.
- **Baird dates (helper findings only, not sources):** see openQuestions. The helper found 30 Jan 1937 for the last 240-line transmission and a 5 Feb 1937 announcement taking effect 6 Feb, not "6 Feb" as the announcement date. [illuminationsmedia](https://www.illuminationsmedia.co.uk/otd-in-early-british-television-30-january-1937/) [my1950s](https://my1950s.com/wp-content/uploads/2022/02/BBCtv-Engineering-OCR.pdf)

```json
{
  "bundle": "cultural-shifts-7a-tv-pill-music-devices",
  "researchedAt": "2026-12-03",
  "scope": "delta: Run C part 1 — Hansard column fix for pill_nhs_uk_1961; new b7_cd_launch; Philips CD100 month; Enovid and 1950 TV sourcing notes; Bailey–Guldi–Hershbein evidence and a Lara Marks claim for pill_social_effects. Sony Walkman items, Baird 1937 dates and Drugs@FDA deferred (manual check).",
  "sources": [
    {
      "id": "src_b7_hansard_sitting_19611204",
      "title": "Sitting of 4 December 1961 (Hansard)",
      "type": "primary_document",
      "authors": [],
      "publisher": "UK Parliament, Historic Hansard (api.parliament.uk)",
      "publishedAt": 1961,
      "url": "https://api.parliament.uk/historic-hansard/sittings/1961/dec/04",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Sitting index, Commons Series 5 Vol. 650. Under Ministry of Health oral answers it lists 'Birth Control Pills' (142 words). [parliament](https://api.parliament.uk/historic-hansard/sittings/1961/dec/04) Column references come before each item, giving cc922-3 for Birth Control Pills and cc923-5 for 'Medical Students'. The item page itself was not opened. Possibly overlaps an existing Hansard source on file for pill_nhs_uk_1961; this is the sitting index, not the item page."
    },
    {
      "id": "src_b7_fda_junod_enovid_1998",
      "title": "FDA's Approval of the First Oral Contraceptive, Enovid",
      "type": "reference_work",
      "authors": ["Suzanne White Junod"],
      "publisher": "U.S. Food and Drug Administration (first published in Update, Food and Drug Law Institute, July-August 1998)",
      "publishedAt": 1998,
      "url": "https://www.fda.gov/media/110456/download",
      "isbn": null,
      "doi": null,
      "funders": ["U.S. Food and Drug Administration (author was FDA Historian)"],
      "notes": "Written by FDA's own historian about FDA's own decision, so it is an institutional account. It says the drug was first submitted in 1957 for menstrual disorders and was submitted as a contraceptive in 1960. It gives no day for the 1960 approval."
    },
    {
      "id": "src_b7_census_tv_history_2023",
      "title": "September 2023: Philo Farnsworth and the Invention of Television",
      "type": "reference_work",
      "authors": [],
      "publisher": "U.S. Census Bureau",
      "publishedAt": 2023,
      "url": "https://www.census.gov/about/history/stories/monthly/2023/september-2023.html",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Census Bureau history story, revised 30 Jul 2025. It gives the 1950 Census count of 5,030,270 TV-owning households and, separately, '9 percent of American households in 1950'. It cites the 1950 Census of Housing Vol. I Table 13, HC-5 No. 2 (April 1, 1950), and HSUS 1970 Part 2 Ch. R p. 796." [census](https://www.census.gov/about/history/stories/monthly/2023/september-2023.html)
    },
    {
      "id": "src_b7_bailey_guldi_hershbein_jpam",
      "title": "Further Evidence on the Internal Validity of the Early Legal Access Research Design",
      "type": "peer_reviewed",
      "authors": ["Martha J. Bailey", "Melanie Guldi", "Brad J. Hershbein"],
      "publisher": "Journal of Policy Analysis and Management (Point/Counterpoint), Association for Public Policy Analysis and Management / Wiley",
      "publishedAt": 2013,
      "url": "http://www.econ.ucla.edu/bailey/Bailey_Guldi_Hershbein_Early_Legal_Access.pdf",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Author-hosted PDF, journal pp. 899-904. It is a counterpoint to Ted Joyce and compares Bailey (2006) coding with Myers (2012) IZA DP 6661. Affiliations: Bailey (Univ. of Michigan; NBER), Guldi (Univ. of Central Florida), Hershbein (W.E. Upjohn Institute). The NICHD grant R03 HD064760 on the PDF belongs to Joyce's piece. [ucla](http://www.econ.ucla.edu/bailey/Bailey_Guldi_Hershbein_Early_Legal_Access.pdf) Year 2013 is taken from the 2013 retrieval dates in the references; volume and issue are unconfirmed and the full DOI was not shown."
    },
    {
      "id": "src_b7_marks_sexual_chemistry_2001",
      "title": "Sexual Chemistry: A History of the Contraceptive Pill",
      "type": "book",
      "authors": ["Lara Marks"],
      "publisher": "Yale University Press",
      "publishedAt": 2001,
      "url": "https://books.google.com/books/about/Sexual_Chemistry.html?id=GgvLA3bqwnoC",
      "isbn": "9780300089431",
      "doi": null,
      "funders": [],
      "notes": "Google Books record: publisher description and contents with page numbers (e.g. 'A Dream Come True: The Reception of the Pill', p. 183; 'Doctors and the Pill', p. 116). [google](https://books.google.com/books/about/Sexual_Chemistry.html?id=GgvLA3bqwnoC) The text was not previewed, so positions are located only to the publisher description and chapter level."
    },
    {
      "id": "src_b7_technostalgism_cd_players",
      "title": "The First CD Players: Philips CD100 vs. Sony CDP-101",
      "type": "journalism",
      "authors": [],
      "publisher": "Technostalgism",
      "publishedAt": 2026,
      "url": "https://technostalgism.com/articles/philips-cd100-vs-sony-cdp-101/",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Enthusiast history site, published 14 Aug 2026, no named author. Gives CDP-101 on sale in Japan on 1 Oct 1982 at 168,000 yen, and CD100 in French, West German, Dutch and UK shops in early March 1983. Its device blurb contradicts this by dating the CD100 to 1 Oct 1982. [technostalgism](https://technostalgism.com/articles/philips-cd100-vs-sony-cdp-101/) This is a stopgap source; replace with a Sony or Philips page."
    }
  ],
  "events": [
    {
      "id": "b7_cd_launch",
      "title": "Sony CDP-101, the first CD player, goes on sale in Japan",
      "summary": "Sony put the CDP-101, the first compact disc player sold to the public, on sale in Japan at 168,000 yen. Players reached European shops about five months later.", [technostalgism](https://technostalgism.com/articles/philips-cd100-vs-sony-cdp-101/)
      "field": "technology",
      "kind": "release",
      "date": {"earliest": "1982-10-01", "latest": "1982-10-01", "precision": "day"},
      "end": null,
      "dateNote": "1 Oct 1982 and 168,000 yen come from Technostalgism (enthusiast site). What Hi-Fi? ('The CD is 30 years old today', search snippet only) gives the same day: 'it was on October 1st that Sony launched its first player, the CDP-101'; NBC News (2012, snippet only) gives the month only ('That October of 1982, the CDP-101 made its debut in Japan'). Sony's own history page was not opened; upgrade the source when it is.",
      "place": "Japan",
      "wikidata": null,
      "sources": ["src_b7_technostalgism_cd_players"],
      "tags": ["compact disc", "Sony", "CDP-101", "digital audio"]
    },
    {
      "id": "philips_cd100_europe_1983",
      "date": {"earliest": "1983-03-01", "latest": "1983-03-31", "precision": "month"},
      "dateNote": "UK and continental Europe: early March 1983 (Technostalgism: France, West Germany, Netherlands and UK). The same site's device blurb says 1 Oct 1982, so the site contradicts itself. [technostalgism](https://technostalgism.com/articles/philips-cd100-vs-sony-cdp-101/) The November 1982 date refers to Japan: a 2007 Philips 25th-anniversary press release (snippet via DutchAudioClassics.nl, not opened) says the CD100 was 'introduced in Japan in November, followed by a US and European market introduction in March of 1983'. The Philips Museum heritage story 'Music box for the future' (philips.nl, 24 Jul 2023) says Philips introduced the system 'to the European market... on March 1, 1983'. Upgrade to day precision (1983-03-01) once that page is added as a source.",
      "sources": ["src_b7_technostalgism_cd_players"]
    },
    {
      "id": "pill_nhs_uk_1961",
      "dateNote": "Commons oral answer on Monday 4 Dec 1961, HC Deb vol 650 cc922-3; cc923-5 is the next item, 'Medical Students'. [parliament](https://api.parliament.uk/historic-hansard/sittings/1961/dec/04) Minister of Health Enoch Powell answered a question from Mr Ridley. The question and answer wording comes from search snippets because the item page was not opened.",
      "sources": ["src_b7_hansard_sitting_19611204"]
    },
    {
      "id": "b7_enovid_contraceptive_approval_1960",
      "dateNote": "The 9 May to 23 Jun 1960 range is kept. FDA historian Junod (1998) confirms the contraceptive application was made in 1960 but gives no day. 9 May 1960 is the usual announcement date and 23 Jun 1960 the formal approval date; both come only from secondary snippets (ACS podcast; Planned Parenthood fact sheet). Drugs@FDA NDA 010976 refused automated access.",
      "sources": ["src_b7_fda_junod_enovid_1998"]
    },
    {
      "id": "b7_us_tv_households_1950",
      "summary": "The April 1950 US Census of Housing counted 5,030,270 households with a television, according to the Census Bureau, which elsewhere puts 1950 ownership at 9 percent of households without stating that figure's basis.", [census](https://www.census.gov/about/history/stories/monthly/2023/september-2023.html)
      "dateNote": "The census count is as of 1 Apr 1950 (Census of Housing reference date). [census](https://www2.census.gov/library/publications/decennial/1950/housing-volume-1/36965082v1p4.pdf) [census](https://www2.census.gov/library/publications/decennial/1950/housing-volume-1/36965082v1p5.pdf) The Census Bureau's own history page gives both the count and a 9% figure for 1950 and does not reconcile them. The 9% may come from a different series (HSUS R 98, an estimate of families with TV), but that is unverified. Table 13 and R 98 were not opened.",
      "sources": ["src_b7_census_tv_history_2023"]
    }
  ],
  "links": [],
  "groups": [],
  "topics": [],
  "claims": [
    {
      "id": "claim_pill_marks_not_panacea",
      "topicId": "pill_social_effects",
      "parentClaimId": null,
      "stance": null,
      "text": "The pill did not become the social panacea its inventors envisioned: religious opposition, rejection by some governments, cost in poor countries and later cardiovascular concerns limited its reach.", [google](https://books.google.com/books/about/Sexual_Chemistry.html?id=GgvLA3bqwnoC)
      "claimant": {
        "name": "Lara Marks",
        "kind": "person",
        "wikidata": null,
        "description": "Historian of medicine; author of Sexual Chemistry: A History of the Contraceptive Pill (Yale University Press, 2001)", [abebooks](https://www.abebooks.com/9780300089431/Sexual-Chemistry-History-Contraceptive-Pill-0300089430/plp)
        "source": "src_b7_marks_sexual_chemistry_2001"
      },
      "madeAt": 2001,
      "steelman": "Popular accounts treat the pill as the single cause of sexual and demographic change. An international history shows its uptake depended on churches, states, doctors and price, so its effects varied widely by country.",
      "falsifiableBy": "Cross-national data showing pill uptake and its fertility and social effects were similar regardless of religious, governmental and price barriers.",
      "evidence": [
        {
          "sourceId": "src_b7_marks_sexual_chemistry_2001",
          "direction": "for",
          "relevance": 0.6,
          "locator": "Publisher description (Google Books); chapter 'A Dream Come True: The Reception of the Pill', p. 183",
          "note": "Publisher description: 'explains why it did not prove to be the social panacea envisioned by its inventors.' [google](https://books.google.com/books/about/Sexual_Chemistry.html?id=GgvLA3bqwnoC) Located to description and chapter level only."
        },
        {
          "sourceId": "src_b7_bailey_guldi_hershbein_jpam",
          "direction": "against",
          "relevance": 0.3,
          "locator": "pp. 900-902, Figures 1 and 3",
          "note": "US-only evidence that legal pill access before 21 shifted first-birth timing. [ucla](http://www.econ.ucla.edu/bailey/Bailey_Guldi_Hershbein_Early_Legal_Access.pdf) It shows measurable effects in one country, so it only partly bears on Marks's international claim."
        }
      ]
    }
  ],
  "openQuestions": [
    "add evidence `src_b7_bailey_guldi_hershbein_jpam` to `claim_pill_drove_gains`: for, 0.7, p. 900 and Figure 1, 'Access to the Pill between 18 and 21 affects the likelihood of giving birth at precisely those ages' (CPS 1979-1995 June, cohorts 1935-1959).", [ucla](http://www.econ.ucla.edu/bailey/Bailey_Guldi_Hershbein_Early_Legal_Access.pdf)
    "add evidence `src_b7_bailey_guldi_hershbein_jpam` to `claim_pill_other_causes_myers`: against, 0.6, p. 900 and Figure 1, ELA effects 'statistically indistinguishable between Bailey's legal coding (2006)... and the most recent revision in Myers (2012)'. Note: formally a reply to Ted Joyce, not Myers.", [ucla](http://www.econ.ucla.edu/bailey/Bailey_Guldi_Hershbein_Early_Legal_Access.pdf)
    "add evidence `src_b7_bailey_guldi_hershbein_jpam` to `claim_pill_other_causes_myers`: against, 0.5, p. 902 and Figure 3, ELA effects were 'slightly larger (though not statistically different)' for women too old for legal abortion before 21, which the authors read against misattributing abortion's effects to the pill.", [ucla](http://www.econ.ucla.edu/bailey/Bailey_Guldi_Hershbein_Early_Legal_Access.pdf)
    "add `b7_cd_launch` to group `personal_music_devices`",
    "Bailey 2006 (QJE 121(1):289-320, DOI 10.1093/qje/121.1.289, PMID 40124738, PMCID PMC11929136): PubMed and PMC returned a browser check, so it was not opened. An author-hosted copy is at https://websites.umich.edu/~baileymj/Bailey_Pill_QJE.pdf (not opened; search snippet only). The snippet says women with early legal access were 'less likely (−0.074/0.497) to give birth before age 22', a 14-16% relative drop. The QJE abstract (academic.oup.com, snippet) confirms the title ends 'Women's Life Cycle Labor Supply'. Add as evidence for `claim_pill_drove_gains` once opened.",
    "Myers primary paper confirmed via the BGH reference list: Myers, C. K. (2012), 'Power of the pill or power of abortion? Re-examining the effects of young women's access to reproductive control', IZA Discussion Paper No. 6661. [ucla](http://www.econ.ucla.edu/bailey/Bailey_Guldi_Hershbein_Early_Legal_Access.pdf) A later journal version (Myers 2017) appears in snippets only. 'Myers & Welch, Brookings Papers on Economic Activity 2021' was NOT confirmed; do not use it until authors and title are verified.",
    "Hock, 'The Pill and the College Attainment of American Women and Men' (Florida State working paper; cited as 2007 and 2008): seen only as a ResearchGate snippet, not opened.", [researchgate](https://www.researchgate.net/publication/5057710_The_Pill_and_the_College_Attainment_of_American_Women_and_Men)
    "Watkins, On the Pill: A Social History of Oral Contraceptives, 1950-1970 (Johns Hopkins UP, 1998; ISBN 0-8018-5876-3 per JAH review snippet; 2001 paperback ISBN 978-0801868214 per retailer snippet). No page was opened (Project MUSE review returned a verification wall), so no claim was added. Snippet chapter titles: 'Genesis of the Pill', 'Physicians, Patients, and the New Oral Contraceptives', 'Sex, Population, and the Pill', 'Debating the Safety of the Pill', 'Oral Contraceptives and Informed Consent'.", [oup](https://academic.oup.com/jah/article-abstract/86/4/1876/757811) [amazon](https://www.amazon.co.uk/Pill-Social-History-Contraceptives-1950-1970/dp/0801868211) [ebay](https://www.ebay.com/p/323902)
    "bbc_drops_baird_system_1937 (helper findings, not opened by me): last Baird 240-line transmission Sat 30 Jan 1937, per John Wyver, 'OTD in early British television: 30 January 1937', https://www.illuminationsmedia.co.uk/otd-in-early-british-television-30-january-1937/ ('the last day on which the Baird system... was used'), with R. W. Burns (IET) and BFI Screenonline agreeing. Announcement: BBC booklet 'BBC Television – A British Engineering Achievement' says 'On 5 February 1937 the Postmaster General announced...' and 'from 6 February 1937, the Marconi-E.M.I. system alone was used'. BBC Monograph 39 gives effect on 6 Feb 1937. The announcement was probably a Commons written answer (Hansard vol 319), not located. Outlier sources give 11 or 13 Feb for the last Baird programme. Suggested once verified: two dates, 30 Jan 1937 (last broadcast; reserved id b7_baird_last_broadcast_1937) and 5 Feb 1937 announced / 6 Feb effective.",
    "Walkman (task 1): Sony History 2-05 to 2-07 and press release 99-059 were not reachable (not returned as search results). The 33,000 yen launch price was not verified, so b7_walkman_launch was not sent. Milestone snippets: NBC/AP 2009 '385 million Walkman machines worldwide in 30 years' across cassette, CD, MiniDisc and digital (sales wording; fetch blocked); AFP via phys.org 2010 'total sales of the Walkman have reached 385 million' including digital models, plus 'more than 220 million' cassette units (fetch blocked); 8ravens blog says 50m cassette by 1989 and 100m by 1993, while Wikipedia says over 100m by 1989. These conflict, so no milestone events (b7_walkman_50m_1989, b7_walkman_100m_1993, b7_walkman_385m_2009) were sent.",
    "IEEE Milestone: the ETHW list (snippet) shows 'Compact Disc Audio Player, 1979' (Philips, Eindhoven, dedicated 6 Mar 2009), which honours the 8 Mar 1979 press demo, not a 1982 launch. Do not cite it for CD100 or CDP-101 launch dates.",
    "1950 census: Census of Housing 1950 Vol. I Part 1 (https://www2.census.gov/library/publications/decennial/1950/housing-volume-1/36965082v1p1.pdf) was seen only in a snippet. The snippet says TV data count dwelling units with a set 'even though... temporarily out of order', and that sample-based estimates were made by 'multiplying by five'. HSUS Colonial Times to 1957 Ch. R was opened, but the extract cut off before R 98. [census](https://www2.census.gov/library/publications/decennial/1950/housing-volume-1/36965082v1p5.pdf) [census](https://www2.census.gov/library/publications/1960/compendia/hist_stats_colonial-1957/hist_stats_colonial-1957-chR.pdf) A snippet says R 98 is 'Families with television sets, 1946-1956' and takes its 1950 figure from Census of Housing Vol. I Part 1 Table 13. A Broadcasting (11 Jun 1951) snippet reports 5,120,000 TV homes = 12.3% from the preliminary census report. Three figures, each from its own source; none averaged.",
    "Source counts per side for `pill_social_effects` (this delta only): claim_pill_drove_gains: for +1 (BGH), against +0. claim_pill_other_causes_myers: for +0, against +1 source (BGH, two locators). claim_pill_marks_not_panacea (new): for 1 (Marks), against 1 (BGH). Distinct new sources on the topic: 2.",
    "Manual check needed: Sony History 2-05/2-06/2-07; Sony press release 99-059 (1999); Sony 2010 release ending cassette Walkman production in Japan; Drugs@FDA NDA 010976 (robots.txt refusal); Hansard item page commons/1961/dec/04/birth-control-pills (to quote Powell); Hansard Feb 1937 written answer on television standards (vol 319); BBC historyofthebbc Baird pages; philips.com CD history; 1950 Census of Housing Vol. I Table 13; HSUS 1970 Part 2 Ch. R p. 796 (R 98); Bailey 2006 QJE full text; Hock working paper; Watkins (JHU press page or preview); Myers & Welch (identity unconfirmed).",
    "7a status: NOT complete. Remaining: Walkman launch price and three cumulative milestones (Sony primary pages); Baird last-broadcast and announcement dates; day-level Enovid date from Drugs@FDA; primary reconciliation of the 1950 TV figures (Table 13 vs R 98); Bailey 2006, Hock and Watkins evidence; Sony/Philips primary confirmation for b7_cd_launch and the CD100 month."
  ]
}
```