I've built the delta, but the checks are only partly resolved. Manchester's census figures are confirmed from ONS. Greater Manchester's Pakistani count and the Danczuk/Telegraph original are not confirmed. Hansard and the two Sky pages are still not opened. Every remaining gap is listed in openQuestions with an instruction.

- **Census TS021:** I read Manchester's figures directly from the ONS census API. The ONS and Nomis pages for Greater Manchester would not open or showed no data. Greater Manchester figures therefore come from the combined authority's own TS021-based briefing, which has no Pakistani count. The 209,061 figure the helper found comes from a different table (TS022) on a third-party site, so it is in openQuestions only.
- **Casey audit correction:** GOV.UK's change history shows one correction on 20 June 2025: "Updated Audit Report PDF: paragraph 1 on page 52." It doesn't say what changed. No note mentions the accessible edition, so the bundle's "corrected accessible edition" wording should be replaced.
- **Danczuk/Lloyd:** I could not open the Telegraph original of 2 Jan 2025. GB News (4 Jan 2025) was opened instead and reports no response from Labour or Lloyd's family. GB News also cites a 2017 Danczuk letter to Alexis Jay. If that letter was ever published, it is the earliest public version of the claim, not the Telegraph piece.
- **Links CI couldn't open:**
  - CBP-10208 and the Peterborough overview opened.
  - Oxfordshire's 26 Nov 2013 cabinet paper is confirmed only through an Oxford City Council report.
  - Hansard blocked automated access.
  - Searches found no Sky News pages, so I need the existing Sky source titles or URLs to find them.
- **Survivor voice:** Sammy Woodhouse speaks on the record to ITV News (June 2022). The Peterborough Safeguarding Children Board's 2016 overview gives an official voice that refines her account. None of the opened text has a survivor naming class as the reason. Snippets suggest her own account may point to other causes, which would make "refines" the better stance (see openQuestions).
- **Enricher additions:** Five details in openQuestions came from the enricher, not from pages I opened, and are marked that way: Lloyd's date of death, Danczuk leaving Labour, GB News's backers, and the Guardian and Daily Mail details.

