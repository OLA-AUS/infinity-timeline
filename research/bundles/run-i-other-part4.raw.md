Run I part 4 — western-immigration delta (researched 3 Dec 2026)

Bottom line: the ONS figure on file (77,000 net migration, year to June 2026) is correct. The bulletin adds immigration of 738,000, emigration of 661,000 and a revision of year-to-June-2025 net migration to 204,000. [ons](https://www.ons.gov.uk/peoplepopulationandcommunity/populationandmigration/internationalmigration/bulletins/longterminternationalmigrationprovisional/yearendingjune2026) [ons](https://www.ons.gov.uk/peoplepopulationandcommunity/populationandmigration/internationalmigration/bulletins/longterminternationalmigrationprovisional/yearendingjune2026) [ons](https://www.ons.gov.uk/peoplepopulationandcommunity/populationandmigration/internationalmigration/bulletins/longterminternationalmigrationprovisional/yearendingjune2026/pdf) [x](https://x.com/grok/status/2125950523111059677) The BKA's own PKS 2024 figures and caveats are now sourced (via bka.de and a research helper). Australia's 2013 boat decline has a documented causation dispute: ABC Fact Check and two University of Queensland analysts found the fall began after Rudd's 19 Jul 2013 PNG arrangement, not after Operation Sovereign Borders. [abc](https://www.abc.net.au/news/2013-12-10/scott-morrison-not-telling-full-story-asylum-seeker-arrivals/5119380)

Notes on method and limits (read before importing):
- Task A done: ONS (opened), BKA (direct fetch timed out twice; figures and caveats came from a research helper who opened the bka.de PKS 2024 page and an identical rehost of the BMI/BKA "Ausgewählte Zahlen im Überblick" V2.0, and they match the bka.de search extract I saw myself), College of Policing PDF (opened), link checks (partly done; see openQuestions).
- Australia done, with gaps: ANAO (robots block) and the Parliamentary Library quick guide (aph.gov.au bot block) could not be opened. Their figures appear in openQuestions only and are not used as sources.
- Sweden is done except the government press release, which redirected to the regeringen.se homepage. The Riksrevisionen audit is used instead.
- Denmark: the Rwanda joint statement is done. mig_dk_eushift (Jan 2023) is deferred to part 5, because every candidate page was snippet-only or blocked.
- No figure here is averaged, summed or estimated. Each figure states what it counts.
- A few context points in the JSON (timing of Indonesia's visa change for Iranians; the April 2021 Denmark–Rwanda MoU and April 2022 talks; Sweden's border controls running to 11 May 2027 per Xinhua and Reuters) come from search snippets, not pages I opened. Each is marked in place.

```json
{
  "bundle": "western-immigration",
  "researchedAt": "2026-12-03",
  "scope": "delta: Run I part 4 — task A data checks (ONS YE Jun 2026, BKA PKS 2024, duplicate College of Policing source, CI link replacements), Australia (OSB, PNG RRA, causation claims), Sweden (border controls, ID checks, 2021 law change, asylum counts), Denmark (Rwanda joint statement)",
  "sources": [
    {
      "id": "src_mig_ons_ltim_jun26",
      "title": "Long-term international migration, provisional: year ending June 2026",
      "type": "primary_document",
      "authors": ["Office for National Statistics, Migration Statistics team"],
      "publisher": "Office for National Statistics",
      "publishedAt": 2026,
      "url": "https://www.ons.gov.uk/peoplepopulationandcommunity/populationandmigration/internationalmigration/bulletins/longterminternationalmigrationprovisional/yearendingjune2026",
      "isbn": null,
      "doi": null,
      "funders": ["UK Government (UK Statistics Authority)"],
      "notes": "Opened 3 Dec 2026. Released 26 Nov 2026; [ons](https://www.ons.gov.uk/peoplepopulationandcommunity/populationandmigration/internationalmigration/bulletins/longterminternationalmigrationprovisional/yearendingjune2026) next release 27 May 2027. ONS is the UK's national statistical institute, publicly funded and independent of ministers under the UK Statistics Authority. Official statistics in development. ONS states the latest four year-ending periods are provisional. [ons](https://www.ons.gov.uk/peoplepopulationandcommunity/populationandmigration/internationalmigration/bulletins/longterminternationalmigrationprovisional/yearendingjune2026) [ons](https://www.ons.gov.uk/releases/longterminternationalmigrationprovisionalyearendingjune2026) British-national estimates use an extended 15-month projection because DWP RAPID data were unavailable, so they carry greater uncertainty. Uncertainty is now given as 90% revision-based intervals in the accompanying dataset, which ONS says cannot be compared with earlier uncertainty intervals." [ons](https://www.ons.gov.uk/peoplepopulationandcommunity/populationandmigration/internationalmigration/bulletins/longterminternationalmigrationprovisional/yearendingjune2026)
    },
    {
      "id": "src_mig_bka_pks24",
      "title": "Polizeiliche Kriminalstatistik 2024 (PKS 2024) — Bundeskriminalamt overview page and 'PKS 2024 – Ausgewählte Zahlen im Überblick' (IMK-Bericht)",
      "type": "primary_document",
      "authors": ["Bundeskriminalamt"],
      "publisher": "Bundeskriminalamt (BKA) / Bundesministerium des Innern",
      "publishedAt": 2025,
      "url": "https://www.bka.de/DE/AktuelleInformationen/StatistikenLagebilder/PolizeilicheKriminalstatistik/PKS2024/Polizeiliche_Kriminalstatistik_2024/Polizeiliche_Kriminalstatistik_2024_node.html",
      "isbn": null,
      "doi": null,
      "funders": ["German federal government (BMI)"],
      "notes": "BKA is Germany's federal criminal police office under the Federal Interior Ministry, so it has a government stake. Companion PDF on bka.de: https://www.bka.de/SharedDocs/Downloads/DE/Publikationen/PolizeilicheKriminalstatistik/2024/FachlicheBroschueren/IMK-Bericht.pdf (V5.0, 9 May 2025). [bka](https://www.bka.de/SharedDocs/Downloads/DE/Publikationen/PolizeilicheKriminalstatistik/2024/FachlicheBroschueren/IMK-Bericht.pdf?__blob=publicationFile&amp=&v=13) Access: the lead's direct fetches timed out. The page and an identical rehost of the BMI V2.0 report (April 2025) were opened by this run's research helper, and the headline figures match the bka.de search extract seen by the lead. Page numbers in evidence refer to the V2.0 print layout and may shift slightly in V5.0. PKS is an 'Ausgangsstatistik': it counts suspects (Tatverdächtige) when police hand cases to prosecutors. It does not count convictions, and BKA states it cannot be compared with court statistics. BKA warns 2024 is not comparable with 2023 because cannabis was partly legalised on 1 Apr 2024." [landkreis-ludwigsburg](https://www.landkreis-ludwigsburg.de/fileadmin/user_upload/seiteninhalte/gleichstellung/Polizeiliche_Kriminalstatsitik_Deutschland_2024.pdf)
    },
    {
      "id": "src_mig_cop_interim25",
      "title": "Interim guidance relating to ethnicity and/or nationality of suspects (letter to chief officers, 11 August 2025)",
      "type": "primary_document",
      "authors": ["Sam De Reya (NPCC)", "Andy Marsh (College of Policing)", "BJ Harrington (NPCC)"],
      "publisher": "College of Policing and National Police Chiefs' Council",
      "publishedAt": 2025,
      "url": "https://assets.college.police.uk/s3fs-public/2025-08/NPCC-College-interim-guidance-on-ethnicity-nationality_0.pdf",
      "isbn": null,
      "doi": null,
      "funders": ["College of Policing (Home Office-funded professional body)", "NPCC (funded by police forces)"],
      "notes": "Opened 3 Dec 2026. Six-page letter dated 11 Aug 2025, in effect from Tue 12 Aug 2025 08:00. [college](https://assets.college.police.uk/s3fs-public/2025-08/NPCC-College-interim-guidance-on-ethnicity-nationality_0.pdf?VersionId=9ZMB.W9xxLhwYr28VcI0.B0Ni9T0lIAb&amp=&v=1755080959) Publicly announced by both bodies on 13 Aug 2025. [college](https://www.college.police.uk/article/forces-encouraged-disclose-ethnicity-and-nationality-specific-cases) [npcc](https://news.npcc.police.uk/releases/police-issue-new-national-guidance-for-disclosing-suspects-details) [college](https://assets.college.police.uk/s3fs-public/2025-08/NPCC-College-interim-guidance-on-ethnicity-nationality_0.pdf?VersionId=9ZMB.W9xxLhwYr28VcI0.B0Ni9T0lIAb&amp=&v=1755080959) This is the same document as src_mig_gpdf (Bundle 12) and src_cse_gpdf (Bundle 11). It is supplied only so the canonical URL can be checked; see openQuestions for which id to keep. Do not import as a third id unless both existing ids point elsewhere."
    },
    {
      "id": "src_mig_abc_fc13",
      "title": "Immigration Minister Scott Morrison not telling the full story on asylum seeker arrivals (ABC Fact Check)",
      "type": "journalism",
      "authors": ["ABC Fact Check"],
      "publisher": "Australian Broadcasting Corporation",
      "publishedAt": 2013,
      "url": "https://www.abc.net.au/news/2013-12-10/scott-morrison-not-telling-full-story-asylum-seeker-arrivals/5119380",
      "isbn": null,
      "doi": null,
      "funders": ["Australian federal government appropriation (public broadcaster)"],
      "notes": "Opened directly 3 Dec 2026, though abc.net.au had blocked earlier parts. Published 10 Dec 2013, updated 5 Feb 2014. ABC is a publicly funded national broadcaster, statutorily independent; Coalition politicians and some commentators have accused it of left-leaning bias. Data: weekly boat arrivals, people excluding crew, 19 Jul–29 Nov 2013, plus monthly data from Jan 2009. Modelling was done by Dr Angela Higginson and Jason Ferris (University of Queensland); no funding is disclosed. Their caveat: data end 29 Nov 2013, and later data could show a trend shift. The piece also quotes UNHCR and a Parliamentary Library paper by Harriet Spinks. It notes Indonesia's decision to stop visas on arrival for Iranians as a possible confounder; per SBS/AAP (19 Jul 2013), Justice Minister Amir Syamsuddin signed the decree on 18 Jul 2013 and it took effect on 20 Aug 2013, and ABC reported on 18 Jul 2013 that Rudd had raised visas on arrival with President Yudhoyono (snippet-only, not opened)."
    },
    {
      "id": "src_mig_pmt_rra13",
      "title": "Transcript of Joint Press Conference — Brisbane, 19 July 2013 (Transcript ID 22763)",
      "type": "primary_document",
      "authors": ["Kevin Rudd", "Peter O'Neill"],
      "publisher": "Department of the Prime Minister and Cabinet (PM Transcripts)",
      "publishedAt": 2013,
      "url": "http://pmtranscripts.pmc.gov.au/release/transcript-22763",
      "isbn": null,
      "doi": null,
      "funders": ["Australian Government"],
      "notes": "Opened 3 Dec 2026. Official transcript of the Labor government's announcement of the Regional Resettlement Arrangement with Papua New Guinea. As the policy's author, the government has a political stake in it. The transcript also mentions forthcoming Indonesian visa changes for Iranians, which is relevant to causation; ABC reported on 18 Jul 2013 that a spokeswoman for the Prime Minister confirmed 'Mr Rudd specifically raised concern about the arrangements for visas on arrival' with President Yudhoyono, making the change partly an Australian policy lever (snippet-only)."
    },
    {
      "id": "src_mig_kaldor_cost24",
      "title": "Factsheet: The cost of Australia's refugee and asylum policy: a source guide (last update May 2024)",
      "type": "reference_work",
      "authors": ["Andrew & Renata Kaldor Centre for International Refugee Law"],
      "publisher": "UNSW Sydney",
      "publishedAt": 2024,
      "url": "https://www.unsw.edu.au/content/dam/pdfs/law/kaldor/resources/2024-05-factsheet/2024-05-cost-of-australias-refugee-and-aslyum-policy.pdf",
      "isbn": null,
      "doi": null,
      "funders": ["UNSW Sydney", "Founding philanthropic gift from Andrew and Renata Kaldor"],
      "notes": "Opened 3 Dec 2026. University research centre whose published policy briefs call offshore processing 'cruel, costly and ineffective'; it is therefore a claimant/critic, not a neutral source. It compiles government budget figures and NGO estimates. The factsheet itself states the exact cost 'can be very difficult to establish'. The A$611 million figure is final 2022–23 government expenditure on offshore processing, which is a budget expense, not a per-person cost." [unsw](https://www.unsw.edu.au/content/dam/pdfs/law/kaldor/resources/2024-05-factsheet/2024-05-cost-of-australias-refugee-and-aslyum-policy.pdf)
    },
    {
      "id": "src_mig_rir2016_26",
      "title": "Upprättandet av tillfälliga gränskontroller vid inre gräns (RiR 2016:26)",
      "type": "primary_document",
      "authors": ["Riksrevisionen (Helena Fröberg, rapporteur; Margareta Åberg, Auditor General)"],
      "publisher": "Riksrevisionen / Sveriges riksdag",
      "publishedAt": 2016,
      "url": "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/riksrevisionens-granskningsrapport/upprattandet-av-tillfalliga-granskontroller-vid_h4b526/html/",
      "isbn": null,
      "doi": null,
      "funders": ["Swedish state (parliamentary audit office)"],
      "notes": "Opened 3 Dec 2026. Report to the Riksdag dated 9 Nov 2016. Riksrevisionen is the independent state audit office under the Riksdag. It audited the Police Authority's set-up of internal border controls, Nov 2015–May 2016. [riksdagen](https://www.riksdagen.se/sv/dokument-och-lagar/dokument/riksrevisionens-granskningsrapport/upprattandet-av-tillfalliga-granskontroller-vid_h4b526/html/) It records the government decision of 12 Nov 2015, effective that day until 21 Nov 2015, and Migrationsverket's request of 11 Nov 2015. [riksdagen](https://www.riksdagen.se/sv/dokument-och-lagar/dokument/riksrevisionens-granskningsrapport/upprattandet-av-tillfalliga-granskontroller-vid_h4b526/html/) The government disputed some findings (skr. 2016/17:118)." [riksdagen](https://www.riksdagen.se/sv/dokument-och-lagar/dokument/regeringens-skrivelse/riksrevisionens-rapport-om-upprattandet-av_h403118/html/)
    },
    {
      "id": "src_mig_thelocal_idcheck16",
      "title": "Border controls start on Sweden-Denmark bridge",
      "type": "journalism",
      "authors": ["TT", "AFP", "The Local"],
      "publisher": "The Local Sweden",
      "publishedAt": 2016,
      "url": "https://www.thelocal.se/20160104/border-checks-begin-on-sweden-denmark-bridge",
      "isbn": null,
      "doi": null,
      "funders": ["The Local Europe AB (privately owned; subscription and advertising)"],
      "notes": "Opened 3 Dec 2026. Published 4 Jan 2016 08:04 CET, updated 17:15. Built on wire copy from TT and AFP. Reports that photo-ID checks for travellers to Sweden began on the Danish side of the Öresund bridge, and that people without valid ID were refused entry." [thelocal](https://www.thelocal.se/20160104/border-checks-begin-on-sweden-denmark-bridge) [thelocal](https://www.thelocal.se/20160104/border-checks-begin-on-sweden-denmark-bridge)
    },
    {
      "id": "src_mig_prop2021_191",
      "title": "Ändrade regler i utlänningslagen (Proposition 2020/21:191)",
      "type": "primary_document",
      "authors": ["Regeringen (Stefan Löfven, Morgan Johansson), Justitiedepartementet"],
      "publisher": "Sveriges riksdag",
      "publishedAt": 2021,
      "url": "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/proposition/andrade-regler-i-utlanningslagen_h803191/",
      "isbn": null,
      "doi": null,
      "funders": ["Swedish state"],
      "notes": "Opened 3 Dec 2026. Government bill submitted 29 Apr 2021 and adopted by the Riksdag via betänkande 2020/21:SfU28. [riksdagen](https://www.riksdagen.se/sv/dokument-och-lagar/dokument/proposition/andrade-regler-i-utlanningslagen_h803191/) It makes time-limited residence permits the main rule for people in need of protection, sets a minimum of three years on time-limited permits before permanent residence, abolishes the 'övriga skyddsbehövande' category, and sets entry into force on 20 Jul 2021, when Lag (2016:752) expires. [jure](https://www.jure.se/ns/visatitel.asp?tuid=26793) The SFS number of the enacted amendment (task brief: SFS 2021:765) was not verified in this run."
    },
    {
      "id": "src_mig_migv_ar2016",
      "title": "Migrationsverkets årsredovisning 2016",
      "type": "primary_document",
      "authors": ["Migrationsverket (Mikael Ribbenvik, acting Director-General)"],
      "publisher": "Migrationsverket",
      "publishedAt": 2017,
      "url": "https://ia800500.us.archive.org/29/items/vinjett.-arsredovisning-2016-migrationsverket-migrationsverkets-a-rsredovisning/VINJETT.%20A%CC%8Arsredovisning%202016%20Migrationsverket%20MIGRATIONSVERKETS%20A%CC%8ARSREDOVISNING.pdf",
      "isbn": null,
      "doi": null,
      "funders": ["Swedish state"],
      "notes": "Archive copy of the Swedish Migration Agency's official annual report (diarienummer 1.3.2-2017-20000, signed 22 Feb 2017), opened 3 Dec 2026. [archive](https://ia800500.us.archive.org/29/items/vinjett.-arsredovisning-2016-migrationsverket-migrationsverkets-a-rsredovisning/VINJETT.%20A%CC%8Arsredovisning%202016%20Migrationsverket%20MIGRATIONSVERKETS%20A%CC%8ARSREDOVISNING.pdf) The counts are asylum applications (asylsökande), not arrivals or grants. The 2014–2016 table appears in section 4.2.1 'Att behöva skydd'. [archive](https://ia800500.us.archive.org/29/items/vinjett.-arsredovisning-2016-migrationsverket-migrationsverkets-a-rsredovisning/VINJETT.%20A%CC%8Arsredovisning%202016%20Migrationsverket%20MIGRATIONSVERKETS%20A%CC%8ARSREDOVISNING.pdf) [archive](https://ia800500.us.archive.org/29/items/vinjett.-arsredovisning-2016-migrationsverket-migrationsverkets-a-rsredovisning/VINJETT.%20A%CC%8Arsredovisning%202016%20Migrationsverket%20MIGRATIONSVERKETS%20A%CC%8ARSREDOVISNING.pdf) The fetched extract returned the front matter only, so the table values were read from the search extract of the same PDF. Replace with the migrationsverket.se original when available."
    },
    {
      "id": "src_mig_ecre_dkrw22",
      "title": "Denmark: Joint Statement Brings Little Clarity on Rwanda Outsourcing but Generates Renewed Critique",
      "type": "journalism",
      "authors": ["European Council on Refugees and Exiles"],
      "publisher": "ECRE",
      "publishedAt": 2022,
      "url": "https://ecre.org/denmark-joint-statement-brings-little-clarity-on-rwanda-outsourcing-but-generates-renewed-critique/",
      "isbn": null,
      "doi": null,
      "funders": ["ECRE member organisations and grant funders (listed at ecre.org/finance; not reviewed in this run)"],
      "notes": "Opened 3 Dec 2026. Published 16 Sep 2022. [ecre](https://ecre.org/denmark-joint-statement-brings-little-clarity-on-rwanda-outsourcing-but-generates-renewed-critique/) ECRE is a pan-European alliance of refugee-assisting NGOs that opposes externalising asylum, so it is an advocacy source. It is used only for the uncontested facts of the 9 Sep 2022 joint statement, which it quotes verbatim and links on um.dk. [ecre](https://ecre.org/denmark-joint-statement-brings-little-clarity-on-rwanda-outsourcing-but-generates-renewed-critique/) [ecre](https://ecre.org/denmark-joint-statement-brings-little-clarity-on-rwanda-outsourcing-but-generates-renewed-critique/) The primary um.dk text has not yet been opened."
    },
    {
      "id": "src_mig_nma_wap",
      "title": "'Australia for the Australians' — 1901: White Australia policy made into law (Defining Moments Digital Classroom)",
      "type": "reference_work",
      "authors": ["National Museum of Australia"],
      "publisher": "National Museum of Australia",
      "publishedAt": null,
      "url": "https://digital-classroom.nma.gov.au/defining-moments/white-australia-policy-established",
      "isbn": null,
      "doi": null,
      "funders": ["Australian Government"],
      "notes": "Opened 3 Dec 2026. Replacement URL for the NMA Defining Moments link that CI could not open. The page states the Immigration Restriction Act became law on 23 Dec 1901 and the policy was fully removed by the Racial Discrimination Act 1975."
    },
    {
      "id": "src_mig_tsha_bracero",
      "title": "Bracero Program (Handbook of Texas Online)",
      "type": "reference_work",
      "authors": ["Fred L. Koestler"],
      "publisher": "Texas State Historical Association",
      "publishedAt": 1995,
      "url": "https://www.tshaonline.org/handbook/entries/bracero-program",
      "isbn": null,
      "doi": null,
      "funders": ["Texas State Historical Association (non-profit; members, donors, grants)"],
      "notes": "Opened 3 Dec 2026. Published 1 Aug 1995, updated 29 Sep 2015. Replacement URL for the TSHA link that CI could not open. States the agreement was signed 4 Aug 1942 and the program continued until 1964." [tshaonline](https://www.tshaonline.org/handbook/entries/bracero-program)
    },
    {
      "id": "src_mig_iza_periyasenov",
      "title": "The Labor Market Effects of a Refugee Wave: Synthetic Control Method Meets the Mariel Boatlift (IZA DP No. 10605)",
      "type": "preprint",
      "authors": ["Giovanni Peri", "Vasil Yasenov"],
      "publisher": "IZA Institute of Labor Economics",
      "publishedAt": 2017,
      "url": "https://www.iza.org/publications/dp/10605/the-labor-market-effects-of-a-refugee-wave-synthetic-control-method-meets-the-mariel-boatlift",
      "isbn": null,
      "doi": null,
      "funders": ["IZA (funded via LISER / Deutsche Post Foundation history)"],
      "notes": "Opened 3 Dec 2026. Replacement URL for the IZA link that CI could not open. Discussion paper, March 2017. IZA lists the published version as Journal of Human Resources (online 30 Jan 2018; vol. 54, no. 2, 2019). [iza](https://www.iza.org/publications/dp/10605/the-labor-market-effects-of-a-refugee-wave-synthetic-control-method-meets-the-mariel-boatlift) Peri (UC Davis) is a prominent scholar whose work generally finds small effects of immigration on native wages."
    }
  ],
  "events": [
    {
      "id": "mig_onsfall",
      "summary": "ONS provisionally estimated UK long-term net migration at 77,000 for the year ending June 2026 (immigration 738,000, emigration 661,000), and revised the year ending June 2025 to 204,000. ONS calls 77,000 the lowest estimate since 1997 outside the pandemic, [ons](https://www.ons.gov.uk/peoplepopulationandcommunity/populationandmigration/internationalmigration/bulletins/longterminternationalmigrationprovisional/yearendingjune2026) [ons](https://www.ons.gov.uk/peoplepopulationandcommunity/populationandmigration/internationalmigration/bulletins/longterminternationalmigrationprovisional/yearendingjune2026/pdf) [x](https://x.com/grok/status/2125950523111059677) [linxi](https://news.linxi.com.au/news/uk-net-migration-estimate-falls-to-77000) but says British-national figures are extended projections with greater uncertainty.", [ons](https://www.ons.gov.uk/peoplepopulationandcommunity/populationandmigration/internationalmigration/bulletins/longterminternationalmigrationprovisional/yearendingjune2026)
      "dateNote": "Released 26 Nov 2026, 09:30. [ons](https://www.ons.gov.uk/releases/longterminternationalmigrationprovisionalyearendingjune2026) Headline figure confirmed against the bulletin itself. All figures are provisional and rounded to the nearest thousand; ONS 90% revision-based intervals are in the accompanying dataset, not in the bulletin text.", [ons](https://www.ons.gov.uk/peoplepopulationandcommunity/populationandmigration/internationalmigration/bulletins/longterminternationalmigrationprovisional/yearendingjune2026)
      "sources": ["src_mig_ons_ltim_jun26"]
    },
    {
      "id": "mig_gcrime",
      "summary": "The BKA's PKS 2024 recorded 2,184,834 crime suspects (Tatverdächtige), 913,196 (41.8%) of them non-German. [mediendienst-integration](https://mediendienst-integration.de/news/migration-und-kriminalitaet/) Excluding offences against residence and asylum law, which mostly only non-Germans can commit, there were 696,873 non-German suspects out of 1,967,731 (35.4%), including 172,203 'Zuwanderer' (asylum seekers, protection holders, tolerated or unlawfully resident persons).", [bund](https://www.bmi.bund.de/SharedDocs/downloads/DE/publikationen/themen/sicherheit/BMI25028_pks-2024.pdf?__blob=publicationFile&v=8) [bka](https://www.bka.de/DE/AktuelleInformationen/StatistikenLagebilder/PolizeilicheKriminalstatistik/PKS2024/Polizeiliche_Kriminalstatistik_2024/Polizeiliche_Kriminalstatistik_2024_node.html) [landkreis-ludwigsburg](https://www.landkreis-ludwigsburg.de/fileadmin/user_upload/seiteninhalte/gleichstellung/Polizeiliche_Kriminalstatsitik_Deutschland_2024.pdf)
      "dateNote": "PKS 2024 was presented in April 2025; the bka.de IMK report is V5.0 of 9 May 2025. [bka](https://www.bka.de/SharedDocs/Downloads/DE/Publikationen/PolizeilicheKriminalstatistik/2024/FachlicheBroschueren/IMK-Bericht.pdf?__blob=publicationFile&amp=&v=13) These are police suspect counts at hand-over to prosecutors, not convictions. BKA says 2024 is not comparable with 2023 because of partial cannabis legalisation from 1 Apr 2024.", [landkreis-ludwigsburg](https://www.landkreis-ludwigsburg.de/fileadmin/user_upload/seiteninhalte/gleichstellung/Polizeiliche_Kriminalstatsitik_Deutschland_2024.pdf)
      "sources": ["src_mig_bka_pks24"]
    },
    {
      "id": "mig_se_border15",
      "title": "Sweden reintroduces temporary internal border controls",
      "summary": "On 12 Nov 2015 the Swedish government reintroduced border control at internal Schengen borders from 12:00, initially until 21 Nov 2015, after a request from Migrationsverket during record asylum arrivals. [riksdagen](https://www.riksdagen.se/sv/dokument-och-lagar/dokument/riksrevisionens-granskningsrapport/upprattandet-av-tillfalliga-granskontroller-vid_h4b526/html/) The controls were repeatedly extended; Xinhua and Reuters (5 Nov 2026), citing the Swedish government, report a further six-month period from 12 Nov 2026 to 11 May 2027, now justified by Russia-related hybrid threats rather than migration.",
      "field": "politics",
      "kind": "law",
      "date": {"earliest": "2015-11-12", "latest": "2015-11-12", "precision": "day"},
      "end": null,
      "dateNote": "The government decision and start were on the same day, 12 Nov 2015. As of 3 Dec 2026 the controls are reported in force until 11 May 2027 (Xinhua and Reuters, 5 Nov 2026, citing a Swedish government statement); this was not verified from a primary source in this run (see openQuestions).",
      "place": "Sweden (Öresund crossings and southern/western ports)",
      "wikidata": null,
      "sources": ["src_mig_rir2016_26"],
      "tags": ["sweden", "schengen", "border-control", "2015-asylum-crisis"]
    },
    {
      "id": "mig_se_idcheck16",
      "title": "Sweden imposes carrier ID checks on travel from Denmark",
      "summary": "From 4 Jan 2016, transport companies carrying passengers by train, bus or ferry from Denmark to Sweden had to check photo ID, with checkpoints on the Danish side at Copenhagen Airport (Kastrup). Travellers without valid ID were refused carriage.", [thelocal](https://www.thelocal.se/20160104/border-checks-begin-on-sweden-denmark-bridge) [thelocal](https://www.thelocal.se/20160104/border-checks-begin-on-sweden-denmark-bridge) [ideasoneurope](https://eutrack.ideasoneurope.eu/2016/01/04/sweden-introduces-border-control-expense-commuters-oresund-region) [stringmegaregion](https://stringmegaregion.org/swedish-and-danish-id-control-afflicts-commuters-the-most/)
      "field": "politics",
      "kind": "law",
      "date": {"earliest": "2016-01-04", "latest": "2016-01-04", "precision": "day"},
      "end": null,
      "dateNote": "Checks began just after midnight on 4 Jan 2016. [thelocal](https://www.thelocal.se/20160104/border-checks-begin-on-sweden-denmark-bridge) The end date (reported elsewhere as 4 May 2017) and the enabling law's SFS number were not verified in this run.", [Wikipedia](https://en.wikipedia.org/wiki/Copenhagen_Airport_railway_station)
      "place": "Öresund crossing, Denmark–Sweden",
      "wikidata": null,
      "sources": ["src_mig_thelocal_idcheck16"],
      "tags": ["sweden", "denmark", "schengen", "carrier-sanctions", "2015-asylum-crisis"]
    },
    {
      "id": "mig_se_law21",
      "title": "Sweden makes time-limited protection permits the permanent main rule",
      "summary": "When the temporary law (2016:752) expired, amendments to the Aliens Act under prop. 2020/21:191 took effect on 20 Jul 2021. They made time-limited residence permits the main rule for people in need of protection and tied permanent residence to at least three years on a time-limited permit plus further requirements.", [riksdagen](https://www.riksdagen.se/sv/dokument-och-lagar/dokument/motion/med-anledning-av-prop-202021191-andrade-regler_H8024064/html/) [jure](https://www.jure.se/ns/visatitel.asp?tuid=26793)
      "field": "politics",
      "kind": "law",
      "date": {"earliest": "2021-07-20", "latest": "2021-07-20", "precision": "day"},
      "end": null,
      "dateNote": "Bill submitted 29 Apr 2021; entry into force 20 Jul 2021, the day Lag (2016:752) ceased to apply. The SFS number for the amendment is unverified.",
      "place": "Sweden",
      "wikidata": null,
      "sources": ["src_mig_prop2021_191"],
      "tags": ["sweden", "asylum-law", "residence-permits"]
    },
    {
      "id": "mig_se_asyl1516",
      "title": "Migrationsverket reports asylum applications fell from 162,877 (2015) to 28,939 (2016)",
      "summary": "Sweden's Migration Agency recorded 162,877 asylum applications in 2015 and 28,939 in 2016. These count applications lodged in Sweden, not arrivals or grants.", [archive](https://ia800500.us.archive.org/29/items/vinjett.-arsredovisning-2016-migrationsverket-migrationsverkets-a-rsredovisning/VINJETT.%20A%CC%8Arsredovisning%202016%20Migrationsverket%20MIGRATIONSVERKETS%20A%CC%8ARSREDOVISNING.pdf) [riksdagen](https://www.riksdagen.se/sv/dokument-och-lagar/dokument/statens-offentliga-utredningar/att-ta-emot-manniskor-pa-flykt-sverige-hosten-2015_H5B312/html/) [archive](https://ia800500.us.archive.org/29/items/vinjett.-arsredovisning-2016-migrationsverket-migrationsverkets-a-rsredovisning/VINJETT.%20A%CC%8Arsredovisning%202016%20Migrationsverket%20MIGRATIONSVERKETS%20A%CC%8ARSREDOVISNING.pdf)
      "field": "politics",
      "kind": "other",
      "date": {"earliest": "2017-02-22", "latest": "2017-02-22", "precision": "day"},
      "end": null,
      "dateNote": "Date is the signing of the 2016 annual report. The figures cover calendar years 2015 and 2016. The agency attributes the fall to political measures, without separating the effect of Swedish measures from EU-level changes such as the March 2016 EU–Turkey statement.", [archive](https://ia800500.us.archive.org/29/items/vinjett.-arsredovisning-2016-migrationsverket-migrationsverkets-a-rsredovisning/VINJETT.%20A%CC%8Arsredovisning%202016%20Migrationsverket%20MIGRATIONSVERKETS%20A%CC%8ARSREDOVISNING.pdf)
      "place": "Sweden",
      "wikidata": null,
      "sources": ["src_mig_migv_ar2016"],
      "tags": ["sweden", "asylum-applications", "measurement"]
    },
    {
      "id": "mig_dk_rwanda",
      "title": "Denmark and Rwanda sign joint statement on possible transfer of asylum seekers",
      "summary": "On 9 Sep 2022 Danish ministers Kaare Dybvad Bek and Flemming Møller Mortensen signed a joint statement in Kigali saying the two countries were exploring a programme to transfer asylum seekers arriving in Denmark to Rwanda for processing, protection and possible settlement. [ecre](https://ecre.org/denmark-joint-statement-brings-little-clarity-on-rwanda-outsourcing-but-generates-renewed-critique/) [infomigrants](https://www.infomigrants.net/en/post/43238/denmark-closer-to-sending-asylum-seekers-to-rwanda) [cphpost](https://cphpost.dk/2022-09-09/news/denmark-and-rwanda-take-further-asylum-system-strides/) No transfer agreement or transfers followed.", [globaldetentionproject](https://www.globaldetentionproject.org/30-january-2023-denmark)
      "field": "politics",
      "kind": "milestone",
      "date": {"earliest": "2022-09-09", "latest": "2022-09-09", "precision": "day"},
      "end": null,
      "dateNote": "A Denmark–Rwanda 'Memorandum of Understanding regarding cooperation on asylum and migration issues' was signed in Kigali by Mattias Tesfaye and Flemming Møller Mortensen in April 2021 (27 Apr per Rwanda's foreign ministry as quoted by InfoMigrants; 24 Apr per allAfrica; text published by the Danish foreign ministry on 5 May 2021, per The Local DK), and Reuters (20 Apr 2022) quoted Tesfaye saying the dialogue 'includes a mechanism for the transfer of asylum seekers' but no deal had been struck. This event dates the September 2022 joint statement only.",
      "place": "Kigali, Rwanda",
      "wikidata": null,
      "sources": ["src_mig_ecre_dkrw22"],
      "tags": ["denmark", "rwanda", "externalisation", "offshore-processing"]
    },
    {
      "id": "mig_png_rra",
      "title": "Australia–PNG Regional Resettlement Arrangement announced",
      "summary": "On 19 Jul 2013 Prime Minister Kevin Rudd and PNG Prime Minister Peter O'Neill signed an arrangement under which asylum seekers arriving by boat would be sent to Papua New Guinea for assessment and, if found to be refugees, resettled there rather than in Australia. Rudd said such arrivals would have 'no chance' of settlement in Australia.", [australianpolitics](https://australianpolitics.com/2013/07/19/rudd-png-solution.html/) [pmc](http://pmtranscripts.pmc.gov.au/release/transcript-22763)
      "field": "politics",
      "kind": "law",
      "date": {"earliest": "2013-07-19", "latest": "2013-07-19", "precision": "day"},
      "end": null,
      "dateNote": "Signed and announced in Brisbane on 19 Jul 2013. The arrangement was stated to run for 12 months, subject to annual review; a further MOU followed on 6 Aug 2013 (not verified here).", [pmc](http://pmtranscripts.pmc.gov.au/release/transcript-22763) [anu](https://openresearch-repository.anu.edu.au/server/api/core/bitstreams/65b766eb-4c23-4dae-bfe4-da471273f2e5/content)
      "place": "Brisbane, Australia",
      "wikidata": null,
      "sources": ["src_mig_pmt_rra13"],
      "tags": ["australia", "papua-new-guinea", "offshore-processing", "boat-arrivals"]
    },
    {
      "id": "mig_osb",
      "title": "Operation Sovereign Borders begins",
      "summary": "The incoming Abbott Coalition government began Operation Sovereign Borders, a military-led border operation against asylum-seeker boat arrivals that included boat turnbacks, on 18 Sep 2013. The government described its aim as 'stop the boats' (a Coalition slogan).", [Wikipedia](https://en.wikipedia.org/wiki/Operation_Sovereign_Borders) [scotch](https://library.scotch.wa.edu.au/mediaproductionandanalysis/year11/chasingasylum/asylumseekers)
      "field": "politics",
      "kind": "adoption",
      "date": {"earliest": "2013-09-18", "latest": "2013-09-18", "precision": "day"},
      "end": null,
      "dateNote": "ABC Fact Check uses 18 Sep 2013 as the start of the OSB period. A primary Morrison media release for the launch was not opened in this run.",
      "place": "Australia",
      "wikidata": null,
      "sources": ["src_mig_abc_fc13"],
      "tags": ["australia", "boat-arrivals", "turnbacks", "border-control"]
    }
  ],
  "links": [
    {"from": "mig_se_border15", "to": "mig_se_idcheck16", "type": "led_to", "note": "Spot checks at the border from Nov 2015 were followed by mandatory carrier ID checks from 4 Jan 2016.", [thelocal](https://www.thelocal.se/20160104/border-checks-begin-on-sweden-denmark-bridge) [stringmegaregion](https://stringmegaregion.org/swedish-and-danish-id-control-afflicts-commuters-the-most/) "sources": ["src_mig_rir2016_26", "src_mig_thelocal_idcheck16"]},
    {"from": "mig_se_templaw", "to": "mig_se_law21", "type": "led_to", "note": "The expiry of Lag (2016:752) on 20 Jul 2021 was met by permanent amendments to the Aliens Act.", [riksdagen](https://www.riksdagen.se/sv/dokument-och-lagar/dokument/motion/med-anledning-av-prop-202021191-andrade-regler_H8024064/html/) "sources": ["src_mig_prop2021_191"]},
    {"from": "mig_dk_l226", "to": "mig_dk_rwanda", "type": "led_to", "note": "The 2021 Danish law enabling asylum processing outside Europe preceded the 2022 joint statement with Rwanda.", [ecre](https://ecre.org/denmark-joint-statement-brings-little-clarity-on-rwanda-outsourcing-but-generates-renewed-critique/) "sources": ["src_mig_ecre_dkrw22"]},
    {"from": "mig_png_rra", "to": "mig_osb", "type": "led_to", "note": "OSB kept the PNG offshore processing arrangement and added turnbacks. Whether the RRA or OSB caused the fall in arrivals is disputed (see claims).", "sources": ["src_mig_abc_fc13"]}
  ],
  "groups": [],
  "topics": [],
  "claims": [
    {
      "id": "mig_claim_osb_stopped",
      "topicId": "mig_topic_routes",
      "parentClaimId": "mig_claim_control",
      "stance": "supports",
      "text": "Operation Sovereign Borders caused a fall of more than 80% in asylum-seeker boat arrivals compared with the period after the PNG arrangement but before OSB.", [abc](https://www.abc.net.au/news/2013-12-10/scott-morrison-not-telling-full-story-asylum-seeker-arrivals/5119380)
      "claimant": {"name": "Scott Morrison", "kind": "person", "wikidata": null, "description": "Australian Minister for Immigration and Border Protection (Liberal Party), 2013–2014", "source": "src_mig_abc_fc13"},
      "madeAt": 2013,
      "steelman": "The weekly numbers fell sharply once OSB began, and boat arrivals remained very low in the following years. A policy combining offshore processing with turnbacks removed the chance of reaching Australia at all, which deterrence theory predicts should cut departures.",
      "falsifiableBy": "An interrupted time-series of weekly or monthly arrivals showing no additional break in trend at 18 Sep 2013 beyond the decline under way since July 2013, including with later data.",
      "evidence": [
        {"sourceId": "src_mig_abc_fc13", "direction": "for", "relevance": 0.8, "locator": "section 'What the numbers show'", "note": "Arrivals fell from 3,753 people on 55 boats (19 Jul–17 Sep 2013) to 751 people on 15 boats (18 Sep–29 Nov 2013); people exclude crew."}, [abc](https://www.abc.net.au/news/2013-12-10/scott-morrison-not-telling-full-story-asylum-seeker-arrivals/5119380)
        {"sourceId": "src_mig_abc_fc13", "direction": "against", "relevance": 0.9, "locator": "section 'What the analysts say'", "note": "UQ analysts: 'no evidence to suggest that the new Government's policies have had any additional impact on arrivals over and above the trend'."} [abc](https://www.abc.net.au/news/2013-12-10/scott-morrison-not-telling-full-story-asylum-seeker-arrivals/5119380)
      ]
    },
    {
      "id": "mig_claim_osb_trend",
      "topicId": "mig_topic_routes",
      "parentClaimId": "mig_claim_osb_stopped",
      "stance": "refines",
      "text": "The 80% figure is accurate for the chosen periods, but the decline in boat arrivals began after the 19 Jul 2013 PNG arrangement, and no further change in trend was detectable after OSB started (data to 29 Nov 2013).", [abc](https://www.abc.net.au/news/2013-12-10/scott-morrison-not-telling-full-story-asylum-seeker-arrivals/5119380)
      "claimant": {"name": "ABC Fact Check (with Angela Higginson and Jason Ferris, University of Queensland)", "kind": "publication", "wikidata": null, "description": "Fact-checking unit of the publicly funded Australian Broadcasting Corporation", "source": "src_mig_abc_fc13"},
      "madeAt": 2013,
      "steelman": "Monthly arrivals peaked at 4,236 people in July 2013 and fell to 1,585 in August, before the election. A segmented model found the trend break in July with no new slope after September, so attributing the fall to OSB ignores the pre-existing trend.", [abc](https://www.abc.net.au/news/2013-12-10/scott-morrison-not-telling-full-story-asylum-seeker-arrivals/5119380)
      "falsifiableBy": "Re-estimation with post-November 2013 data that shows a statistically significant additional decline beginning at or after 18 Sep 2013, or evidence that July–August declines were driven by factors that later reversed.",
      "evidence": [
        {"sourceId": "src_mig_abc_fc13", "direction": "for", "relevance": 0.9, "locator": "section 'Longer term data'", "note": "Data show a peak in July 2013 of 4,236 arrivals and 1,585 the next month, a 60 per cent reduction."}, [abc](https://www.abc.net.au/news/2013-12-10/scott-morrison-not-telling-full-story-asylum-seeker-arrivals/5119380)
        {"sourceId": "src_mig_pmt_rra13", "direction": "for", "relevance": 0.5, "locator": "Rudd opening statement", "note": "Rudd expected 'the number of boats will decline over time' as the message went 'back up the pipeline'. [pmc](http://pmtranscripts.pmc.gov.au/release/transcript-22763) This shows intent, not effect."},
        {"sourceId": "src_mig_abc_fc13", "direction": "against", "relevance": 0.6, "locator": "section 'What the analysts say'", "note": "Higginson: 'as time goes on and there's more post-election data, we might see a shift in trend that isn't apparent'."}, [abc](https://www.abc.net.au/news/2013-12-10/scott-morrison-not-telling-full-story-asylum-seeker-arrivals/5119380)
        {"sourceId": "src_mig_abc_fc13", "direction": "against", "relevance": 0.5, "locator": "section 'Other factors to consider'", "note": "Indonesia's decree ending visas on arrival for Iranians was signed 18 Jul 2013 and took effect 20 Aug 2013 (SBS/AAP), a confounder for the PNG attribution."}
      ]
    },
    {
      "id": "mig_claim_osb_drivers",
      "topicId": "mig_topic_routes",
      "parentClaimId": "mig_claim_osb_stopped",
      "stance": "refines",
      "text": "Australian policy is one factor among several in asylum-seeker movements; the key drivers are war, conflict and persecution, along with geography and diaspora links.", [abc](https://www.abc.net.au/news/2013-12-10/scott-morrison-not-telling-full-story-asylum-seeker-arrivals/5119380)
      "claimant": {"name": "UNHCR", "kind": "institution", "wikidata": null, "description": "UN Refugee Agency, funded by voluntary state contributions (Australia among donors); supervises the Refugee Convention", "source": "src_mig_abc_fc13"},
      "madeAt": 2013,
      "steelman": "Arrivals rose from 2009 to 2013 and fell in 2013 alongside changes in conflicts, transit-country visa rules and policy. Single-policy attribution ignores this, and once in transit asylum seekers have few alternative destinations, which limits how far deterrence can work.",
      "falsifiableBy": "Evidence that boat arrivals tracked Australian policy changes closely while conflict intensity and transit conditions in source regions were held constant.",
      "evidence": [
        {"sourceId": "src_mig_abc_fc13", "direction": "for", "relevance": 0.6, "locator": "section 'Other factors to consider', UNHCR statement", "note": "UNHCR: 'The key drivers of refugee movement... remain war, conflict and persecution in their homelands.'"}, [abc](https://www.abc.net.au/news/2013-12-10/scott-morrison-not-telling-full-story-asylum-seeker-arrivals/5119380)
        {"sourceId": "src_mig_abc_fc13", "direction": "against", "relevance": 0.6, "locator": "section 'Longer term data'", "note": "Arrivals fell 60 per cent within one month of the July 2013 policy change, faster than conflict conditions would change."} [abc](https://www.abc.net.au/news/2013-12-10/scott-morrison-not-telling-full-story-asylum-seeker-arrivals/5119380)
      ]
    },
    {
      "id": "mig_claim_osb_cost",
      "topicId": "mig_topic_routes",
      "parentClaimId": "mig_claim_osb_stopped",
      "stance": "refines",
      "text": "Offshore processing, a core part of Australia's border regime, consistently costs more than budgeted and far more than processing asylum seekers in the community.", [unsw](https://www.unsw.edu.au/content/dam/pdfs/law/kaldor/resources/2024-05-factsheet/2024-05-cost-of-australias-refugee-and-aslyum-policy.pdf)
      "claimant": {"name": "Andrew & Renata Kaldor Centre for International Refugee Law (UNSW)", "kind": "institution", "wikidata": null, "description": "University research centre, founded with a philanthropic gift from Andrew and Renata Kaldor; critic of offshore processing", "source": "src_mig_kaldor_cost24"},
      "madeAt": 2024,
      "steelman": "Government budget papers show final 2022–23 offshore processing spending of A$611 million against a projected A$483 million. Per-person estimates for offshore holding are many times those for community-based processing, so even granting deterrence, the price is high.", [unsw](https://www.unsw.edu.au/content/dam/pdfs/law/kaldor/resources/2024-05-factsheet/2024-05-cost-of-australias-refugee-and-aslyum-policy.pdf)
      "falsifiableBy": "Audited government figures showing offshore processing outturns at or below budget, or a full cost comparison (including the cost of arrivals deterred) that favours offshore processing.",
      "evidence": [
        {"sourceId": "src_mig_kaldor_cost24", "direction": "for", "relevance": 0.7, "locator": "p. 1, 'Other resources'", "note": "Final 2022–23 expenditure on offshore processing 'was A$611 million (up from a projected cost of $483 million)'."}, [unsw](https://www.unsw.edu.au/content/dam/pdfs/law/kaldor/resources/2024-05-factsheet/2024-05-cost-of-australias-refugee-and-aslyum-policy.pdf)
        {"sourceId": "src_mig_kaldor_cost24", "direction": "against", "relevance": 0.3, "locator": "p. 1, opening", "note": "The factsheet concedes the exact financial cost 'can be very difficult to establish' because spending spans many programmes."} [unsw](https://www.unsw.edu.au/content/dam/pdfs/law/kaldor/resources/2024-05-factsheet/2024-05-cost-of-australias-refugee-and-aslyum-policy.pdf)
      ]
    }
  ],
  "openQuestions": [
    "ONS (task A1): figure unchanged at 77,000, so only the summary, dateNote and source were sent for mig_onsfall. Breakdown: non-EU+ net 258,000; British net -137,000; EU+ net -45,000. YE Jun 2025 revised to 204,000 (immigration 893,000, emigration 689,000). [ons](https://www.ons.gov.uk/peoplepopulationandcommunity/populationandmigration/internationalmigration/bulletins/longterminternationalmigrationprovisional/yearendingjune2026) Peak net 944,000 in YE Mar 2023. [ons](https://www.ons.gov.uk/peoplepopulationandcommunity/populationandmigration/internationalmigration/bulletins/longterminternationalmigrationprovisional/yearendingjune2026) The YE Jun 2025 figure as first published was not checked against the revision triangles dataset; check there if the timeline shows the first-published value.",
    "BKA (task A2), definitions to show on mig_gcrime: Tatverdächtige = persons suspected 'aufgrund zureichender tatsächlicher Anhaltspunkte' (Glossar p. 64), including children under 14. Nichtdeutsche = foreign, stateless or unclear citizenship; dual Germans count as German. Zuwanderer = residence status 'Asylbewerber', 'Schutz- und Asylberechtigte, Kontingentflüchtlinge', 'Duldung' or 'unerlaubter Aufenthalt' (p. 12 fn. 7). Ausländerrechtliche Verstöße = offences under the Residence, Asylum and EU Free Movement Acts.", [landkreis-ludwigsburg](https://www.landkreis-ludwigsburg.de/fileadmin/user_upload/seiteninhalte/gleichstellung/Polizeiliche_Kriminalstatsitik_Deutschland_2024.pdf)
    "BKA figures (helper-read; verify page numbers in V5.0): with residence-law offences, 2,184,834 suspects, of whom 913,196 non-German and 383,844 Zuwanderer. Without, 1,967,731, of whom 1,270,858 German, 696,873 non-German and 172,203 Zuwanderer. [bund](https://www.bmi.bund.de/SharedDocs/downloads/DE/publikationen/themen/sicherheit/BMI25028_pks-2024.pdf?__blob=publicationFile&v=8) [mediendienst-integration](https://mediendienst-integration.de/news/migration-und-kriminalitaet/) Residence-law offences alone: 256,401 suspects (255,384 non-German). TVBZ (resident suspects aged 8+ per 100,000 residents aged 8+, without residence-law offences): Germans 1,878; non-Germans 5,091 (pp. 51–52).", [bka](https://www.bka.de/DE/AktuelleInformationen/StatistikenLagebilder/PolizeilicheKriminalstatistik/PKS2024/Polizeiliche_Kriminalstatistik_2024/Polizeiliche_Kriminalstatistik_2024_node.html) [landkreis-ludwigsburg](https://www.landkreis-ludwigsburg.de/fileadmin/user_upload/seiteninhalte/gleichstellung/Polizeiliche_Kriminalstatsitik_Deutschland_2024.pdf)
    "BKA caveats (pp. 52–53) to add as dateNote or claim evidence: (1) PKS counts only crimes known to police, and research shows offences involving people seen as 'migrant' are reported more often; (2) a higher burden also appears partly in self-report (Dunkelfeld) studies and is linked to risk factors (economic and spatial disadvantage, violence experienced in childhood) independent of origin; (3) young and male populations have higher rates regardless of origin, and the non-German population is younger and more male. In addition, population denominators exclude unlawfully resident persons, tourists and commuters, but their offences are counted (p. 61).", [bka](https://www.bka.de/DE/AktuelleInformationen/StatistikenLagebilder/PolizeilicheKriminalstatistik/PKS2024/Polizeiliche_Kriminalstatistik_2024/Polizeiliche_Kriminalstatistik_2024_node.html) [landkreis-ludwigsburg](https://www.landkreis-ludwigsburg.de/fileadmin/user_upload/seiteninhalte/gleichstellung/Polizeiliche_Kriminalstatsitik_Deutschland_2024.pdf)
    "add evidence `src_mig_bka_pks24` to `mig_claim_swdis`: direction for, relevance 0.3, locator pp. 52–53 (TVBZ caveats), note: German analogue — BKA attributes part of the suspect-rate gap to age and sex structure and reporting, not origin. Low relevance because the claim concerns Swedish Brå data; skip if the claim text is Sweden-only.",
    "Duplicate source (task A3): src_mig_gpdf and src_cse_gpdf are the same letter. Canonical URL: https://assets.college.police.uk/s3fs-public/2025-08/NPCC-College-interim-guidance-on-ethnicity-nationality_0.pdf (opened; drop the VersionId query string). Letter dated 11 Aug 2025, in effect 12 Aug 2025 08:00, announced 13 Aug 2025 on college.police.uk and news.npcc.police.uk. [college](https://assets.college.police.uk/s3fs-public/2025-08/NPCC-College-interim-guidance-on-ethnicity-nationality_0.pdf?VersionId=9ZMB.W9xxLhwYr28VcI0.B0Ni9T0lIAb&amp=&v=1755080959) [college](https://www.college.police.uk/article/forces-encouraged-disclose-ethnicity-and-nationality-specific-cases) [npcc](https://news.npcc.police.uk/releases/police-issue-new-national-guidance-for-disclosing-suspects-details) [college](https://assets.college.police.uk/s3fs-public/2025-08/NPCC-College-interim-guidance-on-ethnicity-nationality_0.pdf?VersionId=9ZMB.W9xxLhwYr28VcI0.B0Ni9T0lIAb&amp=&v=1755080959) Recommendation: keep src_cse_gpdf (Bundle 11, imported first) as the canonical id and map src_mig_gpdf to it at import. If Bundle 11 is not yet imported, keep src_mig_gpdf. In both cases set publishedAt 2025 and date the letter 11 Aug 2025, which matches mig_ukpub.",
    "replace link for National Museum of Australia, White Australia policy (Defining Moments): https://digital-classroom.nma.gov.au/defining-moments/white-australia-policy-established (opened); alternative NMA page https://www.nma.gov.au/defining-moments/resources/white-australia-policy (search result, not opened)", [nma](https://www.nma.gov.au/defining-moments/resources/white-australia-policy) [nma](https://digital-classroom.nma.gov.au/defining-moments/white-australia-policy-established)
    "replace link for TSHA Handbook of Texas, Bracero Program: https://www.tshaonline.org/handbook/entries/bracero-program (opened)", [tshaonline](https://www.tshaonline.org/handbook/entries/bracero-program)
    "replace link for IZA discussion paper, Peri & Yasenov (Mariel synthetic control): https://www.iza.org/publications/dp/10605/the-labor-market-effects-of-a-refugee-wave-synthetic-control-method-meets-the-mariel-boatlift (opened)", [iza](https://www.iza.org/publications/dp/10605/the-labor-market-effects-of-a-refugee-wave-synthetic-control-method-meets-the-mariel-boatlift)
    "replace link for SAGE journal article, Clemens & Hunt: https://journals.sagepub.com/doi/abs/10.1177/0019793918824597 (search result confirms ILR Review 72(4):818–857, Aug 2019, DOI 10.1177/0019793918824597; not opened, so use the DOI as the stable identifier)", [sagepub](https://journals.sagepub.com/doi/abs/10.1177/0019793918824597)
    "Link checks not done this run (budget exhausted), carry to part 5: House of Commons Library CBP-7960 and CBP-10910; Washington Post, Philip Bump (replacement claim / Tucker Carlson); Statistics Canada table 35-10-0207-01; SSMSI 'Mis en cause'; Bloomsbury, Douglas Murray, The Strange Death of Europe (ISBN); UNHCR 1951 Convention and 1967 Protocol PDF; Council of the EU Schengen history page; House of Commons written evidence 155511; AIC National Homicide Monitoring Program 2024–25.",
    "Australia figures from helper or snippets only (not used as sources). Parliamentary Library quick guide (Phillips, 23 Jan 2014), Table 1 by calendar year: 2013 = 300 boats, 644 crew, 20,587 people excluding crew (aph.gov.au snippet via helper; corroborated by AustralianPolitics.com 23 Jan 2014). [australianpolitics](http://australianpolitics.com/2014/01/23/boat-arrivals-in-australia.html/) [australianpolitics](http://australianpolitics.com/2014/01/23/boat-arrivals-in-australia.html/) [aph](https://www.aph.gov.au/About_Parliament/Parliamentary_Departments/Parliamentary_Library/pubs/rp/rp1314/QG/BoatArrivals.) ANAO (13 Sep 2016, 'Offshore Processing Centres in Nauru and Papua New Guinea: Procurement of Garrison Support and Welfare Services'): Finance estimated the per-person annual cost of holding a person offshore at $573,111 at MYEFO 2015–16 under the consolidated contract, against $201,000 before consolidation. This is a budget-based cost estimate, not an outturn. A Senate committee report (aph.gov.au, ch. 5) quotes it as $574,111, a discrepancy to check against the ANAO original.", [australianpolitics](http://australianpolitics.com/2014/01/23/boat-arrivals-in-australia.html/) [anao](https://www.anao.gov.au/work/performance-audit/offshore-processing-centres-nauru-and-papua-new-guinea-procurement-garrison-support-and-welfare) [aph](https://www.aph.gov.au/Parliamentary_Business/Committees/Senate/Legal_and_Constitutional_Affairs/NauruandManusRPCs/Report/c05)
    "Australia counting definitions: the ABC Fact Check figures (3,753 people on 55 boats, 19 Jul–17 Sep 2013; 751 people on 15 boats, 18 Sep–29 Nov 2013) are arrivals excluding crew. [abc](https://www.abc.net.au/news/2013-12-10/scott-morrison-not-telling-full-story-asylum-seeker-arrivals/5119380) They are not turnbacks and not asylum applications. No turnback count was opened in this run. The Parliamentary Library 'Boat arrivals and boat turnbacks in Australia since 1976' guide [apo](https://apo.org.au/sites/default/files/resource-files/2015-09/apo-nid57335.pdf) [researchgate](https://www.researchgate.net/publication/285581060_Asylum_seekers_and_refugees_a_quick_guide_to_key_Australian_Parliamentary_Library_publications) is needed for part 5.",
    "Morrison's own words: the ABC quotes his 29 Nov 2013 OSB briefing (customs.gov.au transcript, now offline). Part 5 should open a parlinfo.aph.gov.au or Wayback copy of the 29 Nov 2013 transcript to give mig_claim_osb_stopped a primary claimant source. Refugee Council of Australia (cost: A$12 billion offshore processing July 2012–June 2024, as cited in the Kaldor factsheet) [unsw](https://www.unsw.edu.au/content/dam/pdfs/law/kaldor/resources/2024-05-factsheet/2024-05-cost-of-australias-refugee-and-aslyum-policy.pdf) and UNHCR rights statements are still to be opened as claimants.",
    "add evidence `src_mig_abc_fc13` to `mig_claim_rwanda_deter`: direction against, relevance 0.3, locator section 'What the analysts say', note: Australian case where the deterrent effect attributed to one policy (OSB) was statistically indistinguishable from a prior trend; an analogy, not direct UK evidence.",
    "add evidence `src_mig_migv_ar2016` to `mig_claim_euturkey_success`: direction for, relevance 0.3, locator section 4.2.1 table, note: Swedish applications fell 82% from 2015 to 2016, but this coincides with Swedish border and ID controls, so Sweden alone cannot be used to isolate the EU–Turkey statement's effect.", [archive](https://ia800500.us.archive.org/29/items/vinjett.-arsredovisning-2016-migrationsverket-migrationsverkets-a-rsredovisning/VINJETT.%20A%CC%8Arsredovisning%202016%20Migrationsverket%20MIGRATIONSVERKETS%20A%CC%8ARSREDOVISNING.pdf) [archive](https://ia800500.us.archive.org/29/items/vinjett.-arsredovisning-2016-migrationsverket-migrationsverkets-a-rsredovisning/VINJETT.%20A%CC%8Arsredovisning%202016%20Migrationsverket%20MIGRATIONSVERKETS%20A%CC%8ARSREDOVISNING.pdf)
    "Sweden: regeringen.se press release of 12 Nov 2015 (https://www.regeringen.se/artiklar/2015/11/regeringen-beslutar-att-tillfalligt-aterinfora-granskontroll-vid-inre-grans/) redirected to the homepage when fetched; try Wayback. Status as of Dec 2026: Xinhua (5 Nov 2026), citing a Swedish government statement, reports controls reintroduced for six months from 12 Nov 2026, remaining until 11 May 2027, on grounds of Russia-related hybrid threats (Reuters reports the same dates); open the regeringen.se decision to confirm. Check the European Commission's list of member-state notifications (home-affairs.ec.europa.eu).",
    "Sweden mig_se_templaw (part 1): if it has no end date, send end {earliest: 2021-07-19, latest: 2021-07-19, precision: day}, since the law ceased to apply on 20 Jul 2021 (prop. 2020/21:191). This was not sent because the part 1 fields are not visible here. Also confirm SFS 2021:765 on riksdagen.se/svenskforfattningssamling.",
    "Sweden ID checks: the enabling act (reported as lag 2015:1073 om särskilda åtgärder vid allvarlig fara för den allmänna ordningen eller den inre säkerheten) and the end of carrier checks (reported 4 May 2017) are unverified.", [Wikipedia](https://en.wikipedia.org/wiki/Copenhagen_Airport_railway_station)
    "Denmark mig_dk_eushift deferred. Candidates: Altinget, 25 Jan 2023 (https∶//www·altinget.dk/artikel/kaare-dybvad-vi-indleder-jo-ikke-forhandlinger-lige-nu-om-at-lave-et-dansk-modtagecenter-i-rwanda); InfoMigrants 26 Jan 2023 (robots-blocked); Global Detention Project 30 Jan 2023; KT Press 27 Jan 2023; piopio.dk 25 Jan 2023. Snippets show Dybvad saying 'We are not holding any negotiations at the moment about the establishment of a Danish reception center in Rwanda' and pointing to a reception centre outside Europe with the EU or other countries. [globaldetentionproject](https://www.globaldetentionproject.org/30-january-2023-denmark) [ktpress](https://www.ktpress.rw/2023/01/denmark-postpones-talks-on-asylum-centers-in-africa/) [piopio](https://piopio.dk/kompromis-i-regeringen-rwanda-er-sat-paa-pause) [infomigrants](https://www.infomigrants.net/en/post/46374/denmark-seeks-eu-collaboration-in-sending-asylum-seekers-outside-bloc) The primary um.dk joint statement of 9 Sep 2022 (https://um.dk/udenrigspolitik/aktuelle-emner/joint-statement-on-bilateral-cooperation) has not been opened.",
    "Groups: add `mig_se_border15` to group `migration_crises`; add `mig_se_idcheck16` to group `migration_crises`; add `mig_se_law21` to group `immigration_laws_west`; add `mig_dk_rwanda` to group `immigration_laws_west`; add `mig_png_rra` to group `immigration_laws_west`; add `mig_osb` to group `immigration_laws_west`; add `mig_se_asyl1516` to group `migration_measurement`. Order check: mig_png_rra (2013-07-19) precedes mig_osb (2013-09-18); mig_se_border15 precedes mig_se_idcheck16.",
    "Source counts, mig_topic_routes (this delta). Government/deterrence side (mig_claim_osb_stopped): 1 source with for-evidence (src_mig_abc_fc13, independent journalism); the claimant's own primary statement is not yet sourced. Critics/causation side (osb_trend, osb_drivers, osb_cost): 3 sources (src_mig_abc_fc13, src_mig_pmt_rra13, src_mig_kaldor_cost24). Independent of claimants: src_mig_abc_fc13 is independent of Morrison, UNHCR and Kaldor but is itself the claimant of mig_claim_osb_trend; src_mig_pmt_rra13 is a primary government document from the rival party; src_mig_kaldor_cost24 is the claimant's own source. So 0 fully independent scholarly sources yet; the ANAO audit and a peer-reviewed time-series study are needed in part 5.",
    "Source counts, mig_topic_crime (evidence line only): 1 primary official source (src_mig_bka_pks24), independent of advocacy claimants on both sides.",
    "Manual check needed: bka.de PDFs (timeouts; verify V5.0 page numbers); anao.gov.au (robots unreadable); aph.gov.au Parliamentary Library quick guides (bot block); regeringen.se press release (redirect); infomigrants.net (robots); sverigesradio.se (robots); migrationsverket.se original of årsredovisning 2016; um.dk Denmark–Rwanda joint statement; customs.gov.au 29 Nov 2013 OSB transcript (offline, needs Wayback).",
    "Left for Run I part 5: mig_dk_eushift; remaining link checks (CBP-7960, CBP-10910, WaPo Bump, StatCan 35-10-0207-01, SSMSI, Bloomsbury Murray ISBN, UNHCR 1951/1967 PDF, Council of the EU Schengen page, written evidence 155511, AIC NHMP 2024–25); ANAO audit and Parliamentary Library turnback statistics as opened sources; Morrison primary statement; Refugee Council of Australia and UNHCR rights claims with funding; a peer-reviewed causation study on OSB vs RRA; primary confirmation of Sweden's border-control extension to 11 May 2027 and the SFS numbers; the mig_se_templaw end-date check."
  ]
}
```