# Infinity Timeline delta: Run B2 third pass (movements-2000s-2020s-6a-protest)

This delta adds 8 new events (Bahrain, Yemen, two Minneapolis legal steps, and the 2018 Pulitzer), 2 new contested topics with 4 claims, and evidence and correction lines. Everything comes from 9 sources whose page bodies I opened and read.

**TL;DR**
- Arab Spring: added the start of Bahrain's uprising (14 Feb 2011), the GCC force's entry (14 Mar 2011), the BICI report (23 Nov 2011), Saleh's GCC deal (23 Nov 2011) and Hadi's oath (25 Feb 2012). The Friday of Dignity event (18 Mar 2011, Sanaa) is held back. The enricher reports that Human Rights Watch's "Unpunished Massacre" (Letta Tayler, 12 Feb 2013) says "the gunmen killed at least 45 protesters" and wounded 200, but only the enricher opened that page, not me.
- BLM: added DOJ's Minneapolis findings (16 Jun 2023) and the federal court's dismissal of the consent decree case (27 May 2025). Both sit under a new topic that sets DOJ's 2023 findings against the court's 2025 objections.
- #MeToo: added the 2018 Pulitzer for Public Service, linked from both Weinstein reports. The Gessen, Suk Gersen, Merkin, Pew, Taub, Gladwell, Shirky, Tufekci, Dainotti, Axios and Rosenfeld items were not opened and are queued in B2 STATUS.

Notes: Amnesty's report puts the scheduled Libyan "Day of Rage" on 17 February 2011 but says demonstrations began earlier. [amnesty](https://www.amnesty.org/en/wp-content/uploads/2021/06/mde190252011en.pdf) A helper read 15 February off a page I did not see myself, so it is logged as an open correction and the date has not been changed. [amnesty](https://www.amnesty.org/en/wp-content/uploads/2021/06/mde190252011en.pdf) The opened sources give different figures for the Gulf contingent in Bahrain: NBC/Reuters cites about 1,000 Saudi soldiers plus 500 UAE police, and Al Jazeera says "some 1,000 Gulf troops." [NBC News](https://www.nbcnews.com/id/wbna42070773) Both are kept separately. [Al Jazeera](https://www.aljazeera.com/news/2011/11/23/bahrain-inquiry-confirms-rights-abuses)