```json
{
  "bundle": "uk-grooming-gangs",
  "researchedAt": "2026-12-03",
  "scope": "delta: Run H part 2 of 2 (checks and class-side voice). Census TS021 check for Manchester/Greater Manchester; Casey audit GOV.UK change history; Danczuk-Lloyd claim first versions; replacement links for CBP-10208, Oxfordshire 26 Nov 2013 cabinet paper, Peterborough Operation Erle overview; survivor voice on agency treatment with official refining voice.",
  "sources": [
    {
      "id": "cse_src_h2_ons_ts021_manchester",
      "title": "Census 2021 observations: Ethnic group (20 categories), Manchester (E08000003), usual residents",
      "type": "primary_document",
      "authors": ["Office for National Statistics"],
      "publisher": "Office for National Statistics (ONS census API)",
      "publishedAt": null,
      "url": "https://api.beta.ons.gov.uk/v1/population-types/UR/census-observations?area-type=ltla,E08000003&dimensions=ethnic_group_tb_20b",
      "isbn": null,
      "doi": null,
      "funders": ["UK government (ONS is funded by HM Treasury vote; not stated on page)"],
      "notes": "Opened directly. Machine-readable JSON with the 19 categories used in TS021 (ethnic_group_tb_20b) for Manchester local authority, population type usual residents (UR), Census Day 21 March 2021. Category counts read on page: Pakistani 65,875; Bangladeshi 9,673; Chinese 12,644; Indian 14,857; Other Asian 12,060; African 47,858; Caribbean 10,472; Other Black 7,563; White and Asian 6,149; White and Black African 5,992; White and Black Caribbean 9,987; Other Mixed 6,898; White: English, Welsh, Scottish, Northern Irish or British 268,572; White: Irish 9,442; Gypsy or Irish Traveller 597; Roma 883; Other White 34,138; Arab 15,028; Any other ethnic group 13,250. [ons](https://api.beta.ons.gov.uk/v1/population-types/UR/census-observations?area-type=ltla,E08000003&dimensions=ethnic_group_tb_20b) Sum = 551,938. Totals and percentages are this run's arithmetic from those counts. The API page does not give a release date. Self-identified ethnic group, not nationality or religion."
    },
    {
      "id": "cse_src_h2_ons_lifechanged_manchester",
      "title": "How life has changed in Manchester: Census 2021",
      "type": "primary_document",
      "authors": ["Office for National Statistics"],
      "publisher": "Office for National Statistics",
      "publishedAt": 2023,
      "url": "https://www.ons.gov.uk/visualisations/censusareachanges/E08000003/",
      "isbn": null,
      "doi": null,
      "funders": ["UK government"],
      "notes": "Opened; dated 19 January 2023 on page. Fetched copy was cut off before the ethnicity section; only the population figures were read (around 551,900 in 2021, up 9.7% from just over 503,100 in 2011). [ons](https://www.ons.gov.uk/visualisations/censusareachanges/E08000003/) The ethnicity percentages (Asian 20.9%, White 56.8%) were seen only in a search snippet." [ons](https://www.ons.gov.uk/visualisations/censusareachanges/E08000003/) [nomisweb](https://www.nomisweb.co.uk/sources/census_2021/report?compare=E08000003)
    },
    {
      "id": "cse_src_h2_gmca_ethnicity",
      "title": "Census 2021 Briefing: Ethnicity",
      "type": "primary_document",
      "authors": ["GMCA Research"],
      "publisher": "Greater Manchester Combined Authority",
      "publishedAt": 2023,
      "url": "https://www.greatermanchester-ca.gov.uk/media/8179/census-2021-briefing_ethnicity_final-v6.pdf",
      "isbn": null,
      "doi": null,
      "funders": ["Greater Manchester Combined Authority (public body)"],
      "notes": "Opened in full (8 pages), June 2023. A secondary official analysis that cites ONS TS021 via Nomis; it is not the ONS table itself. 'Ethnic minority' here means everyone except White British. Internal inconsistency: White non-British is 144,887 on p.3 but 114,887 on p.4. [greatermanchester-ca](https://www.greatermanchester-ca.gov.uk/media/8179/census-2021-briefing_ethnicity_final-v6.pdf) The other group totals (821,801 - 389,283 - 134,113 - 86,520 - 66,997 = 144,888) fit 144,887. The briefing also notes that the census was held during Covid-19." [greatermanchester-ca](https://www.greatermanchester-ca.gov.uk/media/8179/census-2021-briefing_ethnicity_final-v6.pdf)
    },
    {
      "id": "cse_src_h2_govuk_audit_page",
      "title": "National Audit on Group-based Child Sexual Exploitation and Abuse (publication page and change history)",
      "type": "primary_document",
      "authors": ["Home Office", "Baroness Casey of Blackstock"],
      "publisher": "GOV.UK (Home Office)",
      "publishedAt": 2025,
      "url": "https://www.gov.uk/government/publications/national-audit-on-group-based-child-sexual-exploitation-and-abuse",
      "isbn": null,
      "doi": null,
      "funders": ["Home Office"],
      "notes": "Opened 3 Dec 2026. Published 16 June 2025; last updated 15 January 2026. Full update history as read: 16 June 2025 First published; 20 June 2025 'Updated Audit Report PDF: paragraph 1 on page 52.'; 9 December 2025 'Added Welsh translation.'; 15 January 2026 'Added accessible version of the Welsh translation.' The page lists an English accessible HTML edition, a 197-page PDF, the Welsh PDF (198 pages), the Welsh accessible HTML and the government response. [gov.uk](https://www.gov.uk/government/publications/national-audit-on-group-based-child-sexual-exploitation-and-abuse) The bundle's existing publication-page source may be this same page. If so, merge rather than duplicate."
    },
    {
      "id": "cse_src_h2_cbp10208",
      "title": "Children's Wellbeing and Schools Bill 2024-25: progress of the bill (CBP-10208)",
      "type": "reference_work",
      "authors": ["David Foster", "Robert Long", "Nerys Roberts", "Patrick Brione"],
      "publisher": "House of Commons Library",
      "publishedAt": 2025,
      "url": "https://commonslibrary.parliament.uk/research-briefings/cbp-10208/",
      "isbn": null,
      "doi": null,
      "funders": ["House of Commons (Parliament)"],
      "notes": "Landing page opened; published Tuesday 4 March 2025 (page metadata shows a modification on 8 July 2026). Read on page: introduced 17 Dec 2024; second reading 8 Jan 2025; the opposition's reasoned amendment was rejected 364 to 111; committee stage was 14 sittings, 21 Jan to 11 Feb 2025; debated non-government proposals that were not agreed included one to 'set up a statutory inquiry into grooming gangs'. [parliament](https://commonslibrary.parliament.uk/research-briefings/cbp-10208/) Full PDF (https://researchbriefings.files.parliament.uk/documents/CBP-10208/CBP-10208.pdf) not opened in this run. This may replace an existing CBP-10208 source with a broken URL."
    },
    {
      "id": "cse_src_h2_gbnews_danczuk",
      "title": "'Are you going to apologise?' GB News guests lock horns in tense row over grooming gangs as activist defends Labour",
      "type": "journalism",
      "authors": ["Ben Chapman"],
      "publisher": "GB News",
      "publishedAt": 2025,
      "url": "https://www.gbnews.com/news/grooming-gangs-tense-row-gb-news-labour-apologise",
      "isbn": null,
      "doi": null,
      "funders": ["Not stated on page; GB News ownership/funding not verified in this run"],
      "notes": "Opened; published 4 Jan 2025. Second-hand report of Danczuk's allegations, which it says follow his remarks to The Telegraph. It quotes his 2017 letter to Prof Alexis Jay: Lloyd tried to 'disassociate the grooming scandal from the Asian Muslim community'. It also reports his allegation that Lloyd threatened to 'bounce me from Rochdale to Westminster'. [gbnews](https://www.gbnews.com/news/grooming-gangs-tense-row-gb-news-labour-apologise) Notes that Danczuk 'stood as a Reform candidate last year in Rochdale'. [gbnews](https://www.gbnews.com/news/grooming-gangs-tense-row-gb-news-labour-apologise) No response from Labour or Lloyd's family is reported. Danczuk appears as a GB News guest, so the outlet is not independent of the claimant's media appearances."
    },
    {
      "id": "cse_src_h2_oxfordcity_cse",
      "title": "Oxford City Council's response to Child Sexual Exploitation in Oxfordshire",
      "type": "primary_document",
      "authors": ["Oxford City Council"],
      "publisher": "Oxford City Council",
      "publishedAt": null,
      "url": "https://mycouncil.oxford.gov.uk/documents/s17071/Child%20Sexual%20Exploitation%20response%20-%20FINAL.html?CT=2",
      "isbn": null,
      "doi": null,
      "funders": ["Oxford City Council (public funds)"],
      "notes": "Opened (HTML); fetched copy cut off in section three. Undated on the opened copy, probably early 2014: it says the SCR is 'due in summer 2014'. States 'A paper on Child Sexual Exploitation in Oxfordshire was considered by the County Council's Cabinet on November 26 2013', and links the county pack at mycouncil.oxfordshire.gov.uk (ieListDocuments CId=115, MId=3571). [oxford](https://mycouncil.oxford.gov.uk/documents/s17071/Child%20Sexual%20Exploitation%20response%20-%20FINAL.html?CT=2) [oxford](https://mycouncil.oxford.gov.uk/documents/s17071/Child%20Sexual%20Exploitation%20response%20-%20FINAL.html?CT=2) The pack could not be fetched: its robots.txt could not be read. Also read: in May 2013 seven men were found guilty of 59 counts, with sentences totalling 95 years including five life sentences; Kingfisher team set up Nov 2012; [oxfordshire](https://news.oxfordshire.gov.uk/council-accepts-findings-of-bullfinch-serious-case-review/) [Substack](https://cathyfox.substack.com/p/operation-bullfinch-oxford-child-grooming-report-released) county children's social care budget rose from 24m GBP (2006/7) to 48m GBP (2013/14); over 3m GBP spent on social work support during Operation Bullfinch. [oxford](https://mycouncil.oxford.gov.uk/documents/s17071/Child%20Sexual%20Exploitation%20response%20-%20FINAL.html?CT=2) [oxford](https://mycouncil.oxford.gov.uk/documents/s17071/Child%20Sexual%20Exploitation%20response%20-%20FINAL.html?CT=2) The council is a party to the events it describes."
    },
    {
      "id": "cse_src_h2_pscb_overview",
      "title": "An Overview of the Multi-Agency Response to Child Sexual Exploitation in Peterborough",
      "type": "primary_document",
      "authors": ["Ceryl Teleri Davies"],
      "publisher": "Peterborough Safeguarding Children Board",
      "publishedAt": 2016,
      "url": "https://www.safeguardingcambspeterborough.org.uk/wp-content/uploads/2016/06/An-Overview-of-the-Multi-agency-response-to-CSE-in-Peterborough.pdf",
      "isbn": null,
      "doi": null,
      "funders": ["Peterborough Safeguarding Children Board (statutory multi-agency board; funding not stated on opened pages)"],
      "notes": "Opened; dated June 2016; fetched copy cut off at section 4.3 (about p.12 of 31). The independent author is a solicitor and social worker, 'not employed by any of the Peterborough Safeguarding Board Agencies'. The foreword is by independent chair Dr Russell Wate. Read on page: Operation Erle began January 2013 (Cambridgeshire Constabulary with Peterborough Children's Social Care); over 110 young people engaged as potential victims or witnesses; nearly 40 arrests; 5 trials; 10 male defendants found guilty of 59 offences against 15 young women; custodial sentences totalling 114 years nine months; final trial May 2015. Box 1 lists pre-2012 factors. Box 2 gives victim ethnicity from the police victimology analysis of 2015: 68% White British, 22% Any Other White, 4.5% Asian Pakistani. [safeguardingcambspeterborough](https://www.safeguardingcambspeterborough.org.uk/wp-content/uploads/2016/06/An-Overview-of-the-Multi-agency-response-to-CSE-in-Peterborough.pdf) These are victim figures, not offender figures; the opened pages give no offender ethnicity."
    },
    {
      "id": "cse_src_h2_itv_rotherham_2022",
      "title": "'We were treated like we didn't matter': Rotherham sexual abuse survivors testify",
      "type": "journalism",
      "authors": ["ITV News Calendar"],
      "publisher": "ITV News",
      "publishedAt": 2022,
      "url": "https://www.itv.com/news/calendar/2022-06-22/i-was-told-i-was-responsible-for-being-sexually-abused-by-several-men",
      "isbn": null,
      "doi": null,
      "funders": ["ITV plc (commercial broadcaster)"],
      "notes": "Opened; 22 June 2022. Reports the IOPC's Operation Linden findings ('systemic problems' in South Yorkshire Police; 265 complaint allegations, 43 upheld; contact with 75 survivors). Quotes anonymous survivors from the IOPC report. Includes an on-record interview with Sammy Woodhouse, aged 35 at the time, who has waived anonymity: she says she was ignored by the police. [itv](https://www.itv.com/news/calendar/2022-06-22/i-was-told-i-was-responsible-for-being-sexually-abused-by-several-men) Video content not transcribed."
    }
  ],
  "events": [],
  "links": [],
  "groups": [],
  "topics": [],
  "claims": [
    {
      "id": "cse_claim_h2_survivor_treatment",
      "topicId": "cse_topic_failure",
      "parentClaimId": "cse_claim_class",
      "stance": "supports",
      "text": "Rotherham survivor Sammy Woodhouse says police ignored her when she was a child victim; survivors quoted in the IOPC findings say police held them responsible rather than treating them as vulnerable children.", [itv](https://www.itv.com/news/calendar/2022-06-22/i-was-told-i-was-responsible-for-being-sexually-abused-by-several-men)
      "claimant": {
        "name": "Sammy Woodhouse",
        "kind": "person",
        "wikidata": null,
        "description": "Rotherham survivor who waived anonymity as an adult; campaigner on child sexual exploitation",
        "source": "cse_src_h2_itv_rotherham_2022"
      },
      "madeAt": "2022-06-22",
      "steelman": "The people best placed to say how agencies treated victims are the victims themselves. Woodhouse's on-record account matches the anonymous IOPC testimony and the official reviews from Peterborough and Oxford: children were seen as responsible, chaotic or 'young adults' rather than as victims. That supports the view that who the victims were shaped the response, not only what was known about grooming.",
      "falsifiableBy": "Contemporaneous police and social-care records showing that these survivors' reports were logged, assessed as child-protection concerns and acted on promptly; or matched-case evidence showing children from comparable backgrounds outside these cases were treated the same way. If the problem was system-wide practice rather than about these particular victims, the class reading weakens.",
      "evidence": [
        {
          "sourceId": "cse_src_h2_itv_rotherham_2022",
          "direction": "supports",
          "relevance": 0.7,
          "locator": "paras on Sammy Woodhouse and 'I was told I was responsible'",
          "note": "Woodhouse on record: she says she was ignored by police. Anonymous survivors quoted from the IOPC report: 'treated us like child prostitutes and troubled children'. The IOPC upheld 43 of 265 complaint allegations. [itv](https://www.itv.com/news/calendar/2022-06-22/i-was-told-i-was-responsible-for-being-sexually-abused-by-several-men) This is the claimant's own testimony plus the IOPC findings ITV reports; it does not measure class, and no survivor in the opened text names class as the reason."
        },
        {
          "sourceId": "cse_src_h2_pscb_overview",
          "direction": "supports",
          "relevance": 0.6,
          "locator": "Box 1, section 3.2.3",
          "note": "An official review in another area lists a pre-2012 'culture of conceptualising young people as young adults' who were choosing abusive relationships. It also lists 'high level of deprivation' in parts of the city as a factor. The review drew on agency documents and a workshop, with no survivor interviews." [safeguardingcambspeterborough](https://www.safeguardingcambspeterborough.org.uk/wp-content/uploads/2016/06/An-Overview-of-the-Multi-agency-response-to-CSE-in-Peterborough.pdf)
        },
        {
          "sourceId": "cse_src_h2_oxfordcity_cse",
          "direction": "supports",
          "relevance": 0.5,
          "locator": "Section one, paras 3-4",
          "note": "The council says young people were previously seen as 'chaotic individuals who are difficult to manage' rather than as victims, and describes a later 'paradigm shift'. [oxford](https://mycouncil.oxford.gov.uk/documents/s17071/Child%20Sexual%20Exploitation%20response%20-%20FINAL.html?CT=2) This supports the mis-labelling account. The council frames the cause as limited understanding of grooming, not class."
        },
        {
          "sourceId": "cse_src_h2_pscb_overview",
          "direction": "opposes",
          "relevance": 0.3,
          "locator": "Foreword; section 3.3",
          "note": "From 2013, Operation Erle was 'victim focused' and, per the report, nationally recognised as good practice. [safeguardingcambspeterborough](https://www.safeguardingcambspeterborough.org.uk/wp-content/uploads/2016/06/An-Overview-of-the-Multi-agency-response-to-CSE-in-Peterborough.pdf) This cuts against any claim that agency treatment of such victims was uniformly dismissive or unchanged."
        }
      ]
    },
    {
      "id": "cse_claim_h2_awareness",
      "topicId": "cse_topic_failure",
      "parentClaimId": "cse_claim_h2_survivor_treatment",
      "stance": "refines",
      "text": "In Peterborough before 2012, failures came from a general lack of awareness of child sexual exploitation and a culture of treating young people as 'young adults' making 'unwise decisions'.", [safeguardingcambspeterborough](https://www.safeguardingcambspeterborough.org.uk/wp-content/uploads/2016/06/An-Overview-of-the-Multi-agency-response-to-CSE-in-Peterborough.pdf)
      "claimant": {
        "name": "Peterborough Safeguarding Children Board",
        "kind": "institution",
        "wikidata": null,
        "description": "Statutory multi-agency safeguarding board for Peterborough (merged with Cambridgeshire's board in 2017)", [moderngov](https://peterborough.moderngov.co.uk/documents/s54372/Item%207.%20Appendix%201%20-%20Cambridgeshire%20Peterborough%20SCP%20Annual%20Report%202023-24.pdf)
        "source": "cse_src_h2_pscb_overview"
      },
      "madeAt": "2016-06-01",
      "steelman": "The mis-treatment survivors describe was real, but on this account it came from a knowledge gap across the whole system: no specialist training, generic care pathways, weak information-sharing. It was not aimed at a class of girl. That is why practice changed fast once awareness and guidance arrived, as in Operation Erle from 2013.",
      "falsifiableBy": "Evidence that, at the same time and in the same agencies, children from better-off families making similar disclosures were treated as victims while children from deprived or care backgrounds were not. Or records showing staff did understand grooming and still discounted these victims.",
      "evidence": [
        {
          "sourceId": "cse_src_h2_pscb_overview",
          "direction": "supports",
          "relevance": 0.8,
          "locator": "Box 1 (3.2.3); 3.1.1",
          "note": "Lists 'The general lack of awareness of CSE' and the 'young adults' culture as historical factors, and describes a national 'void in systematic multi-agency working'. [safeguardingcambspeterborough](https://www.safeguardingcambspeterborough.org.uk/wp-content/uploads/2016/06/An-Overview-of-the-Multi-agency-response-to-CSE-in-Peterborough.pdf) The board is a party to the response it reviews, though the author is independent of its agencies."
        },
        {
          "sourceId": "cse_src_h2_oxfordcity_cse",
          "direction": "supports",
          "relevance": 0.6,
          "locator": "Section one, paras 3, 6",
          "note": "Says agencies 'did not always understand the grooming process'. A 2010 survey of 23 frontline practitioners found no CSE-specific training and no specialist service. [oxford](https://mycouncil.oxford.gov.uk/documents/s17071/Child%20Sexual%20Exploitation%20response%20-%20FINAL.html?CT=2) The council's own account; it has a stake in the matter."
        },
        {
          "sourceId": "cse_src_h2_itv_rotherham_2022",
          "direction": "opposes",
          "relevance": 0.4,
          "locator": "'I was told I was responsible' section",
          "note": "A survivor quoted from the IOPC report says she was told 'more than a dozen times' she was responsible, at age 13. [itv](https://www.itv.com/news/calendar/2022-06-22/i-was-told-i-was-responsible-for-being-sexually-abused-by-several-men) Repeated blaming of a 13-year-old is hard to explain by unfamiliarity with grooming alone. The IOPC's own finding was 'systemic problems'." [itv](https://www.itv.com/news/calendar/2022-06-22/i-was-told-i-was-responsible-for-being-sexually-abused-by-several-men)
        }
      ]
    }
  ],
  "openQuestions": [
    "add source cse_src_h2_ons_ts021_manchester to cse_gmcomparison; add source cse_src_h2_gmca_ethnicity to cse_gmcomparison; replace census figures in its dateNote with: 'Census 2021 (Census Day 21 Mar 2021), TS021 ethnic group, base all usual residents. Manchester LA (E08000003), read from the ONS census API: total 551,938; Asian, Asian British or Asian Welsh: Pakistani 65,875 (11.9%); Asian, Asian British or Asian Welsh, all 115,109 (20.9%); White: English, Welsh, Scottish, Northern Irish or British 268,572 (48.7%); White, all 313,632 (56.8%); Black, Black British, Black Welsh, Caribbean or African 65,893 (11.9%). [ons](https://api.beta.ons.gov.uk/v1/population-types/UR/census-observations?area-type=ltla,E08000003&dimensions=ethnic_group_tb_20b) [nomisweb](https://www.nomisweb.co.uk/sources/census_2021/report?compare=E08000003) Percentages calculated from ONS counts. Greater Manchester, from the GMCA Census 2021 ethnicity briefing citing TS021: ethnic minority (all except White British) 821,801 (28.7%); Asian 389,283; Black 134,113; Mixed 86,520; Other 66,997; Pakistani population up 79,049 (60.8%) since 2011. [greatermanchester-ca](https://www.greatermanchester-ca.gov.uk/media/8179/census-2021-briefing_ethnicity_final-v6.pdf) Self-identified ethnic group; does not measure religion or nationality; says nothing about offenders.' Drop the housing provider's copy of the table as a source for these figures.",
    "Greater Manchester Pakistani count, unverified: the helper subagent reported 209,061 'Pakistani or British Pakistani' for E11000001. That comes from TS022 (detailed ethnic group) on the third-party site censusdata.uk, not from TS021, and was not opened in this run. [censusdata](https://censusdata.uk/e11000001-greater-manchester/ts022-ethnic-group-detailed) It also reported a GM total of 2,867,769 from a GMCA population briefing, which I saw only in a snippet. [greatermanchester-ca](https://www.greatermanchester-ca.gov.uk/media/7872/230514_population_final.docx) Before adding either, open Nomis TS021 (NM_2041_1) for E11000001 or the ten GM districts. The Nomis area-profile page (https://www.nomisweb.co.uk/sources/census_2021/report?compare=E08000003) opened but rendered no data (JavaScript).",
    "Data caveat to add to cse_gmcomparison once confirmed on an opened ONS/Nomis page: ONS applies disclosure control (record swapping, small count perturbation) to Census 2021 tables. [nomisweb](https://www.nomisweb.co.uk/sources/census_2021/report?compare=E08000003) Seen only in a Nomis search snippet this run. Also the GMCA briefing's internal discrepancy: White non-British 144,887 (p.3) vs 114,887 (p.4); the arithmetic supports 144,887.", [greatermanchester-ca](https://www.greatermanchester-ca.gov.uk/media/8179/census-2021-briefing_ethnicity_final-v6.pdf)
    "add source cse_src_h2_govuk_audit_page to cse_audit; replace any wording about a 'corrected accessible edition' with: 'GOV.UK change history records one correction: 20 June 2025, Updated Audit Report PDF: paragraph 1 on page 52. The note does not say what changed. Later updates added a Welsh translation (9 Dec 2025) and its accessible version (15 Jan 2026).' [gov.uk](https://www.gov.uk/government/publications/national-audit-on-group-based-child-sexual-exploitation-and-abuse) Still open: what page 52 paragraph 1 said before and after. A copy hosted by Telford & Wrekin Council (https://www.telford.gov.uk/media/ffdffwdc/national_audit_on_group-based_child_sexual_exploitation_and_abuse.pdf, seen in search, not opened) may be the 16 June version; compare its page 52 with the current GOV.UK PDF.",
    "add evidence cse_src_h2_gbnews_danczuk to cse_claim_electoral: GB News (4 Jan 2025) reports Danczuk's allegation that Lloyd tried to 'disassociate the grooming scandal from the Asian Muslim community'. It says this was in a 2017 letter to Prof Alexis Jay, along with an alleged threat by phone. [gbnews](https://www.gbnews.com/news/grooming-gangs-tense-row-gb-news-labour-apologise) [gbnews](https://www.gbnews.com/news/grooming-gangs-tense-row-gb-news-labour-apologise) It reports no Labour or Lloyd-family response. Direction: restates the claimant's own allegation; not independent corroboration. Lloyd cannot respond: he died on 17 January 2024, before the claim was made public in 2025. The enricher cites ITV News Granada (17 Jan 2024), which quotes his family saying he died 'peacefully surrounded by his family' at home. The enricher says UK Parliament's member page gives the same date (snippet only). Neither page was opened in this run.",
    "Telegraph original NOT opened (fetch not permitted; no search result returned the article URL): telegraph.co.uk/politics/2025/01/02/simon-danczuk-tony-lloyd-ex-labour-chairman-grooming-gangs/. A Telegraph X post of 2 Jan 2025 (seen in a snippet only) summarises it: Danczuk claims Lloyd did not want abuse linked to the Muslim community because of 'adverse electoral impact'. [x](https://x.com/Telegraph/status/1874909148451684809) Needed: verbatim text, and any Labour or Lloyd-family response it carries. Also check whether the 2017 Danczuk letter to Jay was ever published by IICSA. If so, that, and not the January 2025 Telegraph piece, is the first public version of the claim.",
    "Stake to add for cse_claim_electoral claimant: per GB News (opened), Danczuk stood as a Reform UK candidate in Rochdale in 2024; that was the 29 Feb 2024 Rochdale by-election (LBC, 1 Feb 2024; enricher snippet only). Per the enricher, the Rochdale Observer (10 May 2017, on PressReader) reports he was suspended by Labour in 2015 and resigned in May 2017, after Labour barred him from standing on 8 June 2017. It says he 'posted a copy of his resignation letter from Labour'. Not opened in this run. GB News ownership, per the enricher citing Deadline (not opened in this run): backed by Legatum Ventures and Sir Paul Marshall. They bought out Warner Bros. Discovery's stake in Aug 2022, quote: 'bought out by existing backers Legatum Ventures Limited and Sir Paul Marshall'. The enricher notes that Deadline's 60m GBP figure for the stake conflicts with other sources, which call 60m GBP a new capital commitment. Add with a source opened directly.",
    "Hansard 16 Jun 2025 ('Child Sexual Exploitation: Casey Report', Commons, Vol 769): https://hansard.parliament.uk/commons/2025-06-16/debates/51C5DFD1-9C32-4A85-AB4F-4EF38EE7CA1A/ChildSexualExploitationCaseyReport. The page and the day's PDF (https://hansard.parliament.uk/pdf/commons/2025-06-16) were both blocked by bot detection in this run. The URL came from search results; content not verified. replace source URL for the existing Hansard 16 Jun 2025 source on cse_audit with this URL if the bundle's current one differs.",
    "Sky News: the two Sky pages the bundle used could not be identified. A site:news.sky.com search on the audit and inquiry returned no Sky result, and a search on the October 2025 resignations returned none either. Unresolved; needs the existing source ids/URLs to be listed so they can be searched for by title.",
    "replace source URL for the existing CBP-10208 source with https://commonslibrary.parliament.uk/research-briefings/cbp-10208/ (opened; same page = cse_src_h2_cbp10208; merge). add source cse_src_h2_cbp10208 to cse_vote: supports second reading on 8 Jan 2025, opposition reasoned amendment rejected 364 to 111, and the statutory grooming-gangs inquiry proposal debated but not agreed at committee (21 Jan to 11 Feb 2025).", [parliament](https://commonslibrary.parliament.uk/research-briefings/cbp-10208/)
    "Oxfordshire County Council cabinet pack of 26 Nov 2013 not opened: mycouncil.oxfordshire.gov.uk returned a robots.txt error. Search snippet of the issue page: 'Oxfordshire County Council Action Taken in Response to Child Sexual Exploitation', 'Decision due: 26 Nov 2013 by Cabinet'. [oxfordshire](https://mycouncil.oxfordshire.gov.uk/%28S%2832mmycb5lvrecdmia1z4qbyg%29%29/mgIssueHistoryHome.aspx?IId=13273) add source cse_src_h2_oxfordcity_cse to cse_oxford, which confirms the 26 Nov 2013 cabinet paper and the trial outcome. [oxford](https://mycouncil.oxford.gov.uk/documents/s17071/Child%20Sexual%20Exploitation%20response%20-%20FINAL.html?CT=2) Keep the county pack as the target primary.",
    "replace source URL for the existing Peterborough overview source on cse_peterborough with https://www.safeguardingcambspeterborough.org.uk/wp-content/uploads/2016/06/An-Overview-of-the-Multi-agency-response-to-CSE-in-Peterborough.pdf (opened = cse_src_h2_pscb_overview; merge if same document). It supports: Operation Erle January 2013 to May 2015; 10 men guilty of 59 offences against 15 young women; 114 years nine months total. [safeguardingcambspeterborough](https://www.safeguardingcambspeterborough.org.uk/wp-content/uploads/2016/06/An-Overview-of-the-Multi-agency-response-to-CSE-in-Peterborough.pdf) Offender ethnicity is not on the opened pages. The Casey audit's timeline describes the Erle defendants as 'Asian and Eastern European' (search snippet only); verify on the audit PDF before use.", [service](https://assets.publishing.service.gov.uk/media/685559d05225e4ed0bf3ce54/National_Audit_on_Group-based_Child_Sexual_Exploitation_and_Abuse.pdf)
    "Second survivor voice, not used as evidence: Fiona Goddard (Bradford survivor who waived anonymity) wrote 'Why I resigned from the national grooming gang inquiry', The Spectator, 23 Oct 2025 (https://spectator.com/article/why-i-resigned-from-the-national-grooming-gang-inquiry/). [spectator](https://spectator.com/article/why-i-resigned-from-the-national-grooming-gang-inquiry/) Opened, but paywalled, so only the title, byline and date were read. Snippets attribute to her criticism of the care system and police in her case. [spectator](https://spectator.com/article/why-i-resigned-from-the-national-grooming-gang-inquiry/) Open the full text or a BBC interview before adding her as a claimant.",
    "Possible refinement of cse_claim_h2_survivor_treatment, from snippets only. A Guardian interview with Woodhouse (1 Apr 2017, https://www.theguardian.com/uk-news/2017/apr/01/sammy-woodhouse-interview) is quoted on Mumsnet: 'because they were Pakistani Muslims, the police were scared to be called racist.' That is a cause other than class; open the Guardian page before use. A Daily Mail feature (25 Mar 2017, PressReader, snippet only) is headlined 'Two loving parents and a stable middle class home'. Per the enricher, it quotes Woodhouse that exploited Rotherham girls she knew 'had very good, secure homes'; verify before use. A 2019 LGC interview has her saying she was treated as 'the girlfriend', not a victim. If verified, these mean her account does not support class as the main reason; set her claim's stance to 'refines'.",
    "Source counts for claims added in this reply. cse_claim_h2_survivor_treatment: 3 sources (ITV, Peterborough overview, Oxford City Council); 3 supporting entries and 1 opposing entry. Independent of the claimant: 2 (Peterborough, Oxford); ITV carries the claimant's own words plus IOPC findings. cse_claim_h2_awareness: 3 sources (Peterborough overview, Oxford City Council, ITV); 2 supporting and 1 opposing. Independent of the claimant: 2 (Oxford, ITV); Oxford City Council is itself a party to the events it describes. No think tank or campaign group is used as evidence for either claim."
  ]
}
```