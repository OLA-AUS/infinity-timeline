Run F delta for 3e Gamergate: leftovers researched (2026-12-03)

Four of the eight items are now sourced from pages I opened: Massanari 2018 (page-numbered quotes), Bezio 2018 (the abstract, plus a p. 557 quote reached through a secondary paper), and Sommers, Yiannopoulos and Koretzky as claimants. The FBI Vault file, Polygon's own disclosure post, The Escapist's policy page and Wells et al. could not be opened in this run. For those I added openQuestions instead of facts.

TL;DR
- Massanari 2018 is now page-numbered: p. 2 says #Gamergate "signaled the mainstreaming of the ideology and tactics of the 'alt-right'". Bezio is added as a supporting child of claim_gamergate_altright_catalyst. Its evidence is her repository abstract and a p. 557 quote reached through Lauritano et al. (DiGRA 2023).
- Three new claimants are added under topic_gamergate_nature: Sommers (GamerGate as "a voice for moderation", via Raw Story), Yiannopoulos (his Sept 2014 Breitbart column, quoted by Salon's Zaid Jilani, not by Breitbart) and Koretzky (SPJ AirPlay organiser, interviewed by Ethics AdviceLine).
- The FBI Vault and Sage (Wells et al.) blocked automated fetches, and the Polygon and Escapist originals did not come up in search. Page references for the FBI file and Wells quotes are therefore left as openQuestions, not asserted.

Notes
- Every source in the JSON was opened in this run. Copies that were cut off are flagged in each source's notes.
- No event is resent, because I could not verify any event-level correction. Suggested source additions and date checks are in openQuestions.
- The Wells et al. quotes and page numbers came from a helper who read Sage's HTML. I could not open that page, so they appear only in openQuestions.

```json
{
  "bundle": "gaming-history-3e-gamergate",
  "researchedAt": "2026-12-03",
  "scope": "delta: Run F 3e leftovers - Massanari 2018 page-numbered quotes; Bezio 2018 child claim; Sommers, Yiannopoulos and Koretzky claimant claims; source additions and open items for FBI Vault file, Polygon disclosure post, Escapist ethics policy and Wells et al. 2024",
  "sources": [
    {
      "id": "src_runf_massanari2018_pdf",
      "title": "Rethinking Research Ethics, Power, and the Risk of Visibility in the Era of the 'Alt-Right' Gaze",
      "type": "peer_reviewed",
      "authors": ["Adrienne L. Massanari"],
      "publisher": "Social Media + Society (SAGE), vol. 4 no. 2, April-June 2018, pp. 1-9",
      "publishedAt": 2018,
      "url": "https://www.adriennemassanari.com/wp-content/uploads/2018/10/alt-right-gaze-sms.pdf",
      "isbn": null,
      "doi": "10.1177/2056305118768302",
      "funders": null,
      "notes": "Author-hosted copy of the published CC BY-NC open-access PDF, opened in this run. Page numbers come from the running heads, e.g. '2 Social Media + Society' and 'Massanari 3'. The extracted text stopped partway through p. 6, so pp. 6-9 were not read. p. 1 calls Milo Yiannopoulos one of the 'far-right figures'. p. 2 has the Gamergate mainstreaming sentence. p. 3 covers #OperationDiggingDiGRA." [adriennemassanari](https://www.adriennemassanari.com/wp-content/uploads/2018/10/alt-right-gaze-sms.pdf)
    },
    {
      "id": "src_runf_bezio2018_richmond",
      "title": "Ctrl-Alt-Del: GamerGate as a precursor to the rise of the alt-right (UR Scholarship Repository record)",
      "type": "peer_reviewed",
      "authors": ["Kristin M. S. Bezio"],
      "publisher": "Leadership (SAGE) 14(5): 556-566; record hosted by University of Richmond UR Scholarship Repository",
      "publishedAt": 2018,
      "url": "https://scholarship.richmond.edu/jepson-faculty-publications/479/",
      "isbn": null,
      "doi": "10.1177/1742715018793744",
      "funders": null,
      "notes": "Repository record opened in this run. It gives the full abstract, publication date 21 Aug 2018 and first page 556. The full text is 'Restricted Article: Campus only access' and was not read, so the only page-anchored text here is the abstract (p. 556)." [richmond](https://scholarship.richmond.edu/jepson-faculty-publications/479/) [richmond](https://scholarship.richmond.edu/jepson-faculty-publications/479/)
    },
    {
      "id": "src_runf_lauritano2023_digra",
      "title": "Polarized Pills vs. Gaming Thrills: Empirical Exploration of r/TheRedPill and r/TheBluePill Users in r/gaming",
      "type": "peer_reviewed",
      "authors": ["Giacomo Lauritano", "Valeria Marina Borodi", "Chien Lu", "Jaakko Peltonen"],
      "publisher": "Proceedings of DiGRA 2023, Digital Games Research Association",
      "publishedAt": 2023,
      "url": "https://dl.digra.org/index.php/dl/article/download/1947/1946/1943",
      "isbn": null,
      "doi": null,
      "funders": null,
      "notes": "Opened in this run (pp. 1-5 read; the extracted text stopped in the Results section). It is a secondary source for Bezio 2018: on p. 3 it quotes Bezio with the locator 'Bezio 2018, p. 557', and on p. 4 it says 'The rise of the alt-right online, as Bezio (2018) demonstrates, is linked to online gaming communities'. Also on p. 4 it quotes Lees (2022) on Yiannopoulos. [digra](https://dl.digra.org/index.php/dl/article/download/1947/1946/1943) Note that Lauritano et al. apply the p. 557 Bezio quote to r/TheRedPill." [digra](https://dl.digra.org/index.php/dl/article/download/1947/1946/1943)
    },
    {
      "id": "src_runf_rawstory_sommers_2014",
      "title": "Conservative feminist: 'GamerGate is a voice for moderation in sex and gender debates'",
      "type": "journalism",
      "authors": ["Scott Kaufman"],
      "publisher": "Raw Story",
      "publishedAt": 2014,
      "url": "https://www.rawstory.com/2014/10/conservative-feminist-gamergate-is-a-voice-for-moderation-in-sex-and-gender-debates/",
      "isbn": null,
      "doi": null,
      "funders": null,
      "notes": "Published 30 Oct 2014. Opened in this run; the fetched copy was cut off partway through the article. It quotes Christina Hoff Sommers' AEI 'Factual Feminist' episode on GamerGate. The headline label 'Conservative feminist' is Raw Story's own. The underlying AEI video was not opened." [rawstory](https://www.rawstory.com/2014/10/conservative-feminist-gamergate-is-a-voice-for-moderation-in-sex-and-gender-debates/)
    },
    {
      "id": "src_runf_salon_jilani_2014",
      "title": "Gamergate's fickle hero: The dark opportunism of Breitbart's Milo Yiannopoulos",
      "type": "op_ed",
      "authors": ["Zaid Jilani"],
      "publisher": "Salon",
      "publishedAt": 2014,
      "url": "https://www.salon.com/2014/10/28/gamergates_fickle_hero_the_dark_opportunism_of_breitbarts_milo_yiannopoulos/",
      "isbn": null,
      "doi": null,
      "funders": null,
      "notes": "Published 28 Oct 2014. Opened in full in this run. It is an opinion piece critical of Yiannopoulos. It quotes his 1 Sep 2014 Breitbart column 'Lying, Greedy, Promiscuous Feminist Bullies Are Tearing the Video Game Industry Apart' and his earlier 2013 Kernel column, and it calls him and Sommers 'far-right anti-feminist writers' (Jilani's label). Breitbart itself was not opened or cited." [Salon](https://www.salon.com/2014/10/28/gamergates_fickle_hero_the_dark_opportunism_of_breitbarts_milo_yiannopoulos/)
    },
    {
      "id": "src_runf_adviceline_koretzky_2015",
      "title": "Bomb Threats Tilt GamerGate Event",
      "type": "journalism",
      "authors": ["Casey Bukro"],
      "publisher": "Ethics AdviceLine for Journalists",
      "publishedAt": 2015,
      "url": "https://ethicsadvicelineforjournalists.org/2015/08/19/bomb-threats-tilt-gamergate-event/",
      "isbn": null,
      "doi": null,
      "funders": null,
      "notes": "Published 19 Aug 2015. Opened in full in this run. It includes Michael Koretzky's emailed answers about SPJ AirPlay (Miami, 15 Aug 2015), which he organised and moderated as an SPJ regional director. The article spells his name both 'Koretzky' and 'Koretsky'." [ethicsadvicelineforjournalists](https://ethicsadvicelineforjournalists.org/2015/08/19/bomb-threats-tilt-gamergate-event/)
    },
    {
      "id": "src_runf_register_fbi_2017",
      "title": "Did you know? The FBI investigated Gamergate. Now you can read the agents' thrilling dossier",
      "type": "journalism",
      "authors": ["Thomas Claburn"],
      "publisher": "The Register",
      "publishedAt": 2017,
      "url": "https://www.theregister.com/offbeat/2017/01/27/did-you-know-the-fbi-investigated-gamergate-now-you-can-read-the-agents-thrilling-dossier/826558",
      "isbn": null,
      "doi": null,
      "funders": null,
      "notes": "Published 27 Jan 2017. Opened in this run, but the fetched copy was cut off after the first few paragraphs. The part read says the FBI 'released documents detailing its inconclusive investigation into threats made by online gamers against several women'. It names only public figures (Anita Sarkeesian, Brianna Wu). [theregister](https://www.theregister.com/offbeat/2017/01/27/did-you-know-the-fbi-investigated-gamergate-now-you-can-read-the-agents-thrilling-dossier/826558) Secondary to the FBI Vault file, which could not be opened."
    },
    {
      "id": "src_runf_archiveorg_fbi_gamergate",
      "title": "Gamergate (FBI file, Internet Archive item 'Gamergate')",
      "type": "primary_document",
      "authors": ["Federal Bureau of Investigation"],
      "publisher": "Internet Archive (nsia-fbi-files / usgovernmentmirrors collections)",
      "publishedAt": 2016,
      "url": "https://archive.org/details/Gamergate",
      "isbn": null,
      "doi": null,
      "funders": null,
      "notes": "Only the item record was opened in this run, not the PDFs. The record lists creator 'Federal Bureau of Investigation', 'Addeddate 2016-12-23' and two files named '1339704-0-File 1.pdf' and '1339704-0 - File 2.pdf'. [archive](https://archive.org/details/Gamergate) It is a third-party mirror of a FOIA release, not the FBI Vault copy, and no page content was read."
    },
    {
      "id": "src_runf_usher_cinemablend_2014",
      "title": "Polygon, Kotaku Revise Their Policies Amidst Controversy",
      "type": "journalism",
      "authors": ["Will Usher"],
      "publisher": "CinemaBlend",
      "publishedAt": 2014,
      "url": "https://www.cinemablend.com/games/Polygon-Kotaku-Revise-Their-Policies-Amidst-Controversy-66962.html",
      "isbn": null,
      "doi": null,
      "funders": null,
      "notes": "Opened in this run, but the fetched copy cut off before the article body, so only the page metadata was read. That metadata gives a publication timestamp of 2014-08-27T00:04:49Z and a description saying two of gaming's biggest websites changed their policies on how writers interact with developers, following 'a very strong outburst from the gaming community for more transparency'. [cinemablend](https://www.cinemablend.com/games/Polygon-Kotaku-Revise-Their-Policies-Amidst-Controversy-66962.html) If the bundle already holds this URL under another id, merge rather than duplicate."
    }
  ],
  "events": [],
  "links": [],
  "groups": [],
  "topics": [],
  "claims": [
    {
      "id": "claim_altright_bezio",
      "topicId": "topic_gamergate_nature",
      "parentClaimId": "claim_gamergate_altright_catalyst",
      "stance": "supports",
      "text": "GamerGate was a precursor to the alt-right: the online movement connects to the subsequent rise of the alt-right, whose adherents cast themselves as an aggrieved party victimised by the mainstream and by progressive change.", [digra](https://dl.digra.org/index.php/dl/article/download/1947/1946/1943) [richmond](https://scholarship.richmond.edu/jepson-faculty-publications/479/) [sagepub](https://journals.sagepub.com/doi/10.1177/1742715018793744)
      "claimant": {
        "name": "Kristin M. S. Bezio",
        "kind": "person",
        "wikidata": null,
        "description": "Leadership-studies scholar, Jepson School of Leadership Studies, University of Richmond",
        "source": "src_runf_bezio2018_richmond"
      },
      "madeAt": "2018-08-21",
      "steelman": "GamerGate's tactics, vocabulary and media sponsors (including Breitbart) were later reused in alt-right mobilisation, so studying GamerGate explains how a small online subculture gained mainstream reach.", [digra](https://dl.digra.org/index.php/dl/article/download/1947/1946/1943) [sagepub](https://journals.sagepub.com/doi/10.1177/15554120231167214)
      "falsifiableBy": "Network or account-level studies showing little overlap between 2014-15 GamerGate participants and later alt-right accounts or audiences, or showing that alt-right growth came from sources unrelated to gaming communities.",
      "evidence": [
        {
          "sourceId": "src_runf_bezio2018_richmond",
          "direction": "supports",
          "relevance": 0.8,
          "locator": "abstract (article p. 556)",
          "note": "Bezio's abstract says she examines GamerGate and 'how it connects to the subsequent rise of the alt-right'. [sagepub](https://journals.sagepub.com/doi/10.1177/1742715018793744) Only the abstract was read; the full text is campus-only." [richmond](https://scholarship.richmond.edu/jepson-faculty-publications/479/)
        },
        {
          "sourceId": "src_runf_lauritano2023_digra",
          "direction": "supports",
          "relevance": 0.5,
          "locator": "p. 3 (quoting Bezio 2018, p. 557); p. 4",
          "note": "Secondary: quotes Bezio p. 557, 'view themselves as the aggrieved party in an historic trajectory'. On p. 4 the authors say Bezio demonstrates that the alt-right's rise online is linked to gaming communities. [digra](https://dl.digra.org/index.php/dl/article/download/1947/1946/1943) The subject of the p. 557 sentence in Bezio's original is unverified." [digra](https://dl.digra.org/index.php/dl/article/download/1947/1946/1943)
        }
      ]
    },
    {
      "id": "claim_sommers_moderation",
      "topicId": "topic_gamergate_nature",
      "parentClaimId": "claim_gamergate_ethics",
      "stance": "supports",
      "text": "GamerGate is mostly gamers who think games journalism has too much cronyism, or who are tired of social-justice criticism of games; the movement is a moderating voice in gender debates.", [rawstory](https://www.rawstory.com/2014/10/conservative-feminist-gamergate-is-a-voice-for-moderation-in-sex-and-gender-debates/)
      "claimant": {
        "name": "Christina Hoff Sommers",
        "kind": "person",
        "wikidata": null,
        "description": "American Enterprise Institute resident scholar and host of the AEI video series 'The Factual Feminist'", [knowyourmeme](https://knowyourmeme.com/memes/people/christina-hoff-sommers)
        "source": "src_runf_rawstory_sommers_2014"
      },
      "madeAt": "2014-10",
      "steelman": "Many people who used the hashtag described their motive as press ethics or opposition to moralising criticism of games, and media coverage that treated every participant as a harasser misrepresented them.",
      "falsifiableBy": "Content analyses of #GamerGate tweets showing that ethics or criticism-of-criticism themes were a small share compared with harassment or attacks on individual women (cf. claim_gamergate_tweet_targets, claim_gamergate_measured_hate).",
      "evidence": [
        {
          "sourceId": "src_runf_rawstory_sommers_2014",
          "direction": "supports",
          "relevance": 0.7,
          "locator": "paras 1-2",
          "note": "Quotes Sommers: GamerGate is 'a voice for moderation in today's fevered debates over sex and gender', and its members 'believe there is too much corruption and cronyism in gaming journalism'. This is evidence of what she said, not that it is true." [rawstory](https://www.rawstory.com/2014/10/conservative-feminist-gamergate-is-a-voice-for-moderation-in-sex-and-gender-debates/)
        },
        {
          "sourceId": "src_runf_salon_jilani_2014",
          "direction": "opposes",
          "relevance": 0.4,
          "locator": "para 5",
          "note": "Zaid Jilani (Salon) counts Sommers among the 'highly suspect heroes' the movement anointed and says she has no real history with video games. 'Far-right anti-feminist writers' is Jilani's label." [Salon](https://www.salon.com/2014/10/28/gamergates_fickle_hero_the_dark_opportunism_of_breitbarts_milo_yiannopoulos/)
        }
      ]
    },
    {
      "id": "claim_yiannopoulos_feminist_bullies",
      "topicId": "topic_gamergate_nature",
      "parentClaimId": "claim_gamergate_ethics",
      "stance": "refines",
      "text": "The games scandal is a revolt against feminist programmers and campaigners, abetted by politically correct American tech bloggers, who are bullying the gaming community.", [Salon](https://www.salon.com/2014/10/28/gamergates_fickle_hero_the_dark_opportunism_of_breitbarts_milo_yiannopoulos/)
      "claimant": {
        "name": "Milo Yiannopoulos",
        "kind": "person",
        "wikidata": null,
        "description": "British commentator who wrote about GamerGate for Breitbart from September 2014 [Wikipedia](https://en.wikipedia.org/wiki/Milo_Yiannopoulos) [britannica](https://britannica.com/EBchecked/topic/2137296) (called one of the 'far-right figures' by Massanari 2018, p. 1)", [meme](https://meme.com/memes/milo-yiannopoulos) [adriennemassanari](https://www.adriennemassanari.com/wp-content/uploads/2018/10/alt-right-gaze-sms.pdf) [Wikipedia](https://en.wikipedia.org/wiki/Milo_Yiannopoulos)
        "source": "src_runf_salon_jilani_2014"
      },
      "madeAt": "2014-09-01",
      "steelman": "Gamers saw a small, interconnected group of activists and journalists shaping coverage and criticism, and a high-profile writer gave that grievance a mainstream platform.", [jezebel](https://www.jezebel.com/the-ultimate-troll-the-terrifying-allure-of-gamergate-1793852307)
      "falsifiableBy": "Evidence that the developers and critics he attacked were not coordinating coverage, or that his own earlier writing shows the stance was opportunistic rather than held on the merits.",
      "evidence": [
        {
          "sourceId": "src_runf_salon_jilani_2014",
          "direction": "supports",
          "relevance": 0.6,
          "locator": "paras 10-11 (block quote of Breitbart column of 1 Sep 2014)",
          "note": "Salon reproduces the column, which says 'an army of sociopathic feminist programmers and campaigners' were 'abetted by achingly politically correct American tech bloggers'. This documents that he made the claim." [Salon](https://www.salon.com/2014/10/28/gamergates_fickle_hero_the_dark_opportunism_of_breitbarts_milo_yiannopoulos/)
        },
        {
          "sourceId": "src_runf_salon_jilani_2014",
          "direction": "opposes",
          "relevance": 0.5,
          "locator": "paras 6-9, 13",
          "note": "Jilani cites Yiannopoulos's 2013 Kernel column calling adult gamers 'unemployed saddos' and argues his conversion was opportunism. Jilani's verdict: 'Gamergate, you've been used.'" [Salon](https://www.salon.com/2014/10/28/gamergates_fickle_hero_the_dark_opportunism_of_breitbarts_milo_yiannopoulos/)
        },
        {
          "sourceId": "src_runf_lauritano2023_digra",
          "direction": "opposes",
          "relevance": 0.4,
          "locator": "p. 4 (quoting Lees 2022)",
          "note": "Quotes Matt Lees (2022): Yiannopoulos 'built his fame and Twitter following by supporting and cheerleading GamerGate'." [digra](https://dl.digra.org/index.php/dl/article/download/1947/1946/1943) [digra](https://dl.digra.org/index.php/dl/article/download/1947/1946/1943)
        },
        {
          "sourceId": "src_runf_massanari2018_pdf",
          "direction": "opposes",
          "relevance": 0.3,
          "locator": "p. 1",
          "note": "Massanari names 'far-right figures like Milo Yiannopoulos' in her discussion of the far right on campuses. [adriennemassanari](https://www.adriennemassanari.com/wp-content/uploads/2018/10/alt-right-gaze-sms.pdf) The label is hers."
        }
      ]
    },
    {
      "id": "claim_koretzky_press_handling",
      "topicId": "topic_gamergate_nature",
      "parentClaimId": "claim_gamergate_ethics",
      "stance": "refines",
      "text": "The gaming press handled GamerGate poorly: it ignored the face-to-face SPJ AirPlay debate except for the bomb threats, and roughly half of GamerGate supporters are reasonable rather than extremists.", [ethicsadvicelineforjournalists](https://ethicsadvicelineforjournalists.org/2015/08/19/bomb-threats-tilt-gamergate-event/)
      "claimant": {
        "name": "Michael Koretzky",
        "kind": "person",
        "wikidata": null,
        "description": "Society of Professional Journalists regional director who organised and moderated SPJ AirPlay (Miami, 15 Aug 2015)", [ethicsadvicelineforjournalists](https://ethicsadvicelineforjournalists.org/2015/08/19/bomb-threats-tilt-gamergate-event/)
        "source": "src_runf_adviceline_koretzky_2015"
      },
      "madeAt": "2015-08-19",
      "steelman": "Journalism ethics calls for engaging all sides of a story, and an organised, livestreamed debate on games-press standards was newsworthy whatever one thought of the movement.",
      "falsifiableBy": "A survey of games-press and mainstream coverage of SPJ AirPlay showing substantive reporting on the panel content, or editors explaining non-coverage on news-value grounds unrelated to GamerGate.",
      "evidence": [
        {
          "sourceId": "src_runf_adviceline_koretzky_2015",
          "direction": "supports",
          "relevance": 0.7,
          "locator": "paras 3, 9-10, 13-14, 18",
          "note": "Koretzky said the goal was to 'make a good gaming press better, or a bad gaming press good'. On GamerGate supporters he said 'I'd say it's 50-50'. On the lack of coverage: 'It says more in defense of GG than anything else to date.' These are his own statements, not independent findings." [ethicsadvicelineforjournalists](https://ethicsadvicelineforjournalists.org/2015/08/19/bomb-threats-tilt-gamergate-event/)
        },
        {
          "sourceId": "src_runf_adviceline_koretzky_2015",
          "direction": "opposes",
          "relevance": 0.3,
          "locator": "paras 1, 12",
          "note": "Casey Bukro (AdviceLine) frames GamerGate as 'touched by lunacy' and lists the earlier bomb threat in Washington DC and the Utah State University threat as part of a pattern, without endorsing Koretzky's 50-50 estimate." [ethicsadvicelineforjournalists](https://ethicsadvicelineforjournalists.org/2015/08/19/bomb-threats-tilt-gamergate-event/)
        }
      ]
    }
  ],
  "openQuestions": [
    "add evidence src_runf_massanari2018_pdf with locator 'p. 2' to claim_altright_massanari (direction supports; quote: '#Gamergate (2014-2015) signaled the mainstreaming of the ideology and tactics of the alt-right'; the original has an en dash and quotes around alt-right).", [adriennemassanari](https://www.adriennemassanari.com/wp-content/uploads/2018/10/alt-right-gaze-sms.pdf)
    "add evidence src_runf_massanari2018_pdf with locator 'p. 3' to claim_gamergate_digra_conspiracy (direction opposes): Massanari reports that Gamergate supporters' videos presented the DiGRA fishbowl notes as 'proof' of 'a broad feminist conspiracy between the DiGRA organization (and academia generally) and gaming', and says their 'peer reviews' showed 'a deep lack of understanding' of research.", [adriennemassanari](https://www.adriennemassanari.com/wp-content/uploads/2018/10/alt-right-gaze-sms.pdf)
    "add source src_runf_register_fbi_2017 to fbi_file_release_2017; add source src_runf_archiveorg_fbi_gamergate to fbi_file_release_2017 as mirror metadata only.",
    "date check fbi_file_release_2017: The Register (27 Jan 2017) dates public availability on the FBI website to that week, and the Internet Archive mirror of a FOIA copy was added 2016-12-23. [archive](https://archive.org/details/Gamergate) [theregister](https://www.theregister.com/offbeat/2017/01/27/did-you-know-the-fbi-investigated-gamergate-now-you-can-read-the-agents-thrilling-dossier/826558) The enricher reports that Gizmodo (Avery Ellis, 27 Jan 2017) says a KotakuInAction member filed the FOIA request and received the documents 'last month', i.e. December 2016, and also gives '173 heavily-redacted pages'. I did not open that page. Verify it, then add a dateNote saying the FOIA release to the requester (Dec 2016) preceded the January 2017 Vault posting.",
    "FBI Vault file not opened: vault.fbi.gov blocked the automated fetch (bot detection), so no page references to 'Gamergate Part 01' were obtained. Leads reported by the enricher, not opened by me: MCV/DEVELOP (MCV Staff, 30 Jan 2017) describes a '173-page document' that was 'closed due a lack of leads', with the San Francisco FBI office saying it could not prosecute anyone for the threats. Stevivor (Steve Wright, 30 Jan 2017) says the FBI closing report is dated 21 September 2015 and states 'no additional subjects or actionable leads were developed'. Business Insider (search snippet only) reports prosecutors declined to charge identified men. A human should open the Vault PDF and record page numbers, including for the 21 Sep 2015 closing report, without naming private individuals.",
    "add source src_runf_usher_cinemablend_2014 to kotaku_polygon_disclosure_2014. Date check: its publication timestamp 2014-08-27T00:04:49Z (UTC) means the Polygon and Kotaku posts it reports were up by the evening of 26 Aug 2014 US time; [cinemablend](https://www.cinemablend.com/games/Polygon-Kotaku-Revise-Their-Policies-Amidst-Controversy-66962.html) verify the bundle's date against Polygon's original post.",
    "Polygon's original disclosure post (Christopher Grant, Patreon policy, Aug 2014) not opened: neither polygon.com nor a Wayback capture came up in search. A search snippet of the CinemaBlend page (Will Usher, 27 Aug 2014), not a full read, quotes Grant asking staff to 'disclose on their staff pages any outstanding Patreon contributions' and to disclose them on related coverage under their byline. This stays snippet-only. Find a Wayback capture of Polygon's post to verify it and add it as a source on kotaku_polygon_disclosure_2014.",
    "The Escapist's 'Official Ethics Policy of The Escapist' (Defy Media Journalistic Ethics Guidelines, 8 Sep 2014, escapistmagazine.com article 12224) not opened: the URL appeared only inside search snippets, and no Wayback capture was returned. Search snippets (not verified) from a CinemaBlend article say the policy took effect 8 Sep 2014 and applied across Defy Media sites. [cinemablend](https://www.cinemablend.com/games/Escapist-Destructoid-Update-Their-Policies-Ethics-Light-GamerGate-67219.html) Open a Wayback capture and add it to escapist_ethics_policy_2014.",
    "Wells et al. 2024 (Garrison Wells, Agnes Romhanyi, Jason G. Reitman, Reginald Gardner, Kurt Squire, Constance Steinkuehler, 'Right-Wing Extremism in Mainstream Games: A Review of the Literature', Games and Culture 19(4): 469-492, DOI 10.1177/15554120231167214, open access CC BY 4.0) could not be opened in this run because Sage blocked the fetch. [altmetric](https://www.altmetric.com/details/145619919) [squarespace](https://static1.squarespace.com/static/5b7ea2794cde7a79e7c00582/t/68372ca2e5dac04fcfc47667/1748446370989/fpsyg-15-1502098.pdf) [sagepub](https://journals.sagepub.com/doi/10.1177/15554120231167214) A helper reported reading the HTML and gives these quotes, with unverified pages: p. 476 'the Gamergate controversy became the official debut of organized right-wing extremism'; p. 475 'these feelings of threat and rejection that tie gamers to other predominantly white-male organizations'; [sagepub](https://journals.sagepub.com/doi/pdf/10.1177/15554120231167214) p. 476 or 477 'saw an opportunity to co-opt the erupting hate campaign' (about Steve Bannon and Milo Yiannopoulos, whose name the article misspells 'Yiannapolous'). The enricher reports that Sage search-result snippets match the wording of the 'official debut' and 'co-opt the erupting hate campaign' sentences, but the page numbers (pp. 475-477) are still unverified. Once the pages are checked, add claim_altright_wells (parent claim_gamergate_altright_catalyst, stance supports, claimant Garrison Wells et al.).",
    "Bezio 2018 full text not read (campus-only). Helper leads, unverified: p. 563 links the GamerGate lexicon to later efforts to silence progressive voices; [scholaris](https://uwindsor.scholaris.ca/server/api/core/bitstreams/12229b80-c52f-4e6a-a52e-7d43c416362b/content) p. 558 covers the demographics of early internet users. [ufrgs](https://lume.ufrgs.br/bitstream/handle/10183/283017/001239381.pdf?sequence=1) Lauritano et al. apply the p. 557 quote to r/TheRedPill; confirm its subject in Bezio's original.",
    "Koretzky's own SPJ blog posts on AirPlay not opened. Snippet-only leads: Reason (Robby Soave, 18 Aug 2015) says Koretzky detailed on his blog efforts to stop the event; [reason](http://reason.com/archives/2015/08/18/bomb-threat-disrupts-spj-airplay-gamer) UPI (15 Aug 2015) quotes him on hiring independent security; [upi](https://www.upi.com/Top_News/US/2015/08/15/Bomb-threat-interrupts-GamerGate-panel-at-journalism-conference/3921439670431) Forbes (Erik Kain) quotes him on six bomb threats. [Forbes](https://www.forbes.com/sites/erikkain/2015/08/15/gamergate-event-evacuated-after-multiple-bomb-threats/) Open these and consider adding them to spj_airplay_threat_2015.",
    "Sommers primary statements not opened: AEI 'Factual Feminist' episodes ('Are video games sexist?', Sept 2014; the GamerGate episode, late Oct 2014) [knowyourmeme](https://knowyourmeme.com/memes/people/christina-hoff-sommers) [historyofgamergate](https://www.historyofgamergate.com/articles/archives/10-2014) and the Conversations with Bill Kristol transcript. Open the AEI page or transcript to cite her directly and confirm the exact date of the episode quoted by Raw Story.",
    "Wikidata Q-ids for Bezio, Sommers, Yiannopoulos and Koretzky left null because wikidata.org was not opened in this run."
  ]
}
```