Run I part 1 delta for `western-immigration`: notes on what was opened, what wasn't, and why

The delta adds 3 claims under `mig_topic_intent`, 11 new events and 12 sources, all of which I opened myself. Several items you asked for (the EU–Turkey Statement, the Bundestag election, Operation Sovereign Borders, the 2025 white paper, Trump v. CASA, the Alien Enemies Act and the Judis & Teixeira quotations) are only in openQuestions. Their primary pages blocked automated access, or only a helper agent opened them, so under the delta rules they cannot be cited as sources yet.

Notes:
- **Scope cut.** The search budget ran out partway through. I did task 1 as far as opened sources allow, plus the UK Rwanda series, the US EO 14159, FY2025 border figures and Trump v. Barbara, Italy–Albania, Sweden's temporary law and Denmark's L 226. Everything else is listed exactly in openQuestions.
- **Three claims kept apart.** `mig_claim_majmin` is the demographic claim (composition is changing; it says nothing about intent). `mig_claim_neather` is a premise for the intent claim (a politician or adviser welcomed the political side effects). It does not show a plan, and the evidence notes say so. `mig_claim_hispshift` is the critics' electoral-evidence claim. No new value claim is added; the existing `mig_claim_culture` (Murray) still covers it.
- **Judis & Teixeira.** The strongest premise source is not yet a citable source. ISBNs seen in search results are 9780743226912 (2002 hardcover), 9780743238557 (ebook) and 9780743254786 (2004 paperback with afterword). [simonandschuster](https://www.simonandschuster.com/books/The-Emerging-Democratic-Majority/John-B-Judis/9780743254786) [abebooks](https://www.abebooks.com/9780743226912/Emerging-Democratic-Majority-Judis-John-0743226917/plp) [barnesandnoble](https://www.barnesandnoble.com/w/the-emerging-democratic-majority-john-b-judis/1100623749;jsessionid=B77EF8C028620E356574D573174F9225.prodny_store02-atgap15?ean=9780743238557) A helper agent opened the publisher excerpt and the later retractions; its quotations and URLs are in openQuestions for verification in part 2.
- **Funding.** In this run I did not open documentation of funding for any source below (Pew, Migration Observatory, Spectator, SCOTUSblog, Al Jazeera). The `funders` arrays are therefore empty, and notes say "not checked in this run" rather than guessing.
- **Wikidata.** Every wikidata field is null because no wikidata.org page could be opened (the fetch failed). One search result showed Q131983596 for EO 14159. It is recorded in openQuestions for checking, not used.
- **Changed since source.** As of 2 Dec 2026, the following may have changed since their sources: Gjadër's operating status, ICE removals totals, and the implementation of the UK white paper.

```json
{
  "bundle": "western-immigration",
  "researchedAt": "2026-12-02",
  "scope": "delta: Run I part 1 — counter-sources for mig_topic_intent (Neather, Census 2012 projections, Pew 2024 validated voters) and new events: UK Rwanda partnership series and repeal, NAO costs, US EO 14159, FY2025 Southwest border apprehensions, Trump v. Barbara, Italy–Albania protocol and CJEU Alace judgment, Sweden Lag 2016:752, Denmark L 226. EU–Turkey, Bundestag 23 Feb 2025, Australia OSB, UK 2025 white paper, Trump v. CASA, Alien Enemies Act and Judis & Teixeira left as openQuestions.",
  "sources": [
    {
      "id": "src_mig_neather_spec",
      "title": "The Neather clarification",
      "type": "journalism",
      "authors": ["Peter Hoskin"],
      "publisher": "The Spectator (Coffee House blog)",
      "publishedAt": 2009,
      "url": "https://www.spectator.co.uk/article/the-neather-clarification/",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Dated 26 Oct 2009. Quotes at length Andrew Neather's follow-up Evening Standard column ('How I became the story and why the Right is wrong'), in which he says his 23 Oct 2009 piece was exaggerated. [spectator](https://www.spectator.co.uk/article/the-neather-clarification/) The original Evening Standard pieces (thisislondon.co.uk links) were not opened, so Neather's words here are as quoted by The Spectator. Spectator ownership and funding not checked in this run."
    },
    {
      "id": "src_mig_census12",
      "title": "U.S. Census Bureau Projections Show a Slower Growing, Older, More Diverse Nation a Half Century from Now (CB12-243)",
      "type": "primary_document",
      "authors": ["U.S. Census Bureau Public Information Office"],
      "publisher": "U.S. Census Bureau",
      "publishedAt": 2012,
      "url": "https://www.census.gov/newsroom/releases/archives/population/cb12-243.html",
      "isbn": null,
      "doi": null,
      "funders": ["U.S. federal government"],
      "notes": "Release dated 12 Dec 2012: the 2012–2060 national projections, the first based on the 2010 Census. The opened portion includes the acting director's 'plurality nation' quote and a projected non-Hispanic white peak of 199.6 million in 2024. [census](https://census.gov/newsroom/releases/archives/population/cb12-243.html) The 2043 crossover year is in later parts of the release and in contemporaneous reports (NPR, AP via CBS) that I saw only as snippets. [kcur](https://www.kcur.org/2012-12-12/census-u-s-continues-to-get-older-and-more-diverse-though-more-slowly) [CBS News](https://www.cbsnews.com/news/census-whites-no-longer-a-majority-in-us-by-2043/) 'Minority' follows OMB classification: anyone other than single-race non-Hispanic white."
    },
    {
      "id": "src_mig_pewvv24",
      "title": "Behind Trump's 2024 Victory, a More Racially and Ethnically Diverse Voter Coalition",
      "type": "primary_document",
      "authors": ["Hannah Hartig", "Scott Keeter", "Andrew Daniller", "Ted Van Green"],
      "publisher": "Pew Research Center",
      "publishedAt": 2025,
      "url": "https://www.pewresearch.org/politics/2025/06/26/behind-trumps-2024-victory-a-more-racially-and-ethnically-diverse-voter-coalition/",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Published 26 Jun 2025, modified 9 Jul 2026. [pewresearch](https://www.pewresearch.org/politics/2025/06/26/behind-trumps-2024-victory-a-more-racially-and-ethnically-diverse-voter-coalition/) Based on 8,942 American Trends Panel respondents surveyed Nov 2024, with turnout validated against commercial voter files (7,100 matched voters, per CNN's summary). [CNN](https://www.cnn.com/2025/06/26/politics/trump-pew-research-election) Measures self-reported vote choice among validated voters and is not an exit poll. The page I opened was cut off before the body text, so the figures come from the search-result text of this same URL and the report PDF. Pew funding not checked in this run."
    },
    {
      "id": "src_mig_pewborder26",
      "title": "Migrant encounters at the U.S.-Mexico border are at their lowest level in more than 50 years",
      "type": "journalism",
      "authors": ["John Gramlich"],
      "publisher": "Pew Research Center",
      "publishedAt": 2026,
      "url": "https://www.pewresearch.org/short-reads/2026/02/02/migrant-encounters-at-the-us-mexico-border-are-at-their-lowest-level-in-more-than-50-years/",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Published 2 Feb 2026. [pewresearch](https://www.pewresearch.org/short-reads/2026/02/02/migrant-encounters-at-the-us-mexico-border-are-at-their-lowest-level-in-more-than-50-years/) Secondary analysis of CBP/Border Patrol data. Counts Border Patrol encounters (apprehensions plus Title 42 expulsions in earlier years) between ports of entry at the Southwest border, by fiscal year (Oct–Sep). Excludes OFO encounters at ports. The page I opened was cut off; the figures come from the search-result text of this URL."
    },
    {
      "id": "src_mig_nao_rwanda",
      "title": "The costs of the UK-Rwanda Partnership (press release for HC 577, Session 2023-24)",
      "type": "primary_document",
      "authors": ["National Audit Office"],
      "publisher": "National Audit Office",
      "publishedAt": 2024,
      "url": "https://www.nao.org.uk/press-releases/the-costs-of-the-uk-rwanda-partnership/",
      "isbn": null,
      "doi": null,
      "funders": ["UK Parliament (NAO is Parliament's independent public spending auditor)"],
      "notes": "Dated 1 Mar 2024. The NAO reports Home Office estimates and states it did not assess their accuracy or completeness. It does not conclude on value for money because that depends on deterrence. [nao](https://www.nao.org.uk/press-releases/the-costs-of-the-uk-rwanda-partnership/) The full report PDF (nao.org.uk/wp-content/uploads/2024/02/investigation-costs-ukrwanda-partnership.pdf) was seen only in search results."
    },
    {
      "id": "src_mig_migobs_rwanda",
      "title": "The uncertain financial implications of the UK's Rwanda policy",
      "type": "primary_document",
      "authors": ["Peter William Walsh", "Madeleine Sumption"],
      "publisher": "The Migration Observatory, University of Oxford",
      "publishedAt": 2024,
      "url": "https://migrationobservatory.ox.ac.uk/resources/commentaries/the-uncertain-financial-implications-of-the-uks-rwanda-policy/",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Dated 26 Apr 2024, updated 20 Jan 2025. The earlier version was evidence to the Public Accounts Committee. It uses the Home Office breakdown of 4 Dec 2024 and gives £715 million in total spending to June 2024, covering the Rwanda scheme and the Illegal Migration Act 2023 together. [ox](https://migrationobservatory.ox.ac.uk/resources/commentaries/the-uncertain-financial-implications-of-the-uks-rwanda-policy/) [ox](https://migrationobservatory.ox.ac.uk/resources/commentaries/the-uncertain-financial-implications-of-the-uks-rwanda-policy/) University research unit; funding not checked in this run."
    },
    {
      "id": "src_mig_bsaia25",
      "title": "Border Security, Asylum and Immigration Act 2025 (c. 31)",
      "type": "primary_document",
      "authors": ["UK Parliament"],
      "publisher": "legislation.gov.uk (The National Archives)",
      "publishedAt": 2025,
      "url": "https://www.legislation.gov.uk/ukpga/2025/31",
      "isbn": null,
      "doi": null,
      "funders": ["UK government"],
      "notes": "I opened the Act page, but the body text was cut off. The wording of section 40 ('The Safety of Rwanda (Asylum and Immigration) Act 2024 is repealed') and its commencement at Royal Assent under s. 65(3)(a) come from the search-result text of legislation.gov.uk. [legislation](https://www.legislation.gov.uk/ukpga/2025/31) The Royal Assent date of 2 Dec 2025 comes from the legislation.gov.uk point-in-time URL (2025-12-02) and from EIN and Free Movement, which I saw only as snippets." [freemovement](https://freemovement.org.uk/more-of-the-border-security-asylum-and-immigration-act-2025-now-in-force/) [ein](https://www.ein.org.uk/news/border-security-asylum-and-immigration-act-receives-royal-assent)
    },
    {
      "id": "src_mig_eo14159",
      "title": "Executive Order 14159 of January 20, 2025: Protecting the American People Against Invasion (90 FR 8443-8448)",
      "type": "primary_document",
      "authors": ["Donald J. Trump"],
      "publisher": "Federal Register / GovInfo",
      "publishedAt": 2025,
      "url": "https://www.govinfo.gov/content/pkg/FR-2025-01-29/pdf/2025-02006.pdf",
      "isbn": null,
      "doi": null,
      "funders": ["U.S. federal government"],
      "notes": "Signed 20 Jan 2025 and published in the Federal Register 29 Jan 2025, FR Doc 2025-02006. [govinfo](https://www.govinfo.gov/app/details/DCPD-202500126) [federalregister](https://www.federalregister.gov/documents/full_text/text/2025/01/29/2025-02006.txt) The 'invasion' wording in the title is the order's own and is attributed here."
    },
    {
      "id": "src_mig_cjeu_alace",
      "title": "Press Release No 103/25: Judgment in Joined Cases C-758/24 [Alace] and C-759/24 [Canpelli]",
      "type": "primary_document",
      "authors": ["Court of Justice of the European Union"],
      "publisher": "CJEU Communications Directorate",
      "publishedAt": 2025,
      "url": "https://curia.europa.eu/site/upload/docs/application/pdf/2025-08/cp250103en.pdf",
      "isbn": null,
      "doi": null,
      "funders": ["European Union"],
      "notes": "Dated 1 Aug 2025. The press release describes itself as an unofficial document that does not bind the Court. Footnote 3 gives the protocol's dates: concluded in Rome 6 Nov 2023, ratified by Law No 14 of 21 Feb 2024. [europa](https://curia.europa.eu/site/upload/docs/application/pdf/2025-08/cp250103en.pdf) The full judgment (curia.europa.eu/juris/documents.jsf?num=C-758/24) was not opened."
    },
    {
      "id": "src_mig_se2016752",
      "title": "Lag (2016:752) om tillfälliga begränsningar av möjligheten att få uppehållstillstånd i Sverige",
      "type": "primary_document",
      "authors": ["Sveriges riksdag"],
      "publisher": "Sveriges riksdag (Svensk författningssamling)",
      "publishedAt": 2016,
      "url": "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/lag-2016752-om-tillfalliga-begransningar-av_sfs-2016-752/",
      "isbn": null,
      "doi": null,
      "funders": ["Swedish government"],
      "notes": "The page I opened was cut off before the statute text. The transitional provisions ('träder i kraft den 20 juli 2016'; 'Lagen gäller till och med den 19 juli 2019') come from the search-result text of this page. [riksdagen](https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/lag-2016752-om-tillfalliga-begransningar-av_sfs-2016-752/) The extension to 19 Jul 2021 (prop. 2018/19:128, SFS 2019:481) was seen only in snippets." [riksdagen](https://data.riksdagen.se/dokument/H603128)
    },
    {
      "id": "src_mig_aj_dk21",
      "title": "Danish parliament approves law to deport asylum seekers",
      "type": "journalism",
      "authors": ["Al Jazeera and news agencies"],
      "publisher": "Al Jazeera",
      "publishedAt": 2021,
      "url": "https://www.aljazeera.com/news/2021/6/3/danish-parliament-approves-law-to-deport-asylum-seekers",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Dated 3 Jun 2021. Its description calls the Danish government 'anti-immigration', which is Al Jazeera's label and is not used here. [Al Jazeera](https://www.aljazeera.com/news/2021/6/3/danish-parliament-approves-law-to-deport-asylum-seekers) Quotations from Commission spokesman Adalbert Jahnz, Social Democrat spokesman Rasmus Stoklund and UNHCR's Gillian Triggs come from the search-result text of this page, which I opened but which was cut off. [Al Jazeera](https://www.aljazeera.com/news/2021/6/3/danish-parliament-approves-law-to-deport-asylum-seekers) Al Jazeera is funded by the State of Qatar (not documented in this run)."
    },
    {
      "id": "src_mig_scotusblog_barbara",
      "title": "Supreme Court strikes down Trump's order ending birthright citizenship",
      "type": "journalism",
      "authors": ["Amy Howe"],
      "publisher": "SCOTUSblog",
      "publishedAt": 2026,
      "url": "https://www.scotusblog.com/2026/06/supreme-court-strikes-down-trumps-order-ending-birthright-citizenship/",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Dated 30 Jun 2026. [scotusblog](https://www.scotusblog.com/2026/06/supreme-court-strikes-down-trumps-order-ending-birthright-citizenship/) The page I opened was cut off at the navigation; the holding and the separate opinions are taken from the search-result text of this URL. The slip opinion (No. 25-365) and CRS LSB11468 (congress.gov, which blocked automated access) were not opened."
    }
  ],
  "events": [
    {
      "id": "mig_rwanda",
      "title": "UK–Rwanda Migration and Economic Development Partnership, from announcement to repeal",
      "summary": "The UK government announced a plan to send some people seeking asylum in the UK to Rwanda, where Rwanda would decide their claims. No one was relocated under the compulsory scheme before the Labour government cancelled it after the 2024 election, [ox](https://migrationobservatory.ox.ac.uk/resources/commentaries/the-uncertain-financial-implications-of-the-uks-rwanda-policy/) [Wikipedia](https://en.wikipedia.org/wiki/Rwanda_asylum_plan) and Parliament repealed the 2024 Act in December 2025.", [Wikipedia](https://en.wikipedia.org/wiki/Safety_of_Rwanda_%28Asylum_and_Immigration%29_Act_2024) [ox](https://migrationobservatory.ox.ac.uk/resources/commentaries/the-uncertain-financial-implications-of-the-uks-rwanda-policy/)
      "field": "politics",
      "kind": "law",
      "date": {"earliest": "2022-04-14", "latest": "2022-04-14", "precision": "day"},
      "end": {"earliest": "2025-12-02", "latest": "2025-12-02", "precision": "day"},
      "dateNote": "Start date from the Migration Observatory, which links the government announcement of 14 Apr 2022. End date is the Royal Assent of the Border Security, Asylum and Immigration Act 2025, whose s. 40 repealed the Safety of Rwanda Act 2024. On 6 Jul 2024, his first full day in office, Prime Minister Keir Starmer said at his first press conference: 'The Rwanda scheme was dead and buried before it started' (Al Jazeera; AP, both 6 Jul 2024).",
      "place": "United Kingdom; Rwanda",
      "wikidata": null,
      "sources": ["src_mig_migobs_rwanda", "src_mig_nao_rwanda", "src_mig_bsaia25"],
      "tags": ["asylum", "externalisation", "UK", "Rwanda", "series"]
    },
    {
      "id": "mig_rwanda_nao",
      "title": "NAO publishes the costs of the UK–Rwanda Partnership",
      "summary": "The National Audit Office reported that the Home Office would pay Rwanda £370 million in fixed payments, plus £20,000 per person relocated, £120 million once 300 people had been relocated, and up to £150,874 per person for processing and operational costs. [nao](https://www.nao.org.uk/press-releases/the-costs-of-the-uk-rwanda-partnership/) It did not conclude on value for money.", [nao](https://www.nao.org.uk/press-releases/the-costs-of-the-uk-rwanda-partnership/)
      "field": "economics",
      "kind": "other",
      "date": {"earliest": "2024-03-01", "latest": "2024-03-01", "precision": "day"},
      "end": null,
      "dateNote": null,
      "place": "United Kingdom",
      "wikidata": null,
      "sources": ["src_mig_nao_rwanda"],
      "tags": ["asylum", "costs", "UK", "Rwanda"]
    },
    {
      "id": "mig_rwanda_cost",
      "title": "Home Office breakdown puts Rwanda scheme and Illegal Migration Act spending at £715 million to June 2024",
      "summary": "A Home Office breakdown published by the Labour government on 4 Dec 2024 put spending on the Rwanda scheme and the Illegal Migration Act 2023 at £715 million up to June 2024, according to the Migration Observatory's analysis.", [ox](https://migrationobservatory.ox.ac.uk/resources/commentaries/the-uncertain-financial-implications-of-the-uks-rwanda-policy/) [ox](https://migrationobservatory.ox.ac.uk/resources/commentaries/the-uncertain-financial-implications-of-the-uks-rwanda-policy/)
      "field": "economics",
      "kind": "other",
      "date": {"earliest": "2024-12-04", "latest": "2024-12-04", "precision": "day"},
      "end": null,
      "dateNote": "Date of the Home Office breakdown as reported by the Migration Observatory. The breakdown page on gov.uk was not opened.",
      "place": "United Kingdom",
      "wikidata": null,
      "sources": ["src_mig_migobs_rwanda"],
      "tags": ["asylum", "costs", "UK", "Rwanda"]
    },
    {
      "id": "mig_rwanda_repeal",
      "title": "Border Security, Asylum and Immigration Act 2025 repeals the Safety of Rwanda Act",
      "summary": "Section 40 of the Border Security, Asylum and Immigration Act 2025 repealed the Safety of Rwanda (Asylum and Immigration) Act 2024, and section 41 repealed provisions of the Illegal Migration Act 2023, both with effect from Royal Assent.", [legislation](https://www.legislation.gov.uk/ukpga/2025/31/part/2/2025-12-02/data.xht?view=snippet&wrap=true) [freemovement](https://freemovement.org.uk/more-of-the-border-security-asylum-and-immigration-act-2025-now-in-force/)
      "field": "politics",
      "kind": "law",
      "date": {"earliest": "2025-12-02", "latest": "2025-12-02", "precision": "day"},
      "end": null,
      "dateNote": "Royal Assent 2 Dec 2025 per the legislation.gov.uk point-in-time version and secondary legal reports (EIN, Free Movement), seen as snippets.", [freemovement](https://freemovement.org.uk/more-of-the-border-security-asylum-and-immigration-act-2025-now-in-force/) [ein](https://www.ein.org.uk/news/border-security-asylum-and-immigration-act-receives-royal-assent)
      "place": "United Kingdom",
      "wikidata": null,
      "sources": ["src_mig_bsaia25"],
      "tags": ["asylum", "law", "UK", "Rwanda", "repeal"]
    },
    {
      "id": "mig_eo14159",
      "title": "US Executive Order 14159, 'Protecting the American People Against Invasion'",
      "summary": "The President ordered federal agencies to enforce immigration law against all inadmissible and removable non-citizens. The order revoked four 2021 executive orders and directed the creation of joint Homeland Security Task Forces in all states.", [govinfo](https://www.govinfo.gov/content/pkg/FR-2025-01-29/pdf/2025-02006.pdf)
      "field": "politics",
      "kind": "law",
      "date": {"earliest": "2025-01-20", "latest": "2025-01-20", "precision": "day"},
      "end": null,
      "dateNote": "Signed 20 Jan 2025; published in the Federal Register 29 Jan 2025 (90 FR 8443).", [govinfo](https://www.govinfo.gov/content/pkg/FR-2025-01-29/pdf/2025-02006.pdf) [govinfo](https://www.govinfo.gov/content/pkg/DCPD-202500126/pdf/DCPD-202500126.pdf)
      "place": "United States",
      "wikidata": null,
      "sources": ["src_mig_eo14159"],
      "tags": ["enforcement", "executive order", "US"]
    },
    {
      "id": "mig_border_2025",
      "title": "US Southwest border Border Patrol encounters in FY2025 fall to the lowest level since FY1970",
      "summary": "Pew Research Center, using Border Patrol data, reported 237,538 encounters between ports of entry at the US–Mexico border in fiscal 2025 (Oct 2024–Sep 2025). Its figures for earlier years were over 1.5 million in FY2024 and over 2.2 million in FY2022.", [pewresearch](https://www.pewresearch.org/short-reads/2026/02/02/migrant-encounters-at-the-us-mexico-border-are-at-their-lowest-level-in-more-than-50-years/)
      "field": "politics",
      "kind": "milestone",
      "date": {"earliest": "2025-09-30", "latest": "2025-09-30", "precision": "day"},
      "end": null,
      "dateNote": "End of fiscal year 2025. The CBP/DHS preliminary release of 7 Oct 2025 ('Lowest fiscal year for Border Patrol apprehensions since 1970') gave 237,565 Southwest border apprehensions, against 201,780 in FY1970. The later Pew and House Homeland Security Committee figure is 237,538. The difference probably reflects data revision but this has not been confirmed. Of the FY2025 total, 172,026 apprehensions (72%) came in the first 111 days of the fiscal year, under the previous administration (The Center Square, citing CBP data).",
      "place": "United States–Mexico border",
      "wikidata": null,
      "sources": ["src_mig_pewborder26"],
      "tags": ["border", "encounters", "US", "record"]
    },
    {
      "id": "mig_barbara",
      "title": "US Supreme Court rules in Trump v. Barbara that the birthright citizenship order is unconstitutional",
      "summary": "In a majority opinion by Chief Justice Roberts, the Supreme Court held that Executive Order 14160 conflicts with the Fourteenth Amendment's Citizenship Clause as applied to children of parents unlawfully or temporarily present. [Wikipedia](https://en.wikipedia.org/wiki/Trump_v._Barbara) [justia](https://supreme.justia.com/cases/federal/us/609/25-365/) Justice Kavanaugh concurred in the result on statutory grounds, and Justice Alito dissented.", [scotusblog](https://www.scotusblog.com/2026/06/supreme-court-strikes-down-trumps-order-ending-birthright-citizenship/) [constitutioncenter](https://constitutioncenter.org/blog/supreme-court-strikes-down-trumps-birthright-citizenship-executive-order-in-landmark-decision)
      "field": "politics",
      "kind": "law",
      "date": {"earliest": "2026-06-30", "latest": "2026-06-30", "precision": "day"},
      "end": null,
      "dateNote": "Argued 1 Apr 2026; decided 30 Jun 2026 (No. 25-365). [justia](https://verdict.justia.com/2026/03/31/the-policy-stakes-of-the-scotus-birthright-citizenship-case) [forumtogether](https://forumtogether.org/article/explainer-supreme-court-reaffirms-birthright-citizenship-in-trump-v-barbara/) Vote counts differ across secondary sources seen in snippets (6–3 on the judgment, 5–4 on the constitutional reasoning) [congress](https://www.congress.gov/crs-product/LSB11468) [Wikipedia](https://en.wikipedia.org/wiki/Trump_v._Barbara) and need checking against the slip opinion in part 2.",
      "place": "United States",
      "wikidata": null,
      "sources": ["src_mig_scotusblog_barbara"],
      "tags": ["citizenship", "court ruling", "US"]
    },
    {
      "id": "mig_italb",
      "title": "Italy–Albania Protocol on migrant centres concluded",
      "summary": "Italy and Albania concluded a protocol in Rome setting up a detention and repatriation centre on Albanian territory under Italian jurisdiction, for an accelerated border procedure for nationals of countries designated safe. Italy ratified it by Law No 14 of 21 Feb 2024.", [europa](https://curia.europa.eu/site/upload/docs/application/pdf/2025-08/cp250103en.pdf)
      "field": "politics",
      "kind": "law",
      "date": {"earliest": "2023-11-06", "latest": "2023-11-06", "precision": "day"},
      "end": null,
      "dateNote": "Dates from footnote 3 of the CJEU press release 103/25. The centres were formally opened on Friday 11 Oct 2024 (dpa via bluewin). The first 16 men (10 Bangladeshi, 6 Egyptian) arrived at Shëngjin on 16 Oct 2024 on the Italian navy ship Libra (AFP/France 24; InfoMigrants, 16 Oct 2024). AFP put the cost of the centres at '670 million euros ... over five years'.",
      "place": "Italy; Albania",
      "wikidata": null,
      "sources": ["src_mig_cjeu_alace"],
      "tags": ["asylum", "externalisation", "Italy", "Albania"]
    },
    {
      "id": "mig_alace",
      "title": "CJEU judgment in Alace and Canpelli on safe countries of origin",
      "summary": "The Court of Justice held that a member state may designate safe countries of origin by law only if the designation is open to effective judicial review and its information sources are accessible. Until the new procedures regulation applies, a country cannot be designated safe if it does not protect its entire population.", [europa](https://curia.europa.eu/site/upload/docs/application/pdf/2025-08/cp250103en.pdf)
      "field": "politics",
      "kind": "law",
      "date": {"earliest": "2025-08-01", "latest": "2025-08-01", "precision": "day"},
      "end": null,
      "dateNote": "Grand Chamber judgment, joined cases C-758/24 and C-759/24. The press release says Regulation (EU) 2024/1348 applies from 12 Jun 2026.", [blogspot](http://eulawanalysis.blogspot.com/2025/09/the-judgment-of-grand-chamber-of-court.html) [europa](https://curia.europa.eu/site/upload/docs/application/pdf/2025-08/cp250103en.pdf)
      "place": "Luxembourg",
      "wikidata": null,
      "sources": ["src_mig_cjeu_alace"],
      "tags": ["asylum", "court ruling", "EU", "Italy", "safe country"]
    },
    {
      "id": "mig_se_templaw",
      "title": "Sweden's temporary law limiting residence permits (Lag 2016:752) enters into force",
      "summary": "Sweden brought in a time-limited law restricting residence permits for people granted protection, including time-limited permits in place of permanent ones and restrictions on family reunification.", [riksdagen](https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/lag-2016752-om-tillfalliga-begransningar-av_sfs-2016-752/) [riksdagen](https://data.riksdagen.se/dokument/H403133)
      "field": "politics",
      "kind": "law",
      "date": {"earliest": "2016-07-20", "latest": "2016-07-20", "precision": "day"},
      "end": {"earliest": "2021-07-19", "latest": "2021-07-19", "precision": "day"},
      "dateNote": "As enacted, the law applied until 19 Jul 2019. Prop. 2018/19:128 and SFS 2019:481 extended it to 19 Jul 2021 (seen in snippets). [riksdagen](https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/lag-2016752-om-tillfalliga-begransningar-av_sfs-2016-752/) [riksdagen](https://data.riksdagen.se/dokument/H603128) [lagboken](https://www.lagboken.se/lagboken/start/migrationsratt/lag-2016752-om-tillfalliga-begransningar-av-mojligheten-att-fa-uppehallstillstand-i-sverige/d_2759026-lag-2016_752-om-tillfalliga-begransningar-av-mojligheten-att-fa-uppehallstillstand-i-sverige/) What replaced it in the Aliens Act from 20 Jul 2021 has not been verified in this run.",
      "place": "Sweden",
      "wikidata": null,
      "sources": ["src_mig_se2016752"],
      "tags": ["asylum", "law", "Sweden", "family reunification"]
    },
    {
      "id": "mig_dk_l226",
      "title": "Danish parliament passes law allowing asylum processing outside Europe",
      "summary": "Denmark's parliament amended the Aliens Act so that asylum seekers could be transferred to a partner country outside the EU for their claims to be processed there. No partner country had been named when it passed.", [ecre](https://ecre.org/denmark-parliament-votes-blind-on-externalising-asylum-procedures-and-protection-obligations/) [europa](https://www.euaa.europa.eu/asylum-report-2022/413-situation-northern-and-western-europe)
      "field": "politics",
      "kind": "law",
      "date": {"earliest": "2021-06-03", "latest": "2021-06-03", "precision": "day"},
      "end": null,
      "dateNote": "The Folketing's page for bill L 226 (2020-21) confirms the details: introduced 29 Apr 2021 by Mattias Tesfaye, passed at third reading on 3 Jun 2021 by 70 votes to 24, enacted as Lov nr. 1191 of 8 Jun 2021. The ft.dk page was seen as a search snippet because the fetch was blocked.",
      "place": "Denmark",
      "wikidata": null,
      "sources": ["src_mig_aj_dk21"],
      "tags": ["asylum", "externalisation", "law", "Denmark"]
    }
  ],
  "links": [
    {"from": "mig_rwanda_nao", "to": "mig_rwanda", "type": "part_of", "note": "NAO cost investigation of the partnership.", "sources": ["src_mig_nao_rwanda"]},
    {"from": "mig_rwanda_cost", "to": "mig_rwanda", "type": "part_of", "note": "Spending breakdown covering the partnership to June 2024.", "sources": ["src_mig_migobs_rwanda"]},
    {"from": "mig_rwanda_repeal", "to": "mig_rwanda", "type": "part_of", "note": "Statutory repeal ending the series.", "sources": ["src_mig_bsaia25"]},
    {"from": "mig_border_2024", "to": "mig_eo14159", "type": "led_to", "note": "Section 1 of EO 14159 cites the previous administration's record on illegal immigration as its reason. [govinfo](https://www.govinfo.gov/content/pkg/FR-2025-01-29/pdf/2025-02006.pdf) This records the order's stated rationale and does not show causation.", "sources": ["src_mig_eo14159"]},
    {"from": "mig_italb", "to": "mig_alace", "type": "led_to", "note": "The referred cases concerned two Bangladeshi nationals taken to the Albanian centre under the protocol.", [europa](https://curia.europa.eu/site/upload/docs/application/pdf/2025-08/cp250103en.pdf) "sources": ["src_mig_cjeu_alace"]}
  ],
  "groups": [],
  "topics": [],
  "claims": [
    {
      "id": "mig_claim_neather",
      "topicId": "mig_topic_intent",
      "parentClaimId": "mig_claim_plot",
      "stance": "refines",
      "text": "The Labour government's 2000-era expansion of labour migration was mainly aimed at skills shortages but also had a subsidiary political purpose of increasing diversity.", [spectator](https://www.spectator.co.uk/article/the-neather-clarification/)
      "claimant": {
        "name": "Andrew Neather",
        "kind": "person",
        "wikidata": null,
        "description": "Former speechwriter for Labour ministers, writing as an Evening Standard columnist in October 2009 (as quoted by The Spectator).",
        "source": "src_mig_neather_spec"
      },
      "madeAt": 2009,
      "steelman": "Neather was an insider who drafted a 2000 ministerial speech on the subject, and he wrote in favour of immigration, so he had no motive to invent a political motive. Even in his clarification he still says a subsidiary political purpose came up in several discussions.",
      "falsifiableBy": "Release of the unredacted 2000 Performance and Innovation Unit drafts or ministerial papers showing no diversity-related political objective, or on-record denials by the ministers and officials Neather refers to.",
      "evidence": [
        {"sourceId": "src_mig_neather_spec", "direction": "for", "relevance": 0.7, "locator": "Hoskin, para. 3, quoting Neather's clarification column", "note": "Neather: 'there was also a subsidiary political purpose to it – boosting diversity and undermining the Right's opposition to multiculturalism.' [spectator](https://www.spectator.co.uk/article/the-neather-clarification/) One insider's recollection; it documents a premise, not a plan."},
        {"sourceId": "src_mig_neather_spec", "direction": "against", "relevance": 0.7, "locator": "Hoskin, para. 3, quoting Neather's clarification column", "note": "Neather: 'Multiculturalism was not the primary point of the report or the speech. The main goal was to allow in more migrant workers.' [spectator](https://www.spectator.co.uk/article/the-neather-clarification/) Same claimant; not independent."}
      ]
    },
    {
      "id": "mig_claim_majmin",
      "topicId": "mig_topic_intent",
      "parentClaimId": "mig_claim_camus",
      "stance": "refines",
      "text": "Under official race and Hispanic-origin classifications, the non-Hispanic white share of the US population is projected to fall below half, making the US a 'plurality nation' within the next half century.", [Yahoo News](https://news.yahoo.com/blogs/the-lookout/u-majority-minority-population-2043-census-predicts-164735561.html) [census](https://census.gov/newsroom/releases/archives/population/cb12-243.html)
      "claimant": {
        "name": "U.S. Census Bureau",
        "kind": "government",
        "wikidata": null,
        "description": "Federal statistical agency; 2012 national projections, quoting acting director Thomas L. Mesenbourg.",
        "source": "src_mig_census12"
      },
      "madeAt": 2012,
      "steelman": "Official cohort-component projections using recorded fertility, mortality and migration show the non-Hispanic white population peaking and then declining in absolute numbers, while other groups grow. That is a measurable change in composition, whatever its causes or merits.",
      "falsifiableBy": "Later Census Bureau projections or decennial counts showing the non-Hispanic white share staying above 50% past the projected crossover, or the crossover disappearing under alternative classifications of people with mixed ancestry.",
      "evidence": [
        {"sourceId": "src_mig_census12", "direction": "for", "relevance": 0.8, "locator": "CB12-243, para. 2", "note": "Mesenbourg: 'the U.S. will become a plurality nation, where the non-Hispanic white population remains the largest single group, but no group is in the majority.' [census](https://census.gov/newsroom/releases/archives/population/cb12-243.html) Demographic claim only; says nothing about intent."},
        {"sourceId": "src_mig_census12", "direction": "for", "relevance": 0.6, "locator": "CB12-243, 'A More Diverse Nation'", "note": "Projects the non-Hispanic white population to peak in 2024 at 199.6 million and then fall by nearly 20.6 million to 2060. [census](https://census.gov/newsroom/releases/archives/population/cb12-243.html) This is a projection, not a count."},
        {"sourceId": "src_mig_census12", "direction": "against", "relevance": 0.5, "locator": "CB12-243, para. 3", "note": "The Bureau notes population growth is projected 'much more slowly' than in the 2008/2009 set because of lower births and net migration, which shows the projections are revised as assumptions change."} [census](https://census.gov/newsroom/releases/archives/population/cb12-243.html)
      ]
    },
    {
      "id": "mig_claim_hispshift",
      "topicId": "mig_topic_intent",
      "parentClaimId": "mig_claim_plot",
      "stance": "opposes",
      "text": "Hispanic voters do not vote as a fixed bloc for one party: the Republican share of validated Hispanic voters rose from 36% in 2020 to 48% in 2024.", [CNN](https://www.cnn.com/2025/06/26/politics/trump-pew-research-election)
      "claimant": {
        "name": "Pew Research Center",
        "kind": "institution",
        "wikidata": null,
        "description": "Nonpartisan US survey research organisation; validated-voter study of the 2024 election.",
        "source": "src_mig_pewvv24"
      },
      "madeAt": 2025,
      "steelman": "If demographic change reliably produced votes for one party, groups growing through immigration would not swing by double digits between elections. Pew's validated-voter data, checked against voter files, show such a swing among Hispanic voters between 2020 and 2024.",
      "falsifiableBy": "Validated-voter or precinct-level data from later elections showing Hispanic and naturalised-citizen voters returning to large, stable majorities for one party, or other validated studies (such as Catalist) finding no 2020–2024 shift.",
      "evidence": [
        {"sourceId": "src_mig_pewvv24", "direction": "for", "relevance": 0.8, "locator": "Overview, key findings", "note": "'Among Hispanic voters, Trump battled to near parity in 2024 (51% Harris, 48% Trump)' after Biden won them 61%–36% in 2020. [pewresearch](https://www.pewresearch.org/politics/2025/06/26/behind-trumps-2024-victory-a-more-racially-and-ethnically-diverse-voter-coalition/) Survey of validated voters; margin of error applies."},
        {"sourceId": "src_mig_pewvv24", "direction": "against", "relevance": 0.6, "locator": "Overview, turnout section", "note": "'These shifts were largely the result of differences in which voters turned out in the 2020 and 2024 elections.' Harris still won Hispanic voters narrowly, so a Democratic lean persisted."} [pewresearch](https://www.pewresearch.org/politics/2025/06/26/behind-trumps-2024-victory-a-more-racially-and-ethnically-diverse-voter-coalition/)
      ]
    }
  ],
  "openQuestions": [
    "add `mig_rwanda` to group `immigration_laws_west`",
    "add `mig_rwanda_repeal` to group `immigration_laws_west`",
    "add `mig_eo14159` to group `immigration_laws_west`",
    "add `mig_barbara` to group `immigration_laws_west`",
    "add `mig_italb` to group `immigration_laws_west`",
    "add `mig_alace` to group `immigration_laws_west`",
    "add `mig_se_templaw` to group `immigration_laws_west`",
    "add `mig_dk_l226` to group `immigration_laws_west`",
    "add `mig_border_2025` to group `net_migration_records` (record low since FY1970 in the Border Patrol Southwest border series; counts encounters between ports of entry, not removals or OFO port encounters)",
    "add `mig_border_2025` to group `migration_measurement` if the editors want the 237,565 (CBP preliminary, 7 Oct 2025) vs 237,538 (Pew/House Homeland Security Committee, later) discrepancy shown", [cbp](https://www.cbp.gov/newsroom/national-media-release/lowest-fiscal-year-border-patrol-apprehensions-1970) [house](https://pfluger.house.gov/news/documentsingle.aspx?DocumentID=2649)
    "add evidence `src_mig_pewvv24` to `mig_claim_plot`: against, 0.7, Overview key findings, Hispanic validated voters 51% Harris / 48% Trump in 2024 vs 61% / 36% Biden–Trump in 2020; a group expected to favour one party shifted sharply. [pewresearch](https://www.pewresearch.org/politics/2025/06/26/behind-trumps-2024-victory-a-more-racially-and-ethnically-diverse-voter-coalition/) This shows the premise of a reliable demographic payoff did not hold in 2024, and is not evidence about intent either way.",
    "add evidence `src_mig_census12` to `mig_claim_camus`: for, 0.5, CB12-243 para. 2, the official projection of a 'plurality nation' supports only the demographic part of the claim (composition is changing). It does not support any claim of orchestration or replacement, which the Census Bureau does not make.",
    "add evidence `src_mig_neather_spec` to `mig_claim_plot`: for, 0.4, Hoskin para. 3, one UK insider describes a 'subsidiary political purpose' of boosting diversity in 2000-era policy. It is about the UK, not the US claim, and the author says the main goal was labour shortages. It documents a premise, not a plan.",
    "HELPER FINDINGS, not opened by me, to verify in part 2: Judis & Teixeira, The Emerging Democratic Majority (Scribner, 2002; hardcover ISBN 9780743226912; paperback with 2004 afterword ISBN 9780743254786). A helper opened the publisher excerpt https://www.simonandschuster.com/books/The-Emerging-Democratic-Majority/John-B-Judis/9780743254786 (Chapter One, no page numbers) and quoted: 'whose ranks have typically increased through birth, immigration, and economic change' and 'it is taking from 1992 until sometime in this decade for the conservative Republican majority to disintegrate and for a new Democratic majority to emerge.' [simonandschuster](https://www.simonandschuster.com/books/The-Emerging-Democratic-Majority/John-B-Judis/9780743254786) Unverified snippet from the California chapter (Barnes & Noble excerpt): 'Hispanics became decidedly more Democratic than before, especially in state elections, and Asians became dependably Democratic.' [barnesandnoble](https://www.barnesandnoble.com/w/the-emerging-democratic-majority-john-b-judis/1100623749;jsessionid=B77EF8C028620E356574D573174F9225.prodny_store02-atgap15?ean=9780743238557) Page numbers are still needed. Proposed claim `mig_claim_emerging` (parent `mig_claim_plot`, stance refines, claimant John B. Judis and Ruy Teixeira) to be added once a page-numbered quote is opened.",
    "HELPER FINDINGS on the later qualification by the authors (not opened by me): Judis, 'The Emerging Republican Advantage', National Journal, Jan 2015, reposted by the Carnegie Endowment (https://carnegieendowment.org/2015/01/31/emerging-republican-advantage-pub-58932), standfirst 'The idea of an enduring Democratic majority was a mirage.' [carnegieendowment](https://carnegieendowment.org/2015/01/31/emerging-republican-advantage-pub-58932) Teixeira, 'Demography Is Not Destiny', Persuasion, 20 Jul 2020 (repost https://www.latinopublicpolicy.org/2020/07/demography-is-not-destiny/): 'Demographic changes really do favor Democrats—to an extent.' [latinopublicpolicy](https://www.latinopublicpolicy.org/2020/07/demography-is-not-destiny/) Warning: the persuasion.community URL with the same title is a different essay by Francis Fukuyama. [persuasion](https://www.persuasion.community/p/demography-is-not-destiny) Judis & Teixeira, 'The Receding Democratic Majority', American Compass (https://americancompass.org/the-receding-democratic-majority/): 'The second problem is that Democrats can no longer count on Hispanic and Asian voters.' [americancompass](https://americancompass.org/the-receding-democratic-majority/) The 2023 book Where Have All the Democrats Gone? (Henry Holt) was not opened, and its ISBN and page are still needed.",
    "SNIPPET ONLY: Andrew Neather, 'Don't listen to the whingers - London needs immigrants', Evening Standard, 23 Oct 2009, with the phrase 'to rub the Right's nose in diversity and render their arguments out of date' [rationalwiki](https://rationalwiki.org/wiki/Andrew_Neather) [metapedia](https://en.metapedia.org/wiki/New_Labour_and_mass_immigration) (quoted in The Spectator, src_mig_neather_spec). The original thisislondon.co.uk URLs are dead and need an archive or Evening Standard URL in part 2. Gulf News (snippet) reports that ministers denied Neather's claims; [gulfnews](https://gulfnews.com/world/europe/labour-threw-door-open-for-mass-migration-report-says-1.581176) a named minister's on-record denial is still needed as independent 'against' evidence for `mig_claim_neather`.",
    "SNIPPET ONLY: Richard Alba's critique of the majority-minority definition. Sources seen: 'What Majority-minority Society?', Socius 2018 (researchgate link only); The Great Demographic Illusion (Princeton UP, 2020; reviews in Population and Development Review doi 10.1111/padr.12362 and Project MUSE); NPR, 30 Mar 2020 (fetch blocked), which reports that the Census Bureau's later projections stopped naming a crossover date or using the phrase 'majority-minority'. [researchgate](https://www.researchgate.net/publication/327327897_What_Majority-minority_Society_A_Critical_Analysis_of_the_Census_Bureau's_Projections_of_America's_Demographic_Future) [NPR](https://www.npr.org/2020/03/30/824021949/the-u-s-majority-minority-projection-gets-majorly-murky-in-the-minor-details) [wiley](https://onlinelibrary.wiley.com/doi/10.1111/padr.12362) Proposed: add evidence (Alba) to `mig_claim_majmin`: against, 0.8, once a page or DOI is opened. Until then `mig_claim_majmin` has no independent 'against' source.",
    "SNIPPET ONLY, EU–Turkey Statement, 18 Mar 2016: Council of the EU press release 144/16, https://www.consilium.europa.eu/en/press/press-releases/2016/03/18/eu-turkey-statement/ (fetch blocked by bot detection). Content seen in the snippet: all new irregular migrants crossing from Turkey to the Greek islands from 20 Mar 2016 to be returned; 1:1 resettlement of Syrians; acceleration of the €3 billion Facility for Refugees in Turkey. [europa](https://www.consilium.europa.eu/en/press/press-releases/2016/03/18/eu-turkey-statement/) [ikv](https://www.ikv.org.tr/images/files/statement.pdf) The General Court orders T-192/16, T-193/16 and T-257/16 (EUR-Lex) held the statement was not an act of the European Council (snippet only). [europa](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:62016TO0192) [europa](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:62016TO0257&amp=&qid=1507131807321&amp=&from=EN) Proposed event `mig_euturkey` (2016-03-18, kind law, link `mig_merkel` → `mig_euturkey` led_to only if a source supports it). Official effect figures (Greek island arrivals before and after, from UNHCR or the Commission implementation reports) have not been found.",
    "NOT DONE, Germany: Bundestag election on 23 Feb 2025 (Bundeswahlleiterin press release). Proposed id `mig_bt25`, linked `mig_bt25` → `mig_euelect` led_to. No primary page was opened in this run.",
    "SNIPPET ONLY, UK Rwanda milestones still to add as events with primary sources: first flight stopped 14 Jun 2022 after an ECtHR interim measure; R (AAA) v SSHD [2023] UKSC 42 on 15 Nov 2023; UK–Rwanda treaty 5 Dec 2023; Safety of Rwanda (Asylum and Immigration) Act 2024, Royal Assent 25 Apr 2024 (confirmed by the legislation.gov.uk enacted text, 2024 c. 8, '[25th April 2024]', and by UK Parliament Bills, bill 3540; legislation.gov.uk lists it as repealed, with an amendment version dated 02/12/2025); cancellation announced by Prime Minister Keir Starmer on 6 Jul 2024: 'The Rwanda scheme was dead and buried before it started' (Al Jazeera; AP, 6 Jul 2024). Attributed arguments still needed: then-PM Rishi Sunak called it a 'worthwhile investment' (Epoch Times snippet, needs a primary source), [theepochtimes](https://www.theepochtimes.com/world/rwanda-policy-could-cost-2-million-per-illegal-migrant-but-sunak-says-it-is-worthwhile-investment-5598290) and the Law Society welcomed the repeal (written evidence to the Public Bill Committee, 27 Feb 2025, publications.parliament.uk, snippet only).", [parliament](https://publications.parliament.uk/pa/cm5901/cmpublic/BorderSecurityAsylumImmigration/memo/BSAIB08.htm)
    "SNIPPET ONLY, UK white paper 'Restoring Control over the Immigration System' (CP 1326, 12 May 2025). Measures seen in law-firm summaries: skilled worker threshold back to RQF 6; Immigration Salary List abolished and replaced by a Temporary Shortage List; social care visa closed to new overseas applicants; Graduate visa cut to 18 months; Immigration Skills Charge raised 32%; settlement qualifying period extended from 5 to 10 years (proposal, subject to consultation). [Wikipedia](https://en.wikipedia.org/wiki/Restoring_Control_over_the_Immigration_System) [lexology](https://www.lexology.com/library/detail.aspx?g=df6535dc-99e3-4ad9-b789-999ba63489a9) [stephens-scown](https://www.stephens-scown.co.uk/immigration/immigration-white-paper-restoring-control-over-the-immigration-system/) [lflegal](https://www.lflegal.uk/restoring-control-over-the-immigration-system-full-summary-of-the-uk-governments-may-2025-immigration-white-paper/) GOV.UK text and implementation status as of 2 Dec 2026 need verifying in part 2.",
    "HELPER FINDINGS, US court rulings and orders (not opened by me): Trump v. CASA, Inc., No. 24A884, decided 27 Jun 2025, 606 U.S. 831 (https://www.supremecourt.gov/opinions/24pdf/24a884_new_5426.pdf). Syllabus: 'Universal injunctions likely exceed the equitable authority that Congress has given to federal courts.' It did not decide whether EO 14160 is constitutional. [supremecourt](https://www.supremecourt.gov/opinions/24pdf/24a884_new_5426.pdf) [Wikipedia](https://en.wikipedia.org/wiki/Trump_v._CASA) A.A.R.P. v. Trump, No. 24A1007, per curiam, 16 May 2025 (https://www.supremecourt.gov/opinions/24pdf/24a1007_g2bh.pdf), held that the notice given to detainees under the Alien Enemies Act was insufficient. [supremecourt](https://www.supremecourt.gov/opinions/24pdf/24a1007_g2bh.pdf) [supremecourt](https://www.supremecourt.gov/opinions/24pdf/605us1r31_7k47.pdf) Proclamation 10903 of 14 Mar 2025 invoking the Alien Enemies Act regarding Tren de Aragua, 90 FR 13033 (https://www.govinfo.gov/content/pkg/FR-2025-03-20/pdf/2025-04865.pdf). [govinfo](https://www.govinfo.gov/content/pkg/FR-2025-03-20/pdf/2025-04865.pdf) [govinfo](https://www.govinfo.gov/content/pkg/FR-2025-09-08/html/2025-17087.htm) EO 14160 and the 20 Jan 2025 southern border national emergency proclamation were not opened. Proposed ids: `mig_casa`, `mig_aarp`, `mig_aea`, `mig_eo14160`; all go to group `immigration_laws_west`, with `mig_eo14160` → `mig_barbara` led_to.",
    "HELPER FINDINGS, ICE removals: secondary sources say DHS reported about 442,640 ICE removals in FY2025 (some give 442,637), against 271,484 in FY2024, citing the DHS FY2027 ICE budget overview (https://www.dhs.gov/sites/default/files/2026-04/26_0403_ocfo_fy27-budget-immigration-and-customs-enforcement.pdf, not opened). [github](https://github.com/corbett-hobbs/insidegov/issues/599) [github](https://github.com/corbett-hobbs/insidegov/issues/582) [regionalmedianews](https://www.regionalmedianews.com/news/national/border/dhs-says-ice-broke-deportation-records-nonprofit-disputes-claim/) TRAC and the Oversight Project dispute how removals were counted. [cis](https://cis.org/Arthur/Breaking-Down-Big-ImmigrationHawk-Kerfuffle-You-Might-Not-Have-Heard-About) [regionalmedianews](https://www.regionalmedianews.com/news/national/border/dhs-says-ice-broke-deportation-records-nonprofit-disputes-claim/) Treat it as DHS's claimed number until the primary document is opened. FY2026 CBP and ICE figures were not found in this run.",
    "SNIPPET ONLY, Italy–Albania follow-up: the Italian government decided on 28 Mar 2025 to let the Gjadër centre operate as a repatriation centre (CPR, 144 places), and the first transfer from Italian CPRs took place on 11 Apr 2025 (ActionAid/Tavolo Asilo e Immigrazione report, Feb 2026, snippet). [eunews](https://www.eunews.it/en/2025/03/31/the-saga-of-italian-migrant-centres-in-albania-turning-into-repatriation-centres-for-the-eu-it-can-be-done-but-they-are-not-return-hubs/) [infomigrants](https://www.infomigrants.net/en/post/63710/italy-irregular-migrants-to-be-sent-to-italian-center-in-albania-tighter-citizenship-laws) [amazonaws](https://s3.eu-central-1.amazonaws.com/actionaid.it/uploads/2026/02/Report-TAI_ALBANIA_ENG.pdf) Euronews (3 Aug 2026, snippet) reports that the government aims to make the Gjadër facility fully operational by end-2026 under the EU Pact. [euronews](https://www.euronews.com/my-europe/2026/08/03/italy-to-propose-albania-like-migrant-centres-at-the-eu-level) Status as of 2 Dec 2026 is not verified from a primary source.",
    "NOT DONE, Sweden: temporary internal border controls from 12 Nov 2015 and carrier ID checks from 4 Jan 2016. No primary source was opened.",
    "NOT DONE, Denmark follow-up: Rwanda talks and the later shift to an EU-level approach. Commission and UNHCR reactions are in src_mig_aj_dk21 (Jahnz: 'It is not possible under existing EU rules or proposals under the new pact for migration and asylum'; UNHCR's Triggs warned of a 'race to the bottom'). [Al Jazeera](https://www.aljazeera.com/news/2021/6/3/danish-parliament-approves-law-to-deport-asylum-seekers) EUAA Asylum Report 2022 section 4.1.3 (euaa.europa.eu, snippet) also records UN High Commissioner Filippo Grandi's criticism.", [europa](https://www.euaa.europa.eu/asylum-report-2022/413-situation-northern-and-western-europe)
    "SNIPPET ONLY, Australia Operation Sovereign Borders (launched Sep 2013): Parliamentary Library (Phillips & Spinks, 'Boat arrivals in Australia since 1976', 2013) via secondary sources gives 25,173 irregular maritime arrivals in FY2012-13. [cmsny](https://cmsny.org/immigration-control-beyond-australias-border/) ABC Fact Check (10 Dec 2013) found the decline began after the July 2013 Rudd announcement, before OSB. [abc](https://www.abc.net.au/news/2013-12-10/scott-morrison-not-telling-full-story-asylum-seeker-arrivals/5119380) The Kaldor Centre's written evidence to the UK Parliament disputes how official OSB updates count arrivals. [parliament](https://bills.parliament.uk/publications/43063/documents/791) ANAO offshore processing cost figures and the government's own statements have not been found. Proposed id `mig_osb`.",
    "WIKIDATA: a search result showed Q131983596 for EO 14159, [wikidata](https://www.wikidata.org/wiki/Q131983596) but the wikidata.org fetch failed, so it is null here. All Q-ids (EU–Turkey statement, OSB, Rwanda plan, Italy–Albania protocol, Safety of Rwanda Act, Trump v. CASA, Trump v. Barbara) need checking in part 2.",
    "SOURCE COUNTS on `mig_topic_intent` (this delta only). Evidence bearing on the premise of `mig_claim_plot` / `mig_claim_camus`: 2 sources. src_mig_neather_spec is the claimant's own words as reported by an independent publication, so it is not independent of the claimant. src_mig_census12 is an independent primary source but supports only the demographic part. Evidence bearing against: 1 source (src_mig_pewvv24, independent of Carlson and Camus; it is also the claimant of `mig_claim_hispshift`). Both sides are thin in this delta. The premise side's strongest documents (Judis & Teixeira 2002) and the critics' strongest demographic critique (Alba) are both still uncited helper or snippet findings. No independent 'against' source has yet been opened for `mig_claim_neather` or `mig_claim_majmin`.",
    "LEFT FOR RUN I PART 2: data checks and broken links; opening and citing the helper and snippet items above (Judis & Teixeira pages and ISBN of the 2023 book, Alba, the Neather original, the EU–Turkey press release and effect figures, the Bundestag 23 Feb 2025 result, Rwanda milestones 2022–2024, the UK white paper and its implementation, EO 14160, the border emergency proclamation, the AEA proclamation, CASA, A.A.R.P. and J.G.G., ICE removals, FY2026 CBP figures, Sweden border and ID checks, Denmark follow-up, Australia OSB with ANAO figures, Italy–Albania status as of Dec 2026); Wikidata Q-ids; funding documentation for every source; and the src_mig_gpdf duplicate."
  ]
}
```