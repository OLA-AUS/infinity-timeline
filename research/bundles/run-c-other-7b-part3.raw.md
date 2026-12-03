# Infinity Timeline — 7b "Run C part 3" delta (cultural-shifts-7b-digital-firsts)

## TL;DR
- Tasks 1–4 are done as far as the sources I could open allow. I added Leithner et al. 2010 as a new claim, Greenstein & Zhu 2012 (AER P&P) as evidence, and a mirror copy of Nature's 23 March 2006 response. I added Nahon & Hemsley's virality definition, with the p. 16 quote taken from an LSE review. The Bert is Evil start date is now a 1996–30 Mar 1997 range, sourced to Rosenzweig.
- I found no independent contemporary source that gives the exact day, 23 Aug 1994, for the Deth Specula webcast. A transcription of the 1994 NYT article (helper finding, not opened by me) says only "August". The band's own events page gives a different date, "Feb 8 '94". [deth](http://www.deth.com/events.html)
- 7b, and with it Run C, is NOT complete. Still open: the Star Wars Kid source, the SFGate original, the earliest Wayback capture of the Bert site, Nokia/Radiolinja, Google's incorporation day, CERN CDS 1164399, the Broadcasting p. 50 page, and Altman's X post / Reuters. All are listed under MANUAL CHECK NEEDED.

