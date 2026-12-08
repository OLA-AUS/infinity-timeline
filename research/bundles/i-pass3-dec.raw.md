# Infinity Timeline, Bundle 12 "western-immigration": Run I third-pass delta

The main result of this pass: France's statistics office SSMSI, in its final 2024 crime report, puts foreign nationals at 13% of people "mis en cause" (identified by police as suspects, not convicted) for recorded sexual violence in 2024, the same share as in 2016. Foreign nationals make up 8% of residents. [insee](https://www.bnsp.insee.fr/ark:/12148/bc6p09qht8r/f1.pdf) The Interior Ministry, citing SSMSI, gives 18% for homicide suspects. [assemblee-nationale](https://questions.assemblee-nationale.fr/q17/17-9474QE.htm) [assemblee-nationale](https://questions.assemblee-nationale.fr/q17/17-9474QE.htm) Both shares count citizenship, not country of birth.

## TL;DR
- France: the 13% (sexual violence) and 18% (homicide) shares are correct. Both count foreign citizenship among police-identified suspects. SSMSI itself warns that these breakdowns allow only basic analysis. [insee](https://www.bnsp.insee.fr/ark:/12148/bc6p09qht8r/f1.pdf) The ministry calls departmental breakdowns "raw and hard to interpret". [assemblee-nationale](https://questions.assemblee-nationale.fr/q17/17-9474QE.htm)
- Windrush and Bracero: the compensation scheme launched on 3 Apr 2019, [blog](https://homeofficemedia.blog.gov.uk/2024/01/04/windrush-schemes-factsheet-november-2023) and the Lessons Learned Review was laid before Parliament on 19 Mar 2020. [gov.uk](https://www.gov.uk/government/publications/windrush-lessons-learned-review) The latest payment total from an opened Home Office page is GBP 75.23m across 2,076 claims to end-November 2023. [blog](https://homeofficemedia.blog.gov.uk/2024/01/04/windrush-schemes-factsheet-november-2023) The Bracero figure is 4.6 million contracts, which is roughly 2 million individual workers.
- Replacement claim: Carlson's 8 Apr 2021 broadcast is quoted from Deadline. The ADL and Lachlan Murdoch took opposite positions on it, and each is entered as an attributed claim. [Deadline](https://deadline.com/2021/04/tucker-carlson-lachlan-murdoch-fox-news-anti-defamation-league-1234732832/) Funding was documented from the organisations' own pages for Pew, CIS and Migration Watch. [cis](https://cis.org/Center-For-Immigration-Studies-Background) [pewresearch](https://www.pewresearch.org/about/our-funding/) [migrationwatchuk](https://www.migrationwatchuk.org/about/) Cato and AEI are listed as NOT OPENED because only a helper read their pages. [truv](https://truv.com/verifications/cato-institute-employment-verification) [en-academic](https://en-academic.com/dic.nsf/enwiki/104262)

## Notes on this delta
- What was opened: the SSMSI bilan was read through the BnF/Insee legal-deposit copy, because interieur.gouv.fr blocked automated access. The Commons Library briefings CBP-10852 and CBP-10910 blocked access. Their figures (GBP 127m, 11,759 claims) appear only in openQuestions, as NOT OPENED. [parliament](https://commonslibrary.parliament.uk/research-briefings/cbp-10852/)
- The links from the 1901 Act to mig_holt and mig_whitlam use type response_to, not led_to. The National Museum of Australia ties the 1901 Act to the policy that the 1966 and 1973 measures dismantled. [nma](https://www.nma.gov.au/defining-moments/resources/end-of-white-australia-policy) That supports a connection, not causation.
- The SSMSI figure is used as cross-national context only on the Swedish Brå claim. It is a correlation within recorded-crime data and says nothing about causation.
- Enricher items (AP-NORC 32%, the NYT count of 1,150 episodes, Cato revenue split) were read only by the enricher, from search snippets or pages the lead did not open. Under the opened-only rule they go in openQuestions as NOT OPENED, not into the JSON body.

```json
{
  "bundle": "western-immigration",
  "researchedAt": "2026-12-08",
  "scope": "delta Run I third pass: France SSMSI 2024 suspects-by-nationality figures, Windrush compensation and Lessons Learned Review events, Bracero contracts-vs-people correction, Carlson 8 Apr 2021 broadcast with ADL and Fox replies as attributed claims, Murray ISBN correction, funders for Pew, CIS and Migration Watch, and the Australia 1901 Act cross-link.",
  "sources": [
    {
      "id": "src_mig_i3_ssmsi_bilan24",
      "title": "Insecurite et delinquance en 2024 : bilan statistique",
      "type": "primary_document",
      "authors": ["Christine Gonzalez-Demichel", "Mickael Portela"],
      "publisher": "Service statistique ministeriel de la securite interieure (SSMSI), Ministere de l'Interieur",
      "publishedAt": 2025,
      "url": "https://www.bnsp.insee.fr/ark:/12148/bc6p09qht8r/f1.pdf",
      "isbn": null,
      "doi": null,
      "funders": ["French Ministry of the Interior (official statistics service)"],
      "notes": "Opened. The full PDF body rendered, from the foreword to the explanatory chapters. Foreword (p.3) warns that age, sex and nationality data 'restent trop limites', so analyses are only basic. Synthese p.18 gives the foreigner shares among mis en cause: 13% for sexual violence in 2024 (as in 2016), 16% for intrafamily physical violence, 15% for physical violence outside the family, 39% for thefts from vehicles and 37% for burglaries, against 8% of residents. [crsi-france](https://www.crsi-france.fr/insecurite-et-delinquance-en-2024-bilan-statistique-ssmsi/) [assemblee-nationale](https://questions.assemblee-nationale.fr/q17/17-9474QE.htm) P.21 defines mis en cause and elucidation 'sans presager des suites judiciaires'. [insee](https://www.bnsp.insee.fr/ark:/12148/bc6p09qht8r/f1.pdf) This is a BnF/Insee legal-deposit copy of the interieur.gouv.fr PDF."
    },
    {
      "id": "src_mig_i3_an9474",
      "title": "Question ecrite n. 9474 : Part d'etrangers parmi les auteurs de crimes et delits (reponse du Ministere de l'Interieur)",
      "type": "primary_document",
      "authors": ["Helene Laporte", "Ministere de l'Interieur"],
      "publisher": "Assemblee nationale",
      "publishedAt": 2025,
      "url": "https://questions.assemblee-nationale.fr/q17/17-9474QE.htm",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Opened. The page body shows a written question by RN deputy Helene Laporte (JO 2 Sep 2025) and the Interior Ministry's answer (JO 2 Dec 2025). [deputesenchiffres](https://deputesenchiffres.fr/question/QANR5L17QE9474/) The answer cites SSMSI for 2024: foreigners were 18% of mis en cause for homicide, 13% for sexual violence, 20% for assault on persons aged 15 or over, 22% for armed robbery, 30% for violent robbery without a weapon and 38% for residential burglary. [assemblee-nationale](https://questions.assemblee-nationale.fr/q17/17-9474QE.htm) [deputesenchiffres](https://deputesenchiffres.fr/question/QANR5L17QE9474/) It calls departmental raw data 'difficilement interpretables'. [assemblee-nationale](https://questions.assemblee-nationale.fr/q17/17-9474QE.htm) The question's own figures and its 'correlation' wording are the deputy's, not the ministry's."
    },
    {
      "id": "src_mig_i3_bha",
      "title": "About - Bracero History Archive",
      "type": "reference_work",
      "authors": ["Sharon Leon", "Tom Scheinfeldt", "Matt Garcia", "Peter Liebhold", "Steve Velasquez"],
      "publisher": "Roy Rosenzweig Center for History and New Media, George Mason University; Smithsonian National Museum of American History; Brown University; UTEP Institute of Oral History",
      "publishedAt": null,
      "url": "https://braceroarchive.org/about/",
      "isbn": null,
      "doi": null,
      "funders": ["National Endowment for the Humanities"],
      "notes": "Opened. The page body states that 4.6 million contracts were signed from 1942 to 1964, with many individuals returning several times on different contracts. It says the intergovernmental agreement was concluded on 4 Aug 1942 and that Public Law 78 formalised the programme in 1951. It also notes that farm wages fell sharply relative to manufacturing wages between the 1940s and mid-1950s." [braceroarchive](https://braceroarchive.org/about/)
    },
    {
      "id": "src_mig_i3_si2009",
      "title": "National Museum of American History Explores Bracero Story in New Exhibition (news release SI-386-2009)",
      "type": "primary_document",
      "authors": ["Smithsonian National Museum of American History"],
      "publisher": "Smithsonian Institution",
      "publishedAt": 2009,
      "url": "https://dashboard.si.edu/es/newsdesk/releases/national-museum-american-history-explores-bracero-story-new-exhibition",
      "isbn": null,
      "doi": null,
      "funders": ["Smithsonian Latino Center"],
      "notes": "Opened. The release of 4 Sep 2009 states that 4.6 million short-term labor contracts were issued between 1942 and 1964, bringing approximately 2 million individual Mexican workers into the United States." [si](https://dashboard.si.edu/es/newsdesk/releases/national-museum-american-history-explores-bracero-story-new-exhibition)
    },
    {
      "id": "src_mig_i3_wllr",
      "title": "Windrush Lessons Learned Review by Wendy Williams",
      "type": "primary_document",
      "authors": ["Wendy Williams"],
      "publisher": "Home Office (GOV.UK)",
      "publishedAt": 2020,
      "url": "https://www.gov.uk/government/publications/windrush-lessons-learned-review",
      "isbn": "9781528617796",
      "doi": null,
      "funders": [],
      "notes": "Opened. The page body states that the review was laid before Parliament on 19 March 2020 as a Return to an Address, reference HC 93, ISBN 978-1-5286-1779-6, 276 pages. The page history shows the review page was first published on 19 July 2018 and that a call for evidence was added on 20 August 2018." [gov.uk](https://www.gov.uk/government/publications/windrush-lessons-learned-review)
    },
    {
      "id": "src_mig_i3_howcs23",
      "title": "Windrush Schemes Factsheet - November 2023",
      "type": "primary_document",
      "authors": ["Home Office news team"],
      "publisher": "Home Office in the media (GOV.UK blog)",
      "publishedAt": 2024,
      "url": "https://homeofficemedia.blog.gov.uk/2024/01/04/windrush-schemes-factsheet-november-2023",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Opened. The page body states that the Windrush Compensation Scheme was launched on 3 April 2019. [blog](https://homeofficemedia.blog.gov.uk/2023/10/26/windrush-schemes-factsheet-september-2023) It says GBP 75.23 million had been paid across 2,076 claims to the end of November 2023, that over 78% of claims had a final decision, and that 3,366 claimants were offered zero entitlement. The Home Office notes the data come from a live operational system that is subject to change." [blog](https://homeofficemedia.blog.gov.uk/2024/01/04/windrush-schemes-factsheet-november-2023)
    },
    {
      "id": "src_mig_i3_deadline",
      "title": "Lachlan Murdoch Rejects Calls To Oust Tucker Carlson; Fox Host Repeats Remarks That ADL Calls White Replacement Theory - Update",
      "type": "journalism",
      "authors": ["Ted Johnson"],
      "publisher": "Deadline",
      "publishedAt": 2021,
      "url": "https://deadline.com/2021/04/tucker-carlson-lachlan-murdoch-fox-news-anti-defamation-league-1234732832/",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Opened. The article body quotes Carlson's Thursday segment with Mark Steyn at length, including 'replace the current electorate' and 'This is a voting-rights question'. It also quotes Lachlan Murdoch's Sunday letter, 'decried and rejected replacement theory', and Jonathan Greenblatt's replies, including 'straw man'. It reports that CNN first reported the ADL letters." [Deadline](https://deadline.com/2021/04/tucker-carlson-lachlan-murdoch-fox-news-anti-defamation-league-1234732832/)
    },
    {
      "id": "src_mig_i3_nbc",
      "title": "Fox News host Tucker Carlson faces fresh scrutiny after Buffalo mass shooting",
      "type": "journalism",
      "authors": ["NBC News staff"],
      "publisher": "NBC News",
      "publishedAt": 2022,
      "url": "https://www.nbcnews.com/news/us-news/fox-news-tucker-carlson-fresh-scrutiny-buffalo-mass-shooting-rcna29084",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Opened. The article body re-quotes Carlson's April 2021 'replace the current electorate' remark. It cites an SPLC spokesman and Media Matters, and reports a New York Times analysis that counted the idea in more than 400 episodes. It reports an AP-NORC poll finding that about 1 in 3 US adults believe in an effort to replace native-born Americans for electoral gain. It says Fox directed NBC to Carlson's on-air disavowals of violence." [NBC News](https://www.nbcnews.com/news/us-news/fox-news-tucker-carlson-fresh-scrutiny-buffalo-mass-shooting-rcna29084)
    },
    {
      "id": "src_mig_i3_nma",
      "title": "Ending the White Australia policy (Defining Moments: 1966)",
      "type": "reference_work",
      "authors": ["National Museum of Australia"],
      "publisher": "National Museum of Australia",
      "publishedAt": 2025,
      "url": "https://www.nma.gov.au/defining-moments/resources/end-of-white-australia-policy",
      "isbn": null,
      "doi": null,
      "funders": ["Australian Government (national museum)"],
      "notes": "Opened. The page body states that the Immigration Restriction Act 1901 was 'known as the White Australia policy'. It calls the Holt government's 1966 measures the 'first major steps towards ending' that policy, and says the Whitlam Labor government 'definitively renounced' it in 1973. It notes that the 1958 Migration Act abolished the dictation test. Page updated 6 March 2025." [nma](https://www.nma.gov.au/defining-moments/resources/end-of-white-australia-policy)
    },
    {
      "id": "src_mig_i3_abebooks",
      "title": "The Strange Death of Europe: Immigration, Identity, Islam (catalogue record, ISBN 9781472942241)",
      "type": "reference_work",
      "authors": ["AbeBooks"],
      "publisher": "AbeBooks",
      "publishedAt": null,
      "url": "https://www.abebooks.com/9781472942241/Strange-Death-Europe-Immigration-Identity-1472942248/plp",
      "isbn": "9781472942241",
      "doi": null,
      "funders": [],
      "notes": "Opened. The catalogue page body lists the hardcover first edition as ISBN-13 9781472942241, ISBN-10 1472942248, Bloomsbury Continuum, 2017. [abebooks](https://www.abebooks.com/9781472942241/Strange-Death-Europe-Immigration-Identity-1472942248/plp) It lists two other editions: a 2018 Bloomsbury Continuum softcover, ISBN 9781472958006, and a 2018 Bloomsbury softcover, ISBN 9781472958051. [abebooks](https://www.abebooks.com/9781472942241/Strange-Death-Europe-Immigration-Identity-1472942248/plp) This is a bookseller catalogue, not the publisher's page."
    },
    {
      "id": "src_mig_i3_pewfund",
      "title": "Our Funding",
      "type": "primary_document",
      "authors": ["Pew Research Center"],
      "publisher": "Pew Research Center",
      "publishedAt": null,
      "url": "https://www.pewresearch.org/about/our-funding/",
      "isbn": null,
      "doi": null,
      "funders": ["The Pew Charitable Trusts"],
      "notes": "Opened. The page body states that most funding comes from The Pew Charitable Trusts, with support from other philanthropists and institutions. It says the Center is 'not funded by any government entity or political party' and does not take policy positions. Its IRS Form 990 is linked." [pewresearch](https://www.pewresearch.org/about/our-funding/)
    },
    {
      "id": "src_mig_i3_cisabout",
      "title": "About the Center for Immigration Studies",
      "type": "primary_document",
      "authors": ["Center for Immigration Studies"],
      "publisher": "Center for Immigration Studies",
      "publishedAt": null,
      "url": "https://cis.org/Center-For-Immigration-Studies-Background",
      "isbn": null,
      "doi": null,
      "funders": ["private foundations (unnamed)", "U.S. Census Bureau", "U.S. Justice Department", "individual donors"],
      "notes": "Opened. The page body says CIS was founded in 1985 by Otis Graham Jr., describes a 'pro-immigrant, low-immigration vision', and says it is funded by 'dozens of private foundations', the U.S. Census Bureau and Justice Department, and individual donors. The page names no foundations." [cis](https://cis.org/Center-For-Immigration-Studies-Background)
    },
    {
      "id": "src_mig_i3_mwabout",
      "title": "About | Migration Watch UK",
      "type": "primary_document",
      "authors": ["Migration Watch UK"],
      "publisher": "Migration Watch UK",
      "publishedAt": 2026,
      "url": "https://www.migrationwatchuk.org/about/",
      "isbn": null,
      "doi": null,
      "funders": ["private donors (unnamed)"],
      "notes": "Opened. The page body states that Migration Watch UK was founded in 2001 by Lord Green of Deddington and Professor David Coleman, that it is chaired by Alp Mehmet, and that it receives 'no government funding'. It names no individual donors." [migrationwatchuk](https://www.migrationwatchuk.org/about/)
    }
  ],
  "events": [
    {
      "id": "mig_i3_ssmsi24",
      "title": "SSMSI final 2024 crime bilan reports foreign nationals' share of police suspects",
      "summary": "SSMSI's definitive 2024 bilan reports that foreign nationals were 13% of people identified by police as suspects (mis en cause) for recorded sexual violence in 2024, as in 2016, against 8% of residents. [insee](https://www.bnsp.insee.fr/ark:/12148/bc6p09qht8r/f1.pdf) The Interior Ministry, citing SSMSI, put the foreign share at 18% of homicide suspects in 2024.", [assemblee-nationale](https://questions.assemblee-nationale.fr/q17/17-9474QE.htm) [assemblee-nationale](https://questions.assemblee-nationale.fr/q17/17-9474QE.htm)
      "field": "politics",
      "kind": "milestone",
      "date": {"earliest": "2025-07-01", "latest": "2025-07-31", "precision": "month"},
      "end": null,
      "dateNote": "The bilan says its companion Atlas was published on 10 July 2025, and the Assemblee nationale question dates the bilan to July 2025. [insee](https://www.bnsp.insee.fr/ark:/12148/bc6p09qht8r/f1.pdf) [assemblee-nationale](https://questions.assemblee-nationale.fr/q17/17-9474QE.htm) [assemblee-nationale](https://questions.assemblee-nationale.fr/q17/17-9474QE.htm) The figures count foreign citizenship (not country of birth) among police-identified suspects in cleared offences, without prejudging court outcomes. SSMSI warns that nationality data are too limited for more than basic analysis.", [insee](https://www.bnsp.insee.fr/ark:/12148/bc6p09qht8r/f1.pdf)
      "place": "France",
      "wikidata": null,
      "sources": ["src_mig_i3_ssmsi_bilan24", "src_mig_i3_an9474"],
      "tags": ["France", "crime statistics", "nationality", "suspects", "SSMSI", "official data"]
    },
    {
      "id": "mig_i3_wcs",
      "title": "Windrush Compensation Scheme launched",
      "summary": "The Home Office launched the Windrush Compensation Scheme on 3 April 2019 for people who suffered losses because they could not show a right to live in the UK. [blog](https://homeofficemedia.blog.gov.uk/2023/10/26/windrush-schemes-factsheet-september-2023) [parliament](https://commonslibrary.parliament.uk/research-briefings/cbp-10852/) By the end of November 2023 it had paid GBP 75.23 million across 2,076 claims.", [blog](https://homeofficemedia.blog.gov.uk/2024/01/04/windrush-schemes-factsheet-november-2023)
      "field": "politics",
      "kind": "other",
      "date": {"earliest": "2019-04-03", "latest": "2019-04-03", "precision": "day"},
      "end": null,
      "dateNote": "The launch date is from the Home Office factsheet. The scheme has no end date: the Home Office says it will stay open 'as long as they are needed'. [blog](https://homeofficemedia.blog.gov.uk/2024/01/04/windrush-schemes-factsheet-november-2023) [blog](https://homeofficemedia.blog.gov.uk/2023/10/26/windrush-schemes-factsheet-september-2023) The latest total from an opened page is to end-November 2023; later Home Office totals are listed in openQuestions as NOT OPENED.",
      "place": "United Kingdom",
      "wikidata": null,
      "sources": ["src_mig_i3_howcs23"],
      "tags": ["Windrush", "compensation", "Home Office", "UK"]
    },
    {
      "id": "mig_i3_wllr",
      "title": "Windrush Lessons Learned Review (Wendy Williams) laid before Parliament",
      "summary": "Wendy Williams' Windrush Lessons Learned Review was laid before Parliament on 19 March 2020 as a Return to an Address (HC 93). The Home Office had opened the review's page and call for evidence in 2018.", [gov.uk](https://www.gov.uk/government/publications/windrush-lessons-learned-review)
      "field": "politics",
      "kind": "milestone",
      "date": {"earliest": "2020-03-19", "latest": "2020-03-19", "precision": "day"},
      "end": null,
      "dateNote": "The 19 March 2020 date comes from the GOV.UK publication page. The review page was first published on 19 July 2018.", [gov.uk](https://www.gov.uk/government/publications/windrush-lessons-learned-review)
      "place": "London, United Kingdom",
      "wikidata": null,
      "sources": ["src_mig_i3_wllr"],
      "tags": ["Windrush", "Home Office", "review", "UK"]
    },
    {
      "id": "mig_i3_carlson_adl",
      "title": "Carlson's replacement segment and the ADL-Fox exchange",
      "summary": "On Fox News on 8 April 2021, Tucker Carlson said the Democratic Party was trying to replace the current electorate with 'more obedient voters from the Third World', calling it a voting-rights question. The ADL's Jonathan Greenblatt demanded his removal; Fox Corporation CEO Lachlan Murdoch replied that Carlson had 'decried and rejected replacement theory', and Greenblatt answered on 12 April.", [Deadline](https://deadline.com/2021/04/tucker-carlson-lachlan-murdoch-fox-news-anti-defamation-league-1234732832/)
      "field": "culture",
      "kind": "conflict",
      "date": {"earliest": "2021-04-08", "latest": "2021-04-08", "precision": "day"},
      "end": {"earliest": "2021-04-12", "latest": "2021-04-12", "precision": "day"},
      "dateNote": "The segment date (8 April) is from Murdoch's letter as quoted by Deadline. Greenblatt wrote to Fox News CEO Suzanne Scott the next day, Murdoch's letter is dated Sunday 11 April, and Greenblatt replied on Monday 12 April, when Carlson repeated the remarks on air. The label 'white replacement theory' is the ADL's, as reported by Deadline.", [yahoo](https://money.yahoo.com/lachlan-murdoch-rejects-call-oust-215027315.html) [Deadline](https://deadline.com/2021/04/tucker-carlson-lachlan-murdoch-fox-news-anti-defamation-league-1234732832/)
      "place": "New York, United States",
      "wikidata": null,
      "sources": ["src_mig_i3_deadline", "src_mig_i3_nbc"],
      "tags": ["Great Replacement (label attributed to ADL)", "Fox News", "ADL", "media"]
    },
    {
      "id": "mig_brac",
      "end": {"earliest": "1964-01-01", "latest": "1964-12-31", "precision": "year"},
      "dateNote": "The Bracero History Archive dates the agreement to 4 Aug 1942. [braceroarchive](https://braceroarchive.org/about/) The programme figure is 4.6 million contracts, not people: the Archive says many individuals returned several times on different contracts, and the Smithsonian put individual workers at approximately 2 million. [braceroarchive](https://braceroarchive.org/about/) [si](https://dashboard.si.edu/es/newsdesk/releases/national-museum-american-history-explores-bracero-story-new-exhibition) A 4.5 million figure was not found in any opened source. Opened sources give the end only as 1964; the end date of 31 Dec 1964 is unverified here."
    }
  ],
  "links": [
    {
      "from": "mig_wind",
      "to": "mig_i3_wcs",
      "type": "response_to",
      "note": "The Home Office presents the compensation scheme as putting right injustices faced by some people from the Windrush generation. Eligibility covers Commonwealth arrivals before 1973.", [blog](https://homeofficemedia.blog.gov.uk/2024/01/04/windrush-schemes-factsheet-november-2023) [blog](https://homeofficemedia.blog.gov.uk/2023/10/26/windrush-schemes-factsheet-september-2023)
      "sources": ["src_mig_i3_howcs23"]
    },
    {
      "from": "au_immigration_restriction_act_1901",
      "to": "mig_holt",
      "type": "response_to",
      "note": "The NMA says the 1901 Act was known as the White Australia policy and calls the Holt government's 1966 measures the first major steps towards ending it. [nma](https://www.nma.gov.au/defining-moments/resources/end-of-white-australia-policy) This is a dismantling response, not causation.",
      "sources": ["src_mig_i3_nma"]
    },
    {
      "from": "au_immigration_restriction_act_1901",
      "to": "mig_whitlam",
      "type": "response_to",
      "note": "The NMA says the Whitlam Labor government definitively renounced the White Australia policy, which originated in the 1901 Act, in 1973.", [nma](https://www.nma.gov.au/defining-moments/resources/end-of-white-australia-policy)
      "sources": ["src_mig_i3_nma"]
    }
  ],
  "groups": [],
  "topics": [],
  "claims": [
    {
      "id": "mig_i3_claim_adl",
      "topicId": "mig_topic_intent",
      "parentClaimId": "mig_claim_plot",
      "stance": "opposes",
      "text": "Carlson's 8 April 2021 remarks endorse a white supremacist trope (the 'great replacement theory'), and calling them a voting-rights question is a straw man.", [Deadline](https://deadline.com/2021/04/tucker-carlson-lachlan-murdoch-fox-news-anti-defamation-league-1234732832/)
      "claimant": {
        "name": "Anti-Defamation League (Jonathan Greenblatt, CEO)",
        "kind": "organization",
        "wikidata": null,
        "description": "US Jewish civil-rights organisation that tracks antisemitism and extremism. Its stake is advocacy against antisemitism; its funding was not researched in this pass.",
        "source": "src_mig_i3_deadline"
      },
      "madeAt": 2021,
      "steelman": "Greenblatt argues that Carlson first dismissed the theory and then endorsed it in the next breath, using the voting-rights framing as cover. [Deadline](https://deadline.com/2021/04/tucker-carlson-lachlan-murdoch-fox-news-anti-defamation-league-1234732832/) On this view, the core claim that elites are deliberately importing a new electorate is the same as in the replacement theory, whatever label is used.",
      "falsifiableBy": "A full transcript showing Carlson made no claim of deliberate intent to replace current voters. Alternatively, evidence that the intent claim is supported by documented party strategy rather than inferred from demographic change.",
      "evidence": [
        {
          "sourceId": "src_mig_i3_deadline",
          "direction": "for",
          "relevance": 0.8,
          "locator": "Segment quotation, paragraph beginning 'In the segment'",
          "note": "Carlson: the Democratic Party is trying to replace the current electorate with 'more obedient voters from the Third World'. He adds, 'That's true.'" [Deadline](https://deadline.com/2021/04/tucker-carlson-lachlan-murdoch-fox-news-anti-defamation-league-1234732832/)
        },
        {
          "sourceId": "src_mig_i3_deadline",
          "direction": "against",
          "relevance": 0.5,
          "locator": "Segment quotation, paragraph beginning 'Carlson added'",
          "note": "Carlson: 'the white replacement theory? No, no, no. This is a voting-rights question.' [Deadline](https://deadline.com/2021/04/tucker-carlson-lachlan-murdoch-fox-news-anti-defamation-league-1234732832/) Fox relies on this line."
        }
      ]
    },
    {
      "id": "mig_i3_claim_murdoch",
      "topicId": "mig_topic_intent",
      "parentClaimId": "mig_claim_plot",
      "stance": "refines",
      "text": "Carlson's 8 April 2021 segment did not advance replacement theory; he 'decried and rejected' it and framed demographic change as a voting-rights issue.", [Deadline](https://deadline.com/2021/04/tucker-carlson-lachlan-murdoch-fox-news-anti-defamation-league-1234732832/)
      "claimant": {
        "name": "Lachlan Murdoch",
        "kind": "person",
        "wikidata": null,
        "description": "Executive Chairman and CEO of Fox Corporation, which employed Carlson and aired the segment. He has a direct corporate stake in the outcome.",
        "source": "src_mig_i3_deadline"
      },
      "madeAt": 2021,
      "steelman": "Murdoch argues that Carlson explicitly rejected the racial framing and argued about vote dilution from immigration. Vote dilution is a claim about political arithmetic, not about race or a conspiracy.",
      "falsifiableBy": "The same broadcast containing Carlson's assertion that the replacement is deliberate and 'true'. Murdoch's own reading does not account for that assertion.",
      "evidence": [
        {
          "sourceId": "src_mig_i3_deadline",
          "direction": "for",
          "relevance": 0.5,
          "locator": "Murdoch letter quotation, paragraph beginning 'A full review'",
          "note": "Murdoch: 'A full review of the guest interview indicates that Mr. Carlson decried and rejected replacement theory.'" [Deadline](https://deadline.com/2021/04/tucker-carlson-lachlan-murdoch-fox-news-anti-defamation-league-1234732832/)
        },
        {
          "sourceId": "src_mig_i3_deadline",
          "direction": "against",
          "relevance": 0.8,
          "locator": "Segment quotation, paragraph beginning 'In the segment'",
          "note": "Carlson said the left becomes hysterical 'because that's what's happening, actually. Let's just say it: That's true.'" [Deadline](https://deadline.com/2021/04/tucker-carlson-lachlan-murdoch-fox-news-anti-defamation-league-1234732832/)
        }
      ]
    }
  ],
  "openQuestions": [
    "add mig_i3_ssmsi24 to group migration_evidence",
    "add mig_i3_ssmsi24 to group violent_crime (the brief names this group only as 'a violent-crime group'; map to the real id)",
    "add source src_mig_i3_ssmsi_bilan24 to mig_frtrend",
    "correction for mig_frtrend: the definitive 2024 bilan (p.9) reports recorded attempted homicides +7% in 2024 and +8% a year on average since 2016. SSMSI warns that the line between attempted homicide and violence is hard to draw.", [insee](https://www.bnsp.insee.fr/ark:/12148/bc6p09qht8r/f1.pdf)
    "add evidence src_mig_i3_ssmsi_bilan24 to mig_claim_swdis: for, 0.3, p.18 Synthese, French analogue only: foreign nationals are over-represented among police suspects for property offences and 13% for sexual violence against 8% of residents. [insee](https://www.bnsp.insee.fr/ark:/12148/bc6p09qht8r/f1.pdf) [interieur](https://statistiques.interieur.gouv.fr/ssmsi/publications/insecurite-et-delinquance-en-2024-bilan-statistique-et-atlas-departemental) [assemblee-nationale](https://questions.assemblee-nationale.fr/q17/17-9474QE.htm) The data count citizenship and suspects, not convictions, and are not controlled for age, sex or socio-economic status.",
    "add evidence src_mig_i3_an9474 to mig_claim_swdis: for, 0.25, ministerial answer of 2 Dec 2025, French analogue: foreigners were 18% of homicide suspects in 2024. [assemblee-nationale](https://questions.assemblee-nationale.fr/q17/17-9474QE.htm) The ministry calls departmental raw data hard to interpret.", [assemblee-nationale](https://questions.assemblee-nationale.fr/q17/17-9474QE.htm)
    "add evidence src_mig_i3_deadline to mig_claim_plot: for, 0.9, segment quotation of 8 Apr 2021, documents Carlson stating that the Democratic Party is trying to replace the current electorate and 'That's true'.", [Deadline](https://deadline.com/2021/04/tucker-carlson-lachlan-murdoch-fox-news-anti-defamation-league-1234732832/)
    "add evidence src_mig_i3_nbc to mig_claim_plot: for, 0.5, paragraph on the 400-plus episodes, NBC reporting a New York Times count of episodes in which Carlson backed the idea. [NBC News](https://www.nbcnews.com/news/us-news/fox-news-tucker-carlson-fresh-scrutiny-buffalo-mass-shooting-rcna29084) This is a secondhand count.",
    "NOT OPENED: New York Times, Inside the Apocalyptic Worldview of Tucker Carlson Tonight (30 Apr 2022); per enricher snippets it reviewed 1,150 episodes (Nov 2016 to end-2021) and found the demographic-change idea in more than 400. Needs a lead-opened URL before use.",
    "NOT OPENED: AP-NORC, Immigration Attitudes and Conspiratorial Thinkers (May 2022; fieldwork 1-23 Dec 2021, n=4,173); per enricher, 32% of US adults agree a group is trying to replace native-born Americans with immigrants for electoral gains. Survey of belief, not demographic evidence; use as evidence only after the lead opens it.",
    "add source src_mig_i3_bha to mig_brac",
    "add source src_mig_i3_si2009 to mig_brac",
    "correction for the mig_murray source: isbn 9781472942241 (ISBN-10 1472942248), Bloomsbury Continuum hardcover first edition, 2017. [abebooks](https://www.abebooks.com/9781472942241/Strange-Death-Europe-Immigration-Identity-1472942248/plp) [vitalsource](https://www.vitalsource.com/en-uk/products/the-strange-death-of-europe-douglas-murray-v9781472942258) Paperback editions: 9781472958006 (Bloomsbury Continuum 2018) and 9781472958051 (Bloomsbury 2018). [abebooks](https://www.abebooks.com/9781472942241/Strange-Death-Europe-Immigration-Identity-1472942248/plp) Verified in src_mig_i3_abebooks, a catalogue rather than the publisher's page.",
    "FUNDERS: Pew Research Center - mostly The Pew Charitable Trusts plus other philanthropists; no government or party funding (src_mig_i3_pewfund).", [pewresearch](https://www.pewresearch.org/about/our-funding/)
    "FUNDERS: Center for Immigration Studies - unnamed private foundations, U.S. Census Bureau, U.S. Justice Department and individual donors (src_mig_i3_cisabout); named foundation donors are not on its own page.", [cis](https://cis.org/Center-For-Immigration-Studies-Background)
    "FUNDERS: Migration Watch UK - no government funding; donors unnamed (src_mig_i3_mwabout).", [migrationwatchuk](https://www.migrationwatchuk.org/15th-may-2026-where-migration-watch-leads-others-follow/) [migrationwatchuk](https://www.migrationwatchuk.org/about/)
    "FUNDERS: Cato Institute - NOT OPENED by lead; cato.org Financial Information, Funding, and Independence page (per helper and enricher snippet) says it accepts no government funding of any kind, foreign or domestic; Annual Report 2024 snippet gives FY2025 operating revenue of 65.0m USD (individuals 50.54m, foundations 5.62m, corporations 1.69m). Verify by opening https://www.cato.org/about/financial-information-funding-independence",
    "FUNDERS: AEI - NOT OPENED by lead; helper reported https://www.aei.org/donate/ says individual donors are its largest source and it takes no government funding.", [aei](https://www.aei.org/donate/)
    "FUNDERS: ECRE - NOT OPENED; annual reports at https://ecre.org/wp-content/uploads/2025/03/ECRE-Annual-Report-on-2024.pdf not read.", [ecre](https://ecre.org/wp-content/uploads/2020/05/ECRE-Annual-Report-2019.pdf) [lobbyfacts](https://www.lobbyfacts.eu/datacard/european-council-on-refugees-and-exiles?rid=241870349815-86&sid=211408)
    "FUNDERS: The Democratic Strategist - no funding page found; helper did not open its About page.",
    "FUNDERS: ADL and Fox Corporation - not researched this pass.",
    "NOT OPENED: https://www.interieur.gouv.fr/content/download/138329/1093108/file/SSMSI-BA2024.pdf (robots disallowed; the same report was read via the BnF/Insee copy)",
    "NOT OPENED: https://statistiques.interieur.gouv.fr/ssmsi/publications/insecurite-et-delinquance-en-2024-bilan-statistique-et-atlas-departemental (bot block)",
    "NOT OPENED: https://commonslibrary.parliament.uk/research-briefings/cbp-10852/ (bot block)",
    "NOT OPENED: https://commonslibrary.parliament.uk/research-briefings/cbp-10910/ (bot block; search snippet of Windrush Day 2026 says the Home Office had paid GBP 127 million to almost 4,000 claims as of March 2026, with 11,759 claims lodged, 9,495 (81%) fully closed and 6,239 of those found ineligible or entitled to zero compensation; snippet only, unverified)",
    "NOT OPENED: CBP-7960 (not located this pass)",
    "NOT OPENED: https://www.gov.uk/government/statistics/windrush-compensation-scheme-data-september-2026 (helper only; the ODS tables, published 26 Nov 2026, could not be read)", [gov.uk](https://www.gov.uk/government/statistics/windrush-compensation-scheme-data-september-2026)
    "NOT OPENED: https://www.gov.uk/government/statistics/windrush-compensation-scheme-data-august-2026 (ODS tables, published 29 Oct 2026, not read)", [gov.uk](https://www.gov.uk/government/statistics/windrush-compensation-scheme-data-august-2026)
    "NOT OPENED: https://www.visaverge.com/news/windrush-compensation-129-million-may-payouts-five-year-low/ (aggregator; reports GBP 129,408,470 across 4,079 claims to 31 May 2026, unverified)", [visaverge](https://www.visaverge.com/news/windrush-compensation-129-million-may-payouts-five-year-low/)
    "NOT OPENED: https://www.adl.org/news/media-watch/adl-response-to-lachlan-murdoch-chairman-and-ceo-of-fox-news-on-tucker-carlson (bot block; primary ADL letter)",
    "NOT OPENED: https://thehill.com/homenews/media/547854-lachlan-murdoch-responds-to-call-for-tucker-carlsons-firing/ (bot block)",
    "NOT OPENED: https://blackwells.co.uk/bookshop/product/The-Strange-Death-of-Europe-by-Douglas-Murray/9781472942241 (bot block)",
    "possible duplicate: mig_i3_carlson_adl may overlap an existing replacement-claim event attached to mig_claim_plot; merge if one exists",
    "I STATUS: done - items 1, 2 (partly), 3, 4, 5, 6 (partly) and 7. Left: item 2, the latest Home Office WCS totals for 2026 (ODS unread) and CBP-7960. Item 3, a day-level Bracero end date. Item 6, ECRE, The Democratic Strategist, AEI and Cato from pages opened by the lead. Item 8, all replacements not yet sought: TSHA Bracero, Washington Post (Bump), StatCan 35-10-0207-01, SAGE (Clemens and Hunt), IZA (Peri and Yasenov), the UNHCR Convention PDF, Council of the EU history, Commons written evidence 155511 and the AIC homicide report."
  ]
}
```