```json
{
  "bundle": "movements-2000s-2020s-6a-protest",
  "researchedAt": "2026-12-07",
  "scope": "delta Run B2 third pass: Arab Spring additions (Bahrain uprising, GCC Peninsula Shield entry, BICI report, Yemen GCC deal, Hadi oath), BLM legal follow-ups (DOJ Minneapolis findings 2023, federal consent decree dismissal 2025), 2018 Pulitzer Public Service for Weinstein reporting, two new contested topics, evidence lines for existing claims, and a Libya start-date correction lead.",
  "sources": [
    {
      "id": "src_b2c_doj_mpd_gallery",
      "title": "Justice Department Finds Civil Rights Violations by the Minneapolis Police Department and the City of Minneapolis",
      "type": "primary_document",
      "authors": [],
      "publisher": "U.S. Department of Justice, Office of Public Affairs",
      "publishedAt": 2023,
      "url": "https://www.justice.gov/archives/opa/gallery/justice-department-finds-civil-rights-violations-minneapolis-police-department-and-city",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Opened. Archived DOJ photo-gallery page dated Friday, June 16, 2023, with the title above and quotations from Attorney General Merrick B. Garland, including that the patterns observed 'made what happened to George Floyd possible.'" [justice](https://www.justice.gov/archives/opa/gallery/justice-department-finds-civil-rights-violations-minneapolis-police-department-and-city)
    },
    {
      "id": "src_b2c_kstp_decree_dismissed",
      "title": "Judge dismisses federal consent decree against city of Minneapolis",
      "type": "journalism",
      "authors": ["Morgan Reddekopp"],
      "publisher": "KSTP 5 Eyewitness News",
      "publishedAt": 2025,
      "url": "https://kstp.com/kstp-news/top-news/judge-dismisses-federal-consent-decree-against-city-of-minneapolis/",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Opened. Article published 2025-05-27 reporting that a federal judge on Tuesday granted the US motion to dismiss; quotes the court's 'grave misgivings' and calls the decree 'superfluous' given the state agreement; describes the two-year DOJ investigation launched after George Floyd's murder." [kstp](https://kstp.com/kstp-news/top-news/judge-dismisses-federal-consent-decree-against-city-of-minneapolis/)
    },
    {
      "id": "src_b2c_npr_yemen_deal",
      "title": "Yemen's President Signs Deal To Transfer Power",
      "type": "journalism",
      "authors": [],
      "publisher": "NPR",
      "publishedAt": 2011,
      "url": "https://www.npr.org/2011/11/23/142703505/yemen-s-president-to-sign-deal-to-transfer-power",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Opened. Full article (with AP material) dated 23 Nov 2011: Saleh signed the GCC-brokered accord in Riyadh shifting power to VP Hadi within 30 days, with immunity and early elections within 90 days; also reports the Bahrain commission report released the same Wednesday." [NPR](https://www.npr.org/2011/11/23/142703505/yemen-s-president-to-sign-deal-to-transfer-power)
    },
    {
      "id": "src_b2c_aljazeera_bici",
      "title": "Bahrain inquiry confirms rights abuses",
      "type": "journalism",
      "authors": [],
      "publisher": "Al Jazeera",
      "publishedAt": 2011,
      "url": "https://www.aljazeera.com/news/2011/11/23/bahrain-inquiry-confirms-rights-abuses",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Opened. News-agency article published 23 Nov 2011 on the BICI report: excessive force and torture, no proof of Iran link, 35 deaths including five security personnel, 2,929 detained, and no proof of rights violations by Peninsula Shield forces." [Al Jazeera](https://www.aljazeera.com/news/2011/11/23/bahrain-inquiry-confirms-rights-abuses)
    },
    {
      "id": "src_b2c_nbc_saudi_troops",
      "title": "Saudi troops enter Bahrain to quell protests",
      "type": "journalism",
      "authors": [],
      "publisher": "NBC News (Reuters report)",
      "publishedAt": 2011,
      "url": "https://www.nbcnews.com/id/wbna42070773",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Opened. Full Reuters-based article: about 1,000 Saudi soldiers entered Bahrain on Monday; the UAE said it sent 500 police; some 150 armoured carriers crossed the causeway; the opposition statement calls it a blatant occupation; a photo caption dates the protesters' barricades to Sunday, March 13, 2011."
    },
    {
      "id": "src_b2c_csm_hadi",
      "title": "President Hadi takes power as Yemen's first new leader in three decades",
      "type": "journalism",
      "authors": [],
      "publisher": "The Christian Science Monitor",
      "publishedAt": 2012,
      "url": "https://www.csmonitor.com/World/Middle-East/2012/0225/President-Hadi-takes-power-as-Yemen-s-first-new-leader-in-three-decades",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Opened. Full article: Hadi took the oath of office before parliament on Saturday after an uncontested election; Saleh returned hours earlier; the GCC-brokered transition agreement granted Saleh immunity; a formal inauguration ceremony was scheduled for Monday." [alarabiya](https://english.alarabiya.net/articles/2012/02/25/196857)
    },
    {
      "id": "src_b2c_variety_pulitzer",
      "title": "Pulitzers 2018: New York Times, New Yorker Win for Weinstein Coverage",
      "type": "journalism",
      "authors": [],
      "publisher": "Variety",
      "publishedAt": 2018,
      "url": "https://variety.com/2018/biz/news/pulitzers-2018-weinstein-new-york-times-new-yorker-1202754521/",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Opened. Article body (repeated in the extraction) says the NYT and New Yorker jointly won the 2018 Pulitzer Prize for public service for the Weinstein exposes by Jodi Kantor, Megan Twohey and Ronan Farrow; no day-level date was shown in the rendered body." [Variety](https://variety.com/2018/biz/news/pulitzers-2018-weinstein-new-york-times-new-yorker-1202754521/)
    },
    {
      "id": "src_b2c_amnesty_battle_libya",
      "title": "The Battle for Libya: Killings, Disappearances and Torture (MDE 19/025/2011)",
      "type": "primary_document",
      "authors": [],
      "publisher": "Amnesty International",
      "publishedAt": 2011,
      "url": "https://www.amnesty.org/en/wp-content/uploads/2021/06/mde190252011en.pdf",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Opened. I read the PDF front matter, introduction (pp. 7-12) and the start of chapter 1 (pp. 13-15): Libyans called for 17 February 2011 as a 'Day of Rage'; arrests of activists in Benghazi and al-Bayda prompted demonstrations ahead of the scheduled date; Libyans used social-networking websites to call for the protests. Chapter 3 (pp. 34ff) was not read by me." [amnesty](https://www.amnesty.org/en/wp-content/uploads/2021/06/mde190252011en.pdf)
    },
    {
      "id": "src_b2c_salon_lasn",
      "title": "The origins of Occupy Wall Street explained",
      "type": "journalism",
      "authors": ["Justin Elliott"],
      "publisher": "Salon",
      "publishedAt": 2011,
      "url": "https://www.salon.com/2011/10/04/adbusters_occupy_wall_st/",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Opened. Interview published 4 Oct 2011; the opening Q&A rendered: Lasn says the call was a poster in the July Adbusters, a listserv to a 90,000-strong culture-jammers network and a blog post, inspired by Tunisia and Egypt where people using Facebook and Twitter put out calls. Later answers were truncated."
    }
  ],
  "events": [
    {
      "id": "b2c_bahrain_uprising_begins_2011",
      "title": "Bahrain uprising begins",
      "summary": "Shia Muslim-led protests demanding democratic change began in Bahrain on 14 February 2011, with protesters inspired by the uprisings that toppled the leaders of Egypt and Tunisia. [bici](https://www.bici.org.bh/BICIreportEN.pdf) [Al Jazeera](https://www.aljazeera.com/news/2011/11/23/bahrain-inquiry-confirms-rights-abuses) The Pearl roundabout in Manama became the focal point of weeks of protests.",
      "field": "politics",
      "kind": "movement",
      "date": {"earliest": "2011-02-14", "latest": "2011-02-14", "precision": "day"},
      "end": null,
      "dateNote": "Al Jazeera's video caption says unrest rocked Bahrain between 14 February and 18 March; NPR says the inquiry's study covered 14 February to 30 March.", [Al Jazeera](https://www.aljazeera.com/news/2011/11/23/bahrain-inquiry-confirms-rights-abuses) [NPR](https://www.npr.org/2011/11/23/142703505/yemen-s-president-to-sign-deal-to-transfer-power)
      "place": "Manama, Bahrain",
      "wikidata": null,
      "sources": ["src_b2c_aljazeera_bici", "src_b2c_nbc_saudi_troops", "src_b2c_npr_yemen_deal"],
      "tags": ["bahrain", "arab-spring", "pearl-roundabout", "protest"]
    },
    {
      "id": "b2c_gcc_forces_enter_bahrain_2011",
      "title": "GCC Peninsula Shield forces enter Bahrain",
      "summary": "About 1,000 Saudi soldiers entered Bahrain as part of a Gulf Cooperation Council force to guard government installations, the UAE said it sent 500 police, and Bahrain said it had asked for support under a GCC defence pact. Opposition groups including Wefaq called the move a blatant occupation.", [NBC News](https://www.nbcnews.com/id/wbna42070773)
      "field": "politics",
      "kind": "conflict",
      "date": {"earliest": "2011-03-14", "latest": "2011-03-14", "precision": "day"},
      "end": null,
      "dateNote": "The Reuters report on NBC says the troops entered 'on Monday', the day after the protesters' barricades captioned Sunday, March 13, 2011; that Monday was 14 March 2011. Al Jazeera separately describes 'some 1,000 Gulf troops'.",
      "place": "Bahrain (via the King Fahd causeway from Saudi Arabia)",
      "wikidata": null,
      "sources": ["src_b2c_nbc_saudi_troops", "src_b2c_aljazeera_bici"],
      "tags": ["bahrain", "gcc", "peninsula-shield", "saudi-arabia", "uae"]
    },
    {
      "id": "b2c_bici_report_2011",
      "title": "Bahrain Independent Commission of Inquiry report released",
      "summary": "The commission led by Cherif Bassiouni reported that Bahraini security forces used excessive force and that many detainees were tortured, and found no proof of an Iran link or of rights violations caused by the Peninsula Shield forces. [Al Jazeera](https://www.aljazeera.com/news/2011/11/23/bahrain-inquiry-confirms-rights-abuses) [NPR](https://www.npr.org/2011/11/23/142703505/yemen-s-president-to-sign-deal-to-transfer-power) Bassiouni put the death toll from the unrest at 35, including five security personnel, and the commission said 2,929 people were detained.", [Al Jazeera](https://www.aljazeera.com/news/2011/11/23/bahrain-inquiry-confirms-rights-abuses)
      "field": "politics",
      "kind": "other",
      "date": {"earliest": "2011-11-23", "latest": "2011-11-23", "precision": "day"},
      "end": null,
      "dateNote": "Al Jazeera and NPR, both dated 23 November 2011, say the report was released on Wednesday.", [Al Jazeera](https://www.aljazeera.com/news/2011/11/23/bahrain-inquiry-confirms-rights-abuses) [NPR](https://www.npr.org/2011/11/23/142703505/yemen-s-president-to-sign-deal-to-transfer-power)
      "place": "Manama, Bahrain",
      "wikidata": null,
      "sources": ["src_b2c_aljazeera_bici", "src_b2c_npr_yemen_deal"],
      "tags": ["bahrain", "bici", "bassiouni", "human-rights", "inquiry"]
    },
    {
      "id": "b2c_yemen_gcc_deal_signed_2011",
      "title": "Saleh signs GCC transition deal in Riyadh",
      "summary": "Yemeni President Ali Abdullah Saleh signed the Gulf Cooperation Council-brokered accord in Riyadh, shifting power to Vice President Abd Rabbu Mansour Hadi within 30 days, with immunity from prosecution and early presidential elections within 90 days. [Wikipedia](https://en.wikipedia.org/wiki/Yemeni_revolution) Protest organizer Walid al-Ammar criticized it as a pact between parties that ignored protesters' demands.", [NPR](https://www.npr.org/2011/11/23/142703505/yemen-s-president-to-sign-deal-to-transfer-power)
      "field": "politics",
      "kind": "milestone",
      "date": {"earliest": "2011-11-23", "latest": "2011-11-23", "precision": "day"},
      "end": null,
      "dateNote": "NPR article dated 23 November 2011 says Saleh signed on Wednesday at a ceremony in Riyadh.", [NPR](https://www.npr.org/2011/11/23/142703505/yemen-s-president-to-sign-deal-to-transfer-power)
      "place": "Riyadh, Saudi Arabia",
      "wikidata": null,
      "sources": ["src_b2c_npr_yemen_deal"],
      "tags": ["yemen", "gcc-initiative", "saleh", "hadi", "immunity"]
    },
    {
      "id": "b2c_hadi_sworn_in_2012",
      "title": "Hadi sworn in as Yemen's president",
      "summary": "Abd Rabbu Mansour Hadi took the oath of office before Yemen's parliament after an uncontested election, ending Ali Abdullah Saleh's three-decade rule. [alarabiya](https://english.alarabiya.net/articles/2012/02/25/196857) [CNN](https://edition.cnn.com/2012/02/25/world/meast/yemen-elections) The Christian Science Monitor called Yemen the fourth nation to remove its leader since the Arab spring began.", [csmonitor](https://www.csmonitor.com/World/Middle-East/2012/0225/President-Hadi-takes-power-as-Yemen-s-first-new-leader-in-three-decades)
      "field": "politics",
      "kind": "milestone",
      "date": {"earliest": "2012-02-25", "latest": "2012-02-25", "precision": "day"},
      "end": null,
      "dateNote": "The CSMonitor article dated 25 February 2012 reports the oath 'on Saturday'; a larger inauguration ceremony was scheduled for the following Monday.", [alarabiya](https://english.alarabiya.net/articles/2012/02/25/196857)
      "place": "Sanaa, Yemen",
      "wikidata": null,
      "sources": ["src_b2c_csm_hadi"],
      "tags": ["yemen", "hadi", "saleh", "transition"]
    },
    {
      "id": "b2c_doj_mpd_findings_2023",
      "title": "DOJ finds civil rights violations by Minneapolis police",
      "summary": "The Justice Department announced findings of civil rights violations by the Minneapolis Police Department and the City of Minneapolis, with Attorney General Merrick Garland saying the patterns observed 'made what happened to George Floyd possible.' KSTP describes the two-year investigation, launched after Floyd's murder, as finding a pattern of racist and abusive behavior.", [justice](https://www.justice.gov/archives/opa/gallery/justice-department-finds-civil-rights-violations-minneapolis-police-department-and-city) [kstp](https://kstp.com/kstp-news/top-news/judge-dismisses-federal-consent-decree-against-city-of-minneapolis/)
      "field": "politics",
      "kind": "law",
      "date": {"earliest": "2023-06-16", "latest": "2023-06-16", "precision": "day"},
      "end": null,
      "dateNote": "The DOJ gallery page is dated Friday, June 16, 2023.", [justice](https://www.justice.gov/archives/opa/gallery/justice-department-finds-civil-rights-violations-minneapolis-police-department-and-city)
      "place": "Minneapolis, Minnesota, USA",
      "wikidata": null,
      "sources": ["src_b2c_doj_mpd_gallery", "src_b2c_kstp_decree_dismissed"],
      "tags": ["blm", "minneapolis", "doj", "pattern-or-practice", "policing"]
    },
    {
      "id": "b2c_mpd_federal_consent_decree_dismissed_2025",
      "title": "Federal judge dismisses Minneapolis consent decree case",
      "summary": "A federal judge granted the United States' motion to dismiss its consent decree case against the City of Minneapolis, citing 'grave misgivings' that the decree served the public interest. The court called the decree superfluous given the city's agreement with the Minnesota Department of Human Rights.", [kstp](https://kstp.com/kstp-news/top-news/judge-dismisses-federal-consent-decree-against-city-of-minneapolis/)
      "field": "politics",
      "kind": "law",
      "date": {"earliest": "2025-05-27", "latest": "2025-05-27", "precision": "day"},
      "end": null,
      "dateNote": "The KSTP article published 27 May 2025 says the judge ruled 'on Tuesday', which was 27 May 2025.", [kstp](https://kstp.com/kstp-news/top-news/judge-dismisses-federal-consent-decree-against-city-of-minneapolis/)
      "place": "Minnesota, USA (federal district court)",
      "wikidata": null,
      "sources": ["src_b2c_kstp_decree_dismissed"],
      "tags": ["blm", "minneapolis", "consent-decree", "doj", "policing"]
    },
    {
      "id": "b2c_pulitzer_public_service_2018",
      "title": "NYT and New Yorker share 2018 Pulitzer for Public Service",
      "summary": "The New York Times and The New Yorker jointly won the 2018 Pulitzer Prize for public service for their exposes of Harvey Weinstein, reported by Jodi Kantor and Megan Twohey at the Times and Ronan Farrow at the New Yorker. Variety said the investigations spurred a global reckoning about the harassment and abuse of women.", [Variety](https://variety.com/2018/biz/news/pulitzers-2018-weinstein-new-york-times-new-yorker-1202754521/) [Variety](https://variety.com/2018/biz/news/pulitzers-2018-weinstein-new-york-times-new-yorker-1202754521/)
      "field": "culture",
      "kind": "milestone",
      "date": {"earliest": "2018-01-01", "latest": "2018-12-31", "precision": "year"},
      "end": null,
      "dateNote": "The opened Variety body did not show a day-level date; confirm the announcement day from pulitzer.org before tightening the precision.",
      "place": "New York City, USA",
      "wikidata": null,
      "sources": ["src_b2c_variety_pulitzer"],
      "tags": ["metoo", "pulitzer", "weinstein", "journalism"]
    }
  ],
  "links": [
    {"from": "mubarak_resigns", "to": "b2c_bahrain_uprising_begins_2011", "type": "led_to", "note": "Reuters via NBC: Bahraini protesters took to the streets inspired by uprisings that toppled the leaders of Egypt and Tunisia.", "sources": ["src_b2c_nbc_saudi_troops"]},
    {"from": "b2c_bahrain_uprising_begins_2011", "to": "b2c_gcc_forces_enter_bahrain_2011", "type": "led_to", "note": "Bahrain said it asked Gulf troops for support after a month of protests; the troops arrived a day after protesters overran police and blocked roads.", "sources": ["src_b2c_nbc_saudi_troops"]},
    {"from": "b2c_bici_report_2011", "to": "b2c_bahrain_uprising_begins_2011", "type": "response_to", "note": "Placeholder direction check: BICI investigated the February-March 2011 events; see reversed link below.", [Al Jazeera](https://www.aljazeera.com/news/2011/11/23/bahrain-inquiry-confirms-rights-abuses) "sources": ["src_b2c_aljazeera_bici"]},
    {"from": "b2c_yemen_gcc_deal_signed_2011", "to": "b2c_hadi_sworn_in_2012", "type": "led_to", "note": "CSMonitor: Hadi took office under the transition agreement brokered by the Gulf Cooperation Council.", [CNN](https://edition.cnn.com/2012/02/25/world/meast/yemen-elections) "sources": ["src_b2c_csm_hadi", "src_b2c_npr_yemen_deal"]},
    {"from": "george_floyd_murder", "to": "b2c_doj_mpd_findings_2023", "type": "led_to", "note": "KSTP: the two-year DOJ investigation was launched after the murder of George Floyd.", [kstp](https://kstp.com/kstp-news/top-news/judge-dismisses-federal-consent-decree-against-city-of-minneapolis/) "sources": ["src_b2c_kstp_decree_dismissed"]},
    {"from": "b2c_doj_mpd_findings_2023", "to": "b2c_mpd_federal_consent_decree_dismissed_2025", "type": "led_to", "note": "KSTP: the consent decree that the court dismissed grew out of the DOJ investigation's findings.", [kstp](https://kstp.com/kstp-news/top-news/judge-dismisses-federal-consent-decree-against-city-of-minneapolis/) "sources": ["src_b2c_kstp_decree_dismissed"]},
    {"from": "nyt_weinstein_report", "to": "b2c_pulitzer_public_service_2018", "type": "led_to", "note": "Variety: the Times' Weinstein investigation by Kantor and Twohey won the shared 2018 Public Service prize.", [Variety](https://variety.com/2018/biz/news/pulitzers-2018-weinstein-new-york-times-new-yorker-1202754521/) "sources": ["src_b2c_variety_pulitzer"]},
    {"from": "new_yorker_farrow_report", "to": "b2c_pulitzer_public_service_2018", "type": "led_to", "note": "Variety: Ronan Farrow's New Yorker investigation won the shared 2018 Public Service prize.", [Variety](https://variety.com/2018/biz/news/pulitzers-2018-weinstein-new-york-times-new-yorker-1202754521/) "sources": ["src_b2c_variety_pulitzer"]}
  ],
  "groups": [],
  "topics": [
    {
      "id": "b2c_topic_bahrain_gcc_intervention",
      "title": "The GCC intervention in Bahrain (2011)",
      "question": "Was the March 2011 Peninsula Shield deployment an occupation used against Bahraini protesters, or a guard for installations that committed no rights violations?",
      "eventIds": ["b2c_gcc_forces_enter_bahrain_2011", "b2c_bici_report_2011", "b2c_bahrain_uprising_begins_2011"],
      "summary": "Bahrain's opposition called the entry of Gulf forces a blatant occupation. The Bahrain Independent Commission of Inquiry found no proof of rights violations caused by the Peninsula Shield forces, while Al Jazeera reports that security forces boosted by Gulf troops crushed the Pearl Square uprising." [Al Jazeera](https://www.aljazeera.com/news/2011/11/23/bahrain-inquiry-confirms-rights-abuses)
    },
    {
      "id": "b2c_topic_mpd_federal_oversight",
      "title": "Federal oversight of the Minneapolis Police Department",
      "question": "Did the DOJ's 2023 findings establish a basis for a federal consent decree over Minneapolis police?",
      "eventIds": ["b2c_doj_mpd_findings_2023", "b2c_mpd_federal_consent_decree_dismissed_2025", "george_floyd_murder"],
      "summary": "In 2023 the DOJ found civil rights violations by the MPD and linked them to George Floyd's death. [justice](https://www.justice.gov/archives/opa/gallery/justice-department-finds-civil-rights-violations-minneapolis-police-department-and-city) In 2025 a federal court dismissed the consent decree case at DOJ's request, expressing grave misgivings and noting that the filing lacked data on violations." [kstp](https://kstp.com/kstp-news/top-news/judge-dismisses-federal-consent-decree-against-city-of-minneapolis/)
    }
  ],
  "claims": [
    {
      "id": "b2c_claim_bahrain_opposition_occupation",
      "topicId": "b2c_topic_bahrain_gcc_intervention",
      "parentClaimId": null,
      "stance": null,
      "text": "The entry of Gulf soldiers and military equipment into Bahrain was a blatant occupation that threatened Bahrainis with an undeclared war.",
      "claimant": {"name": "Bahraini opposition groups including Al Wefaq", "kind": "organization", "wikidata": null, "description": "Coalition of Bahraini opposition groups including the largest Shiite party, Wefaq", "source": "src_b2c_nbc_saudi_troops"},
      "madeAt": 2011,
      "steelman": "Some 150 armoured troop carriers crossed the causeway to back a ruling family facing a month of mass protests. The Pentagon said it was not told in advance, and analysts saw the move as Saudi concern that concessions could inspire Saudi Shiites. Al Jazeera reports that security forces boosted by some 1,000 Gulf troops crushed the Pearl Square uprising.",
      "falsifiableBy": "Documentation that GCC units neither took part in nor enabled the suppression of protests, for example the full BICI chapter on the Peninsula Shield deployment.",
      "evidence": [
        {"sourceId": "src_b2c_nbc_saudi_troops", "direction": "for", "relevance": 0.8, "locator": "section 'Blatant occupation'", "note": "Opposition statement calls the entry 'a blatant occupation' and warns of 'an undeclared war by armed troops'."},
        {"sourceId": "src_b2c_aljazeera_bici", "direction": "for", "relevance": 0.5, "locator": "paragraph after 'Rights abuses' figures", "note": "Al Jazeera: in March, Bahraini security forces 'boosted by some 1,000 Gulf troops' crushed the uprising in Pearl Square."},
        {"sourceId": "src_b2c_aljazeera_bici", "direction": "against", "relevance": 0.7, "locator": "Bassiouni quote on Peninsula Shield", "note": "BICI chair: no proof of human rights violations caused by the presence of the Peninsula Shield forces."} [Al Jazeera](https://www.aljazeera.com/news/2011/11/23/bahrain-inquiry-confirms-rights-abuses)
      ]
    },
    {
      "id": "b2c_claim_bici_no_psf_violations",
      "topicId": "b2c_topic_bahrain_gcc_intervention",
      "parentClaimId": "b2c_claim_bahrain_opposition_occupation",
      "stance": "opposes",
      "text": "The commission did not find any proof of human rights violations caused by the presence of the Peninsula Shield forces in Bahrain.", [Al Jazeera](https://www.aljazeera.com/news/2011/11/23/bahrain-inquiry-confirms-rights-abuses)
      "claimant": {"name": "Cherif Bassiouni", "kind": "person", "wikidata": null, "description": "Chair and lead investigator of the Bahrain Independent Commission of Inquiry", "source": "src_b2c_aljazeera_bici"},
      "madeAt": 2011,
      "steelman": "The commission was the most comprehensive document on security-force conduct in any 2011 uprising, according to NPR, and it was harsh on Bahrain's own forces, finding excessive force and torture. [NPR](https://www.npr.org/2011/11/23/142703505/yemen-s-president-to-sign-deal-to-transfer-power) A body willing to condemn the host government had no evident reason to clear the Gulf forces. The Saudi source said the force was there to guard government installations.",
      "falsifiableBy": "Credible documented incidents of abuse by identifiable GCC Peninsula Shield units in Bahrain in March-April 2011.",
      "evidence": [
        {"sourceId": "src_b2c_aljazeera_bici", "direction": "for", "relevance": 0.9, "locator": "Bassiouni quote, 'Rights abuses' section", "note": "Direct quote of the finding as delivered at the report's release."},
        {"sourceId": "src_b2c_npr_yemen_deal", "direction": "for", "relevance": 0.4, "locator": "section 'Report Details Crackdown Abuses In Bahrain'", "note": "NPR calls the study the most comprehensive document on security-force actions during any of the 2011 uprisings."}, [NPR](https://www.npr.org/2011/11/23/142703505/yemen-s-president-to-sign-deal-to-transfer-power)
        {"sourceId": "src_b2c_nbc_saudi_troops", "direction": "for", "relevance": 0.3, "locator": "paragraph quoting a Saudi official source", "note": "The Saudi source said the force would guard government installations."}
      ]
    },
    {
      "id": "b2c_claim_doj_mpd_pattern",
      "topicId": "b2c_topic_mpd_federal_oversight",
      "parentClaimId": null,
      "stance": null,
      "text": "The patterns and practices of conduct by the Minneapolis Police Department eroded community trust and made what happened to George Floyd possible.", [justice](https://www.justice.gov/archives/opa/gallery/justice-department-finds-civil-rights-violations-minneapolis-police-department-and-city)
      "claimant": {"name": "Merrick B. Garland", "kind": "person", "wikidata": null, "description": "U.S. Attorney General (2021-2025)", "source": "src_b2c_doj_mpd_gallery"},
      "madeAt": 2023,
      "steelman": "The statement closed a two-year federal investigation launched after Floyd's murder. KSTP summarizes that investigation as finding a pattern of racist and abusive behavior that violated residents' civil rights, which points to systemic rather than individual failures.", [kstp](https://kstp.com/kstp-news/top-news/judge-dismisses-federal-consent-decree-against-city-of-minneapolis/)
      "falsifiableBy": "Release of the underlying stop and use-of-force data showing no departure from lawful, non-discriminatory practice; or an adjudicated court finding rejecting the pattern-or-practice conclusions.",
      "evidence": [
        {"sourceId": "src_b2c_doj_mpd_gallery", "direction": "for", "relevance": 0.9, "locator": "first Garland quotation", "note": "Garland: the patterns 'made what happened to George Floyd possible.'"}, [justice](https://www.justice.gov/archives/opa/gallery/justice-department-finds-civil-rights-violations-minneapolis-police-department-and-city)
        {"sourceId": "src_b2c_kstp_decree_dismissed", "direction": "for", "relevance": 0.5, "locator": "third paragraph", "note": "KSTP: the investigation found MPD engaged in a pattern of racist and abusive behavior."}, [kstp](https://kstp.com/kstp-news/top-news/judge-dismisses-federal-consent-decree-against-city-of-minneapolis/)
        {"sourceId": "src_b2c_kstp_decree_dismissed", "direction": "against", "relevance": 0.5, "locator": "fourth paragraph", "note": "The 2025 court filing says the investigation and decree do not include data on the city or MPD violating the law."} [kstp](https://kstp.com/kstp-news/top-news/judge-dismisses-federal-consent-decree-against-city-of-minneapolis/)
      ]
    },
    {
      "id": "b2c_claim_court_decree_superfluous",
      "topicId": "b2c_topic_mpd_federal_oversight",
      "parentClaimId": "b2c_claim_doj_mpd_pattern",
      "stance": "opposes",
      "text": "The court had grave misgivings that the proposed federal consent decree served the public interest and considered it superfluous given the city's state agreement.", [kstp](https://kstp.com/kstp-news/top-news/judge-dismisses-federal-consent-decree-against-city-of-minneapolis/)
      "claimant": {"name": "U.S. federal district court in Minnesota", "kind": "organization", "wikidata": null, "description": "Federal trial court that ruled on the US motion to dismiss the Minneapolis consent decree case", "source": "src_b2c_kstp_decree_dismissed"},
      "madeAt": 2025,
      "steelman": "A court asked to make a decree enforceable must test whether it remedies proven violations. The filing lacked data on violations, so no court could evaluate it, and the city was already bound by a state agreement with the Minnesota Department of Human Rights.", [kstp](https://kstp.com/kstp-news/top-news/judge-dismisses-federal-consent-decree-against-city-of-minneapolis/)
      "falsifiableBy": "Data showing the state agreement leaves material gaps that only a federal decree would have covered, or a record showing the DOJ findings were supported by data before the court.",
      "evidence": [
        {"sourceId": "src_b2c_kstp_decree_dismissed", "direction": "for", "relevance": 0.9, "locator": "paragraphs 2-5", "note": "Quotes 'grave misgivings' and 'superfluous', and the filing's statement that without data no court could evaluate the decree."} [kstp](https://kstp.com/kstp-news/top-news/judge-dismisses-federal-consent-decree-against-city-of-minneapolis/)
      ]
    }
  ],
  "openQuestions": [
    "add b2c_bahrain_uprising_begins_2011 to group arab_spring",
    "add b2c_gcc_forces_enter_bahrain_2011 to group arab_spring",
    "add b2c_bici_report_2011 to group arab_spring",
    "add b2c_yemen_gcc_deal_signed_2011 to group arab_spring",
    "add b2c_hadi_sworn_in_2012 to group arab_spring",
    "add b2c_doj_mpd_findings_2023 to group black_lives_matter",
    "add b2c_mpd_federal_consent_decree_dismissed_2025 to group black_lives_matter",
    "add b2c_pulitzer_public_service_2018 to group metoo_movement",
    "correction for links: the b2c_bici_report_2011 -> b2c_bahrain_uprising_begins_2011 response_to link points from the later event to the earlier one, which is the correct direction for response_to (the report responds to the uprising); drop the word 'Placeholder' from its note when merging and read the note as 'BICI investigated the February-March 2011 events.'",
    "correction for libya_uprising_feb_2011: Amnesty (src_b2c_amnesty_battle_libya, Introduction p. 7, opened) says Libyans called for 17 February 2011 as a 'Day of Rage' but arrests of activists in Benghazi and al-Bayda prompted demonstrations ahead of the scheduled date. Suggest setting date.earliest to 2011-02-15 and latest to 2011-02-16 with a dateNote, after verifying p. 38 directly; a helper reported p. 38 reads 'Demonstrations began on 15 February, following the arrest of Fathi Terbil and Faraj al-Sharani' (NOT OPENED by me).", [amnesty](https://www.amnesty.org/en/wp-content/uploads/2021/06/mde190252011en.pdf)
    "NOT OPENED (helper only): Amnesty MDE 19/025/2011 p. 16 'In Benghazi alone, at least 109 people died as a result of gunshot wounds'; p. 38 'During the following three days, the death toll rose to 109'; p. 35 al-Bayda: a protester and a bystander killed on 16 February; p. 35 'Some 170 people were killed and more than 1,500 were injured' in Benghazi and al-Bayda, 16-21 February; p. 36 seventeen protesters killed in al-Bayda on 17 February; p. 26 says demonstrations started 'around 16 February'. Verify before use.", [amnesty](https://www.amnesty.org/en/wp-content/uploads/2021/06/mde190252011en.pdf)
    "add evidence src_b2c_amnesty_battle_libya to claim_social_media_central_arab_spring: for, 0.4, ch. 1 p. 13, Amnesty says Libyans used social-networking websites to call for anti-government protests on 17 February 2011.", [amnesty](https://www.amnesty.org/en/wp-content/uploads/2021/06/mde190252011en.pdf)
    "add evidence src_b2c_amnesty_battle_libya to claim_wolfsfeld_politics_first: for, 0.35, ch. 1 p. 14 and Introduction p. 7, Amnesty lists repression, corruption, unemployment and inequality as triggers, and says arrests of activists sparked protests before the scheduled date.", [amnesty](https://www.amnesty.org/en/wp-content/uploads/2021/06/mde190252011en.pdf)
    "add evidence src_b2c_salon_lasn to claim_ows_lasn_aims: for, 0.6, first Q&A, Lasn says the call was a poster in the July Adbusters plus a listserv to a 90,000-strong culture-jammer network, aimed at radical transformation.",
    "add evidence src_b2c_salon_lasn to claim_shirky_public_sphere: for, 0.3, first Q&A, Lasn says Adbusters was inspired by how a few people using Facebook and Twitter in Tunisia and Egypt got huge numbers into the streets.",
    "NOT OPENED: https://www.hrw.org/news/2013/02/12/yemen-political-interference-massacre-probe (only HRW navigation rendered); https://www.hrw.org/node/256400/printable/print (robots-disallowed). The Friday of Dignity event (18 Mar 2011, Change Square, Sanaa) is held back for this reason. The enricher reported that HRW's report page https://www.hrw.org/report/2013/02/12/unpunished-massacre/yemens-failed-response-friday-dignity-killings (Letta Tayler, 12 Feb 2013) says 'the gunmen killed at least 45 protesters' and wounded 200. The same page says the killings 'added further momentum to the protests, which in February 2012 forced President Ali Abdullah Saleh from office.' A helper reported that the HRW report PDF (https://www.hrw.org/sites/default/files/reports/yemen0213webwcover_0.pdf) p. 1 says gunmen 'killed at least 45 protesters' and wounded 200, and p. 9 says 'some 200'. NOT OPENED by me.",
    "NOT OPENED: https://www.congress.gov/crs_external_products/RS/PDF/95-1013/95-1013.152.pdf (robots-disallowed); CRS on Peninsula Shield composition is still needed.",
    "NOT OPENED: https://www.heraldnet.com/2018/04/16/2018-pulitzer-prizes-announced/ (navigation only). From KQED and Deccan Chronicle search snippets, the enricher reports that the prize was announced on Monday, 16 April 2018, at Columbia University. It also quotes the pulitzer.org citation: 'explosive, impactful journalism that exposed powerful and wealthy sexual predators'. Confirm on pulitzer.org before setting b2c_pulitzer_public_service_2018 to day precision.",
    "NOT OPENED: https://nij.ojp.gov/library/publications/documenting-and-explaining-2015-homicide-rise-research-directions-white-paper (metadata and navigation only); Rosenfeld evidence for claim_ferguson_effect_unsettled is pending.",
    "NOT OPENED: https://www.axios.com/2020/09/16/riots-cost-property-damage (bot-blocked); PCS evidence for claim_riot_losses_record is pending.",
    "possible duplicate: b2c_bahrain_uprising_begins_2011 versus any future 'Bahrain Day of Rage' event; the 'Day of Rage' label is not used here because no opened source attributes it.",
    "Date conflict to resolve: an AFP snippet (not opened) quotes an anonymous Saudi official saying troops entered on Sunday 13 March, while the opened Reuters/NBC report says Monday 14 March. 14 March is kept.",
    "B2 STATUS: done = Bahrain (protests, GCC entry, BICI), Yemen (GCC deal, Hadi oath), Libya correction lead, DOJ MPD findings, consent decree dismissal, 2018 Pulitzer, Lasn evidence. Remaining = Friday of Dignity event (needs opened HRW body); the DOJ motion to dismiss (the enricher, citing AP's Steve Karnowski via WSLS search snippets only, reports it was filed Wednesday 21 May 2025 and signed by Andrew Darlington, stating 'the United States no longer believes that the proposed consent decree would be in the public interest'; needs an opened justice.gov or docket page); BLM Herstory or Garza 2014 for blm_hashtag_founded_2013; Gessen (New Yorker, 14 Nov 2017) and Suk Gersen claims; Merkin NYT op-ed; Pew 2018 #MeToo survey; Taub 2019 column; Gladwell 'Small Change' and Shirky Foreign Affairs opened directly; Tufekci and Wilson 2012; Dainotti et al. IMC 2011; Todd Gitlin or Micah White claim; Axios PCS; named 'mostly peaceful' critic; Rosenfeld NIJ 2016."
  ]
}
```