## Notes on this delta
- **Nature response date conflict:** the "initial formal response" is dated 23 March 2006, but the event `nature_responds_britannica_2006` is dated 30 Mar 2006, which is the date of the Nature editorial. [nature](https://www.nature.com/nature/britannica/index.html) Per the rules I have only added sources. The date question is flagged in openQuestions.
- **Bert is Evil:** Rosenzweig's 30 Mar 1997 is the earliest Internet Archive copy he knew of, not a launch date. [rrchnm](https://rrchnm.org/publications/scarcity-or-abundance-preserving-the-past-in-a-digital-era/) It is therefore the latest possible start date, and the range runs from 1996 to 30 Mar 1997.
- **Star Wars Kid:** skipped. I could not open the BBC report (27 Nov 2006) or the NYT 2003 piece in this run. The video is described nowhere in this delta, and the person in it is not named or identified.
- **Google:** the SEC text I opened (Alphabet's FY2023 10-K) gives only "September 1998". [sec](https://www.sec.gov/Archives/edgar/data/1652044/000165204424000022/R29.htm) Precision stays at month. The day, 4 Sep, is not confirmed.
- **First web server:** CERN's own Web-at-30 page says "By Christmas 1990" and gives no day. [cern](https://web30.web.cern.ch/web-history.html) Date precision is not changed. I only added a dateNote and a source.
- **Radiolinja/Nokia:** Elisa's own history page mentions GSM firsts in 1991 and a data call in 1993, but no SMS. [elisa](https://corporate.elisa.com/on-elisa/history/) The secondary sources disagree (1993 vs 1994). [Wikipedia](https://en.wikipedia.org/wiki/Radiolinja) [Wikipedia](https://en.wikipedia.org/wiki/Text_messaging) I added no event and made no Nokia correction.
- Helper (subagent) findings appear only in openQuestions, never in `sources`.

```json
{
  "bundle": "cultural-shifts-7b-digital-firsts",
  "researchedAt": "2026-12-03",
  "scope": "delta: Run C part 3 — Wikipedia reliability additions (Leithner 2010, Greenstein & Zhu 2012 AER P&P, Nature's 23 Mar 2006 response), Nahon & Hemsley virality definition, Bert is Evil start-date range, Deth Specula date check, and part-1 leftovers (Google, first web server, SLAC, Apollo 11, ChatGPT)",
  "sources": [
    {
      "id": "src_b7_leithner_2010_jamia",
      "title": "Wikipedia and osteosarcoma: a trustworthy patients' information?",
      "type": "peer_reviewed",
      "authors": ["Andreas Leithner", "Werner Maurer-Ertl", "Mathias Glehr", "Joerg Friesenbichler", "Katharina Leithner", "Reinhard Windhager"],
      "publisher": "Journal of the American Medical Informatics Association 17(4):373-374",
      "publishedAt": 2010,
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC2995655/",
      "isbn": null,
      "doi": "10.1136/jamia.2010.004507",
      "funders": [],
      "notes": "PMC full text opened. Authors at the Department of Orthopaedic Surgery, Medical University of Graz. The paper states 'Competing interests: None' and gives no funding statement. Externally peer reviewed, not commissioned. PMID 20595302." [nih](https://pmc.ncbi.nlm.nih.gov/articles/PMC2995655)
    },
    {
      "id": "src_b7_gz_2012_aer",
      "title": "Is Wikipedia Biased?",
      "type": "peer_reviewed",
      "authors": ["Shane Greenstein", "Feng Zhu"],
      "publisher": "American Economic Association (American Economic Review: Papers & Proceedings 102(3):343-348)",
      "publishedAt": 2012,
      "url": "https://www.aeaweb.org/articles?id=10.1257%2Faer.102.3.343",
      "isbn": null,
      "doi": "10.1257/aer.102.3.343",
      "funders": [],
      "notes": "AEA landing page and abstract opened; the full text is restricted to members/subscribers. May 2012 Papers & Proceedings issue. [aeaweb](https://www.aeaweb.org/articles?id=10.1257%2Faer.102.3.343) P&P papers are selected for the AEA meeting and are not refereed like regular AER articles. Page metadata lists Zhu at the University of Southern California. [aeaweb](https://www.aeaweb.org/articles?id=10.1257%2Faer.102.3.343) This is NOT their later Britannica-vs-Wikipedia paper; that later paper may already be on file under claim_gz_wikipedia_more_slanted."
    },
    {
      "id": "src_b7_nature_britannica_index",
      "title": "Nature's responses to Encyclopaedia Britannica",
      "type": "primary_document",
      "authors": [],
      "publisher": "Nature Publishing Group (nature.com)",
      "publishedAt": 2006,
      "url": "https://www.nature.com/nature/britannica/index.html",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Nature's own index page. It links the 'initial formal response' (nature.com/press_releases/Britannica_response.pdf, which now redirects), the 30 March 2006 editorial (doi 10.1038/440582b) and a point-by-point rebuttal. [nature](https://www.nature.com/nature/britannica/index.html) Nature has a commercial and reputational stake in defending its own study. The page may already be on file for nature_responds_britannica_2006; check before merging."
    },
    {
      "id": "src_b7_nature_response_mirror",
      "title": "Encyclopaedia Britannica and Nature: a response (23 March 2006) — mirror copy",
      "type": "primary_document",
      "authors": [],
      "publisher": "Nature (copy hosted on spektrum.de)",
      "publishedAt": 2006,
      "url": "https://www.spektrum.de/fm/976/Britannica_response.pdf",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Third-party copy of Nature's initial formal response, dated 23 March 2006. I could not open a Wayback copy of the original nature.com PDF (tool restriction). The text is consistent with the response Nature's index page describes, but treat this as a mirror until the Wayback original is checked. It gives 42 usable reviews: 123 errors for Britannica, 162 for Wikipedia." [spektrum](https://www.spektrum.de/fm/976/Britannica_response.pdf)
    },
    {
      "id": "src_b7_lse_review_going_viral",
      "title": "Book Review: Going Viral by Karine Nahon and Jeff Hemsley",
      "type": "journalism",
      "authors": ["Nikki Soo"],
      "publisher": "LSE Review of Books (London School of Economics blog)",
      "publishedAt": 2014,
      "url": "https://blogs.lse.ac.uk/lsereviewofbooks/2014/06/09/book-review-going-viral-by-karine-nahon-and-jeff-hemsley/",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Review published 9 June 2014. It quotes Nahon & Hemsley's virality definition with the page reference '(p. 16)'. [lse](https://blogs.lse.ac.uk/lsereviewofbooks/2014/06/09/book-review-going-viral-by-karine-nahon-and-jeff-hemsley/) The book itself (Polity, 2013; ISBN 9780745671291 pbk, 9780745671284 hbk) was not opened, and the page needs checking against a preview." [abebooks](https://www.abebooks.com/9780745671291/Going-Viral-Nahon-Karine-Hemsley-0745671292/plp)
    },
    {
      "id": "src_b7_rosenzweig_scarcity_2003",
      "title": "Scarcity or Abundance? Preserving the Past in a Digital Era",
      "type": "peer_reviewed",
      "authors": ["Roy Rosenzweig"],
      "publisher": "Roy Rosenzweig Center for History and New Media (reprint of American Historical Review 108(3):735-762, June 2003)",
      "publishedAt": 2003,
      "url": "https://rrchnm.org/publications/scarcity-or-abundance-preserving-the-past-in-a-digital-era/",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Opened on RRCHNM, the centre Rosenzweig founded at George Mason University. It says the site was created in 1996, the Internet Archive holds copies back to 30 March 1997, and the site was deleted on 11 October 2001. [rrchnm](https://rrchnm.org/publications/scarcity-or-abundance-preserving-the-past-in-a-digital-era/) AHR DOI not verified in this run."
    },
    {
      "id": "src_b7_deth_specula_events_page",
      "title": "Deth Specula Events",
      "type": "primary_document",
      "authors": [],
      "publisher": "Deth Specula (deth.com, band's own site)",
      "publishedAt": null,
      "url": "http://www.deth.com/events.html",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "The band's own gig list (page text refers to a 2003 release). It lists 'Feb 8 '94 / MBone broadcast / SCO Forum' as the 'Historic first live concert Internet broadcast', which conflicts with 23 Aug 1994 and is possibly a typo. [deth](http://www.deth.com/events.html) Self-published and not independent."
    },
    {
      "id": "src_b7_elisa_history",
      "title": "Elisa's History",
      "type": "primary_document",
      "authors": [],
      "publisher": "Elisa Corporation",
      "publishedAt": null,
      "url": "https://corporate.elisa.com/on-elisa/history/",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Corporate history of Radiolinja's successor. It credits Radiolinja with the first GSM call and the first commercial GSM service in 1991, and the first GSM data call in 1993. [elisa](https://corporate.elisa.com/on-elisa/history/) It does NOT mention SMS. It is used here only to record that the company's own history makes no SMS claim."
    },
    {
      "id": "src_b7_alphabet_10k_fy2023_nature_ops",
      "title": "Alphabet Inc. Form 10-K (FY2023), Summary of Significant Accounting Policies — Nature of Operations (XBRL R29)",
      "type": "primary_document",
      "authors": [],
      "publisher": "Alphabet Inc. via SEC EDGAR",
      "publishedAt": 2024,
      "url": "https://www.sec.gov/Archives/edgar/data/1652044/000165204424000022/R29.htm",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Says 'Google was incorporated in California in September 1998'. [sec](https://www.sec.gov/Archives/edgar/data/1652044/000165204424000022/R29.htm) No day is given. The 2004 S-1/A (https://www.sec.gov/Archives/edgar/data/1288776/000119312504134174/ds1a.htm) has the same month-only wording per search results, but I did not open it." [sec](https://www.sec.gov/Archives/edgar/data/1288776/000119312504134174/ds1a.htm)
    },
    {
      "id": "src_b7_cern_web30_history",
      "title": "Web History | Web at 30",
      "type": "primary_document",
      "authors": [],
      "publisher": "CERN",
      "publishedAt": 2019,
      "url": "https://web30.web.cern.ch/web-history.html",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "CERN's 30th-anniversary timeline. Under 'December 1990' it says: 'By Christmas 1990' the first browser/editor, website and server were live at info.cern.ch. [cern](https://web30.web.cern.ch/web-history.html) It gives no day; 20 December is not stated on this page."
    },
    {
      "id": "src_b7_symmetry_webiversary_2012",
      "title": "Happy Webiversary",
      "type": "journalism",
      "authors": [],
      "publisher": "symmetry magazine (Fermilab and SLAC)",
      "publishedAt": 2012,
      "url": "https://www.symmetrymagazine.org/article/march-2012/happy-webiversary",
      "isbn": null,
      "doi": null,
      "funders": ["U.S. Department of Energy Office of Science"],
      "notes": "March 2012 article in the magazine published by SLAC and Fermilab, both DOE labs. That makes it SLAC's own institutional voice, not an independent source. It states the first North American web server went into operation on 12 December 1991." [symmetrymagazine](https://www.symmetrymagazine.org/article/march-2012/happy-webiversary?language_content_entity=und)
    },
    {
      "id": "src_b7_entrepreneur_in_chatgpt_1m",
      "title": "Internet Sensation ChatGPT Crosses 1 Million Users In 5 Days",
      "type": "journalism",
      "authors": ["Paromita Gupta"],
      "publisher": "Entrepreneur India",
      "publishedAt": 2022,
      "url": "https://india.entrepreneur.com/news-and-trends/internet-sensation-chatgpt-crosses-1-million-users-in-5-days/440390",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Published 5 Dec 2022 (09:47 UTC per page metadata). The headline and date were confirmed on the page. [Entrepreneur](https://www.entrepreneur.com/en-in/news-and-trends/internet-sensation-chatgpt-crosses-1-million-users-in-5-days/440390) The body, which embeds Altman's 5 Dec 2022 post, was seen in search text because the fetched body was truncated. [Entrepreneur](https://india.entrepreneur.com/news-and-trends/internet-sensation-chatgpt-crosses-1-million-users-in-5-days/440390) It relays the claimant's own figure and is not an independent count. It is not Reuters; no Reuters report was found."
    }
  ],
  "events": [
    {
      "id": "bert_is_evil_1998",
      "date": {"earliest": "1996-01-01", "latest": "1997-03-30", "precision": "year"},
      "dateNote": "Rosenzweig (AHR 2003) says Dino Ignacio created Bert Is Evil in 1996 and that the Internet Archive holds copies back to 30 March 1997. [rrchnm](https://rrchnm.org/publications/scarcity-or-abundance-preserving-the-past-in-a-digital-era/) 30 Mar 1997 is therefore the earliest known archived capture, a latest-possible start date, not a confirmed launch day; the earliest Wayback capture itself was not re-checked in this run.",
      "sources": ["src_b7_rosenzweig_scarcity_2003"]
    },
    {
      "id": "google_founding_1998",
      "date": {"earliest": "1998-09-01", "latest": "1998-09-30", "precision": "month"},
      "dateNote": "SEC filings give only 'incorporated in California in September 1998' (Alphabet FY2023 10-K; 2004 S-1 wording per search results). [sec](https://www.sec.gov/Archives/edgar/data/1288776/000119312504134174/ds1a.htm) [sec](https://www.sec.gov/Archives/edgar/data/1652044/000165204424000022/R29.htm) The commonly cited day, 4 September 1998, was not found in any EDGAR text opened, so precision stays at month pending the California Secretary of State record.",
      "sources": ["src_b7_alphabet_10k_fy2023_nature_ops"]
    },
    {
      "id": "b7_first_web_server",
      "dateNote": "CERN's own Web-at-30 timeline says the first browser/editor, website and server were live 'By Christmas 1990' at info.cern.ch, without a day. [cern](https://web30.web.cern.ch/web-history.html) The frequently repeated 20 December 1990 was not found on the CERN page opened; CDS record 1164399 could not be opened in this run.",
      "sources": ["src_b7_cern_web30_history"]
    }
  ],
  "links": [],
  "groups": [],
  "topics": [],
  "claims": [
    {
      "id": "claim_b7_leithner_osteosarcoma_good_but_inferior",
      "topicId": "wikipedia_reliable",
      "parentClaimId": "claim_wikipedia_medical_errors",
      "stance": "refines",
      "text": "English Wikipedia's osteosarcoma article gave good but less complete information than the US National Cancer Institute's pages, and lacked clinical-trial information.", [nih](https://pmc.ncbi.nlm.nih.gov/articles/PMC2995655)
      "claimant": {
        "name": "Andreas Leithner et al.",
        "kind": "group",
        "wikidata": null,
        "description": "Orthopaedic surgeons and a medical student at the Medical University of Graz, Austria", [nih](https://pmc.ncbi.nlm.nih.gov/articles/PMC2995655)
        "source": "src_b7_leithner_2010_jamia"
      },
      "madeAt": 2010,
      "steelman": "Three raters scored a 20-question checklist on the same day, checked against WHO guidelines. [nih](https://pmc.ncbi.nlm.nih.gov/articles/PMC2995655) That gives a transparent, reproducible benchmark: Wikipedia covered core facts but missed staging, follow-up and trial information that patients need.",
      "falsifiableBy": "A larger blinded comparison of Wikipedia bone and soft-tissue tumour articles against NCI or equivalent sources finding no completeness gap, or finding Wikipedia equal or better.",
      "evidence": [
        {
          "sourceId": "src_b7_leithner_2010_jamia",
          "direction": "for",
          "relevance": 0.8,
          "locator": "Abstract; Table 1 (totals: Wikipedia 33, NCI patient 40, NCI professional 50 of 60)",
          "note": "\"the quality of osteosarcoma-related information found in the English Wikipedia is good but inferior to the patient information provided by the NCI\" (Abstract)." [nih](https://pmc.ncbi.nlm.nih.gov/articles/PMC2995655)
        },
        {
          "sourceId": "src_b7_leithner_2010_jamia",
          "direction": "against",
          "relevance": 0.5,
          "locator": "Section 'Testing wikipedia'",
          "note": "\"Only the difference between the NCI professional version and Wikipedia was significant (p=0.039).\" The gap to the NCI patient version was not statistically significant; one article was tested on 3 April 2009." [nih](https://pmc.ncbi.nlm.nih.gov/articles/PMC2995655)
        }
      ]
    },
    {
      "id": "claim_b7_nahon_hemsley_virality_definition",
      "topicId": "first_viral_video",
      "parentClaimId": "claim_viral_requires_network_spread",
      "stance": "refines",
      "text": "Virality is a social process in which many people forward an item within a short time and it crosses into distant networks, producing a sharp acceleration in exposure.", [lse](https://blogs.lse.ac.uk/lsereviewofbooks/2014/06/09/book-review-going-viral-by-karine-nahon-and-jeff-hemsley/)
      "claimant": {
        "name": "Karine Nahon and Jeff Hemsley",
        "kind": "group",
        "wikidata": null,
        "description": "Information scientists, University of Washington Information School, authors of Going Viral (Polity, 2013)", [lse](https://blogs.lse.ac.uk/lsereviewofbooks/2014/06/09/book-review-going-viral-by-karine-nahon-and-jeff-hemsley/)
        "source": "src_b7_lse_review_going_viral"
      },
      "madeAt": 2013,
      "steelman": "The definition separates virality from mere popularity. It requires simultaneous person-to-person forwarding plus a jump across distant networks, which gives a testable slow-fast-slow signature rather than a view-count threshold.", [lse](https://blogs.lse.ac.uk/lsereviewofbooks/2014/06/09/book-review-going-viral-by-karine-nahon-and-jeff-hemsley/)
      "falsifiableBy": "Cascade data showing that items widely described as viral (e.g. early email videos) reached their audiences mainly by a single broadcast hop, without forwarding across distant networks.",
      "evidence": [
        {
          "sourceId": "src_b7_lse_review_going_viral",
          "direction": "for",
          "relevance": 0.6,
          "locator": "Review para. on Chapter 2, quoting Going Viral p. 16",
          "note": "\"a social information flow process where many people simultaneously forward a specific information item, over a short period of time\" (Going Viral, p. 16, as quoted)." [lse](https://blogs.lse.ac.uk/lsereviewofbooks/2014/06/09/book-review-going-viral-by-karine-nahon-and-jeff-hemsley/)
        }
      ]
    }
  ],
  "openQuestions": [
    "add evidence `src_b7_gz_2012_aer` to `claim_gz_wikipedia_more_slanted`: for, 0.5, Abstract, per the AEA abstract the paper measures 'the slant of 28 thousand articles about US politics' and finds 'In its earliest years, Wikipedia's political entries lean Democrat on average'; this 2012 paper measures change over time and does NOT compare Wikipedia with Britannica (that is the later paper).",
    "add evidence `src_b7_gz_2012_aer` to `claim_wikipedia_neutrality_abandoned`: against, 0.3, Abstract, the paper found slant diminished over Wikipedia's first decade, mainly through new articles with opposite slant; data predate Sanger's 2020 claim.", [nber](https://www.nber.org/system/files/working_papers/w18167/w18167.pdf) [repec](https://econpapers.repec.org/article/aeaaecrev/v_3a102_3ay_3a2012_3ai_3a3_3ap_3a343-48.htm) [aeaweb](https://www.aeaweb.org/articles?id=10.1257%2Faer.102.3.343)
    "add source `src_b7_nature_response_mirror` to `nature_responds_britannica_2006` (mirror of Nature's initial formal response, dated 23 March 2006).",
    "add source `src_b7_nature_britannica_index` to `nature_responds_britannica_2006` (Nature's own index page listing the response, the 30 Mar 2006 editorial and the rebuttal; may already be on file).",
    "DATE FLAG `nature_responds_britannica_2006`: the initial formal response is dated 23 March 2006, one day after Britannica's 22 March open letter; the event's 30 Mar 2006 matches the Nature editorial (440:582). [wikimedia](https://lists.wikimedia.org/hyperkitty/list/wikien-l@lists.wikimedia.org/thread/RWJDBES6YM5ML75IYHD3H26ILNSUAEKU/) [spektrum](https://www.spektrum.de/fm/976/Britannica_response.pdf) Editor to decide: keep 30 Mar for the editorial, or widen to a 23–30 Mar 2006 range (not changed here, per the sources-only rule).",
    "add evidence `src_b7_nature_response_mirror` to `claim_nature_stands_by_study`: for, 0.8, para. 1 and final line, Nature rejects Britannica's accusations and says it will not retract; the document is a party to the dispute.", [spektrum](https://www.spektrum.de/fm/976/Britannica_response.pdf)
    "add evidence `src_b7_deth_specula_events_page` to `claim_deth_specula_aug1994`: against, 0.2, 'Past Gigs' list, the band's own page dates the SCO Forum MBone broadcast 'Feb 8 '94', not 23 Aug 1994; likely a typo, but it shows the self-published record is inconsistent.", [deth](http://www.deth.com/events.html) [wiki2](https://wiki2.org/en/Mbone) [Wikipedia](https://en.wikipedia.org/wiki/Deth_Specula)
    "HELPER FINDING (subagent, not opened by me) for `claim_deth_specula_aug1994`: a transcription of Neil Strauss, NYT 22 Nov 1994 p. C15, on std.org reads 'a little-known band called Deth Specula was on the M-Bone in August'. [std](https://www.std.org/text/history.html) It supports the month only, not 23 Aug or the SCO Forum. Newsweek (Hafner, 5 Dec 1994, p. 86, as transcribed) names Deth Specula without a date. [std](https://www.std.org/text/history.html) [Wikipedia](https://en.wikipedia.org/wiki/Deth_Specula) No independent 1994 source giving 23 Aug was found; the exact day rests on the band's own press release and IUMA, which the band's bassist Jon Luini co-founded in 1993 with Rob Lord and Jeff Patterson (Metro Silicon Valley, 24 Apr 2024, search result only; primary confirmation still needed).",
    "add source `src_b7_symmetry_webiversary_2012` to `slac_first_us_web_server_1991` (SLAC/Fermilab magazine; states 12 December 1991). SLAC AHRO chronology page https://ahro.slac.stanford.edu/wwwslac-exhibit/early-web-chronology-and-documents-1991-1994 was fetched but the body was truncated; search text shows 'December 12: (Thursday) The first WWW server at SLAC (and first server outside of Europe) is successfully installed.' [stanford](https://ahro.slac.stanford.edu/wwwslac-exhibit/early-web-chronology-and-documents-1991-1994) [symmetrymagazine](https://www.symmetrymagazine.org/article/march-2012/happy-webiversary?language_content_entity=und) Add it once someone has read it.",
    "add evidence `src_b7_cern_web30_history` to `claim_info_cern_first_website`: for, 0.7, 'December 1990' timeline entry, CERN states info.cern.ch was the world's first web server and first website, live by Christmas 1990.", [cern](https://web30.web.cern.ch/web-history.html)
    "add source `src_b7_entrepreneur_in_chatgpt_1m` to `chatgpt_one_million_users_2022` (journalism relaying the claimant's own figure). Sam Altman's X post of 5 Dec 2022 ('ChatGPT launched on wednesday. today it crossed 1 million users!', as quoted in search results) was not opened; add it as a social_post source (claimant: Sam Altman, OpenAI CEO) after checking. [Entrepreneur](https://india.entrepreneur.com/news-and-trends/internet-sensation-chatgpt-crosses-1-million-users-in-5-days/440390) No Reuters report dated 5 Dec 2022 was found.",
    "HELPER FINDING (subagent, snippet only) for `apollo11_tv_audience_1969`: Broadcasting, 1 Sep 1969, 'Apollo 11 turns out as biggest show on earth' (p. 50, page unconfirmed), citing A. C. Nielsen: an estimated 53.5 million TV households (93.9% of US TV households) each watched an average 15 hours 35 minutes of sponsored network coverage from 14 July to an end date cut off in the snippet. [tvobscurities](https://www.tvobscurities.com/2009/07/raw-apollo-11-footage-missing/) [worldradiohistory](https://www.worldradiohistory.com/Archive-BC/BC-1969/1969-09-01-BC.pdf) [worldradiohistory](https://www.worldradiohistory.com/Archive-BC/BC-1969/1969-09-01-BC.pdf) The count is of households, not viewers. [Wikipedia](https://en.wikipedia.org/wiki/Apollo_11_in_popular_culture) The figure needs opening at p. 50 before entry.",
    "Bert is Evil takedown: Rosenzweig gives 11 Oct 2001 for the deletion. The SFGate article of 12 Oct 2001 (search text only; the site blocks automated access) says Ignacio 'took the site down last night' and that the site won a 1998 Webby, which is consistent. [SF Gate](https://www.sfgate.com/news/article/Bert-and-bin-Laden-poster-tied-to-S-F-student-2868799.php) [rrchnm](https://rrchnm.org/publications/scarcity-or-abundance-preserving-the-past-in-a-digital-era/) Consider adding it to `bert_binladen_poster_2001` after a manual read.",
    "Nahon & Hemsley: once a Google Books preview confirms p. 16, add book source `src_b7_nahon_hemsley_2013` (Polity, ISBN 9780745671291) and repoint the claimant source of `claim_b7_nahon_hemsley_virality_definition` to it.", [google](https://books.google.com/books/about/Going_Viral.html?id=Hjdh8fID3nUC)
    "Star Wars Kid (2003): SKIPPED. The BBC News report of 27 Nov 2006 and the NYT 2003 piece could not be opened. Per search results only, the BBC piece reported UK viral-marketing firm The Viral Factory's estimate, based on page-impression figures, that the video had been viewed over 900 million times by 27 November 2006, which is a commercial estimate and not independent. Never name or identify the person in the video.",
    "Nokia/Radiolinja: no correction to `b7_nokia_sms_feature_1993` and no Radiolinja event. Secondary sources conflict on Radiolinja's first commercial person-to-person SMS (1993 vs 1994), and Elisa's current history page does not mention SMS.", [Wikipedia](https://en.wikipedia.org/wiki/Radiolinja) [Wikipedia](https://en.wikipedia.org/wiki/Text_messaging) [elisa](https://corporate.elisa.com/on-elisa/history/)
    "Note on corrected events: the `sources` arrays in the three event corrections list sources to APPEND; keep all existing sources.",
    "SOURCE COUNTS (this delta only; existing counts not re-tallied): wikipedia_reliable — for: 3 (Leithner, Greenstein & Zhu 2012, Nature response mirror), against: 2 (Leithner significance caveat, Greenstein & Zhu vs Sanger); first_viral_video — for: 1 (LSE review of Nahon & Hemsley), against: 0; first_internet_stream — for: 0, against: 1 (Deth Specula events page); first_website — for: 1 (CERN Web at 30), against: 0; supporting event sources: SLAC 1 (symmetry), Google 1 (Alphabet 10-K), Bert is Evil 1 (Rosenzweig), ChatGPT 1 (Entrepreneur India).",
    "MANUAL CHECK NEEDED (7b): (1) Wayback original of Nature's response: https://web.archive.org/web/2006*/http://www.nature.com/press_releases/Britannica_response.pdf ; (2) BBC 'Star Wars Kid is top viral video', 27 Nov 2006: https://web.archive.org/web/20090216204026/http://news.bbc.co.uk/1/hi/entertainment/6187554.stm ; (3) earliest Wayback capture of the Bert site: https://web.archive.org/web/*/fractalcow.com/bert/* ; (4) SFGate 12 Oct 2001: https://www.sfgate.com/news/article/Bert-and-bin-Laden-poster-tied-to-S-F-student-2868799.php ; (5) NYT Strauss 22 Nov 1994: https://www.nytimes.com/1994/11/22/arts/rolling-stones-live-on-internet-both-a-big-deal-and-a-little-deal.html and transcription https://www.std.org/text/history.html ; (6) Deth Specula press release http://www.deth.com/forum-gig.html and IUMA archive https://web.archive.org/web/19990202093957/http://www.iuma.com/deth-mbone/ (not independent) ; (7) Radiolinja history (archived Elisa page): https://web.archive.org/web/20110710182022/http://www.elisa.com/on-elisa/corporate/history/radiolinjas-history/ and a Nokia history page for the first SMS-capable phone ; (8) Google incorporation day: https://bizfileonline.sos.ca.gov/search/business and S-1/A https://www.sec.gov/Archives/edgar/data/1288776/000119312504134174/ds1a.htm ; (9) CERN CDS 1164399: https://cds.cern.ch/record/1164399 and https://home.cern/science/computing/birth-web ; (10) SLAC AHRO chronology: https://ahro.slac.stanford.edu/wwwslac-exhibit/early-web-chronology-and-documents-1991-1994 ; (11) Broadcasting 1 Sep 1969 p. 50: https://www.worldradiohistory.com/Archive-BC/BC-1969/1969-09-01-BC.pdf ; (12) Altman X post 5 Dec 2022: https://x.com/sama and a Reuters report of that date ; (13) Going Viral p. 16 preview: https://books.google.com/books/about/Going_Viral.html?id=Hjdh8fID3nUC",
    "STATUS: 7b is NOT complete, and therefore Run C is NOT complete. Tasks 1–4 are delivered as far as the sources allowed. Task 5 is partly done (Google, first web server, SLAC, ChatGPT sources added; Nokia/Radiolinja, CDS 1164399, Broadcasting p. 50 and the Altman/Reuters primaries are still open), and items 1–13 above need a manual pass."
  ]
}
```