# Run I part 2: western-immigration delta (premise sources and their critics, plus UK and US events)

This part includes only items whose primary pages I opened myself: 13 sources, 8 events, 6 links and 2 new claims. Everything else that part 2 asked for is listed in openQuestions as "manual check needed", because the site blocked automated access (consilium.europa.eu, EUR-Lex, dhs.gov, cbc.ca, congress.gov CRS pages, wikidata.org) or because I saw it only in search snippets or through a helper.

## TL;DR
- The record on Judis and Teixeira supports logging *The Emerging Democratic Majority* as a published electoral forecast that its own authors later qualified: Judis in 2015 ("the Democratic advantage of several years ago is gone") and Teixeira in 2020 ("a dangerous misinterpretation"). Two sources independent of the claimants, Fukuyama (2020) and Alba (Socius 2018), also count against a "reliable demographic payoff" premise. None of this is evidence of a plan.
- The UK and US legal milestones are now cited to primary texts: R (AAA) [2023] UKSC 42, the Safety of Rwanda Act 2024 c. 8, CP 1326, EO 14160 (90 FR 8449), Proclamation 10903 (90 FR 13033), A.A.R.P. v. Trump (No. 24A1007) and Trump v. CASA (No. 24A884). The Bundestag provisional result (turnout 82.5%) is cited to the Bundeswahlleiterin.
- Three of part 1's open items still could not be verified from a primary page I opened, so I have sent no correction for them. First, the Trump v. Barbara vote. SCOTUSblog's case page for No. 25-365 says "Affirmed, 6-3, in an opinion by John Roberts", with Kavanaugh concurring in the judgment. Marty Lederman (Just Security, 24 Jul 2026) says Kavanaugh "concurred in the judgment on statutory grounds", which makes the constitutional holding 5–4. Second, the CBP figure. CBP's release of 7 Oct 2025 gives 237,565 as "preliminary enforcement numbers", while the House Homeland Security Committee (13 Nov 2025) gives 237,538. Third, the Neather articles. The EU–Turkey, Sweden, Denmark, Australia and Italy–Albania items are also left for part 3.

