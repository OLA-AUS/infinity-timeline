# Run H part 2: uk-grooming-gangs delta (Census check, Danczuk/Lloyd, dead links, survivor voices, leftovers)

Part 2 could not open the official Census 2021 TS021 table, so it cannot yet confirm the bundle's Greater Manchester comparator. One opened source does point to a likely error: the Casey audit's "Greater Manchester" Asian share (20.9%) appears to be Manchester local authority's figure. [nomisweb](https://www.nomisweb.co.uk/sources/census_2021/report?compare=E08000003) [gov.uk](https://www.gov.uk/government/publications/national-audit-on-group-based-child-sexual-exploitation-and-abuse/national-audit-on-group-based-child-sexual-exploitation-and-abuse-accessible)

**TL;DR**
- Census (Task A): Nomis and ONS pages did not load in this run, so official TS021 counts are still outstanding. I opened the GMCA June 2023 ethnicity briefing. It gives 144,887 (p.3) and 114,887 (p.4) for the same group, "White people who were not White British". Only 144,887 fits the briefing's own ranking, which puts this group above Black residents (134,113), so 114,887 looks like a typo. The briefing gives no correction.
- Danczuk/Lloyd (Task B): I could not open The Telegraph's report. Snippets date it to Thursday 2 January 2025, and a Christian Concern piece of 3 January 2025 (search snippet only) says Danczuk "claimed on Thursday". The date is still unconfirmed. I found no published copy of the 2017 letter to Prof Jay and no opened rebuttal on record. Pages 1–79 of the GMCA Rochdale review blame failures on GMP and council senior leadership and under-resourcing; they do not mention MPs or political interference. [greatermanchester-ca](https://www.greatermanchester-ca.gov.uk/media/9148/operation-span-report-january-2024-v3.pdf)
- Leftovers (Tasks C–E): `cse_novverdict` is a separate case and correctly dated. The CPS page dated 12 November 2026 covers three Sheffield men, which is not the 2025 Rotherham Stovewood case. [cps](https://www.cps.gov.uk/cy/node/28022) [cps](https://www.cps.gov.uk/national-news/news/updated-op-stovewood-three-sheffield-men-convicted-child-rape-offences) The Rochdale review fixes the CPS no-charge decision at 26 August 2009. [greatermanchester-ca](https://www.greatermanchester-ca.gov.uk/media/9148/operation-span-report-january-2024-v3.pdf) The Casey audit itself counts suspects, not perpetrators, in its three-force local data, and says ethnicity "is still not recorded for two-thirds of perpetrators" nationally. [service](https://assets.publishing.service.gov.uk/media/685559d05225e4ed0bf3ce54/National_Audit_on_Group-based_Child_Sexual_Exploitation_and_Abuse.pdf)

**Key Findings**
- The opened Casey audit PDF backs part 1's `cse_taskforce` date with qualifications. Footnote 66 (p.40) cites the Downing Street press release "PM to clamp down on Grooming Gangs" as GOV.UK, 2 April 2023. [parliament](https://commonslibrary.parliament.uk/research-briefings/cdp-2023-0205/) [gov.uk](https://www.gov.uk/government/ministers/minister-for-the-union) Page 51 says the taskforce was established "in March 2023". [gov.uk](https://www.gov.uk/government/publications/national-audit-on-group-based-child-sexual-exploitation-and-abuse/national-audit-on-group-based-child-sexual-exploitation-and-abuse-accessible) The timeline graphic (p.23) labels the launch "April 2022", which appears to be a typo. [service](https://assets.publishing.service.gov.uk/media/685559d05225e4ed0bf3ce54/National_Audit_on_Group-based_Child_Sexual_Exploitation_and_Abuse.pdf)
- The Rochdale review is internally inconsistent on two dates. Para 1.3 says Operation Span "began in December 2010", while the Chapter 7 heading reads "December 2011 to May 2012". [scribd](https://www.scribd.com/document/699088088/Operation-Span-Report-January-2024-v3) [endthefear](https://www.endthefear.co.uk/2024/01/26/report-review-published-into-operation-span-and-non-recent-child-sexual-exploitation-in-rochdale-greater-manchester-combined-authority/) The Chapter 5 heading says the first investigation ran "August 2008 to July 2009", but para 5.40 says it ended on 26 August 2009. [greatermanchester-ca](https://www.greatermanchester-ca.gov.uk/media/9148/operation-span-report-january-2024-v3.pdf)
- Two survivors who are adults and spoke on the record under their own names were found in opened sources. Samantha Smith (Telford, ITV, 13 July 2022) called for accountability at the top. [itv](https://www.itv.com/news/central/2022-07-13/ill-never-escape-telford-student-speaks-out-about-decade-of-sexual-abuse) Samantha Walker-Roberts (Oldham, ITV, 23 October 2025) asked for the inquiry's scope to be widened. [itv](https://www.itv.com/news/granada/2025-10-22/more-resignations-and-rows-threaten-abuse-inquiry) I opened no own-name Rochdale survivor account, Fiona Goddard account or Sammy Woodhouse book in this run.
- As of 2 December 2026, the opened GOV.UK ministers page (updated 1 December 2026) shows Andy Burnham as Prime Minister. [gov.uk](https://www.gov.uk/government/ministers/minister-for-the-union) [gov.uk](https://www.gov.uk/government/ministers) In the search extract of the same page, Satvir Kaur is listed as Minister for Safeguarding. [gov.uk](https://www.gov.uk/government/ministers) A Women's Aid statement (search snippet only) by chief executive Farah Nazeer welcomes "Satvir Kaur to her new role as the Minister for Safeguarding, Violence Against Women and Girls and Equalities". The appointment date of 22 July 2026 comes from search results only. That Jess Phillips left the post on 12 May 2026 appears only in snippets that were not opened. [Wikipedia](https://en.wikipedia.org/wiki/Jess_Phillips) [Wikipedia](https://en.wikipedia.org/wiki/Natalie_Fleet)

**Caveats**
- Bot detection blocked the House of Commons Library (CBP-10613 and CBP-10208) and hansard.parliament.uk. The Oxfordshire council site refused automated access.
- The figures in the Casey audit's GMP suspect tables came from a helper's search snippets without page numbers. They are in openQuestions, not in `sources`.
- I read only pages 1–79 of the 166-page Rochdale review.

```json
{
  "bundle": "uk-grooming-gangs",
  "researchedAt": "2026-12-02",
  "scope": "delta: Run H part 2 — census comparator check (GMCA briefing; TS021 still outstanding), Danczuk/Lloyd claim provenance, replacement links, own-name survivor claims (Telford, Oldham), and part 1 leftovers (Stovewood date, Rochdale CPS date, taskforce date, Casey audit figures, minister status).",
  "sources": [
    {
      "id": "src_cse_gmca_census_eth_2023",
      "title": "Census 2021 Briefing: Ethnicity (GMCA Research, June 2023, final v6)",
      "type": "primary_document",
      "authors": ["GMCA Research"],
      "publisher": "Greater Manchester Combined Authority",
      "publishedAt": 2023,
      "url": "https://www.greatermanchester-ca.gov.uk/media/8179/census-2021-briefing_ethnicity_final-v6.pdf",
      "isbn": null,
      "doi": null,
      "funders": ["Greater Manchester Combined Authority (public body of the ten Greater Manchester councils)"],
      "notes": "Secondary presentation of ONS Census 2021 TS021, not the ONS table itself (the briefing cites TS021 via Nomis, p.2). [greatermanchester-ca](https://www.greatermanchester-ca.gov.uk/media/8179/census-2021-briefing_ethnicity_final-v6.pdf) It defines 'ethnic minority' as all groups except White British, so White Irish, Gypsy or Irish Traveller, Roma and Other White are included (p.2). It gives two figures for 'White people who were not White British': 144,887 (p.3, key points) and 114,887 (p.4, main findings). [greatermanchester-ca](https://www.greatermanchester-ca.gov.uk/media/8179/census-2021-briefing_ethnicity_final-v6.pdf) The ranking in both passages ('next most numerous ... followed by Black people (134,113)') matches only 144,887. The briefing does not say which is correct. An earlier v5 exists at a different URL and was not opened." [greatermanchester-ca](https://www.greatermanchester-ca.gov.uk/media/8089/census-2021-briefing_ethnicity_final-v5.pdf)
    },
    {
      "id": "src_cse_gmca_spanreport_2024",
      "title": "The review into Operation Span and the investigation of non-recent child sexual exploitation in Rochdale (Independent assurance review, Part Three)",
      "type": "primary_document",
      "authors": ["Malcolm Newsam", "Gary Ridgway"],
      "publisher": "Greater Manchester Combined Authority",
      "publishedAt": 2024,
      "url": "https://www.greatermanchester-ca.gov.uk/media/9148/operation-span-report-january-2024-v3.pdf",
      "isbn": null,
      "doi": null,
      "funders": ["Commissioned by the Mayor / Police and Crime Commissioner for Greater Manchester (GMCA)"],
      "notes": "Full report PDF; possibly already on file behind event cse_gm. Distinct from part 1's src_cse_gmca_spannews_2024, which is the GMCA news page. Produced by Imprana Ltd and GKR Partnerships Ltd at the PCC's request; the disclaimer (p.2) says the authors 'do not express an opinion as to the accuracy or completeness of the information provided'. [greatermanchester-ca](https://www.greatermanchester-ca.gov.uk/media/9148/operation-span-report-january-2024-v3.pdf) Two former senior officers (Chief Superintendent C, Detective Chief Superintendent C) told the reviewers they disagreed with parts of the account but gave no detail (pp.25, 30, fns 13, 16). [greatermanchester-ca](https://www.greatermanchester-ca.gov.uk/media/9148/operation-span-report-january-2024-v3.pdf) Only pp.1–79 were read in this run."
    },
    {
      "id": "src_cse_casey_auditpdf_2025",
      "title": "National Audit on Group-Based Child Sexual Exploitation and Abuse (full report PDF)",
      "type": "primary_document",
      "authors": ["Louise Casey (Baroness Casey of Blackstock)"],
      "publisher": "Home Office / GOV.UK",
      "publishedAt": 2025,
      "url": "https://assets.publishing.service.gov.uk/media/685559d05225e4ed0bf3ce54/National_Audit_on_Group-based_Child_Sexual_Exploitation_and_Abuse.pdf",
      "isbn": null,
      "doi": null,
      "funders": ["Commissioned by the Prime Minister and Home Secretary (p.13)"], [gov.uk](https://www.gov.uk/government/publications/national-audit-on-group-based-child-sexual-exploitation-and-abuse) [service](https://assets.publishing.service.gov.uk/media/685559d05225e4ed0bf3ce54/National_Audit_on_Group-based_Child_Sexual_Exploitation_and_Abuse.pdf) [scribd](https://www.scribd.com/document/876777183/National-Audit-on-Group-based-Child-Sexual-Exploitation-and-Abuse) [gov.uk](https://www.gov.uk/government/publications/national-audit-on-group-based-child-sexual-exploitation-and-abuse/national-audit-on-group-based-child-sexual-exploitation-and-abuse-accessible)
      "notes": "Full PDF, distinct from part 1's src_cse_govuk_caseypage (the GOV.UK landing page). Louise Casey is herself a claimant in this bundle (cse_claim_local, cse_claim_class), so the audit is not independent evidence for those claims. A GOV.UK page snippet says the report PDF was updated at 'paragraph 1 on page 52'; whether the opened file is the updated version was not checked. [gov.uk](https://www.gov.uk/government/publications/national-audit-on-group-based-child-sexual-exploitation-and-abuse) This run read pp.1–59; the Chapter 4 ethnicity tables (pp.61–87) were not reached."
    },
    {
      "id": "src_cse_itv_samsmith_2022",
      "title": "'I'll never escape' - Telford student speaks out about decade of sexual abuse",
      "type": "journalism",
      "authors": ["Lewis Warner"],
      "publisher": "ITV News Central",
      "publishedAt": 2022,
      "url": "https://www.itv.com/news/central/2022-07-13/ill-never-escape-telford-student-speaks-out-about-decade-of-sexual-abuse",
      "isbn": null,
      "doi": null,
      "funders": ["ITV plc (commercial public-service broadcaster regulated by Ofcom)"],
      "notes": "Published 13 July 2022. ITV reports that Samantha Smith waived her right to anonymity and was 20 at the time. The article also reports apologies from West Mercia Police and Telford & Wrekin Council, and that West Mercia's PCC said he could not guarantee a similar scandal would not recur." [itv](https://www.itv.com/news/central/2022-07-13/ill-never-escape-telford-student-speaks-out-about-decade-of-sexual-abuse)
    },
    {
      "id": "src_cse_itv_walkerroberts_2025",
      "title": "More rows and resignations in the grooming inquiry as Oldham survivor fears being overlooked",
      "type": "journalism",
      "authors": ["Lise McNally"],
      "publisher": "ITV News Granada",
      "publishedAt": 2025,
      "url": "https://www.itv.com/news/granada/2025-10-22/more-resignations-and-rows-threaten-abuse-inquiry",
      "isbn": null,
      "doi": null,
      "funders": ["ITV plc (commercial public-service broadcaster regulated by Ofcom)"],
      "notes": "Page timestamp 23 October 2025 07:25; the URL slug says 2025-10-22. Also reports Jim Gamble's withdrawal as chair candidate and quotes his letter. [itv](https://www.itv.com/news/granada/2025-10-22/more-resignations-and-rows-threaten-abuse-inquiry) May overlap with sources behind part 1's cse_chairwithdraw."
    },
    {
      "id": "src_cse_twfy_casey_2025",
      "title": "Child Sexual Exploitation: Casey Report — House of Commons, 16 June 2025 (TheyWorkForYou mirror of Hansard)",
      "type": "primary_document",
      "authors": ["Yvette Cooper (Home Secretary) and Members of the House of Commons"],
      "publisher": "TheyWorkForYou (mySociety), reproducing the Official Report",
      "publishedAt": 2025,
      "url": "https://www.theyworkforyou.com/debates/?id=2025-06-16b.25.0",
      "isbn": null,
      "doi": null,
      "funders": ["mySociety (UK charity); text is Parliamentary copyright Official Report"],
      "notes": "Replacement for the hansard.parliament.uk link, which bot detection blocked in this run. The statement began at 3:35 pm on 16 June 2025. [theyworkforyou](https://www.theyworkforyou.com/debates/?id=2025-06-16b.25.0) Cooper is a claimant in this bundle (cse_claim_statute)." [newsonair](https://www.newsonair.gov.in/uk-launches-national-inquiry-into-child-sex-abuse-by-pakistani-origin-grooming-gangs)
    },
    {
      "id": "src_cse_cps_stovewood_nov2026",
      "title": "UPDATED Op Stovewood: Three Sheffield men convicted for child rape offences",
      "type": "primary_document",
      "authors": ["Crown Prosecution Service"],
      "publisher": "Crown Prosecution Service",
      "publishedAt": 2026,
      "url": "https://www.cps.gov.uk/national-news/news/updated-op-stovewood-three-sheffield-men-convicted-child-rape-offences",
      "isbn": null,
      "doi": null,
      "funders": ["Crown Prosecution Service (prosecuting authority; party to the case)"],
      "notes": "Dated 12 November 2026. Convicted: Mudasar Hussain (12 counts of rape), Kamir Ifzal Khan (two counts of rape, one of trafficking for sexual exploitation), Ghazanfar Hussain (one count of rape). The NCA statement in the release says officers are seeking to locate Mudasar Hussain and Kamir Khan. [cps](https://www.cps.gov.uk/national-news/news/updated-op-stovewood-three-sheffield-men-convicted-child-rape-offences) Sentencing details were not visible in the opened portion."
    },
    {
      "id": "src_cse_peterborough_overview_2016",
      "title": "An Overview of the Multi-agency Response to Child Sexual Exploitation in Peterborough",
      "type": "primary_document",
      "authors": ["Ceryl Teleri Davies"],
      "publisher": "Peterborough Safeguarding Children Board",
      "publishedAt": 2016,
      "url": "https://www.safeguardingcambspeterborough.org.uk/wp-content/uploads/2016/06/An-Overview-of-the-Multi-agency-response-to-CSE-in-Peterborough.pdf",
      "isbn": null,
      "doi": null,
      "funders": ["Peterborough Safeguarding Children Board"],
      "notes": "Dated June 2016. Foreword by Dr Russell Wate, independent chair of the PSCB, who notes the 'national praise' for agencies (p.3). The author is stated not to be employed by any PSCB agency (p.5). The review is based mainly on a desktop review of agency documents (p.4), [safeguardingcambspeterborough](https://www.safeguardingcambspeterborough.org.uk/wp-content/uploads/2016/06/An-Overview-of-the-Multi-agency-response-to-CSE-in-Peterborough.pdf) so it is not an inquiry with evidence-taking powers."
    },
    {
      "id": "src_cse_govuk_ministers_2026",
      "title": "Ministers - GOV.UK",
      "type": "primary_document",
      "authors": ["UK Government"],
      "publisher": "GOV.UK",
      "publishedAt": 2026,
      "url": "https://www.gov.uk/government/ministers",
      "isbn": null,
      "doi": null,
      "funders": ["UK Government"],
      "notes": "Page metadata: updated 1 December 2026. The opened portion lists Andy Burnham as Prime Minister and Shabana Mahmood as Home Secretary. [gov.uk](https://www.gov.uk/government/ministers) The Home Office junior-minister listing (Satvir Kaur, Minister for Safeguarding and Violence Against Women and Girls) appeared in the search-result extract of this URL, not in the truncated opened text. [gov.uk](https://www.gov.uk/government/ministers) It should be re-checked before import."
    }
  ],
  "events": [
    {
      "id": "cse_rochdalecps",
      "date": {"earliest": "2009-08-26", "latest": "2009-08-26", "precision": "day"},
      "dateNote": "GMCA Rochdale review para 5.40 (p.70): the investigation that started 4 Aug 2008 'effectively ended on 26 August 2009' when the CPS formally decided not to charge the two principal suspects. The review is inconsistent: the Chapter 5 heading reads 'August 2008 to July 2009', while para 1.3 says 'between August 2008 and August 2009'. [greatermanchester-ca](https://www.greatermanchester-ca.gov.uk/media/9148/operation-span-report-january-2024-v3.pdf) Part 1's Aug 2008–Jul 2009 range followed the chapter heading. Earlier sources on file should be appended to, not replaced.",
      "sources": ["src_cse_gmca_spanreport_2024"]
    },
    {
      "id": "cse_taskforce",
      "dateNote": "Casey audit fn 66 (p.40) cites the Downing Street press release 'PM to clamp down on Grooming Gangs' as GOV.UK, 2 April [2023]. [parliament](https://commonslibrary.parliament.uk/research-briefings/cdp-2023-0205/) The audit text (p.40) says the PM announced the taskforce at meetings with survivors in Leeds and Greater Manchester. [x](https://x.com/10DowningStreet/status/1642884184749268992?lang=en) The audit is inconsistent: p.51 says the CSE Taskforce was 'established ... in March 2023', and the timeline graphic (p.23) labels the launch 'April 2022'. [service](https://assets.publishing.service.gov.uk/media/685559d05225e4ed0bf3ce54/National_Audit_on_Group-based_Child_Sexual_Exploitation_and_Abuse.pdf) [gov.uk](https://www.gov.uk/government/publications/national-audit-on-group-based-child-sexual-exploitation-and-abuse/national-audit-on-group-based-child-sexual-exploitation-and-abuse-accessible) Snippets that were not opened (Police Professional; @10DowningStreet on X) date the launch visit to Monday 3 April 2023. [x](https://x.com/10DowningStreet/status/1642884184749268992?lang=en) [redwallandtherabble](https://www.redwallandtherabble.co.uk/royton-deserves-better/) [policeprofessional](https://policeprofessional.com/news/pm-to-clamp-down-on-grooming-gangs-with-new-police-taskforce/) [policeprofessional](https://policeprofessional.com/news/pm-to-clamp-down-on-grooming-gangs-with-new-police-taskforce/) The Cabinet Office meetings CSV was not opened. Append to part 1's existing sources.",
      "sources": ["src_cse_casey_auditpdf_2025"]
    }
  ],
  "links": [],
  "groups": [],
  "topics": [],
  "claims": [
    {
      "id": "cse_claim_smithtelford",
      "topicId": "cse_topic_failure",
      "parentClaimId": "cse_claim_silence",
      "stance": "supports",
      "text": "Agencies in Telford failed child victims, and change requires those at the top to accept responsibility for past and present failings.",
      "claimant": {
        "name": "Samantha Smith",
        "kind": "person",
        "wikidata": null,
        "description": "Telford survivor who waived anonymity and spoke to ITV News Central as an adult (aged 20) on 13 July 2022", [itv](https://www.itv.com/news/central/2022-07-13/ill-never-escape-telford-student-speaks-out-about-decade-of-sexual-abuse)
        "source": "src_cse_itv_samsmith_2022"
      },
      "madeAt": 2022,
      "steelman": "The Telford inquiry's own findings, as summarised in the Casey audit, describe agency attitudes that were dismissive and responses that were uncoordinated. [service](https://assets.publishing.service.gov.uk/media/685559d05225e4ed0bf3ce54/National_Audit_on_Group-based_Child_Sexual_Exploitation_and_Abuse.pdf) Both West Mercia Police and Telford & Wrekin Council apologised. A survivor in whose case nobody was jailed argues that only accountability at leadership level will prevent recurrence, and the PCC's own statement that recurrence could not be ruled out supports that view.", [itv](https://www.itv.com/news/central/2022-07-13/ill-never-escape-telford-student-speaks-out-about-decade-of-sexual-abuse)
      "falsifiableBy": "Evidence that Telford agencies identified and acted on her case and similar cases at the time, or that named senior leaders accepted responsibility and current practice was independently found sound, which would weaken the 'present failings' part of the claim.",
      "evidence": [
        {
          "sourceId": "src_cse_itv_samsmith_2022",
          "direction": "for",
          "relevance": 0.6,
          "locator": "article body",
          "note": "Claimant's own words: 'the only way that change is going to happen is if those at the very top accept responsibility'. ITV reports police and council apologies. [itv](https://www.itv.com/news/central/2022-07-13/ill-never-escape-telford-student-speaks-out-about-decade-of-sexual-abuse) This is the claimant's platform, not independent corroboration."
        },
        {
          "sourceId": "src_cse_casey_auditpdf_2025",
          "direction": "for",
          "relevance": 0.6,
          "locator": "p.39 (2022 timeline entry on Telford inquiry)",
          "note": "Audit summarises the Telford inquiry: 'early attitudes towards child sexual exploitation were dismissive and responses uncoordinated and inadequate'. [service](https://assets.publishing.service.gov.uk/media/685559d05225e4ed0bf3ce54/National_Audit_on_Group-based_Child_Sexual_Exploitation_and_Abuse.pdf) [gov.uk](https://www.gov.uk/government/publications/national-audit-on-group-based-child-sexual-exploitation-and-abuse/national-audit-on-group-based-child-sexual-exploitation-and-abuse-accessible) Casey is herself a bundle claimant."
        },
        {
          "sourceId": "src_cse_casey_auditpdf_2025",
          "direction": "against",
          "relevance": 0.3,
          "locator": "p.33 (2016 timeline entry)",
          "note": "In 2016 the council leader, CCG, LSCB chair and West Mercia PCC wrote that a further inquiry was 'not necessary', citing Ofsted inspections. [service](https://assets.publishing.service.gov.uk/media/685559d05225e4ed0bf3ce54/National_Audit_on_Group-based_Child_Sexual_Exploitation_and_Abuse.pdf) [telford](https://newsroomarchive.telford.gov.uk/News/Details/13389) [gov.uk](https://www.gov.uk/government/publications/national-audit-on-group-based-child-sexual-exploitation-and-abuse/national-audit-on-group-based-child-sexual-exploitation-and-abuse-accessible) This records the agencies' contemporaneous position, not a finding that agencies acted adequately."
        },
        {
          "sourceId": "src_cse_itv_samsmith_2022",
          "direction": "against",
          "relevance": 0.3,
          "locator": "article body (council and police statements)",
          "note": "Telford & Wrekin Council said 'significant improvements have been made in recent years'. [itv](https://www.itv.com/news/central/2022-07-13/ill-never-escape-telford-student-speaks-out-about-decade-of-sexual-abuse) This bears on 'present failings' only and is the agencies' own assessment. The opposing side has much less independent evidence in this run."
        }
      ]
    },
    {
      "id": "cse_claim_widerscope",
      "topicId": "cse_topic_response",
      "parentClaimId": "cse_claim_participation",
      "stance": "opposes",
      "text": "The national grooming gangs inquiry's scope should be widened beyond grooming gangs so that other child-abuse victims are not overlooked, because all victims deserve a voice and justice.", [itv](https://www.itv.com/news/granada/2025-10-22/more-resignations-and-rows-threaten-abuse-inquiry)
      "claimant": {
        "name": "Samantha Walker-Roberts",
        "kind": "person",
        "wikidata": null,
        "description": "Oldham survivor who has waived anonymity; stayed on the inquiry's victims and survivors liaison panel in October 2025", [aol](https://www.aol.com/want-justice-woman-gang-raped-153544883.html) [itv](https://www.itv.com/news/granada/2025-10-22/more-resignations-and-rows-threaten-abuse-inquiry)
        "source": "src_cse_itv_walkerroberts_2025"
      },
      "madeAt": 2025,
      "steelman": "Survivors abused through overlapping routes, including online grooming and abuse by known adults alongside group abuse, risk exclusion if the scope is drawn narrowly. A survivor-led inquiry that ranks types of abuse would repeat the experience of not being heard.", [aol](https://www.aol.com/articles/not-much-longer-wait-grooming-020840346.html) [aol](https://www.aol.com/articles/survivor-hunted-rapists-labelled-vigilante-122224101.html)
      "falsifiableBy": "Final terms of reference and inquiry practice showing that victims of overlapping forms of abuse are admitted within a group-based focus. Alternatively, evidence that widening the scope would dilute or delay findings on group-based exploitation, as other panel members argued.",
      "evidence": [
        {
          "sourceId": "src_cse_itv_walkerroberts_2025",
          "direction": "for",
          "relevance": 0.6,
          "locator": "article body",
          "note": "Claimant's own words: 'All victims of child abuse are equal and we all deserve a voice and we all deserve justice'. ITV reports that she stayed on the panel while others resigned." [itv](https://www.itv.com/news/granada/2025-10-22/more-resignations-and-rows-threaten-abuse-inquiry)
        },
        {
          "sourceId": "src_cse_twfy_casey_2025",
          "direction": "against",
          "relevance": 0.4,
          "locator": "Home Secretary's statement, 3:35 pm, 16 June 2025",
          "note": "Cooper framed the audit and follow-up around 'grooming gangs' and group-based exploitation specifically. [theyworkforyou](https://www.theyworkforyou.com/debates/?id=2025-06-16b.25.0) This shows the government's stated focus, not a test of whether wider scope is needed. Opened evidence for the opposite side is thin in this run."
        }
      ]
    }
  ],
  "openQuestions": [
    "TASK A — official TS021 not opened: Nomis (https://www.nomisweb.co.uk/datasets/c2021ts021 and the Manchester area report) rendered without data or was refused; the Nomis API was refused, and the helper reports Nomis robots.txt blocks it. Counts for Pakistani, White total and White British for E08000003 and Greater Manchester are still needed from ONS/Nomis by manual download (bulk file census2021-ts021.zip).", [nomisweb](https://www.nomisweb.co.uk/sources/census_2021_bulk)
    "TASK A — Manchester LA (E08000003), SNIPPET ONLY, Nomis 2021 Census Area Profile (https://www.nomisweb.co.uk/sources/census_2021/report?compare=E08000003, 'Source: ONS - 2021 Census (TS021)', usual residents): all usual residents 551,938; Asian, Asian British or Asian Welsh 115,109 (20.9%); Black 65,893; Mixed 29,026; Other 28,278. [nomisweb](https://www.nomisweb.co.uk/sources/census_2021/report?compare=E08000003) The helper also reports White 313,632 (56.8%) from a snippet. [nomisweb](https://www.nomisweb.co.uk/sources/census_2021/report?compare=E08000003) Not opened; do not import until verified.",
    "TASK A — Greater Manchester, from opened GMCA briefing (src_cse_gmca_census_eth_2023), counts are usual residents per TS021. Ethnic minority (all except White British) 821,801 = 28.7% (p.2–4). [greatermanchester-ca](https://www.greatermanchester-ca.gov.uk/media/8179/census-2021-briefing_ethnicity_final-v6.pdf) Asian 389,283 (p.4). Black 134,113; Mixed 86,520; Other 66,997 (p.3–4). The Pakistani population increased by 79,049 (60.8%) 2011–21, but no 2021 Pakistani count is given (p.5). White British fell by 95,736 (4.5%) (p.5). Manchester district: 283,366 ethnic minority residents, 51.3% (p.6). [greatermanchester-ca](https://www.greatermanchester-ca.gov.uk/media/8179/census-2021-briefing_ethnicity_final-v6.pdf) The GM total of 2,867,769 appears in a different GMCA population briefing, seen only in a snippet.", [greatermanchester-ca](https://www.greatermanchester-ca.gov.uk/media/7872/230514_population_final.docx)
    "TASK A — 144,887 vs 114,887: the GMCA briefing uses both for 'White people who were not White British' (p.3 key points: 144,887; p.4 main findings: 114,887). Both passages rank this group above Black residents (134,113), which matches only 144,887, so 114,887 is probably a transposition error. [greatermanchester-ca](https://www.greatermanchester-ca.gov.uk/media/8179/census-2021-briefing_ethnicity_final-v6.pdf) The briefing does not say this; the official TS021 count for the non-British White subgroups settles it.",
    "TASK A — comparator check for cse_gmcomparison: not confirmed, because the bundle's housing-provider figures were not compared with an opened official table. A helper reported, from search snippets of the Casey audit Chapter 4 (no page number), that the audit compares GMP suspect shares (52% to 54% Asian) with 'Census 2021 Greater Manchester ... 20.9% Asian'. 20.9% is the Asian share Nomis shows for Manchester local authority, not Greater Manchester. [nomisweb](https://www.nomisweb.co.uk/sources/census_2021/report?compare=E08000003) [gov.uk](https://www.gov.uk/government/publications/national-audit-on-group-based-child-sexual-exploitation-and-abuse/national-audit-on-group-based-child-sexual-exploitation-and-abuse-accessible) Check audit fn 139 and the bundle's comparator for this possible area mislabel before import.",
    "TASK A — Casey audit GMP figures, HELPER SNIPPETS ONLY (no page numbers; audit pp.61–87 not opened). GMP1: 'Within 61 multi-victim/multi-offender child sexual exploitation investigations, there are 269 known suspects': Asian 141 (52%), White 101 (38%), Black 7 (3%), Other 20 (7%). [service](https://assets.publishing.service.gov.uk/media/685559d05225e4ed0bf3ce54/National_Audit_on_Group-based_Child_Sexual_Exploitation_and_Abuse.pdf) GMP2 (group-based cases matching Hydrant COCAD definition, Jan 2022–May 2025): 'Within 35 ... investigations, there are 243 known suspects': Asian 131 (54%), White 85 (35%), Black 7 (3%), Other 20 (8%). [service](https://assets.publishing.service.gov.uk/media/685559d05225e4ed0bf3ce54/National_Audit_on_Group-based_Child_Sexual_Exploitation_and_Abuse.pdf) These count suspects, not convicted offenders. [gov.uk](https://www.gov.uk/government/publications/national-audit-on-group-based-child-sexual-exploitation-and-abuse/national-audit-on-group-based-child-sexual-exploitation-and-abuse-accessible) West Yorkshire 2020–24: 1,173 suspects with recorded ethnicity, Asian 35%, White 34%, all CSE not only group-based. [gov.uk](https://www.gov.uk/government/publications/national-audit-on-group-based-child-sexual-exploitation-and-abuse/national-audit-on-group-based-child-sexual-exploitation-and-abuse-accessible) [service](https://assets.publishing.service.gov.uk/media/685559d05225e4ed0bf3ce54/National_Audit_on_Group-based_Child_Sexual_Exploitation_and_Abuse.pdf) Operation Stovewood (NCA): 323 suspects, 'nearly two-thirds' Pakistani background. [gov.uk](https://www.gov.uk/government/publications/national-audit-on-group-based-child-sexual-exploitation-and-abuse/national-audit-on-group-based-child-sexual-exploitation-and-abuse-accessible) Verify with page numbers before use.",
    "TASK B — The Telegraph report not opened; no telegraph.co.uk URL or archive copy was found. Title per secondary listings: 'Ex-Labour chairman ‘told me not to raise grooming gang ethnicity to keep votes’'. Date evidence, SNIPPETS ONLY: a Telegraph article dated 02 January 2025 7:33pm (quoted on a Substack) says 'On Thursday, a former MP for Rochdale claimed...', and Thursday was 2 January 2025. [Substack](https://timothywiney.substack.com/p/two-tier-rape) Christian Concern's 'Time for action on grooming gangs' (3 January 2025, search snippet only) likewise says 'Former MP for Rochdale Simon Danczuk claimed on Thursday...'. GB News published its own Danczuk interview the same day (02/01/2025; its page could not be fetched). A secondary listing gives 'The Telegraph 2 January 2025'. [expose-news](https://expose-news.com/2025/04/05/rupert-lowe-will-do-what-the-uk-government-wont/) Best estimate: 2 Jan 2025, still unconfirmed. GB News has a campaigning stake on this story and should not be the sole source.",
    "TASK B — 2017 letter to Prof Alexis Jay: GB News (04/01/2025, snippet) says Danczuk wrote 'In a 2017 letter to Prof Alexis Jay' that Lloyd tried to 'disassociate the grooming scandal from the Asian Muslim community'. [gbnews](https://www.gbnews.com/news/grooming-gangs-tense-row-gb-news-labour-apologise) Breitbart (19 Jun 2025, snippet) quotes Danczuk: 'I wrote to the National Inquiry in 2017'. [Breitbart](https://www.breitbart.com/europe/2025/06/19/ex-rochdale-mp-says-labour-party-told-him-not-to-mention-ethnicity-of-grooming-gangs-for-fear-of-losing-votes/) No IICSA publication of the letter was found. It appears to have been first made public via The Telegraph in January 2025, which is unconfirmed.",
    "TASK B — Responses: no response or rebuttal from Tony Lloyd's family, the Labour Party or Rochdale figures was found in any opened source. Two items were seen but NOT used: tribune.net.ph (an aggregator paraphrasing the Telegraph, which gives no source for a claimed Lloyd stance), and Grokipedia (AI-generated encyclopedia claiming 'Lloyd's associates disputed' the account, with no traceable source). [tribune](https://tribune.net.ph/2025/01/03/labour-accused-of-prioritizing-votes-over-justice-in-grooming-gang-scandal) [grokipedia](https://grokipedia.com/page/Simon_Danczuk) Lloyd cannot respond; the claim stays attributed to Danczuk only.",
    "TASK B — Tony Lloyd's death: confirmed by the enricher from an opened GMCA news page, 'Book of condolence - Sir Tony Lloyd MP' (greatermanchester-ca.gov.uk). It was set up 'following his passing on Wednesday 17 January 2024'. The page also says he was 'Police and Crime Commissioner for Greater Manchester between 2012 and 2017', and Andy Burnham's tribute on it refers to 'his role as Chair of the PLP'. I did not open this page myself, so it is not listed in `sources`; add it as a source once its exact URL is recorded.",
    "add evidence `src_cse_gmca_spanreport_2024` to `cse_claim_electoral`: direction against, relevance 0.2, pp.1–79. In the pages read, the review attributes Rochdale failures to 'a lamentable strategic failure by senior leaders in GMP and Rochdale Council' (p.29, para 2.57) and to under-resourcing, and does not mention MPs, councillors or political interference. A 2010 police assessment set out 'the political and community consequences of not tackling these crimes' (p.77, para 6.16), meaning reputational risk, not interference. [greatermanchester-ca](https://www.greatermanchester-ca.gov.uk/media/9148/operation-span-report-january-2024-v3.pdf) pp.80–166 were not read, so this is absence of evidence in a review whose terms of reference did not cover politicians, not a rebuttal.",
    "replace link for Hansard Commons statement 16 Jun 2025 (Casey audit): https://www.theyworkforyou.com/debates/?id=2025-06-16b.25.0 (opened; official Hansard mirror). The hansard.parliament.uk candidate URL appeared in search results but bot detection blocked it.",
    "replace link for Sky News pages on Casey audit / national inquiry (2025): no news.sky.com original or archive copy was located in this run. Proposed opened replacements: https://www.theyworkforyou.com/debates/?id=2025-06-16b.25.0 (opened) for the 16 Jun 2025 statement, and https://assets.publishing.service.gov.uk/media/685559d05225e4ed0bf3ce54/National_Audit_on_Group-based_Child_Sexual_Exploitation_and_Abuse.pdf (opened) for the audit itself.",
    "replace link for House of Commons Library briefing: neither CBP-10208 nor CBP-10613 could be opened (bot detection). A search snippet of https://commonslibrary.parliament.uk/research-briefings/cbp-10613/ shows the title 'The Independent Inquiry into Grooming Gangs', dated 31 March 2026, by Alice Baxter, saying the inquiry 'begins work on 13 April 2026'. [parliament](https://commonslibrary.parliament.uk/research-briefings/cbp-10613/) [parliament](https://researchbriefings.files.parliament.uk/documents/CBP-10613/CBP-10613.pdf) CBP-10208's subject was not seen. Recommendation: cite CBP-10613 for the inquiry, but treat it as unopened until a person confirms. The Casey audit (p.52) refers to the 'Children’s Wellbeing and Schools Bill 2024', [service](https://assets.publishing.service.gov.uk/media/685559d05225e4ed0bf3ce54/National_Audit_on_Group-based_Child_Sexual_Exploitation_and_Abuse.pdf) which is consistent with the warning but does not identify CBP-10208.", [service](https://assets.publishing.service.gov.uk/media/685559d05225e4ed0bf3ce54/National_Audit_on_Group-based_Child_Sexual_Exploitation_and_Abuse.pdf) [gov.uk](https://www.gov.uk/government/publications/national-audit-on-group-based-child-sexual-exploitation-and-abuse/national-audit-on-group-based-child-sexual-exploitation-and-abuse-accessible)
    "replace link for Oxfordshire County Council Cabinet 26 Nov 2013, 'Action in Response to Child Sexual Exploitation in Oxfordshire': https://mycouncil.oxfordshire.gov.uk/(S(0aadvdbzab10whnucsifgk2f))/ieDecisionDetails.aspx?ID=4100 (seen in search only; fetch refused by robots.txt). The snippet shows decision maker Cabinet, report author Jim Leivers, published 27/11/2013, decided 26/11/2013, effective 05/12/2013, document CA_NOV2613R11 (PDF, 2 MB). [oxfordshire](https://mycouncil.oxfordshire.gov.uk/%28S%280aadvdbzab10whnucsifgk2f%29%29/ieDecisionDetails.aspx?ID=4100) Needs manual open or Wayback copy.",
    "replace link for Peterborough overview on Operation Erle (Ceryl Teleri Davies, June 2016): https://www.safeguardingcambspeterborough.org.uk/wp-content/uploads/2016/06/An-Overview-of-the-Multi-agency-response-to-CSE-in-Peterborough.pdf (opened; the original candidate URL works). It covers 2010–2016 and focuses on Operation Erle, 2013–2015 (p.3). [safeguardingcambspeterborough](https://www.safeguardingcambspeterborough.org.uk/wp-content/uploads/2016/06/An-Overview-of-the-Multi-agency-response-to-CSE-in-Peterborough.pdf) [gov.uk](https://www.gov.uk/government/publications/national-audit-on-group-based-child-sexual-exploitation-and-abuse/national-audit-on-group-based-child-sexual-exploitation-and-abuse-accessible) Source id src_cse_peterborough_overview_2016.",
    "TASK D — Sammy Woodhouse own-name book/writing: not located or opened in this run; no add-evidence line for cse_claim_woodhouse.",
    "TASK D — Rochdale survivors speaking as adults under their own names: none opened in this run. The Rochdale review uses pseudonyms ('Amber') and child numbers, which must not be linked to real names.", [greatermanchester-ca](https://www.greatermanchester-ca.gov.uk/media/9148/operation-span-report-january-2024-v3.pdf)
    "TASK D — Telford: Kate Elysia (a name she uses publicly; per Shropshire Star snippet she 'waived her legal right to anonymity' and campaigned for a national inquiry, meeting Jess Phillips on 3 Jun 2025). [shropshirestar](https://www.shropshirestar.com/news/it-is-the-only-way-victim-of-telford-grooming-gang-welcomes-pms-u-turn-on-national-inquiry-5691126) The article was seen in a snippet only (fetch blocked) and should be added as a claim once opened. 'Holly Archer' and 'Emily Vaughn' are pseudonyms [shropshirestar](https://www.shropshirestar.com/news/crime/2019/01/26/abuse-survivor-hits-out-at-politicisation-of-child-sexual-exploitation-inquiry/) [humantraffickingsearch](https://humantraffickingsearch.org/resource/telford-child-sex-abuse-survivor-there-was-a-stream-of-men/) and are excluded under bundle rule 1.",
    "TASK D — Samantha Walker-Roberts: BBC reporting syndicated via AOL (snippet only) says she was 'repeatedly dismissed by the authorities as a liar and an \"attention seeker\"' and has written a book about her experiences. [aol](https://www.aol.com/articles/survivor-hunted-rapists-labelled-vigilante-122224101.html) This fits the 'class/credibility' side of cse_topic_failure but is not opened. If verified, add as a second claim under cse_claim_class.",
    "TASK D — Fiona Goddard's own account of Bradford agencies: not opened in this run. Snippets (Telegraph op-ed via Yahoo) report her statement that policing and social work 'contributed most to the cover-up'; this is attributed only. [yahoo](https://au.news.yahoo.com/not-much-longer-wait-grooming-020840689.html) Not added.",
    "TASK D — balance note: for the two new survivor claims, opened independent evidence on the opposing side is much thinner than on the supporting side. Opposing material is mostly the agencies' own statements, such as the 2016 Telford letter and council improvement statements.",
    "add evidence `src_cse_gmca_spanreport_2024` to `cse_claim_class`: direction for, relevance 0.6, p.16 para 2.6. 'The child’s unwillingness to make a formal complaint was repeatedly used as an explanation for not pursuing these investigations.' Independent reviewers, Rochdale 2004–06.", [greatermanchester-ca](https://www.greatermanchester-ca.gov.uk/media/9148/operation-span-report-january-2024-v3.pdf)
    "TASK E — cse_novverdict: NOT a mis-dated copy. The opened CPS release (src_cse_cps_stovewood_nov2026) is dated 12 November 2026 and concerns three Sheffield men (Mudasar Hussain, Ghazanfar Hussain, Kamir Ifzal Khan) convicted that day, with offending 2008–2010 per the CPS. The 2025 case is different. It involved Rotherham victims and Kessur Ajaib, Mohammed Makhmood and Sageer Hussain, convicted 23 July 2025 at Sheffield Crown Court (snippets). Per the CPS release 'Two men jailed for raping teen girls in Rotherham' (cps.gov.uk, 22 December 2025, found by the enricher, not opened by me): Ajaib and Makhmood 'were sentenced to 8.5 and 7 years, respectively'; Sageer Hussain 'was sentenced on 11 November 2025 to an additional three years' imprisonment'; the victims were 'girls aged 13 to 15 and 14 to 16', with offences 'between 1999 and 2002'. No correction needed. Suggest adding src_cse_cps_stovewood_nov2026 to cse_novverdict's sources.",
    "TASK E — cse_oldhamletter → cse_musk: no opened source states that Phillips's 29 Oct 2024 letter led to Musk's January 2025 posts; CBP-10613 could not be opened. A Daily Signal snippet (3 Jan 2025, not opened) says Musk responded to Telegraph reporting on the Oldham inquiry decision. [dailysignal](https://www.dailysignal.com/2025/01/03/uk-labour-party-blocks-pakistani-sex-groomer-gang-inquiry-prime-ministers-conduct-prosecutor/) That is a snippet from an advocacy-leaning US outlet and not sufficient. No link sent.",
    "TASK E — Braverman Mail on Sunday article date (cse_bravermanop): not found in any opened page this run. Still open.",
    "TASK E — cse_rochdalereversal: the Rochdale review (pp.1–79) does not describe Nazir Afzal's reversal. It says Operation Span 'began in December 2010' (p.8, para 1.3) and that a major incident team was not set up until December 2010 (p.74, para 6.5), but its Chapter 7 heading reads 'Operation Span: December 2011 to May 2012'. [greatermanchester-ca](https://www.greatermanchester-ca.gov.uk/media/9148/operation-span-report-january-2024-v3.pdf) [scribd](https://www.scribd.com/document/699088088/Operation-Span-Report-January-2024-v3) [endthefear](https://www.endthefear.co.uk/2024/01/26/report-review-published-into-operation-span-and-non-recent-child-sexual-exploitation-in-rochdale-greater-manchester-combined-authority/) CPS's own account (~24 Oct 2012) and Afzal's account were not opened. The Dec 2010–May 2012 range stays.",
    "add evidence `src_cse_casey_auditpdf_2025` to `cse_claim_braverman`: direction against, relevance 0.7, p.8. Nationally 'the ethnicity of perpetrators ... is still not recorded for two-thirds of perpetrators, so we are unable to provide any accurate assessment'. [service](https://assets.publishing.service.gov.uk/media/685559d05225e4ed0bf3ce54/National_Audit_on_Group-based_Child_Sexual_Exploitation_and_Abuse.pdf) [gov.uk](https://www.gov.uk/government/publications/national-audit-on-group-based-child-sexual-exploitation-and-abuse/national-audit-on-group-based-child-sexual-exploitation-and-abuse-accessible) National data cannot support or refute a national ethnic generalisation.",
    "add evidence `src_cse_casey_auditpdf_2025` to `cse_claim_braverman`: direction for, relevance 0.6, p.8. Local police data in three force areas 'show disproportionate numbers of men from Asian ethnic backgrounds amongst suspects'. [service](https://assets.publishing.service.gov.uk/media/685559d05225e4ed0bf3ce54/National_Audit_on_Group-based_Child_Sexual_Exploitation_and_Abuse.pdf) [euronews](https://euronews.com/my-europe/2025/06/18/police-in-england-and-wales-to-collect-ethnicity-data-in-child-sexual-abuse-cases) [gov.uk](https://www.gov.uk/government/publications/national-audit-on-group-based-child-sexual-exploitation-and-abuse/national-audit-on-group-based-child-sexual-exploitation-and-abuse-accessible) These are suspects (not convicted perpetrators), the category is 'Asian' (not 'Pakistani heritage'), and the data covers three forces only.",
    "add evidence `src_cse_casey_auditpdf_2025` to `cse_claim_braverman`: direction for, relevance 0.4, p.31. The 2015 West Midlands Police problem profile: 'Of the 75 grooming suspects identified ... Pakistani ethnic background (62%), 12% are White'. [gov.uk](https://www.gov.uk/government/publications/national-audit-on-group-based-child-sexual-exploitation-and-abuse/national-audit-on-group-based-child-sexual-exploitation-and-abuse-accessible) These are suspects in one force, 2015, and the profile is 'no longer publicly available' (fn 35).", [service](https://assets.publishing.service.gov.uk/media/685559d05225e4ed0bf3ce54/National_Audit_on_Group-based_Child_Sexual_Exploitation_and_Abuse.pdf)
    "add evidence `src_cse_casey_auditpdf_2025` to `cse_claim_braverman`: direction against, relevance 0.4, p.40. HMICFRS 2023, quoted in the audit: public perception that offenders are 'predominantly from the Pakistani or South Asian community may be influenced by national media coverage'. This was based on 27 investigations.", [service](https://assets.publishing.service.gov.uk/media/685559d05225e4ed0bf3ce54/National_Audit_on_Group-based_Child_Sexual_Exploitation_and_Abuse.pdf) [justiceinspectorates](https://hmicfrs.justiceinspectorates.gov.uk/publication-html/effectiveness-of-police-and-law-enforcement-response-to-group-based-child-sexual-exploitation/) [gov.uk](https://www.gov.uk/government/publications/national-audit-on-group-based-child-sexual-exploitation-and-abuse/national-audit-on-group-based-child-sexual-exploitation-and-abuse-accessible)
    "add evidence `src_cse_casey_auditpdf_2025` to `cse_claim_afzalissue`: direction for, relevance 0.6, p.42. 'Many cases of group-based child sexual exploitation have involved men from Asian or Pakistani ethnic backgrounds (with exceptions always present...)'. [service](https://assets.publishing.service.gov.uk/media/685559d05225e4ed0bf3ce54/National_Audit_on_Group-based_Child_Sexual_Exploitation_and_Abuse.pdf) [gov.uk](https://www.gov.uk/government/publications/national-audit-on-group-based-child-sexual-exploitation-and-abuse/national-audit-on-group-based-child-sexual-exploitation-and-abuse-accessible) This is the audit's reading of cases, not a count.",
    "add evidence `src_cse_casey_auditpdf_2025` to `cse_claim_afzalissue`: direction against, relevance 0.4, p.37. The audit quotes Home Office 2020: 'it is likely that no one community or culture is uniquely predisposed to offending'. The same passage notes over-representation of Asian and Black offenders in several studies.", [service](https://assets.publishing.service.gov.uk/media/685559d05225e4ed0bf3ce54/National_Audit_on_Group-based_Child_Sexual_Exploitation_and_Abuse.pdf) [service](https://assets.publishing.service.gov.uk/media/684ffae201d3b0e7b62da722/National_Audit_on_Group-based_Child_Sexual_Exploitation_and_Abuse.pdf) [gov.uk](https://www.gov.uk/government/publications/national-audit-on-group-based-child-sexual-exploitation-and-abuse/national-audit-on-group-based-child-sexual-exploitation-and-abuse-accessible)
    "add evidence `src_cse_twfy_casey_2025` to `cse_claim_local`: direction for, relevance 0.5, Home Secretary's statement 16 Jun 2025. [newsonair](https://www.newsonair.gov.in/uk-launches-national-inquiry-into-child-sex-abuse-by-pakistani-origin-grooming-gangs) 'the audit identifies clear evidence of over-representation among suspects of Asian and Pakistani-heritage men' in local data from three police forces. [theyworkforyou](https://www.theyworkforyou.com/debates/?id=2025-06-16b.25.0) [euronews](https://euronews.com/my-europe/2025/06/18/police-in-england-and-wales-to-collect-ethnicity-data-in-child-sexual-abuse-cases) [parliament](https://hansard.parliament.uk/commons/2025-06-16/debates/51C5DFD1-9C32-4A85-AB4F-4EF38EE7CA1A/ChildSexualExploitationCaseyReport) This is a ministerial summary, so it is not independent of the audit.",
    "TASK E — status at 2 Dec 2026: the opened GOV.UK ministers page (updated 1 Dec 2026) shows Andy Burnham as PM. Its search extract lists Satvir Kaur as Minister for Safeguarding and VAWG; re-check, as the opened text was truncated. Women's Aid CEO Farah Nazeer, in a search snippet: 'We warmly welcome Satvir Kaur to her new role as the Minister for Safeguarding, Violence Against Women and Girls and Equalities.' Search results only, NOT opened (Wikipedia, not citable, and ukfactcheck.com) give Kaur's appointment as 22 July 2026 by PM Andy Burnham. The GOV.UK role page (https://www.gov.uk/government/ministers/parliamentary-under-secretary-of-state--244) could not be fetched. SNIPPETS ONLY: Jess Phillips held the post 9 Jul 2024–12 May 2026 and resigned during the May 2026 leadership crisis; Natalie Fleet held it 12 May–22 Jul 2026. So yes, Phillips left the post in May 2026 per snippets, but this is not confirmed from an opened source. National inquiry: no new opened source beyond items on file (cse_setup 13 Apr 2026, cse_schedule 18 Nov 2026). Snippets show a Home Affairs Committee session with Baroness Longfield, Zoë Billingham and Eleanor Kelly on 19 May 2026.", [parliament](https://committees.parliament.uk/oralevidence/17610/pdf/)
    "Source counts (this delta, opened sources only). Failure reasons (cse_topic_failure): 4 sources (src_cse_gmca_spanreport_2024, src_cse_casey_auditpdf_2025, src_cse_itv_samsmith_2022, src_cse_peterborough_overview_2016), of which 2 are independent of the claimants (Rochdale review, Peterborough overview). The Casey audit is authored by a claimant, and the ITV piece is the claimant's own platform. Ethnicity (cse_topic_ethnic): 2 sources (src_cse_gmca_census_eth_2023, src_cse_casey_auditpdf_2025), of which 1 is independent of the claimants (GMCA briefing). Adequacy of response (cse_topic_response): 4 sources (src_cse_itv_walkerroberts_2025, src_cse_twfy_casey_2025, src_cse_casey_auditpdf_2025, src_cse_govuk_ministers_2026), of which 1 is independent (GOV.UK ministers page, status only); TWFY carries claimant Cooper's statement. Case record (no debate side): src_cse_cps_stovewood_nov2026.",
    "Run H status: NOT complete. Still to do: (1) official ONS/Nomis TS021 counts for E08000003 and Greater Manchester (Pakistani, Asian total, White total, White British, usual residents) and the comparator check against cse_gmcomparison, including the possible Manchester-vs-Greater-Manchester 20.9% mislabel; (2) The Telegraph Danczuk article URL/archive, and the exact URL of the GMCA book-of-condolence page confirming Tony Lloyd's death on 17 January 2024; (3) Casey audit Chapter 4 pages 61–87 opened with page numbers; (4) CBP-10613 and CBP-10208 opened; (5) Oxfordshire Cabinet pack opened or archived; (6) Sky News originals; (7) Braverman Mail on Sunday date; (8) the Cabinet Office meetings CSV; (9) own-name Rochdale, Bradford (Goddard) and Woodhouse book evidence; (10) an opened source for the 2026 minister changes."
  ]
}
```