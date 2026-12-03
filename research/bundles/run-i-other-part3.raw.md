# Infinity Timeline: Run I part 3 delta for `western-immigration`

**TL;DR**
- This delta adds 9 events, 4 claims and 10 opened sources covering the EU–Turkey Statement and the 2017 General Court orders, two UK Rwanda milestones, the implemented 2025 UK white-paper measures, ICE FY2025 removals and the Italy–Albania CPR phase; every figure is tied to a source opened in this run.
- Several items could only be verified from search snippets or a helper agent (COM(2016) 231 arrival figures, CBP FY2025/FY2026 totals, Proclamation 10886, Trump v. J.G.G., the UK–Rwanda treaty, all Australia OSB figures); these are logged in openQuestions with exact figures for manual confirmation, not sent as sources.
- Tasks 5 (Sweden), 6 (Denmark), 9 (intent leftovers) and parts of 2, 4, 7 and 8 were not completed because the search budget ran out; they are listed precisely for Run I part 4.

**Notes for the importer**
- Trump v. Barbara (No. 25-365, decided 30 Jun 2026): the opened slip-opinion syllabus confirms the holding but the extracted text ended before the vote line. Secondary listings agree on Roberts writing for the Court, concurrences by Jackson and Kavanaugh, and dissents by Thomas, Alito and Gorsuch (6–3 on the judgment; five justices joining the constitutional reasoning). [myattorneyusa](https://myattorneyusa.com/immigration-news/a-promise-kept-the-supreme-courts-decision-in-trump-v-barbara/) [cornell](https://www.law.cornell.edu/supremecourt/text/25-365) `mig_barbara` is NOT resent; see openQuestions.
- HC 997's own Explanatory Memorandum (para 4.2) dates the white paper "12 March 2025"; every other official reference dates it May 2025. [service](https://assets.publishing.service.gov.uk/media/68629fbcb466cce1bb121a3a/E03394848_-__HC_997__-_EXPLANATORY_MEMORANDUM__Print_Ready_.pdf) [gov.uk](https://www.gov.uk/government/publications/migrant-journey-user-guide/migrant-journey-user-guide) [gov.uk](https://www.gov.uk/government/publications/statement-of-changes-to-the-immigration-rules-hc-997-1-july-2025/spring-2025-immigration-rules-impact-assessment-skilled-worker-and-care-worker-july-2025-accessible-version) The `mig_whitepaper25` correction keeps 12 May 2025 and explains the conflict.
- The Reslow (2019) paper is marked "work in progress: please do not cite without author's permission"; it is used here because it is the only opened scholarly source on the EU–Turkey causation debate, and replacement by a peer-reviewed version is flagged.
- No opened source supports a `mig_merkel` → `mig_euturkey` link, so none is sent.

```json
{
  "bundle": "western-immigration",
  "researchedAt": "2026-12-02",
  "scope": "delta: Run I part 3 — EU–Turkey Statement (18 Mar 2016) and General Court orders (28 Feb 2017); UK Rwanda first-flight halt (14 Jun 2022) and cancellation (6 Jul 2024) with attributed arguments; UK 2025 white paper date correction and implementation (HC 997, earned settlement outcome); ICE FY2025 removals per ICE data as tabulated by TRAC; Italy–Albania CPR phase (Decree-Law 37/2025). Sweden, Denmark, Australia OSB (sources), intent leftovers and several US items deferred to part 4.",
  "sources": [
    {
      "id": "src_mig_curia_1917",
      "title": "Press Release No 19/17: The General Court declares that it lacks jurisdiction to hear and determine the actions brought by three asylum seekers against the EU-Turkey statement",
      "type": "primary_document",
      "authors": [],
      "publisher": "General Court of the European Union (Court of Justice of the European Union)",
      "publishedAt": 2017,
      "url": "https://curia.europa.eu/site/upload/docs/application/pdf/2017-02/cp170019en.pdf",
      "isbn": null,
      "doi": null,
      "funders": ["European Union budget"],
      "notes": "Official court press release covering Orders T-192/16, T-193/16 and T-257/16 (NF, NG and NM v European Council), Luxembourg, 28 Feb 2017. It states it is an unofficial document for media use, not binding on the Court; [europa](https://curia.europa.eu/site/upload/docs/application/pdf/2017-02/cp170019en.pdf) the full orders are on EUR-Lex/CURIA (CELEX 62016TO0192, 62016TO0193, 62016TO0257). The Court is an EU institution, but here it ruled on its own jurisdiction rather than on the merits. An appeal (C-208/17 P) was later dismissed by order (EUR-Lex 62017CO0208, seen only in a search snippet)."
    },
    {
      "id": "src_mig_reslow19",
      "title": "An overwhelming success? Reconsidering the EU-Turkey Statement",
      "type": "preprint",
      "authors": ["Natasja Reslow"],
      "publisher": "European Union Studies Association (EUSA) International Biennial Conference paper, Denver, 9–11 May 2019",
      "publishedAt": 2019,
      "url": "https://www.eustudies.org/conference/papers/download/535",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Author affiliation: Maastricht University. Conference working paper, not peer-reviewed, marked 'WORK IN PROGRESS: PLEASE DO NOT CITE WITHOUT AUTHOR'S PERMISSION'; [eustudies](https://www.eustudies.org/conference/papers/download/535) replace with a peer-reviewed version if one exists. No funding is declared. It systematises the Commission's progress reports and summarises both the Commission's success claims and critiques by scholars (Spijkerboer 2016; van Liempt et al. 2017; Walter-Franke 2018) and NGOs (Amnesty International 2017)." [eustudies](https://www.eustudies.org/conference/papers/download/535)
    },
    {
      "id": "src_mig_cbs_flight22",
      "title": "U.K.'s 1st planned asylum seeker deportation flight grounded by European court",
      "type": "journalism",
      "authors": ["Haley Ott"],
      "publisher": "CBS News",
      "publishedAt": 2022,
      "url": "https://www.cbsnews.com/news/uk-asylum-seekers-rwanda-deportation-flight-halt-european-court-human-rights/",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "US broadcaster CBS News, owned by Paramount Skydance (Paramount Global until Aug 2025). Author taken from the page's twitter:creator metadata (London correspondent). Reports the ECtHR interim measure for an Iraqi national ('KN') issued about 7:30 p.m. on 14 Jun 2022. [CBS News](https://cbsnews.com/news/uk-asylum-seekers-rwanda-deportation-flight-halt-european-court-human-rights) The ECtHR's own press release (echr.coe.int) was not opened; manual check advised."
    },
    {
      "id": "src_mig_cbs_starmer24",
      "title": "New U.K. Prime Minister Starmer says controversial Rwanda deportation plan is \"dead and buried\"",
      "type": "journalism",
      "authors": ["Jill Lawless", "Brian Melley"],
      "publisher": "CBS News (Associated Press wire)",
      "publishedAt": 2024,
      "url": "https://www.cbsnews.com/news/uk-prime-minister-starmer-controversial-rwanda-deportation-plan-dead-and-buried/",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "AP story (AP is a not-for-profit news cooperative) republished by CBS News, 6 Jul 2024, updated 9:38 AM EDT. Bylines taken from syndicated copies of the same AP story. Quotes Starmer's first press conference after his first Cabinet meeting. The AP text reports that Suella Braverman criticised the cancellation, but that passage was not seen in the opened CBS copy (see openQuestions)."
    },
    {
      "id": "src_mig_pm_rwanda24",
      "title": "PM statement on Safety of Rwanda Bill: 23 April 2024",
      "type": "primary_document",
      "authors": ["Rishi Sunak"],
      "publisher": "Prime Minister's Office, 10 Downing Street (GOV.UK)",
      "publishedAt": 2024,
      "url": "https://www.gov.uk/government/news/pm-statement-on-safety-of-rwanda-bill-23-april-2024",
      "isbn": null,
      "doi": null,
      "funders": ["HM Government"],
      "notes": "Official press release first published 23 Apr 2024, 06:25 BST, under the 2022–2024 Sunak Conservative government (now tagged 'historic'). [gov.uk](https://www.gov.uk/government/news/pm-statement-on-safety-of-rwanda-bill-23-april-2024) It is the claimant's own statement, so it documents the claim but is not independent evidence of any deterrent effect."
    },
    {
      "id": "src_mig_hc997_em",
      "title": "Explanatory Memorandum to the Statement of Changes in Immigration Rules presented to Parliament on 1 July 2025 (HC 997)",
      "type": "primary_document",
      "authors": ["Home Office"],
      "publisher": "Home Office / GOV.UK",
      "publishedAt": 2025,
      "url": "https://assets.publishing.service.gov.uk/media/68629fbcb466cce1bb121a3a/E03394848_-__HC_997__-_EXPLANATORY_MEMORANDUM__Print_Ready_.pdf",
      "isbn": null,
      "doi": null,
      "funders": ["HM Government"],
      "notes": "Signed off by Seema Malhotra MP, Minister for Migration and Citizenship. Paras 5.1–5.2: the skill threshold goes back to RQF 6, removing 'around 180 eligible occupations', with transitional protection for workers already on the route. Para 4.2 gives the white paper's date as '12 March 2025', which conflicts with all other official references (May 2025); treat as a drafting error. Paras 5.11–5.12 close entry clearance for Skilled Workers sponsored as care workers and senior care workers (SOC 6135/6136), with in-country switching until 22 July 2028. Para 6.3 says the changes will be implemented on 22 July 2025."
    },
    {
      "id": "src_mig_earnedset26",
      "title": "Earned settlement (Home Secretary's oral statement to Parliament)",
      "type": "primary_document",
      "authors": ["Shabana Mahmood"],
      "publisher": "Home Office (GOV.UK)",
      "publishedAt": 2026,
      "url": "https://www.gov.uk/government/speeches/home-secretary-earned-settlement-statement",
      "isbn": null,
      "doi": null,
      "funders": ["HM Government"],
      "notes": "Delivered and published 2 Nov 2026 (page metadata updated 13 Nov 2026). [gov.uk](https://www.gov.uk/government/speeches/home-secretary-earned-settlement-statement) It announces the outcome of the consultation 'A Fairer Pathway to Settlement' (run 20 Nov 2025–Feb 2026, more than 200,000 responses). [gov.uk](https://www.gov.uk/government/news/higher-standard-of-english-now-required-to-settle-in-the-uk) [gov.uk](https://www.gov.uk/government/consultations/earned-settlement) [lewissilkin](https://www.lewissilkin.com/insights/2026/09/28/revised-earned-settlement-policy-to-be-unveiled-before-the-end-of-2026-102o3bq) [diplomacyandlaw](https://www.diplomacyandlaw.com/post/new-immigration-rules-in-the-uk) The full government response (CP 1707) is at gov.uk/government/consultations/earned-settlement/outcome but was seen only in a snippet. A law-firm alert dated the response 12 Nov 2026; GOV.UK pages show 2 Nov 2026." [envoyglobal](https://www.envoyglobal.com/news-alert/home-office-publishes-full-response-following-consultation-on-earned-settlement-reform/)
    },
    {
      "id": "src_mig_trac767",
      "title": "Taking Stock: Trump Administration Record on Detention and Removals",
      "type": "journalism",
      "authors": ["TRAC (Transactional Records Access Clearinghouse)"],
      "publisher": "TRAC Reports, Inc. (tracreports.org; formerly trac.syr.edu)",
      "publishedAt": 2025,
      "url": "https://tracreports.org/reports/767/",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Published 24 Nov 2025. TRAC describes itself as a 'nonpartisan, nonprofit data research project founded in 1989'. [tracreports](https://tracreports.org/reports/767/) It was long based at Syracuse University (news reports still place it at the Whitman School of Management); its site moved from trac.syr.edu to tracreports.org. [wyomingnewsnow](https://www.wyomingnewsnow.tv/news/national/dhs-says-ice-broke-deportation-records-nonprofit-disputes-claim/article_992f66f0-f1ac-5a55-8a93-b7a9e32a0326.html) [tracreports](https://tracreports.org/reports/767/) Funding: per the task brief, Syracuse University plus foundation grants and subscriptions, not verified on an opened page in this run. Figures come from ICE's congressionally mandated detention-statistics spreadsheets; the split between the Biden and Trump periods is TRAC's own estimate. Critics of the administration's enforcement record cite TRAC; DHS disputes its counts."
    },
    {
      "id": "src_mig_scotus_barbara",
      "title": "Trump v. Barbara, No. 25–365 (slip opinion, decided June 30, 2026)",
      "type": "primary_document",
      "authors": ["Supreme Court of the United States"],
      "publisher": "Supreme Court of the United States",
      "publishedAt": 2026,
      "url": "https://www.supremecourt.gov/opinions/25pdf/25-365_4hdj.pdf",
      "isbn": null,
      "doi": null,
      "funders": ["US federal government"],
      "notes": "Opened; syllabus read up to p. 5. Holding: children born in the US to parents unlawfully or temporarily present are 'subject to the jurisdiction' and are citizens at birth under the Citizenship Clause. [supremecourt](https://www.supremecourt.gov/opinions/25pdf/25-365_4hdj.pdf) The vote line-up was not reached in the extracted text; see openQuestions."
    },
    {
      "id": "src_mig_tai_albania26",
      "title": "Border Wounds: The new phase of the \"Albania model\"",
      "type": "primary_document",
      "authors": ["Tavolo Asilo e Immigrazione (Asylum and Immigration Coalition, Italy)"],
      "publisher": "ActionAid Italia (hosting) / Tavolo Asilo e Immigrazione",
      "publishedAt": 2026,
      "url": "https://s3.eu-central-1.amazonaws.com/actionaid.it/uploads/2026/02/Report-TAI_ALBANIA_ENG.pdf",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "NGO coalition monitoring report: cover dated January 2026, file uploaded February 2026. Based on six missions to Albania (Apr–Jul 2025) with Italian MPs and MEPs (PD, AVS, M5S, S&D, Greens/EFA, all opposition or centre-left), interviews with 'around thirty detainees' and contact 'directly or indirectly with approximately sixty people' (section 1.2), plus FOIA requests. It is openly advocacy ('suspend transfers and cancel the agreement') and describes the scheme as 'propaganda'. ActionAid Italia's funding (individual donors and institutional grants) was not verified in this run. Use it as the claimant's own document, not as sole evidence for contested facts."
    }
  ],
  "events": [
    {
      "id": "mig_euturkey",
      "title": "EU–Turkey Statement agreed",
      "summary": "EU heads of state or government and Turkey's prime minister agreed that new irregular migrants crossing from Turkey to the Greek islands from 20 March 2016 would be returned to Turkey, with one Syrian resettled from Turkey to the EU for each Syrian returned. [ikv](https://www.ikv.org.tr/images/files/statement.pdf) [europa](https://curia.europa.eu/site/upload/docs/application/pdf/2017-02/cp170019en.pdf) The text was published as Council press release 144/16.", [europa](https://infocuria.curia.europa.eu/tabs/redirect/juris/document/document.jsf?text=&docid=188481&doclang=EN)
      "field": "politics",
      "kind": "law",
      "date": {"earliest": "2016-03-18", "latest": "2016-03-18", "precision": "day"},
      "end": null,
      "dateNote": "Agreed and published 18 Mar 2016; the returns rule applied to crossings from 20 Mar 2016, and returns and resettlement started 4 Apr 2016 (Commission material seen in snippets only). [statewatch](https://www.statewatch.org/media/documents/news/2016/may/eu-com-visa-free-travel-turkey-q-%26-a-prel.pdf) [europa](https://oeil.europarl.europa.eu/oeil/en/document-summary?id=1432740) It is a political statement, not a formal EU international agreement (see mig_euturkey_court).",
      "place": "Brussels, Belgium",
      "wikidata": null,
      "sources": ["src_mig_curia_1917", "src_mig_reslow19"],
      "tags": ["EU", "Turkey", "Greece", "Aegean", "returns", "resettlement", "externalisation"]
    },
    {
      "id": "mig_euturkey_court",
      "title": "EU General Court rules it lacks jurisdiction over the EU–Turkey Statement",
      "summary": "In orders on cases T-192/16, T-193/16 and T-257/16, brought by two Pakistani nationals and an Afghan national who had sought asylum in Greece, the General Court held that the statement was adopted by member-state leaders acting as heads of state or government, not by the European Council or any other EU institution. It therefore dismissed the actions for lack of jurisdiction without ruling on the statement's legality.", [europa](https://curia.europa.eu/site/upload/docs/application/pdf/2017-02/cp170019en.pdf)
      "field": "politics",
      "kind": "milestone",
      "date": {"earliest": "2017-02-28", "latest": "2017-02-28", "precision": "day"},
      "end": null,
      "dateNote": "Orders and press release No 19/17 dated 28 Feb 2017.", [europa](https://curia.europa.eu/site/upload/docs/application/pdf/2017-02/cp170019en.pdf)
      "place": "Luxembourg",
      "wikidata": null,
      "sources": ["src_mig_curia_1917"],
      "tags": ["EU law", "General Court", "jurisdiction", "EU–Turkey Statement", "asylum"]
    },
    {
      "id": "mig_rwanda_flight",
      "title": "First UK–Rwanda removal flight halted after ECtHR interim measure",
      "summary": "The first charter flight meant to take asylum seekers from the UK to Rwanda did not depart after the European Court of Human Rights granted an urgent interim measure for an Iraqi national, finding no legally enforceable way to return him if UK courts later ruled the policy unlawful. No one was removed on the flight.", [blackstonechambers](https://www.blackstonechambers.com/news/european-court-of-human-rights-grants-interim-measures-preventing-removal-of-asylum-seeker-to-rwanda-pending-determination-of-judicial-review-of-rwanda-removal-policy/) [CBS News](https://cbsnews.com/news/uk-asylum-seekers-rwanda-deportation-flight-halt-european-court-human-rights)
      "field": "politics",
      "kind": "milestone",
      "date": {"earliest": "2022-06-14", "latest": "2022-06-14", "precision": "day"},
      "end": null,
      "dateNote": "Evening of 14 Jun 2022; CBS reports the ECtHR ruling at 7:30 p.m. [CBS News](https://cbsnews.com/news/uk-asylum-seekers-rwanda-deportation-flight-halt-european-court-human-rights) Reported passenger numbers fell over the preceding days as individual legal challenges succeeded.", [Wikipedia](https://en.wikipedia.org/wiki/Rwanda_asylum_plan) [gulfnews](https://gulfnews.com/world/europe/uk-to-rwanda-asylum-seeker-flight-cancelled-after-european-court-ruling-1.1655246639867)
      "place": "Amesbury, England (military airfield)",
      "wikidata": null,
      "sources": ["src_mig_cbs_flight22"],
      "tags": ["UK", "Rwanda", "ECtHR", "Rule 39", "interim measure", "removals"]
    },
    {
      "id": "mig_rwanda_cancel",
      "title": "Starmer announces cancellation of the Rwanda scheme",
      "summary": "On his first full day in office, Prime Minister Keir Starmer said the Conservative policy of sending asylum seekers to Rwanda was 'dead and buried' and would be scrapped. AP noted that no removal flight had taken off under the scheme.", [lethbridgenewsnow](https://lethbridgenewsnow.com/2024/07/06/new-uk-prime-minister-starmer-says-controversial-rwanda-deportation-plan-is-dead-and-buried/) [CBS News](https://www.cbsnews.com/news/uk-prime-minister-starmer-controversial-rwanda-deportation-plan-dead-and-buried/)
      "field": "politics",
      "kind": "milestone",
      "date": {"earliest": "2024-07-06", "latest": "2024-07-06", "precision": "day"},
      "end": null,
      "dateNote": "Announced 6 Jul 2024 at Starmer's first press conference after his first Cabinet meeting; [lethbridgenewsnow](https://lethbridgenewsnow.com/2024/07/06/new-uk-prime-minister-starmer-says-controversial-rwanda-deportation-plan-is-dead-and-buried/) formal repeal of the Safety of Rwanda Act is part 1's mig_rwanda_repeal.",
      "place": "London, United Kingdom",
      "wikidata": null,
      "sources": ["src_mig_cbs_starmer24"],
      "tags": ["UK", "Rwanda", "Labour", "policy reversal"]
    },
    {
      "id": "mig_whitepaper25",
      "date": {"earliest": "2025-05-12", "latest": "2025-05-12", "precision": "day"},
      "dateNote": "Official sources date the white paper May 2025 (Home Secretary's 2 Nov 2026 statement: 'published the Immigration White Paper in May 2025'; HC 997 impact assessment and Home Office statistics user guides: 12 May 2025, seen in GOV.UK snippets). [gov.uk](https://www.gov.uk/government/publications/migrant-journey-user-guide/migrant-journey-user-guide) [gov.uk](https://www.gov.uk/government/publications/statement-of-changes-to-the-immigration-rules-hc-997-1-july-2025/spring-2025-immigration-rules-impact-assessment-skilled-worker-and-care-worker-july-2025-accessible-version) [gov.uk](https://www.gov.uk/government/speeches/home-secretary-earned-settlement-statement) The HC 997 Explanatory Memorandum (para 4.2) says '12 March 2025', which conflicts with all other references and is treated as a drafting error." [service](https://assets.publishing.service.gov.uk/media/68629fbcb466cce1bb121a3a/E03394848_-__HC_997__-_EXPLANATORY_MEMORANDUM__Print_Ready_.pdf)
    },
    {
      "id": "mig_uk_hc997",
      "title": "UK raises Skilled Worker threshold to RQF 6 and closes overseas care-worker recruitment (HC 997)",
      "summary": "A Statement of Changes laid on 1 July 2025 raised the minimum skill level for new Skilled Worker sponsorship from RQF 3 to RQF 6 (graduate level), cutting about 180 eligible occupations, with transitional protection for people already on the route. [service](https://assets.publishing.service.gov.uk/media/68629fbcb466cce1bb121a3a/E03394848_-__HC_997__-_EXPLANATORY_MEMORANDUM__Print_Ready_.pdf) [service](https://assets.publishing.service.gov.uk/media/6937e67eb612700b2cb73679/Spring_2025_Immigration_Rules_Impact_Assessment__Skilled_Worker_and_Care_Worker___003_.pdf) From the same date, entry-clearance applications for care workers and senior care workers (SOC 6135/6136) closed, with in-country switching allowed until 22 July 2028.", [capsticks](https://www.capsticks.com/insights/changes-to-immigration-rules-in-effect-from-22-july-2025) [visaatlas](https://visaatlas.org/policy-updates/uk-2025-07-skilled-worker-reforms)
      "field": "politics",
      "kind": "law",
      "date": {"earliest": "2025-07-22", "latest": "2025-07-22", "precision": "day"},
      "end": null,
      "dateNote": "Laid before Parliament 1 Jul 2025; in force 22 Jul 2025 (for certificates of sponsorship issued on or after that date). [service](https://assets.publishing.service.gov.uk/media/68629fbcb466cce1bb121a3a/E03394848_-__HC_997__-_EXPLANATORY_MEMORANDUM__Print_Ready_.pdf) [gov.uk](https://www.gov.uk/government/publications/migrant-journey-user-guide/migrant-journey-user-guide) [davidsonmorris](https://www.davidsonmorris.com/immigration-statement-of-changes-hc-997-july-2025/) [citylegalsolicitors](https://citylegalsolicitors.co.uk/insights/care-worker-impact-hc-997/) The HC 997 Explanatory Memorandum confirms the RQF 6 change and 'around 180 eligible occupations' removed (paras 5.1–5.2), the closure of entry clearance for SOC 6135/6136 with in-country switching until 22 July 2028 (paras 5.11–5.12), and implementation on 22 July 2025 (para 6.3).",
      "place": "United Kingdom",
      "wikidata": null,
      "sources": ["src_mig_hc997_em"],
      "tags": ["UK", "Skilled Worker visa", "care workers", "RQF 6", "Statement of Changes", "white paper implementation"]
    },
    {
      "id": "mig_uk_earnedset",
      "title": "UK government confirms 'earned settlement' with 10-year standard route",
      "summary": "Home Secretary Shabana Mahmood announced the outcome of the earned-settlement consultation: a 10-year default qualifying period for settlement, 5 years for earners above £50,000 and for those who have worked in healthcare and education 'in professions like doctors, nurses and teachers', 3 years for those earning over £125,000, and 20 years after an immigration breach. Care workers who arrived before the May 2025 white paper and earned £25,000 keep a 5-year path; the change still requires new Immigration Rules.", [garthcoates](https://garthcoates.com/home-office-publishes-earned-settlement-response-10-years-as-standard-route-to-ilr/) [conatusmobility](https://conatusmobility.com/en/news/uk-earned-settlement-government-response-november-2026/)
      "field": "politics",
      "kind": "milestone",
      "date": {"earliest": "2026-11-02", "latest": "2026-11-02", "precision": "day"},
      "end": null,
      "dateNote": "Oral statement and government response published 2 Nov 2026 (GOV.UK). [gov.uk](https://www.gov.uk/government/statistics/immigration-system-statistics-year-ending-september-2026/how-many-indefinite-leave-settlement-and-euss-settled-status-grants-have-been-issued-in-the-uk) [gov.uk](https://www.gov.uk/government/speeches/home-secretary-earned-settlement-statement) One law-firm alert dates the response 12 Nov 2026, apparently in error. As of 2 Dec 2026 this is announced policy; implementing rules were reported (snippet) to be laid from December 2026 with implementation during 2027.", [envoyglobal](https://www.envoyglobal.com/news-alert/home-office-publishes-full-response-following-consultation-on-earned-settlement-reform/) [conatusmobility](https://conatusmobility.com/en/news/uk-earned-settlement-government-response-november-2026/)
      "place": "London, United Kingdom",
      "wikidata": null,
      "sources": ["src_mig_earnedset26"],
      "tags": ["UK", "settlement", "indefinite leave to remain", "white paper implementation", "consultation"]
    },
    {
      "id": "mig_ice_fy25",
      "title": "ICE removals in fiscal year 2025",
      "summary": "ICE's detention-statistics spreadsheets, as tabulated by TRAC, show 85,769 removals from 1 Oct 2024 to 25 Jan 2025 and 234,211 from 26 Jan to 20 Sep 2025; these count ICE Enforcement and Removal Operations removals only, not CBP returns or voluntary departures. ICE had not published removals for 21–30 Sep 2025 when TRAC wrote, and DHS uses a broader 'deportations' measure.", [tracreports](https://tracreports.org/reports/767/)
      "field": "politics",
      "kind": "other",
      "date": {"earliest": "2024-10-01", "latest": "2024-10-01", "precision": "day"},
      "end": {"earliest": "2025-09-30", "latest": "2025-09-30", "precision": "day"},
      "dateNote": "US federal fiscal year 2025 (1 Oct 2024–30 Sep 2025). TRAC's period split at 25/26 Jan 2025 follows the reporting dates of ICE's spreadsheets, not the 20 Jan inauguration date. TRAC also reports 271,484 ICE removals in FY2024 and 56,392 for 1 Oct–15 Nov 2025 (FY2026).", [tracreports](https://tracreports.org/reports/767/)
      "place": "United States",
      "wikidata": null,
      "sources": ["src_mig_trac767"],
      "tags": ["United States", "ICE", "removals", "measurement", "TRAC"]
    },
    {
      "id": "mig_italb_cpr",
      "title": "Italy converts Gjadër (Albania) centre into a repatriation centre and begins transfers from Italian CPRs",
      "summary": "Decree-Law 37/2025 of 28 March 2025 let Italy transfer people already held in Italian pre-removal detention centres (CPRs) with expulsion orders to the Italian-run Gjadër centre in Albania, rather than only migrants intercepted at sea. The first forced transfer took place on 11 April 2025.", [asylumineurope](https://asylumineurope.org/reports/country/italy/detention-asylum-seekers/detention-conditions/place-detention/) [infomigrants](https://www.infomigrants.net/en/post/64140/asylum-applicant-cannot-be-held-in-albania-cpr-judge-rules) [amazonaws](https://s3.eu-central-1.amazonaws.com/actionaid.it/uploads/2026/02/Report-TAI_ALBANIA_ENG.pdf)
      "field": "politics",
      "kind": "law",
      "date": {"earliest": "2025-03-28", "latest": "2025-03-28", "precision": "day"},
      "end": null,
      "dateNote": "Decree-law adopted 28 Mar 2025 (later converted into law). First transfer 11 Apr 2025 by the navy ship Libra from Brindisi. [cei](https://www.cei.int/ansa/159143) [asgi](https://www.asgi.it/wp-content/uploads/2025/07/2025_CPR-Albania-European-Commission_eng.pdf) Reported numbers differ: 41 people (TAI report; AIDA) vs 40 (ANSA, Balkan Insight; one man reportedly sent back before entering Gjadër). [meltingpot](https://www.meltingpot.org/en/2025/04/new-deportations-to-albania-now-include-transfers-from-italys-detention-centers/) [balkaninsight](https://balkaninsight.com/2025/04/11/italy-sends-more-migrants-to-albania-after-change-of-plan/) [cei](https://www.cei.int/ansa/159143) [asylumineurope](https://asylumineurope.org/reports/country/italy/detention-asylum-seekers/detention-conditions/place-detention/) [amazonaws](https://s3.eu-central-1.amazonaws.com/actionaid.it/uploads/2026/02/Report-TAI_ALBANIA_ENG.pdf) Primary text on gazzettaufficiale.it not opened.",
      "place": "Gjadër, Albania",
      "wikidata": null,
      "sources": ["src_mig_tai_albania26"],
      "tags": ["Italy", "Albania", "CPR", "offshore detention (label used by critics)", "returns", "externalisation"]
    }
  ],
  "links": [
    {"from": "mig_euturkey_court", "to": "mig_euturkey", "type": "response_to", "note": "Three asylum seekers in Greece challenged the statement; the General Court found it was not an act of an EU institution.", [europa](https://curia.europa.eu/site/upload/docs/application/pdf/2017-02/cp170019en.pdf) "sources": ["src_mig_curia_1917"]},
    {"from": "mig_rwanda_flight", "to": "mig_rwanda", "type": "part_of", "note": "First scheduled removal flight under the UK–Rwanda partnership.", "sources": ["src_mig_cbs_flight22"]},
    {"from": "mig_rwanda_cancel", "to": "mig_rwanda", "type": "part_of", "note": "New Labour government announces the scheme's end.", "sources": ["src_mig_cbs_starmer24"]},
    {"from": "mig_whitepaper25", "to": "mig_uk_hc997", "type": "led_to", "note": "HC 997 implements the white paper's Skilled Worker and care-worker measures.", [gov.uk](https://www.gov.uk/government/publications/statement-of-changes-to-the-immigration-rules-hc-997-1-july-2025/spring-2025-immigration-rules-impact-assessment-skilled-worker-and-care-worker-july-2025-accessible-version) [capsticks](https://www.capsticks.com/insights/changes-to-immigration-rules-in-effect-from-22-july-2025) "sources": ["src_mig_hc997_em"]},
    {"from": "mig_whitepaper25", "to": "mig_uk_earnedset", "type": "led_to", "note": "The white paper announced the move from a 5- to a 10-year standard settlement path; the 2026 statement confirms it after consultation.", [gov.uk](https://www.gov.uk/government/consultations/earned-settlement/outcome/a-fairer-pathway-to-settlement-government-response-to-the-consultation) [lewissilkin](https://www.lewissilkin.com/insights/2026/09/28/revised-earned-settlement-policy-to-be-unveiled-before-the-end-of-2026-102o3bq) "sources": ["src_mig_earnedset26"]},
    {"from": "mig_italb_cpr", "to": "mig_italb", "type": "part_of", "note": "Second phase of the Italy–Albania Protocol after court rulings blocked the original sea-interception model.", [amazonaws](https://s3.eu-central-1.amazonaws.com/actionaid.it/uploads/2026/02/Report-TAI_ALBANIA_ENG.pdf) "sources": ["src_mig_tai_albania26"]}
  ],
  "groups": [],
  "topics": [],
  "claims": [
    {
      "id": "mig_claim_euturkey_success",
      "topicId": "mig_topic_routes",
      "parentClaimId": "mig_claim_control",
      "stance": "supports",
      "text": "The EU–Turkey Statement sharply and durably reduced irregular crossings from Turkey to the Greek islands and deaths in the Aegean.",
      "claimant": {"name": "European Commission", "kind": "institution", "wikidata": null, "description": "EU executive; responsible for implementing and reporting on the statement and managing the Facility for Refugees in Turkey, so it has an institutional stake in the policy's success. Funded from the EU budget.", "source": "src_mig_reslow19"},
      "madeAt": 2018,
      "steelman": "Daily arrivals to the islands fell from thousands in early 2016 to dozens within weeks of 20 March 2016 and stayed low for years; making returns credible removed the reason to pay smugglers for the Aegean crossing, and absolute deaths at sea fell.", [parliament](https://publications.parliament.uk/pa/cm201617/cmselect/cmeuleg/71-vii/7116.htm) [eustudies](https://www.eustudies.org/conference/papers/download/535)
      "falsifiableBy": "An interrupted time-series of daily Aegean arrivals that controls for the Western Balkans route closures (Nov 2015–Mar 2016), seasonality and Syrian outflows, and finds no break at 20 March 2016 beyond the existing downward trend.",
      "evidence": [
        {"sourceId": "src_mig_reslow19", "direction": "for", "relevance": 0.6, "locator": "section 3.1, p. 4", "note": "Reports the Commission's claim of 'a substantial reduction of the number of migrants arriving in the Greek islands: a decrease of 97% by 2018' (Commission data, Figure 1)."}, [eustudies](https://www.eustudies.org/conference/papers/download/535)
        {"sourceId": "src_mig_reslow19", "direction": "against", "relevance": 0.8, "locator": "p. 2; section 3.1, p. 4", "note": "Summarises scholars arguing 'the decrease in arrivals had started already before the Statement was agreed'; it also points to winter timing, the Balkan route closure and the relative fatality rate rising."} [eustudies](https://www.eustudies.org/conference/papers/download/535)
      ]
    },
    {
      "id": "mig_claim_euturkey_rights",
      "topicId": "mig_topic_routes",
      "parentClaimId": "mig_claim_euturkey_success",
      "stance": "opposes",
      "text": "Whatever its effect on numbers, the EU–Turkey Statement shifted Europe's protection duties onto Turkey, which is not a safe third country, and left asylum seekers stranded in poor conditions on the Greek islands.", [eustudies](https://www.eustudies.org/conference/papers/download/535) [eustudies](https://www.eustudies.org/conference/papers/download/535)
      "claimant": {"name": "Amnesty International", "kind": "group", "wikidata": null, "description": "International human-rights NGO; called the statement a 'blueprint for despair' (2017). [eustudies](https://www.eustudies.org/conference/papers/download/535) Says it is funded mainly by members and individual donors and does not take government funds for research (self-reported, not verified in this run).", "source": "src_mig_reslow19"},
      "madeAt": 2017,
      "steelman": "Turkey applies the 1951 Refugee Convention only to people from Council of Europe states, so Syrians get only temporary protection and returned non-Syrians are detained; [eustudies](https://www.eustudies.org/conference/papers/download/535) a deal judged by arrival numbers hides these costs and the overcrowding on the islands.",
      "falsifiableBy": "Systematic monitoring showing that people returned from Greece to Turkey got effective access to protection and were not refouled, and that island reception conditions met EU standards throughout.",
      "evidence": [
        {"sourceId": "src_mig_reslow19", "direction": "for", "relevance": 0.6, "locator": "section 3.1, pp. 5–6", "note": "Reports academic and NGO findings: 'Turkey cannot be considered a safe country they contend'; it also notes the geographic restriction and detention of returned non-Syrians."}, [eustudies](https://www.eustudies.org/conference/papers/download/535)
        {"sourceId": "src_mig_reslow19", "direction": "against", "relevance": 0.4, "locator": "section 3.1, p. 5", "note": "Returns stayed low because Greece examined claims individually: 'Greece was bound to grant access to asylum [procedures] to the 400,000 persons who reached its shores' (Walter-Franke)."} [eustudies](https://www.eustudies.org/conference/papers/download/535)
      ]
    },
    {
      "id": "mig_claim_rwanda_deter",
      "topicId": "mig_topic_routes",
      "parentClaimId": "mig_claim_control",
      "stance": "supports",
      "text": "Sending people who arrive irregularly to Rwanda under the Safety of Rwanda Act will deter dangerous Channel crossings and break the smuggling gangs' business model.", [gov.uk](https://www.gov.uk/government/news/pm-statement-on-safety-of-rwanda-bill-23-april-2024)
      "claimant": {"name": "Rishi Sunak", "kind": "person", "wikidata": null, "description": "UK Prime Minister (Conservative) Oct 2022–Jul 2024; made the scheme a central pledge before the 2024 general election.", [malaymail](https://www.malaymail.com/news/world/2024/04/22/uks-sunak-promises-to-start-rwanda-flights-in-10-12-weeks/130196) "source": "src_mig_pm_rwanda24"},
      "madeAt": 2024,
      "steelman": "If arriving by small boat reliably leads to removal to a third country rather than a UK asylum claim, the expected benefit of paying smugglers falls, as Australia's offshore processing is argued to show.",
      "falsifiableBy": "After regular removals to Rwanda begin, small-boat arrivals show no fall relative to comparable periods and routes, after controlling for French enforcement, weather and source-country conditions.",
      "evidence": [
        {"sourceId": "src_mig_pm_rwanda24", "direction": "for", "relevance": 0.5, "locator": "press release, para 2", "note": "Claimant's own rationale: 'We introduced the Rwanda Bill to deter vulnerable migrants from making perilous crossings and break the business model of the criminal gangs'."}, [gov.uk](https://www.gov.uk/government/news/pm-statement-on-safety-of-rwanda-bill-23-april-2024)
        {"sourceId": "src_mig_cbs_flight22", "direction": "against", "relevance": 0.3, "locator": "lede", "note": "The first flight was cancelled and no one was removed, so a removal-based deterrent was never put to a real test."}, [blackstonechambers](https://www.blackstonechambers.com/news/european-court-of-human-rights-grants-interim-measures-preventing-removal-of-asylum-seeker-to-rwanda-pending-determination-of-judicial-review-of-rwanda-removal-policy/)
        {"sourceId": "src_mig_cbs_starmer24", "direction": "against", "relevance": 0.4, "locator": "paras 1–4", "note": "AP (Lawless/Melley) reports the plan 'cost hundreds of millions of dollars but never taken flight'; the new PM said it never deterred anyone."}
      ]
    },
    {
      "id": "mig_claim_rwanda_nodeter",
      "topicId": "mig_topic_routes",
      "parentClaimId": "mig_claim_rwanda_deter",
      "stance": "opposes",
      "text": "The Rwanda scheme never worked as a deterrent and was a costly gimmick.", [cbc](https://www.cbc.ca/news/world/uk-starmer-deportation-plan-rwanda-1.7256314) [U.S. News &amp; World Report](https://www.usnews.com/news/world/articles/2024-07-06/new-uk-prime-minister-starmer-assembles-cabinet-for-the-first-meeting-now-we-get-to-work)
      "claimant": {"name": "Keir Starmer", "kind": "person", "wikidata": null, "description": "UK Prime Minister (Labour) from 5 Jul 2024; opposed the scheme in the 2024 campaign and cancelled it on taking office.", [lethbridgenewsnow](https://lethbridgenewsnow.com/2024/07/06/new-uk-prime-minister-starmer-says-controversial-rwanda-deportation-plan-is-dead-and-buried/) "source": "src_mig_cbs_starmer24"},
      "madeAt": 2024,
      "steelman": "No removals took place, so there was nothing to deter anyone, while small-boat arrivals stayed high after the Safety of Rwanda Act passed; the money could have gone to enforcement against smuggling networks and faster asylum decisions.",
      "falsifiableBy": "Home Office or independent analysis showing a measurable fall in small-boat arrivals linked to the Rwanda announcement or Act, compared with a credible counterfactual.",
      "evidence": [
        {"sourceId": "src_mig_cbs_starmer24", "direction": "for", "relevance": 0.4, "locator": "para 3 (Starmer quote)", "note": "'It's never acted as a deterrent. Almost the opposite.' This is an assertion by the claimant, not a measurement."}, [CBS News](https://www.cbsnews.com/news/uk-prime-minister-starmer-controversial-rwanda-deportation-plan-dead-and-buried/)
        {"sourceId": "src_mig_pm_rwanda24", "direction": "against", "relevance": 0.3, "locator": "press release", "note": "The previous government argued the Act would change 'the global equation on migration' once flights began, i.e. the deterrent depended on flights that never ran."} [gov.uk](https://www.gov.uk/government/news/pm-statement-on-safety-of-rwanda-bill-23-april-2024)
      ]
    }
  ],
  "openQuestions": [
    "add `mig_euturkey` to group `migration_crises`",
    "add `mig_euturkey` to group `immigration_laws_west`",
    "add `mig_euturkey_court` to group `immigration_laws_west`",
    "add `mig_rwanda_flight` to group `immigration_laws_west`",
    "add `mig_rwanda_cancel` to group `immigration_laws_west`",
    "add `mig_uk_hc997` to group `immigration_laws_west`",
    "add `mig_uk_earnedset` to group `immigration_laws_west`",
    "add `mig_ice_fy25` to group `migration_measurement`",
    "add `mig_italb_cpr` to group `immigration_laws_west`",
    "EU–Turkey effect figures (snippet only, NOT sent as a source): COM(2016) 231 final, 20 Apr 2016 (EUR-Lex CELEX 52016DC0231) states that in the three weeks before the statement applied, 26,878 persons arrived irregularly on the Greek islands, and in the three weeks after, 5,847 did. These count irregular arrivals on the islands, not asylum applications. A Commission Q&A copy hosted by Statewatch gives 5,874 for the same period; confirm which is correct. COM(2016) 792 (4th report) gives 5,687 arrivals since 28 Sep 2016, about 81 a day. [europa](https://eur-lex.europa.eu/legal-content/en/ALL/?uri=celex%3A52016DC0231) [statewatch](https://www.statewatch.org/media/documents/news/2016/may/eu-com-visa-free-travel-turkey-q-%26-a-prel.pdf) [europa](https://eur-lex.europa.eu/legal-content/en/TXT/?uri=CELEX:52016DC0792) Open EUR-Lex via Wayback or the EC presscorner and add as src_mig_com2016_231.",
    "Causation (mig_euturkey): the Balkan route closures (Nov 2015–Mar 2016), winter and the 'natural' peak of Syrian departures are alternative explanations (Spijkerboer 2016, van Liempt et al. 2017, as summarised by Reslow). [eustudies](https://www.eustudies.org/conference/papers/download/535) Open Spijkerboer's original (Oxford Border Criminologies blog / VU Amsterdam) and a peer-reviewed time-series study before publishing any causal link.",
    "No opened source supports `mig_merkel` → `mig_euturkey`; link not sent.",
    "MSF's criticism and funding: an MSF press release of 17 Jun 2016 (identified by the enrichment step, not opened in this run) says MSF 'will no longer take funds from the European Union and Member States' in protest at the statement, and puts 2015 funding at 19 million euros from EU institutions and 37 million euros from member states; The New Humanitarian (17 Jun 2016) describes MSF as 'mainly privately funded'. Open the msf.org release and add MSF as a co-claimant on mig_claim_euturkey_rights.",
    "Replace or add to src_mig_reslow19 (an unpublished 'do not cite' conference paper) with a peer-reviewed source on the EU–Turkey Statement's effects.",
    "UK–Rwanda treaty (CS Rwanda No. 1/2023, signed 5 Dec 2023, Kigali): not opened in this run; mig_rwanda_treaty is not sent. Open GOV.UK and add as part_of → mig_rwanda.",
    "Suella Braverman's criticism of the cancellation: the AP text syndicated via Netscape News (6 Jul 2024; identified by the enrichment step, not opened in this run) quotes Braverman: 'Years of hard work, acts of Parliament, millions of pounds been spent on a scheme which had it been delivered properly would have worked'. Open an AP copy carrying this quote and add Braverman as a claimant opposing mig_claim_rwanda_nodeter.",
    "Law Society written evidence BSAIB08 (publications.parliament.uk): the fetch was refused by the tool as not permitted; manual check. Add the Law Society as a named critic claimant (opposes mig_claim_rwanda_deter) once opened.",
    "add evidence `src_mig_nao_rwanda` (part 1) to `mig_claim_rwanda_deter`: direction against, relevance 0.7, locator NAO cost summary, note: independent audit of scheme costs; deterrence not measured.",
    "ECtHR's own press release on the 14 Jun 2022 interim measure (case of K.N. v. the United Kingdom) not opened; add as a primary source for mig_rwanda_flight.",
    "White paper implementation status as of 2 Dec 2026 (snippets, not sent as sources): (a) Immigration Skills Charge +32% (large sponsors £1,000 → £1,320 per year) from 16 Dec 2025 by statutory instrument (law-firm briefings; GOV.UK HC 1333 impact assessment HO IA 1018, 14 Oct 2025, confirms the 32% rise in line with inflation since 2017); (b) Graduate route cut from 2 years to 18 months for non-PhD applications made on or after 1 Jan 2027 (HC 1333, 14 Oct 2025), so NOT yet in effect on 2 Dec 2026; [morganlewis](https://www.morganlewis.com/pubs/2025/10/uk-announces-significant-increase-to-immigration-skills-charge-and-reforms-to-work-routes) [legal500](https://www.legal500.com/intelligence/united-kingdom/immigration/a-new-statement-of-changes-updates-to-the-immigration-rules) [lauradevine](https://www.lauradevine.com/news/home-office-publishes-statement-of-changes-in-immigration-rules-hc-1333/) [gov.uk](https://www.gov.uk/government/publications/statement-of-changes-to-the-immigration-rules-hc-1333-14-october-2025/autumn-2025-immigration-rules-impact-assessment-accessible-version) (c) English requirement for settlement raised, rules laid 5 Mar 2026, effective March 2027 (GOV.UK news snippet). [gov.uk](https://www.gov.uk/government/news/higher-standard-of-english-now-required-to-settle-in-the-uk) Open the HC 1333 and ISC SI pages and add the ISC rise as an event (it has taken effect).",
    "Earned settlement detail (from snippets of CP 1707): 10-year route requires earnings of £12,571 in 5 of the previous 7 years; 3-year route £125,141; illegal entry adds 10 years; [service](https://assets.publishing.service.gov.uk/media/6ae89fddf4a6b3f59cf37580/FINAL_VERSION_-_Earned_Settlement_-_Consultation_Response.pdf) Justice and Home Affairs Committee (Lords) opposed the 10-year baseline. [lewissilkin](https://www.lewissilkin.com/insights/2026/09/28/revised-earned-settlement-policy-to-be-unveiled-before-the-end-of-2026-102o3bq) [garthcoates](https://garthcoates.com/home-office-publishes-earned-settlement-response-10-years-as-standard-route-to-ilr/) Verify on the GOV.UK CP 1707 page.",
    "Trump v. Barbara vote: opened slip opinion confirms holding and date (30 Jun 2026) but the vote line was not in the extracted text. Cornell LII lists: opinion by Roberts; concurrences by Jackson and Kavanaugh; dissents by Thomas, Alito, Gorsuch (6–3 judgment). [cornell](https://www.law.cornell.edu/supremecourt/text/25-365) Secondary sources say Sotomayor, Kagan, Barrett and Jackson joined Roberts (5 on the constitutional holding) and Kavanaugh concurred on narrower statutory grounds. [myattorneyusa](https://myattorneyusa.com/immigration-news/a-promise-kept-the-supreme-courts-decision-in-trump-v-barbara/) [legaldesire](https://legaldesire.com/birthright-citizenship-trump-v-barbara/) One tracker site wrongly names Jackson as author. [supremecourtcasetracker](https://www.supremecourtcasetracker.com/cases/25-365/trump-v-barbara-birthright-citizenship) If part 1's mig_barbara states anything else, correct it after reading p. 1 of the opinion of the Court.",
    "Proclamation 10886 (20 Jan 2025, 90 Fed. Reg.) and Trump v. J.G.G., No. 24A931 (7 Apr 2025): not opened in this run; mig_procl10886 and mig_jgg not sent.",
    "ICE FY2025 total (not sent): the DHS FY2027 ICE Congressional Justification was not opened (dhs.gov blocked). A Substack analysis by Austin Kocher (snippet) says FY2025 ended with 319,980 total ICE removals; [Substack](https://austinkocher.substack.com/p/ice-detention-and-deportation-by) a DHS press statement reported by local TV (snippet) claims 442,640 'deportations' in FY2025 and 483,200 in FY2026, which TRAC disputes because DHS includes voluntary departures and returns. [wyomingnewsnow](https://www.wyomingnewsnow.tv/news/national/dhs-says-ice-broke-deportation-records-nonprofit-disputes-claim/article_992f66f0-f1ac-5a55-8a93-b7a9e32a0326.html) Do not merge these measures.",
    "mig_border_2025 (not resent): the Wayback copy of the CBP 7 Oct 2025 release was not opened. A Washington Examiner/Yahoo snippet repeats 237,565 Southwest-border Border Patrol apprehensions in FY2025 (preliminary), with 172,026 in the first 111 days and 65,539 afterwards. [yahoo](https://www.yahoo.com/news/articles/cbp-data-shows-lowest-level-145300040.html) The later 237,538 figure was not checked in this run.",
    "mig_border_2026 (not sent): DHS release of 16 Oct 2026 (dhs.gov, blocked) reports 98,708 Southwest-border Border Patrol apprehensions in FY2026 (preliminary) and 379,243 nationwide CBP encounters; [dhs](https://www.dhs.gov/news/2026/10/16/under-president-trump-and-secretary-mullin-dhs-announces-lowest-fiscal-year-border) [Zero Hedge](https://www.zerohedge.com/political/border-patrol-logs-under-99000-southwest-arrests-fy2026-lowest-nearly-60-years) it was seen only in snippets and syndicated copies. Open via Wayback and send as mig_border_2026, stating apprehensions vs encounters.",
    "Italy–Albania (snippets, not sent): centres formally opened October 2024; between Oct 2024 and Jan 2025 three groups (73 people) were transferred and all were returned to Italy after courts refused to validate detention (AIDA). [asylumineurope](https://asylumineurope.org/reports/country/italy/asylum-procedure/access-procedure-and-registration/access-territory-and-push-backs/) [Substack](https://bosdic.substack.com/p/impact-on-third-countries-what-the) The TAI report (src_mig_tai_albania26, section 1.4) gives 'the number of people transferred and repatriated, approximately 132 and 32 respectively', and an estimated cost of 800 million euros over five years. The Rome Court of Appeal ruled that asylum applicants cannot be held in the Gjadër CPR (InfoMigrants). [infomigrants](https://www.infomigrants.net/en/post/64140/asylum-applicant-cannot-be-held-in-albania-cpr-judge-rules) In April 2026 Advocate General Emiliou opined that EU law does not bar an extraterritorial return-detention centre if rights are maintained (substack snippet; verify on curia). [Substack](https://bosdic.substack.com/p/impact-on-third-countries-what-the) In June 2026 Interior Minister Matteo Piantedosi said the centres would become 'the first example of the return hubs' under the new EU regulations (rapporteur.com snippet). [rapporteur](https://www.rapporteur.com/news/italy-albanian-centres-set-to-become-the-eus-first-return-hubs/) A Euronews report (3 Aug 2026) says Italy aims to make Gjadër fully operational by end-2026. [euronews](https://www.euronews.com/my-europe/2026/08/03/italy-to-propose-albania-like-migrant-centres-at-the-eu-level) Status on 2 Dec 2026 under the Pact (applying from 12 Jun 2026) is unconfirmed; open primary sources (governo.it, curia).",
    "Italy government defence (Meloni/Piantedosi) not opened on a primary page; add a claim under mig_topic_routes (parent mig_claim_control) once governo.it or ANSA is opened. The Commission said on 31 Mar 2025 the CPR practice is 'in principle in line with EU law' (Balkan Insight snippet).", [balkaninsight](https://balkaninsight.com/2025/04/11/italy-sends-more-migrants-to-albania-after-change-of-plan/)
    "Australia OSB (helper agent findings, NOT sent as sources; all to be confirmed on aph.gov.au/abc.net.au): Parliamentary Library quick guide (Phillips, Jan 2014): calendar year 2013 = 300 boats, 20,587 people excluding crew; [australianpolitics](http://australianpolitics.com/2014/01/23/boat-arrivals-in-australia.html/) FY2013–14 to 31 Dec 2013 = 104 boats, 7,474 people. [aph](https://www.aph.gov.au/About_Parliament/Parliamentary_Departments/Parliamentary_Library/pubs/rp/rp1314/QG/BoatArrivals.) ABC Fact Check (10 Dec 2013): 19 Jul–17 Sep 2013, 3,753 asylum seekers on 55 boats; 18 Sep–29 Nov 2013, 751 on 15 boats; peak July 2013 = 4,236, August = 1,585; University of Queensland analysts found the decline began in July with no change in slope after the election; verdict 'correct, but there is more to the story'. [abc](https://www.abc.net.au/news/2013-12-10/scott-morrison-not-telling-full-story-asylum-seeker-arrivals/5119380) Morrison release (18 Sep 2014): 12 ventures with 383 people turned back, first turnback 19 Dec 2013. [aph](https://parlinfo.aph.gov.au/parlInfo/search/display/display.w3p;query=Id:%22media/pressrel/3401881%22) OSB update Dec 2015: 685 people on 23 ventures returned since 19 Dec 2013. [aph](https://parlinfo.aph.gov.au/parlInfo/search/display/display.w3p;query=Id:%22media/pressrel/6921758%22;src1=sm1) ANAO (2016): per-person annual cost in Nauru/Manus estimated at $573,111 at MYEFO 2015–16 (previously $201,000). [anao](https://www.anao.gov.au/work/performance-audit/offshore-processing-centres-nauru-and-papua-new-guinea-procurement-garrison-support-and-welfare) Parliamentary Library: 2015–16 offshore management estimated actual spending almost $1.1 billion. [aph](https://parlinfo.aph.gov.au/parlInfo/search/display/display.w3p;query=Id:%22library/prspub/4129606%22) Kaldor Centre (2024): 2022–23 actual A$611 million. [unsw](https://www.unsw.edu.au/content/dam/pdfs/law/kaldor/resources/2024-05-factsheet/2024-05-cost-of-australias-refugee-and-aslyum-policy.pdf) These count boats/people arriving (excluding turnbacks), ventures turned back, and budget expenses respectively. mig_osb and mig_png_rra not sent.",
    "Source counts, mig_topic_routes (this part): EU–Turkey debate — pro-effect side 1 source (src_mig_reslow19, which reports the Commission's claim), critical side 1 source (the same paper); independent of claimants: 1 of 1 (Reslow, a university scholar). Rwanda debate — pro-scheme side 1 source (src_mig_pm_rwanda24, the claimant's own); anti side 2 sources (src_mig_cbs_starmer24, src_mig_cbs_flight22); independent of claimants: 2 of 3 (the CBS/AP journalism), though src_mig_cbs_starmer24 mainly carries Starmer's own assertion. No peer-reviewed measurement of Rwanda deterrence exists in this part; the debate is thinly sourced on both sides.",
    "Manual check needed: consilium.europa.eu press release 144/16 (only seen via ab.gov.tr / ikv.org.tr mirrors in snippets); EUR-Lex COM(2016) 231 (blocked; ikv mirror refused by robots.txt); dhs.gov FY2026 border release and FY27 ICE CJ (bot-blocked); cbp.gov FY2025 release via Wayback (not attempted, budget exhausted); publications.parliament.uk BSAIB08 (fetch refused); abc.net.au Fact Check 10 Dec 2013 (fetch refused); echr.coe.int press release of 14 Jun 2022; GOV.UK CS Rwanda No. 1/2023; govinfo Proclamation 10886; supremecourt.gov 24A931 (J.G.G.); GOV.UK HC 1333 and ISC regulations; aph.gov.au boat-arrival guides; abf.gov.au/osb.homeaffairs.gov.au; gazzettaufficiale.it DL 37/2025; regeringen.se / riksdagen.se; uim.dk.",
    "Left for Run I part 4: (1) the planned data checks and broken links (ONS, BKA, duplicate source id, CI-failed links); (2) task 5 Sweden in full (mig_se_border15 from 12 Nov 2015; carrier ID checks from 4 Jan 2016; prop. 2020/21:191 and SFS 2021:765 replacing Lag 2016:752 from 20 Jul 2021; check mig_se_templaw); (3) task 6 Denmark in full (mig_dk_rwanda, mig_dk_eushift, linked to mig_dk_l226); (4) task 7 Australia sources and events (mig_osb, mig_png_rra) from aph.gov.au and the ABC Fact Check, plus Kaldor Centre / Refugee Council of Australia claims with funding; (5) task 9 intent leftovers (Emerging Democratic Majority excerpt, Census CB23-189 and P25-1144, Guardian 26 Oct 2009 Travis article, ADL/SPLC plus a scholarly source); (6) remaining items from tasks 2, 4 and 8 listed above (UK–Rwanda treaty, Braverman and Law Society claims, Proclamation 10886, J.G.G., mig_border_2025 source, mig_border_2026, ICE CJ figure, Italy–Albania opening and 18 Oct 2024 Rome ruling, Italian government claim, status under the Pact), plus the ISC event and the Barbara vote check."
  ]
}
```