## Key findings
- **The premise source is a forecast, and its authors qualified it.** Judis's 2015 National Journal essay, reposted by Carnegie, says two trends were "severely undermining" the Democratic advantage. [carnegieendowment](https://carnegieendowment.org/2015/01/31/emerging-republican-advantage-pub-58932) Teixeira's 2020 essay says the 2002 book argued that a majority "would require a very broad coalition, including many voters drawn from the white working class". [theoptimisticleftist](http://www.theoptimisticleftist.com/2020/10/demography-is-not-destiny-progressive.html) [latinopublicpolicy](https://www.latinopublicpolicy.org/2020/07/demography-is-not-destiny/) He still holds that demographic change favours Democrats "to an extent". [latinopublicpolicy](https://www.latinopublicpolicy.org/2020/07/demography-is-not-destiny/)
- **The Persuasion trap is real.** The URL persuasion.community/p/demography-is-not-destiny now serves Francis Fukuyama's essay of 23 Nov 2020, even though the page metadata still carries Teixeira's description. [persuasion](https://www.persuasion.community/p/demography-is-not-destiny) I therefore cite Teixeira's text from an opened mirror dated 20 Jul 2020 and log the original Persuasion URL as a manual check. [latinopublicpolicy](https://www.latinopublicpolicy.org/2020/07/demography-is-not-destiny/) Fukuyama's essay is cited separately, as its own source.
- **Alba's critique** (Socius 4, 2018, DOI 10.1177/2378023118796932, opened via Crossref) argues that the "majority-minority" crossover depends on Census classification of people from mixed minority-white families. [crossref](https://api.crossref.org/works/10.1177/2378023118796932) This is sent as "against" evidence for part 1's `mig_claim_majmin`. A helper reported that the Census Bureau's 2023 projections press release gives 2060 shares but names no crossover year. [census](https://www.census.gov/newsroom/press-releases/2023/population-projections.html) Because a helper found it, it goes in openQuestions only.
- **Birthright citizenship sequence:** EO 14160, signed 20 Jan 2025 and published 29 Jan 2025, led to Trump v. CASA (27 Jun 2025). CASA limited universal injunctions and expressly did not decide the Citizenship Clause question. [govinfo](https://www.govinfo.gov/content/pkg/FR-2025-01-29/html/2025-02007.htm) [supremecourt](https://www.supremecourt.gov/opinions/24pdf/24a884_new_g314.pdf)

## Caveats
- The ICE removals figure for FY2025, the CBP and DHS release (237,565), J.G.G., Proclamation 10886, the Starmer cancellation of 6 Jul 2024, the UK–Rwanda treaty, the ECtHR interim measure and the implementation status of the white paper as of 2 Dec 2026 all still need opening. They are listed in openQuestions, and I have not stated any of them as fact.
- No wikidata Q-ids are sent. wikidata.org would not load (it is cache-only for this tool), so the Q-ids seen in search results are listed for verification instead.

```json
{
  "bundle": "western-immigration",
  "researchedAt": "2026-12-02",
  "scope": "delta: Run I part 2 — premise sources and critics for mig_topic_intent (Judis/Teixeira forecast and later qualifications, Fukuyama, Alba); UK Rwanda milestones (UKSC judgment, 2024 Act), UK white paper CP 1326; US EO 14160, Proclamation 10903, A.A.R.P. v. Trump, Trump v. CASA; German Bundestag provisional result 2025. Items not opened are listed as manual checks.",
  "sources": [
    {
      "id": "src_mig_judis15",
      "title": "The Emerging Republican Advantage",
      "type": "op_ed",
      "authors": ["John B. Judis"],
      "publisher": "Carnegie Endowment for International Peace (repost of National Journal, 31 Jan 2015)",
      "publishedAt": 2015,
      "url": "https://carnegieendowment.org/2015/01/31/emerging-republican-advantage-pub-58932",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Opened. Labelled 'In The Media', source National Journal. [carnegieendowment](https://carnegieendowment.org/2015/01/31/emerging-republican-advantage-pub-58932) Author is co-author of The Emerging Democratic Majority (2002), so this is the claimant's own later qualification, not independent evidence. [Wikipedia](https://en.wikipedia.org/wiki/The_Emerging_Democratic_Majority) Carnegie is a private nonprofit think tank funded by its endowment and by foundation, corporate and government grants (per its own disclosures; not re-verified here). National Journal original URL not opened."
    },
    {
      "id": "src_mig_teixeira20",
      "title": "Demography Is Not Destiny (Ruy Teixeira, first published in Persuasion, 20 Jul 2020; mirror copy)",
      "type": "op_ed",
      "authors": ["Ruy Teixeira"],
      "publisher": "Latino Public Policy Foundation (mirror of Persuasion essay)",
      "publishedAt": 2020,
      "url": "https://www.latinopublicpolicy.org/2020/07/demography-is-not-destiny/",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Opened. Full-text repost dated 20 Jul 2020 with Yascha Mounk's Persuasion editor's note; [latinopublicpolicy](https://www.latinopublicpolicy.org/2020/07/demography-is-not-destiny/) author bio gives Teixeira as Senior Fellow, Center for American Progress (a progressive think tank) at the time. [latinopublicpolicy](https://www.latinopublicpolicy.org/2020/07/demography-is-not-destiny/) The mirror host is an advocacy nonprofit; it only reproduces the text. The original Persuasion URL (persuasion.community/p/demography-is-not-destiny) now serves Francis Fukuyama's same-titled essay (see src_mig_fukuyama20), so the original Teixeira page needs a manual check. [persuasion](https://www.persuasion.community/p/demography-is-not-destiny) Claimant's own source; not independent."
    },
    {
      "id": "src_mig_fukuyama20",
      "title": "Demography Is Not Destiny (Francis Fukuyama)",
      "type": "op_ed",
      "authors": ["Francis Fukuyama"],
      "publisher": "Persuasion (American Purpose section)",
      "publishedAt": 2020,
      "url": "https://www.persuasion.community/p/demography-is-not-destiny",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Opened. Dated 23 Nov 2020; byline note: Fukuyama, chairman of American Purpose's editorial board, directs Stanford's Center on Democracy, Development and the Rule of Law. NOT the Teixeira essay, although the page metadata carries Teixeira's description and comments dated Jul 2020 (a URL reuse on Persuasion's side). [persuasion](https://www.persuasion.community/p/demography-is-not-destiny) Persuasion is a Substack publication founded by Yascha Mounk; it is mainly subscription-funded (not verified here). Independent of Judis and Teixeira."
    },
    {
      "id": "src_mig_alba18",
      "title": "What Majority-minority Society? A Critical Analysis of the Census Bureau's Projections of America's Demographic Future",
      "type": "peer_reviewed",
      "authors": ["Richard Alba"],
      "publisher": "Socius: Sociological Research for a Dynamic World (SAGE / American Sociological Association), vol. 4",
      "publishedAt": 2018,
      "url": "https://api.crossref.org/works/10.1177/2378023118796932",
      "isbn": null,
      "doi": "10.1177/2378023118796932",
      "funders": [],
      "notes": "Opened via Crossref metadata (abstract, author affiliation: Department of Sociology, The Graduate Center, CUNY; published online 30 Aug 2018). [crossref](https://api.crossref.org/works/10.1177/2378023118796932) The full text on journals.sagepub.com was not opened. Funding not stated in the record. Independent of both the Census Bureau and the conspiracy claimants."
    },
    {
      "id": "src_mig_bundeswahl25",
      "title": "Vorläufiges Ergebnis der Bundestagswahl 2025 steht fest (Pressemitteilung Nr. 27/25)",
      "type": "primary_document",
      "authors": ["Die Bundeswahlleiterin"],
      "publisher": "Die Bundeswahlleiterin (Federal Returning Officer), Wiesbaden",
      "publishedAt": 2025,
      "url": "https://www.bundeswahlleiterin.de/info/presse/mitteilungen/bundestagswahl-2025/27_25_vorlaeufiges-ergebnis.html",
      "isbn": null,
      "doi": null,
      "funders": ["Federal Government of Germany"],
      "notes": "Opened. Official provisional result announced 24 Feb 2025 at 04:10 for the election of 23 Feb 2025; second-vote shares and turnout. [bundeswahlleiterin](https://www.bundeswahlleiterin.de/info/presse/mitteilungen/bundestagswahl-2025/27_25_vorlaeufiges-ergebnis.html) Government statistical office; no partisan stake."
    },
    {
      "id": "src_mig_eo14160",
      "title": "Executive Order 14160 of January 20, 2025: Protecting the Meaning and Value of American Citizenship (90 FR 8449–8450)",
      "type": "primary_document",
      "authors": ["Donald J. Trump"],
      "publisher": "Federal Register via govinfo.gov (GPO)",
      "publishedAt": 2025,
      "url": "https://www.govinfo.gov/content/pkg/FR-2025-01-29/html/2025-02007.htm",
      "isbn": null,
      "doi": null,
      "funders": ["US Government"],
      "notes": "Opened. FR Doc 2025-02007, Vol. 90 No. 18, published 29 Jan 2025; signed 20 Jan 2025. [govinfo](https://www.govinfo.gov/content/pkg/FR-2025-01-29/html/2025-02007.htm) The title words are the order's own. The issuing government is a party to the litigation."
    },
    {
      "id": "src_mig_procl10903",
      "title": "Proclamation 10903 of March 14, 2025: Invocation of the Alien Enemies Act Regarding the Invasion of the United States by Tren de Aragua (90 FR 13033)",
      "type": "primary_document",
      "authors": ["Donald J. Trump"],
      "publisher": "Federal Register via govinfo.gov (GPO)",
      "publishedAt": 2025,
      "url": "https://www.govinfo.gov/content/pkg/FR-2025-03-20/pdf/2025-04865.pdf",
      "isbn": null,
      "doi": null,
      "funders": ["US Government"],
      "notes": "Opened. FR Doc 2025-04865, Vol. 90 No. 53, published 20 Mar 2025; signed 14 Mar 2025. [govinfo](https://www.govinfo.gov/content/pkg/FR-2025-03-20/pdf/2025-04865.pdf) 'Invasion' is the proclamation's own title word and finding, not a finding of this timeline."
    },
    {
      "id": "src_mig_aarp",
      "title": "A. A. R. P. v. Trump, No. 24A1007 (per curiam), 605 U.S. ___ (May 16, 2025)",
      "type": "primary_document",
      "authors": ["Supreme Court of the United States"],
      "publisher": "Supreme Court of the United States",
      "publishedAt": 2025,
      "url": "https://www.supremecourt.gov/opinions/24pdf/24a1007_g2bh.pdf",
      "isbn": null,
      "doi": null,
      "funders": ["US Government"],
      "notes": "Opened (slip opinion). Per curiam; Kavanaugh J. concurring; Alito J., joined by Thomas J., dissenting [justia](https://supreme.justia.com/cases/federal/us/605/24a1007/) (dissent listing from the opinion's detached opinions, seen in search excerpts of the same docket; first pages opened)."
    },
    {
      "id": "src_mig_casa",
      "title": "Trump v. CASA, Inc., No. 24A884, 606 U.S. ___ (June 27, 2025) (slip opinion)",
      "type": "primary_document",
      "authors": ["Supreme Court of the United States"],
      "publisher": "Supreme Court of the United States",
      "publishedAt": 2025,
      "url": "https://www.supremecourt.gov/opinions/24pdf/24a884_new_g314.pdf",
      "isbn": null,
      "doi": null,
      "funders": ["US Government"],
      "notes": "Opened (syllabus pp. 1–3). Consolidated with Nos. 24A885 (Washington) and 24A886 (New Jersey). Opinion of the Court by Barrett J.; [supremecourt](https://www.supremecourt.gov/opinions/24pdf/24a884diff_8nka.pdf) [supremecourt](https://www.supremecourt.gov/opinions/24pdf/24a884_new_g314.pdf) the 6–3 split was seen in secondary sources only." [Wikipedia](https://en.wikipedia.org/wiki/Trump_v._CASA)
    },
    {
      "id": "src_mig_uksc_aaa",
      "title": "R (on the application of AAA and others) v Secretary of State for the Home Department, UKSC/2023/0093 — case page",
      "type": "primary_document",
      "authors": ["UK Supreme Court"],
      "publisher": "The Supreme Court of the United Kingdom",
      "publishedAt": 2023,
      "url": "https://supremecourt.uk/cases/uksc-2023-0093",
      "isbn": null,
      "doi": null,
      "funders": ["UK Government (HM Courts funding)"],
      "notes": "Opened. Lists the parties (respondents from Syria, Iran and Iraq; UNHCR intervening), the issues and 'Judgment given'. [supremecourt](https://supremecourt.uk/cases/uksc-2023-0093) The judgment date of 15 Nov 2023 and the neutral citation [2023] UKSC 42 appear in the page's 'Judgment details' section as shown in the search excerpt; [supremecourt](https://supremecourt.uk/cases/uksc-2023-0093) the full judgment PDF was not opened."
    },
    {
      "id": "src_mig_sorwa24",
      "title": "Safety of Rwanda (Asylum and Immigration) Act 2024 (2024 c. 8), as enacted",
      "type": "primary_document",
      "authors": ["Parliament of the United Kingdom"],
      "publisher": "legislation.gov.uk (The National Archives / King's Printer)",
      "publishedAt": 2024,
      "url": "https://www.legislation.gov.uk/ukpga/2024/8/enacted",
      "isbn": null,
      "doi": null,
      "funders": ["UK Government"],
      "notes": "Opened (page metadata DC.Date.Modified 2024-04-25; the enacted text shows the date '[25th April 2024]' in the same page's search excerpt). [legislation](https://www.legislation.gov.uk/ukpga/2024/8/enacted) [legislation](https://www.legislation.gov.uk/ukpga/2024/8/enacted) The point-in-time list on legislation.gov.uk shows a further amendment version dated 02/12/2025, consistent with part 1's mig_rwanda_repeal; that version was not opened." [legislation](https://www.legislation.gov.uk/ukpga/2024/8/2024-04-25)
    },
    {
      "id": "src_mig_whitepaper25",
      "title": "Restoring Control over the Immigration System (CP 1326)",
      "type": "primary_document",
      "authors": ["HM Government (Home Office)"],
      "publisher": "HM Stationery Office / GOV.UK",
      "publishedAt": 2025,
      "url": "https://assets.publishing.service.gov.uk/media/6821f334ced319d02c906103/restoring-control-over-the-immigration-system-web-optimised.pdf",
      "isbn": "9781528655811",
      "doi": null,
      "funders": ["UK Government"],
      "notes": "Opened (cover, contents and forewords). Dated May 2025; ISBN 978-1-5286-5581-1. Government policy document; the forewords contain the government's own political labels (e.g. 'experiment in open borders'), which are attributed as such." [service](https://assets.publishing.service.gov.uk/media/6821f334ced319d02c906103/restoring-control-over-the-immigration-system-web-optimised.pdf)
    }
  ],
  "events": [
    {
      "id": "mig_bt25",
      "title": "German Bundestag election: provisional result",
      "summary": "Germany elected the 21st Bundestag on 23 Feb 2025; the provisional result put CDU at 22.6%, AfD at 20.8%, SPD at 16.4% and Greens at 11.6% of second votes. Turnout was 82.5%, up from 76.4% in 2021.", [bundeswahlleiterin](https://www.bundeswahlleiterin.de/info/presse/mitteilungen/bundestagswahl-2025/27_25_vorlaeufiges-ergebnis.html)
      "field": "politics",
      "kind": "milestone",
      "date": {"earliest": "2025-02-23", "latest": "2025-02-23", "precision": "day"},
      "end": null,
      "dateNote": "Election held 23 Feb 2025; the provisional result was announced 24 Feb 2025 at 04:10. The final result is on file as mig_euelect (14 Mar 2025).", [bundestag](https://www.bundestag.de/dokumente/textarchiv/2025/kw11-bundeswahlausschuss-1056272) [bundeswahlleiterin](https://www.bundeswahlleiterin.de/info/presse/mitteilungen/bundestagswahl-2025/27_25_vorlaeufiges-ergebnis.html)
      "place": "Germany",
      "wikidata": null,
      "sources": ["src_mig_bundeswahl25"],
      "tags": ["germany", "election", "afd", "cdu", "turnout"]
    },
    {
      "id": "mig_eo14160",
      "title": "Executive Order 14160 on birthright citizenship",
      "summary": "The order directed federal agencies not to issue or accept citizenship documents for US-born children whose mother was unlawfully or temporarily present and whose father was neither a citizen nor a permanent resident. It applied only to births more than 30 days after the order.", [govinfo](https://www.govinfo.gov/content/pkg/FR-2025-01-29/html/2025-02007.htm)
      "field": "politics",
      "kind": "law",
      "date": {"earliest": "2025-01-20", "latest": "2025-01-20", "precision": "day"},
      "end": null,
      "dateNote": "Signed 20 Jan 2025; published in the Federal Register 29 Jan 2025 (90 FR 8449). Enjoined by lower courts and held unconstitutional in Trump v. Barbara (part 1, mig_barbara).", [congress](https://constitution.congress.gov/browse/essay/intro.9-4-16/ALDE_00000144/) [govinfo](https://www.govinfo.gov/content/pkg/FR-2025-01-29/html/2025-02007.htm)
      "place": "United States",
      "wikidata": null,
      "sources": ["src_mig_eo14160"],
      "tags": ["usa", "birthright citizenship", "executive order", "fourteenth amendment"]
    },
    {
      "id": "mig_aea",
      "title": "Proclamation 10903 invokes the Alien Enemies Act against Tren de Aragua",
      "summary": "The President invoked the Alien Enemies Act of 1798 against Venezuelan nationals aged 14 or over found to be Tren de Aragua members who are not US citizens or permanent residents, directing their apprehension and removal. [aila](https://www.aila.org/library/presidential-proclamation-invoking-alien-enemies-act-for-tren-de-aragua) [govinfo](https://www.govinfo.gov/content/pkg/DCPD-202500357/pdf/DCPD-202500357.pdf) The proclamation frames the gang's activity in its own words as an 'invasion'.", [govinfo](https://www.govinfo.gov/content/pkg/FR-2025-03-20/pdf/2025-04865.pdf)
      "field": "politics",
      "kind": "law",
      "date": {"earliest": "2025-03-14", "latest": "2025-03-14", "precision": "day"},
      "end": null,
      "dateNote": "Signed 14 Mar 2025; published 20 Mar 2025 (90 FR 13033).", [govinfo](https://www.govinfo.gov/content/pkg/FR-2025-03-20/pdf/2025-04865.pdf)
      "place": "United States",
      "wikidata": null,
      "sources": ["src_mig_procl10903", "src_mig_aarp"],
      "tags": ["usa", "alien enemies act", "venezuela", "removal", "proclamation"]
    },
    {
      "id": "mig_aarp",
      "title": "A.A.R.P. v. Trump: Supreme Court bars Alien Enemies Act removals pending proceedings",
      "summary": "In a per curiam ruling the Supreme Court granted an injunction protecting a putative class of Venezuelan detainees in northern Texas from removal under the Alien Enemies Act, vacated the Fifth Circuit's dismissal and remanded. It held that the detainees were owed due process before removal.", [captivate](https://scotus-oral-arguments.captivate.fm/episode/opinion-summary-a-arp-v-trump-case-no-24a1007-date-decided-5-16-25) [supremecourt](https://www.supremecourt.gov/opinions/24pdf/24a1007_g2bh.pdf)
      "field": "politics",
      "kind": "law",
      "date": {"earliest": "2025-05-16", "latest": "2025-05-16", "precision": "day"},
      "end": null,
      "dateNote": "Decided 16 May 2025; the Court had issued an interim order not to remove class members in the early hours of 19 Apr 2025 (Eastern time), as recounted in the opinion.", [supremecourt](https://www.supremecourt.gov/opinions/24pdf/24a1007_g2bh.pdf)
      "place": "United States",
      "wikidata": null,
      "sources": ["src_mig_aarp"],
      "tags": ["usa", "supreme court", "alien enemies act", "due process"]
    },
    {
      "id": "mig_casa",
      "title": "Trump v. CASA: Supreme Court limits universal injunctions",
      "summary": "In challenges to EO 14160 the Supreme Court held that universal injunctions likely exceed federal courts' equitable authority and partially stayed the injunctions. It expressly did not decide whether the order violated the Citizenship Clause.", [supremecourt](https://www.supremecourt.gov/opinions/24pdf/24a884_new_g314.pdf)
      "field": "politics",
      "kind": "law",
      "date": {"earliest": "2025-06-27", "latest": "2025-06-27", "precision": "day"},
      "end": null,
      "dateNote": "Argued 15 May 2025; decided 27 Jun 2025 (No. 24A884, with Nos. 24A885 and 24A886).", [supremecourt](https://www.supremecourt.gov/opinions/24pdf/24a884_new_g314.pdf)
      "place": "United States",
      "wikidata": null,
      "sources": ["src_mig_casa"],
      "tags": ["usa", "supreme court", "birthright citizenship", "universal injunctions"]
    },
    {
      "id": "mig_rwanda_uksc",
      "title": "UK Supreme Court rules Rwanda policy unlawful (R (AAA) v SSHD)",
      "summary": "The UK Supreme Court decided the Home Secretary's appeal over removals of asylum seekers to Rwanda, with UNHCR intervening, and held the policy unlawful on the risk of onward refoulement. Asylum seekers from Syria, Iran and Iraq were the respondents.", [ukhumanrightsblog](https://ukhumanrightsblog.com/2023/11/15/unanimous-supreme-court-rwanda-removals-are-unlawful/) [supremecourt](https://supremecourt.uk/cases/uksc-2023-0093)
      "field": "politics",
      "kind": "law",
      "date": {"earliest": "2023-11-15", "latest": "2023-11-15", "precision": "day"},
      "end": null,
      "dateNote": "Judgment given 15 Nov 2023, [2023] UKSC 42 (date shown on the court's case page).", [supremecourt](https://supremecourt.uk/cases/uksc-2023-0093)
      "place": "United Kingdom",
      "wikidata": null,
      "sources": ["src_mig_uksc_aaa"],
      "tags": ["uk", "rwanda", "asylum", "supreme court", "non-refoulement"]
    },
    {
      "id": "mig_rwanda_act",
      "title": "Safety of Rwanda (Asylum and Immigration) Act 2024 receives Royal Assent",
      "summary": "Parliament enacted a statute declaring Rwanda a safe country for removals under the UK–Rwanda treaty, in response to the Supreme Court's 2023 ruling. [legislation](https://www.legislation.gov.uk/ukpga/2024/8/enacted) [Al Jazeera](https://www.aljazeera.com/news/2024/7/6/keir-starmer-says-scrapping-uks-rwanda-migrant-deportation-plan) It was later amended on 2 Dec 2025 in connection with the repeal recorded in part 1.", [legislation](https://www.legislation.gov.uk/ukpga/2024/8/2024-04-25)
      "field": "politics",
      "kind": "law",
      "date": {"earliest": "2024-04-25", "latest": "2024-04-25", "precision": "day"},
      "end": null,
      "dateNote": "Royal Assent 25 Apr 2024 (2024 c. 8). legislation.gov.uk lists an amendment version dated 2 Dec 2025 (see part 1's mig_rwanda_repeal).", [parliament](https://bills.parliament.uk/bills/3540/stages) [legislation](https://www.legislation.gov.uk/ukpga/2024/8/2024-04-25)
      "place": "United Kingdom",
      "wikidata": null,
      "sources": ["src_mig_sorwa24"],
      "tags": ["uk", "rwanda", "asylum", "legislation"]
    },
    {
      "id": "mig_whitepaper25",
      "title": "UK white paper 'Restoring Control over the Immigration System' (CP 1326)",
      "summary": "The UK government published a white paper aimed at reducing net migration, with chapters on raising skilled-worker thresholds, adult social care recruitment, students and graduates, family migration, enforcement, English language requirements and 'earned settlement'. [service](https://assets.publishing.service.gov.uk/media/6821f334ced319d02c906103/restoring-control-over-the-immigration-system-web-optimised.pdf) Its implementation status as of Dec 2026 is not yet verified here.",
      "field": "politics",
      "kind": "law",
      "date": {"earliest": "2025-05-01", "latest": "2025-05-31", "precision": "month"},
      "end": null,
      "dateNote": "The opened document is dated May 2025. The Home Office's GOV.UK statistics release 'Monthly entry clearance visa applications, December 2025' (8 Jan 2026) says: 'On 12 May 2025, the Home Office announced further changes to immigration rules in the Restoring Control over the Immigration System white paper', with work-visa changes in effect from 22 July 2025. The Autumn 2025 Immigration Rules impact assessment (HC 1333) also says the white paper was 'published on 12 May 2025'. Both quotes come from search excerpts, so the date stays at month precision until confirmed.",
      "place": "United Kingdom",
      "wikidata": null,
      "sources": ["src_mig_whitepaper25"],
      "tags": ["uk", "net migration", "white paper", "skilled worker", "settlement"]
    }
  ],
  "links": [
    {"from": "mig_bt25", "to": "mig_euelect", "type": "led_to", "note": "The provisional result of 24 Feb 2025 (src_mig_bundeswahl25) was followed by the Federal Electoral Committee's final result on 14 Mar 2025 (mig_euelect, on file).", [bundestag](https://www.bundestag.de/dokumente/textarchiv/2025/kw11-bundeswahlausschuss-1056272) "sources": ["src_mig_bundeswahl25"]},
    {"from": "mig_eo14160", "to": "mig_casa", "type": "led_to", "note": "The CASA syllabus states the suits sought to enjoin EO 14160.", [supremecourt](https://www.supremecourt.gov/opinions/24pdf/24a884_new_g314.pdf) "sources": ["src_mig_casa", "src_mig_eo14160"]},
    {"from": "mig_eo14160", "to": "mig_barbara", "type": "led_to", "note": "Trump v. Barbara (No. 25-365) reviewed EO 14160's constitutionality; the Barbara slip opinion was not opened in this part, so this link rests on the EO and the CASA opinion's account of the litigation; verify against the slip opinion in part 3.", "sources": ["src_mig_eo14160", "src_mig_casa"]},
    {"from": "mig_aea", "to": "mig_aarp", "type": "led_to", "note": "A.A.R.P. opens by citing Proclamation 10903, 90 Fed. Reg. 13033, as the basis for the challenged removals.", [supremecourt](https://www.supremecourt.gov/opinions/24pdf/24a1007_g2bh.pdf) "sources": ["src_mig_aarp", "src_mig_procl10903"]},
    {"from": "mig_rwanda_uksc", "to": "mig_rwanda", "type": "part_of", "note": "Milestone in the UK–Rwanda scheme series (part 1).", "sources": ["src_mig_uksc_aaa"]},
    {"from": "mig_rwanda_act", "to": "mig_rwanda", "type": "part_of", "note": "Milestone in the UK–Rwanda scheme series (part 1); enacted after the UKSC ruling.", "sources": ["src_mig_sorwa24"]}
  ],
  "groups": [],
  "topics": [],
  "claims": [
    {
      "id": "mig_claim_emerging",
      "topicId": "mig_topic_intent",
      "parentClaimId": "mig_claim_plot",
      "stance": "refines",
      "text": "Published forecast (2002): growth of minority, professional and unmarried-female voters, concentrated in post-industrial metro areas, was creating an emerging Democratic majority, provided Democrats kept a broad coalition including white working-class voters.", [theoptimisticleftist](http://www.theoptimisticleftist.com/2020/10/demography-is-not-destiny-progressive.html) [theoptimisticleftist](http://www.theoptimisticleftist.com/2021/04/revisiting-emerging-democratic-majority.html) [latinopublicpolicy](https://www.latinopublicpolicy.org/2020/07/demography-is-not-destiny/)
      "claimant": {"name": "John B. Judis and Ruy Teixeira", "kind": "person", "wikidata": null, "description": "Journalist and political analyst; co-authors of The Emerging Democratic Majority (Scribner, 2002).", [Wikipedia](https://en.wikipedia.org/wiki/The_Emerging_Democratic_Majority) "source": "src_mig_teixeira20"},
      "madeAt": 2002,
      "steelman": "Elections from 2006 to 2012 matched the forecast coalition, and the minority share of voters kept rising, so the forecast captured real demographic and electoral trends. [commentary](https://www.commentary.org/articles/matthew-continetti/the-end-of-the-clintons/) The book is an analysis of voting blocs, not a plan, and gives no grounds for the 'plot' reading in mig_claim_plot.",
      "falsifiableBy": "Validated-voter data showing minority, professional or female voters not moving toward Democrats as they grew, or evidence that the authors described a policy scheme to import voters rather than a forecast.",
      "evidence": [
        {"sourceId": "src_mig_teixeira20", "direction": "for", "relevance": 0.7, "locator": "section 'The Real Nature of the Obama Coalition'", "note": "Co-author restates the 2002 thesis: minority voters' share 'goes up by about two percentage points every four years'. [theoptimisticleftist](http://www.theoptimisticleftist.com/2020/10/demography-is-not-destiny-progressive.html) [texaspolicy](https://www.texaspolicy.com/heres-why-demography-is-destiny-fell-apart-for-democrats-after-obama/) [latinopublicpolicy](https://www.latinopublicpolicy.org/2020/07/demography-is-not-destiny/) This documents a published forecast, not a plan. Claimant's own source."},
        {"sourceId": "src_mig_judis15", "direction": "for", "relevance": 0.5, "locator": "paragraph 5", "note": "Judis confirms he had forecast this: 'At the time, some commentators, including me, hailed the onset of an enduring Democratic majority.' [carnegieendowment](https://carnegieendowment.org/2015/01/31/emerging-republican-advantage-pub-58932) Documents a forecast, not a plan."},
        {"sourceId": "src_mig_judis15", "direction": "against", "relevance": 0.8, "locator": "paragraphs 6–7", "note": "Co-author's 2015 qualification: the advantages 'are being severely undermined by two trends', namely white working-class and middle-class shifts toward Republicans."}, [carnegieendowment](https://carnegieendowment.org/2015/01/31/emerging-republican-advantage-pub-58932)
        {"sourceId": "src_mig_teixeira20", "direction": "against", "relevance": 0.7, "locator": "introduction", "note": "The book required a broad coalition: 'including many voters drawn from the white working class'. Teixeira calls 'demographics are destiny' a bowdlerization of the thesis."}, [latinopublicpolicy](https://www.latinopublicpolicy.org/2020/07/demography-is-not-destiny/) [persuasion](https://www.persuasion.community/p/teixeira) [latinopublicpolicy](https://www.latinopublicpolicy.org/2020/07/demography-is-not-destiny/)
        {"sourceId": "src_mig_fukuyama20", "direction": "against", "relevance": 0.6, "locator": "paragraphs 5–7", "note": "Independent critic, on the 2020 results: 'The mistake made by many Democrats was to think that identity categories determine political preferences.'"} [persuasion](https://www.persuasion.community/p/demography-is-not-destiny)
      ]
    },
    {
      "id": "mig_claim_notdestiny",
      "topicId": "mig_topic_intent",
      "parentClaimId": "mig_claim_emerging",
      "stance": "opposes",
      "text": "Demographic change does not reliably translate into a durable partisan payoff, because group identity does not determine vote choice and minority and immigrant voters can shift between parties.", [persuasion](https://www.persuasion.community/p/demography-is-not-destiny)
      "claimant": {"name": "Francis Fukuyama", "kind": "person", "wikidata": null, "description": "Political scientist, Stanford Center on Democracy, Development and the Rule of Law; chairman of American Purpose's editorial board (per the essay byline).", [persuasion](https://www.persuasion.community/p/demography-is-not-destiny) "source": "src_mig_fukuyama20"},
      "madeAt": 2020,
      "steelman": "The 2020 down-ballot results and gains for Republicans among Hispanic and other minority voters show that identity categories are only one input into vote choice. [persuasion](https://www.persuasion.community/p/demography-is-not-destiny) Even the forecast's own authors concede that it depended on persuasion and coalition-building, not on population counts.",
      "falsifiableBy": "Sustained validated-voter evidence (e.g. Pew, Catalist) that rising minority shares of the electorate produce stable, cumulative Democratic margins across several cycles regardless of campaigns or issues.",
      "evidence": [
        {"sourceId": "src_mig_fukuyama20", "direction": "for", "relevance": 0.6, "locator": "paragraph 6", "note": "Claimant's own argument: Hispanics were 'more worried about the Democrats' lurch to the left on economic policy' than Republican immigration stances. [persuasion](https://www.persuasion.community/p/demography-is-not-destiny) Not independent."},
        {"sourceId": "src_mig_judis15", "direction": "for", "relevance": 0.6, "locator": "closing section", "note": "Co-author of the original forecast: 'the Democratic advantage of several years ago is gone.'"}, [carnegieendowment](https://carnegieendowment.org/2015/01/31/emerging-republican-advantage-pub-58932)
        {"sourceId": "src_mig_teixeira20", "direction": "against", "relevance": 0.5, "locator": "section 'The Real Nature of the Obama Coalition'", "note": "Teixeira maintains part of the thesis: 'Demographic changes really do favor Democrats—to an extent.'"} [latinopublicpolicy](https://www.latinopublicpolicy.org/2020/07/demography-is-not-destiny/)
      ]
    }
  ],
  "openQuestions": [
    "add evidence `src_mig_alba18` to `mig_claim_majmin`: against, 0.8, abstract, \"Without this classification, however, the emergence of a majority-minority society by 2060 is far from certain\" — Alba argues the projected crossover depends on counting most mixed minority-white people as minority.", [crossref](https://api.crossref.org/works/10.1177/2378023118796932)
    "add `mig_eo14160` to group `immigration_laws_west`",
    "add `mig_aea` to group `immigration_laws_west`",
    "add `mig_aarp` to group `immigration_laws_west`",
    "add `mig_casa` to group `immigration_laws_west`",
    "add `mig_rwanda_uksc` to group `immigration_laws_west`",
    "add `mig_rwanda_act` to group `immigration_laws_west`",
    "add `mig_whitepaper25` to group `immigration_laws_west`",
    "mig_barbara vote (NOT corrected): SCOTUSblog's case page for No. 25-365 says 'Affirmed, 6-3, in an opinion by John Roberts on Jun 30, 2026'. It adds that Kavanaugh J. wrote an opinion concurring in the judgment and dissenting in part, and that Thomas J. dissented, joined by Gorsuch J. Marty Lederman (Just Security, 24 Jul 2026) says Thomas, Alito, Gorsuch and Kavanaugh JJ. did not join the majority opinion, and that Kavanaugh 'concurred in the judgment on statutory grounds'. So the vote was 6–3 on the judgment and 5–4 on the constitutional question. Both quotes come from search excerpts, because the fetched pages were cut off before the text. Verify against slip opinion No. 25-365 on supremecourt.gov before changing any field.",
    "mig_border_2025 (NOT corrected): CBP's national media release of 7 Oct 2025, 'Lowest fiscal year for Border Patrol apprehensions since 1970', says 'FY 2025 total of 237,565 Southwest Border apprehensions marks a 55-year low' and calls these 'preliminary enforcement numbers'. The House Homeland Security Committee (13 Nov 2025) gives 237,538, which fits a revision from preliminary to final data. The cbp.gov and dhs.gov fetches were blocked by bot detection, so these are from search excerpts. Pew's 237,538 counts encounters (apprehensions plus Title 42 expulsions from March 2020). [pewresearch](https://www.pewresearch.org/short-reads/2026/02/02/migrant-encounters-at-the-us-mexico-border-are-at-their-lowest-level-in-more-than-50-years/) Open the CBP release before adding sources or a dateNote.",
    "Helper leads (not opened by me; verify before citing): US Census Bureau press release CB18-41 (2017 National Population Projections), https://www.census.gov/newsroom/press-releases/2018/cb18-41-population-projections.html, names no crossover year. Report P25-1144 (Vespa, Medina and Armstrong, issued Mar 2018, revised Feb 2020), https://www.census.gov/content/dam/Census/library/publications/2020/demo/p25-1144.pdf, p. 7: non-Hispanic Whites 'Beginning in 2045… no longer projected to make up the majority'. Press release CB23-189 (9 Nov 2023), https://www.census.gov/newsroom/press-releases/2023/population-projections.html: non-Hispanic White alone 58.9% in 2022, projected 44.9% (middle series), 42.7% (high immigration), 46.6% (low immigration) and 50.7% (zero immigration) in 2060. No crossover year is named, and the release says the 2023 series supersedes the 2017 series. [census](https://census.gov/newsroom/press-releases/2018/cb18-41-population-projections.html) [census](https://www.census.gov/newsroom/press-releases/2023/population-projections.html) [census](https://census.gov/content/dam/Census/library/publications/2020/demo/p25-1144.pdf) If confirmed, these are 'against' evidence on framing for mig_claim_majmin.",
    "Helper leads on Neather (not opened): Jack Straw (then Justice Secretary) denial, Daily Telegraph, 27 Oct 2009, headline 'Jack Straw denies secret plot on mass immigration', quote 'talk of secret plots to encourage mass immigration are just untrue'. Seen only via a repost on immigrationwatchcanada.org (an advocacy site); original telegraph.co.uk URL not found. [immigrationwatchcanada](https://immigrationwatchcanada.org/2009/10/27/jack-straw-denies-secret-plot-on-mass-immigration/) Guardian, Alan Travis, 26 Oct 2009, 'Former Labour adviser denies immigration plot to undermine right', http://www.theguardian.com/uk/2009/oct/26/labour-immigration-plot-andrew-neather (not opened). [thestudentroom](https://www.thestudentroom.co.uk/showthread.php?t=2066284&page=2) [leftfutures](https://www.leftfutures.org/2014/01/break-with-this-tory-rhetoric-on-immigration/) Neather's follow-up Evening Standard column 'How I became the story and why the Right is wrong' (26 Oct 2009) says 'There was no plot' but also refers to a 'subsidiary political purpose'. [montanapetroleum](http://atop.montanapetroleum.org/cara-https-en.wikipedia.org/wiki/Tony_Blair) [blogspot](https://5cc.blogspot.com/2009/10/red-herrings-and-multicultural-plots.html) No Phil Woolas denial was found for Oct 2009; his denials found date from Feb 2010. [watchoutnews](https://www.watchoutnews.com/post/2019/02/10/the-uk-paying-the-price-for-two-decades-of-deception-tony-blair-threw-open-doors-to-mas) [blogspot](https://ukpoliticstoday.blogspot.com/2010/02/labours-secret-plan-to-lure-migrants.html) Hansard for 26 Oct 2009 (Chris Grayling's question) is unchecked.",
    "Wikidata (unverified; wikidata.org would not load): EO 14160 appears as Q131841601 in a search result. [wikidata](https://www.wikidata.org/wiki/Q131841601) Part 1's mig_eo14159 candidate Q131983596 is unverified. No Q-ids for mig_rwanda, mig_barbara, mig_italb, mig_alace, mig_se_templaw, mig_dk_l226 or this part's events were checked.",
    "Source counts on mig_topic_intent in this part: 'for' the forecast claim mig_claim_emerging, 2 evidence sources (src_mig_teixeira20, src_mig_judis15), both from the claimants, so 0 independent. 'Against', 3 sources on mig_claim_emerging (src_mig_judis15, src_mig_teixeira20, src_mig_fukuyama20), of which 1 is independent (Fukuyama). Plus 1 independent peer-reviewed source sent against mig_claim_majmin (src_mig_alba18). mig_claim_notdestiny: 2 for (1 claimant's own, 1 Judis) and 1 against. Overall, 2 of the 4 distinct sources in this part on this topic are independent of Judis and Teixeira.",
    "manual check needed: Simon & Schuster excerpt of The Emerging Democratic Majority (URL rejected by the fetch tool); a page or chapter quote is still needed, and ISBNs 9780743226912 / 9780743254786 are unverified by me (the Teixeira mirror links Amazon ISBN-10 0743254783).",
    "manual check needed: original Teixeira essay on persuasion.community. The URL /p/demography-is-not-destiny now serves Fukuyama's essay of 23 Nov 2020; find the original Jul 2020 URL or a Wayback copy.",
    "manual check needed: Judis & Teixeira, 'The Receding Democratic Majority' (American Compass); Where Have All the Democrats Gone? (Henry Holt, 2023), ISBN and passage; Alba, The Great Demographic Illusion (Princeton UP 2020), ISBN; NPR, 30 Mar 2020.",
    "manual check needed: Neather, Evening Standard, 23 Oct 2009, and the 26 Oct 2009 follow-up (standard.co.uk or Wayback copies of the thisislondon.co.uk URLs; the search tool returned neither).",
    "manual check needed: ADL / SPLC pages on the 'Great Replacement' as a conspiracy theory (as claimants, with funding); Catalist 2024 'What Happened' validated-voter analysis.",
    "manual check needed: EU–Turkey Statement, Council press release 144/16 (consilium.europa.eu blocked by bot detection); EUR-Lex orders T-192/16, T-193/16 and T-257/16 (robots.txt unreadable); UNHCR Mediterranean data portal for arrivals before and after 20 Mar 2016; evidence for the link mig_merkel → mig_euturkey.",
    "manual check needed: ECHR press release on the interim measure of 14 Jun 2022; UK–Rwanda treaty of 5 Dec 2023 (GOV.UK); Starmer cancellation of 6 Jul 2024 (AP/CBC text with the quote 'The Rwanda scheme was dead and buried before it started' seen only in snippets; cbc.ca blocked); [cbc](https://www.cbc.ca/news/world/uk-starmer-deportation-plan-rwanda-1.7256314) a primary source for Rishi Sunak's defence (GOV.UK or Hansard); Law Society or Refugee Council statements welcoming the repeal. Suella Braverman's criticism of the cancellation (AP, 6 Jul 2024) was seen only in snippets.", [washingtontimes](https://www.washingtontimes.com/news/2024/jul/6/new-uk-prime-minister-starmer-says-controversial-r/)
    "manual check needed: implementation of the white paper as of 2 Dec 2026, from GOV.UK Statements of Changes (skilled worker threshold from 22 Jul 2025; care visa closure; earned-settlement consultation and outcome). The 12 May 2025 publication date is given in the Home Office's GOV.UK statistics release 'Monthly entry clearance visa applications, December 2025' (8 Jan 2026) and in the Autumn 2025 Immigration Rules impact assessment (HC 1333), both seen only as search excerpts.",
    "manual check needed: Proclamation 10886 (national emergency at the southern border, 20 Jan 2025); Trump v. J.G.G. (7 Apr 2025), which is cited in A.A.R.P. as 604 U.S. ___ (2025) (per curiam) [supremecourt](https://www.supremecourt.gov/opinions/24pdf/24a1007_g2bh.pdf) but whose slip opinion was not opened; Trump v. Barbara slip opinion No. 25-365.",
    "manual check needed: ICE removals for FY2025 in the DHS FY2027 ICE Congressional Justification (https://www.dhs.gov/sites/default/files/2026-04/26_0403_ocfo_fy27-budget-immigration-and-customs-enforcement.pdf; returned by search but not opened); TRAC's disputes of the counting and TRAC's funding; CBP FY2026 Southwest border totals.",
    "manual check needed: Sweden (internal border controls from 12 Nov 2015, carrier ID checks from 4 Jan 2016, prop. 2020/21:191 replacing Lag 2016:752 from 20 Jul 2021); Denmark–Rwanda memorandum (Apr 2022) and the 2023 shift to an EU-level approach; Australia's Operation Sovereign Borders (18 Sep 2013), with APH boat arrival statistics, OSB monthly updates, ABC Fact Check of 10 Dec 2013, ANAO or Senate Estimates costs, and statements by the government, the Kaldor Centre and the Refugee Council of Australia; Italy–Albania (decree of 28 Mar 2025, first transfer 11 Apr 2025, status from 12 Jun 2026 under the EU Pact, ActionAid / Tavolo Asilo report of Feb 2026). None were researched in this part.",
    "Left for Run I part 3: data checks and broken links (as planned), plus every 'manual check needed' item above. That means the remaining A1–A5 items, all of the EU–Turkey, Sweden, Denmark, Australia and Italy–Albania events, Rwanda milestones 14 Jun 2022, 5 Dec 2023 and 6 Jul 2024 with their attributed arguments, the US items Proclamation 10886, J.G.G. and the Barbara vote check, ICE, TRAC and CBP figures (including any mig_border_2025 correction), white-paper implementation status, and all wikidata Q-ids."
  ]
}
```