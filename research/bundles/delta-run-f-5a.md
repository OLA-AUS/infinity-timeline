Notes (Run F, 5a leftovers, delta):
- Hammersley (Guardian, 12 Feb 2004): I could not open the Guardian page. The fetch tool would not accept the user's URL, and no search result returned the Guardian page itself. A USPTO-hosted printout of it was blocked. Nothing about it is sent as an event, and it is all in openQuestions.
- US CD peak: I opened RIAA's own 2005 Year-End Statistics table, filed as an exhibit with the Copyright Royalty Board (crb.gov). The table is a scanned PDF with poor OCR. The 2000 CD figures can be read: 942.5m units and $13,214.5m. [kaggle](https://www.kaggle.com/datasets/andrewmvd/music-sales/tasks) [Wikipedia](https://en.wikipedia.org/wiki/2000s_in_the_music_industry) The 1999 unit figure reads as 939; the 1999 dollar figure cannot be read (Stereophile, citing RIAA in a search result only, gives $12.8 billion retail value; not verified). The riaa.com sales database itself was rejected by the fetch tool.
- Spotify: Spotify's F-1 on sec.gov, which I opened, says only "2008". [sec](https://sec.gov/Archives/edgar/data/1639920/000119312518063434/d494294df1.htm) The day comes from a blog post dated 7 Oct 2008 by a Spotify engineer, quoting the company's press release; I opened it. [rsms](https://rsms.me/archive/2008/spotify-official-release) [rsms](https://rsms.me/archive/2008/spotify-official-release) Date-change instructions are in openQuestions.
- DVD: I did not open DEG's own release. The figures come from contemporary trade-press coverage of DEG's year-end 2006 report (Supermarket News, 10 Jan 2007), which I opened. On that basis 2006 DVD consumer spending was higher than 2005. [supermarketnews](https://www.supermarketnews.com/nonfood-pharmacy/deg-reports-hi-def-growth-slight-decrease-in-software-spending) [supermarketnews](https://www.supermarketnews.com/nonfood-pharmacy/deg-reports-hi-def-growth-slight-decrease-in-software-spending) There is a conflict with dvd_sales_peak_2005, explained in openQuestions.
- DCMS HC 50: I opened chapters 2 and 3 of the HTML report (publications.parliament.uk). Paragraph numbers come from those pages. The "16% artist share" does not appear in the paragraphs I read; see openQuestions.
- IPO pp. 15-19 and the MIRA 2018 report (an AEA-hosted copy of the June 2018 report) were opened directly. Both fetched copies were cut off; see source notes.

```json
{
  "bundle": "streaming-media-5a-audio-music",
  "researchedAt": "2026-12-02",
  "scope": "delta: Run F 5a leftovers - US CD shipment peak (RIAA 2005 year-end table), DEG year-end 2006 DVD figures (trade press), Spotify launch-day sourcing, DCMS HC 50 paragraph-numbered conclusions, IPO Music Creators' Earnings pp. 15-19, MIRA 2018 musician survey; Hammersley Guardian article could not be opened (openQuestions only)",
  "sources": [
    {
      "id": "src_f_riaa_2005_yearend_crb",
      "title": "RIAA 2005 Year-End Statistics: Manufacturers' Unit Shipments and Retail Dollar Value (filed as Music Choice exhibit MC16, CRB proceeding 2006-1)",
      "type": "primary_document",
      "authors": [],
      "publisher": "Recording Industry Association of America (copy hosted by Copyright Royalty Board)",
      "publishedAt": 2006,
      "url": "https://crb.gov/proceedings/2006-1/music-choice-exhMC16.pdf",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Industry-reported. Basis per table header: manufacturers' unit shipments and retail dollar value at recommended or estimated list price, in millions, net after returns. Covers 1995-2005. Scanned PDF with poor OCR: 2000 CD values legible (942.5m units; $13,214.5m); 1999 CD units read '939'; 1999 CD dollar value garbled and not usable. [crb](https://crb.gov/proceedings/2006-1/music-choice-exhMC16.pdf) This is the pre-2025 retail-value basis; the 2025 switch to wholesale is already on file (riaa_2025_vinyl_cd_wholesale)."
    },
    {
      "id": "src_f_smn_deg_2006",
      "title": "DEG Reports Hi-Def Growth; Slight Decrease in Software Spending",
      "type": "journalism",
      "authors": [],
      "publisher": "Supermarket News",
      "publishedAt": 2007,
      "url": "https://www.supermarketnews.com/nonfood-pharmacy/deg-reports-hi-def-growth-slight-decrease-in-software-spending",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Dated January 10, 2007, Las Vegas. Reports DEG's year-end 2006 report released at CES 'this week'. [supermarketnews](https://www.supermarketnews.com/nonfood-pharmacy/deg-reports-hi-def-growth-slight-decrease-in-software-spending) [supermarketnews](https://www.supermarketnews.com/nonfood-pharmacy/deg-reports-hi-def-growth-slight-decrease-in-software-spending) Industry-reported consumer spending (retail) figures relayed by trade press; DEG's own release not opened."
    },
    {
      "id": "src_f_rsms_spotify_2008",
      "title": "Spotify Official Release",
      "type": "social_post",
      "authors": ["Rasmus Andersson"],
      "publisher": "rsms.me (personal blog)",
      "publishedAt": 2008,
      "url": "https://rsms.me/archive/2008/spotify-official-release",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Blog post dated Oct 7, 2008 (page metadata published_time 2008-10-07) by a Spotify team member ('what I've been working on for the last two years'), quoting Spotify's press release. [rsms](https://rsms.me/archive/2008/spotify-official-release) [rsms](https://rsms.me/archive/2008/spotify-official-release) Company-sourced statement. The original PR Newswire release it links was not opened."
    },
    {
      "id": "src_f_spotify_f1_2018",
      "title": "Spotify Technology S.A. Form F-1 Registration Statement",
      "type": "primary_document",
      "authors": [],
      "publisher": "U.S. Securities and Exchange Commission (EDGAR)",
      "publishedAt": 2018,
      "url": "https://www.sec.gov/Archives/edgar/data/1639920/000119312518063434/d494294df1.htm",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Filed February 28, 2018. Company-reported. Fetched copy cut off after Summary p. 3; the launch statement is in Summary-Overview p. 1 and gives the year only." [sec](https://sec.gov/Archives/edgar/data/1639920/000119312518063434/d494294df1.htm)
    },
    {
      "id": "src_f_dcms_hc50_ch2",
      "title": "Economics of music streaming (HC 50), Chapter 2: The dominance of digital music",
      "type": "primary_document",
      "authors": ["House of Commons Digital, Culture, Media and Sport Committee"],
      "publisher": "UK Parliament",
      "publishedAt": 2021,
      "url": "https://publications.parliament.uk/pa/cm5802/cmselect/cmcumeds/50/5005.htm",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Second Report of Session 2021-22; page footer 'Published: 15 July 2021'. [parliament](https://publications.parliament.uk/pa/cm5802/cmselect/cmcumeds/50/5005.htm) Paragraphs 8-41 read in full."
    },
    {
      "id": "src_f_dcms_hc50_ch3",
      "title": "Economics of music streaming (HC 50), Chapter 3: Creator remuneration",
      "type": "primary_document",
      "authors": ["House of Commons Digital, Culture, Media and Sport Committee"],
      "publisher": "UK Parliament",
      "publishedAt": 2021,
      "url": "https://publications.parliament.uk/pa/cm5802/cmselect/cmcumeds/50/5006.htm",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Paragraphs 42-97 read in full. Bold text in the HTML marks the Committee's conclusions/recommendations within paragraphs."
    },
    {
      "id": "src_f_ipo_mce_2021",
      "title": "Music Creators' Earnings in the Digital Era",
      "type": "primary_document",
      "authors": ["David Hesmondhalgh", "Richard Osborne", "Hyojung Sun", "Kenny Barr"],
      "publisher": "Intellectual Property Office (UK)",
      "publishedAt": 2021,
      "url": "https://assets.publishing.service.gov.uk/media/614c760fd3bf7f719095b5ad/music-creators-earnings-report.pdf",
      "isbn": "978-1-915090-05-8",
      "doi": null,
      "funders": ["UK Intellectual Property Office", "Research England QR Strategic Priorities Funding", "ESRC DigIT Digital Futures at Work Research Centre (researcher time)", "AHRC Creative Industries Policy and Evidence Centre (researcher time)"],
      "notes": "Published September 2021. Page numbers are the printed footers ('Music Creators' Earnings the Digital Era | n'). Fetched text cut off at about p. 40 (Chapter 1); pp. 1-40, including the Executive Summary pp. 13-19 and the MIRA summary pp. 32-33, were read. An industry steering group (AIM, BPI, FAC, Ivors Academy, MU, MPA, PRS for Music) commented on drafts (p. 10)." [service](https://assets.publishing.service.gov.uk/media/614c760fd3bf7f719095b5ad/music-creators-earnings-report.pdf)
    },
    {
      "id": "src_f_mira_2018_report",
      "title": "Inaugural Music Industry Research Association (MIRA) Survey of Musicians",
      "type": "primary_document",
      "authors": ["Alan B. Krueger", "Ying Zhen"],
      "publisher": "Music Industry Research Association / Princeton University Survey Research Center (copy hosted by American Economic Association conference site)",
      "publishedAt": 2018,
      "url": "https://topcat.aeaweb.org/conference/2020/preliminary/paper/Arez6hTd",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Report dated June 19, 2018, embargoed to June 22, 2018. MIRA describes itself as a nonprofit that supports social science research on the music industry (p. 2). No funder is stated in the pages read. The survey was run in partnership with MusiCares, which the report calls the charitable arm of the Recording Academy (p. 12). The sample is nonrandom (MusiCares clients, an American List Council list, referrals) and the authors say results are 'an approximation, at best' (p. 2). [aeaweb](https://topcat.aeaweb.org/conference/2020/preliminary/paper/Arez6hTd) [gmu](https://cip2.gmu.edu/wp-content/uploads/sites/31/2020/09/Ying-Zhen-Presentation-Slides.pdf) The fetched copy was cut off at Table 3. Table 1 sits on an unnumbered page after p. 17."
    },
    {
      "id": "src_f_psrc_mira_2018_page",
      "title": "MIRA Survey of Musicians April-June 2018",
      "type": "primary_document",
      "authors": [],
      "publisher": "Princeton University Survey Research Center",
      "publishedAt": 2019,
      "url": "https://psrc.princeton.edu/news/mira-survey-musicians-april-june-2018",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Landing page dated July 1, 2019: 1,227 musicians and composers, online interviews April 12-June 2, 2018. Links to the report, the questionnaire and the dataset; [princeton](https://psrc.princeton.edu/news/mira-survey-musicians-april-june-2018) the report PDF linked here was not fetched (the AEA-hosted copy was used)."
    }
  ],
  "events": [
    {
      "id": "us_cd_shipments_peak_2000",
      "title": "US CD album shipments reach their high point in 2000 (RIAA)",
      "summary": "RIAA's 2005 year-end table puts US CD album shipments at 942.5 million units, worth $13,214.5 million at retail list value, in 2000. That is the highest year in the table's 1995-2005 run; 1999 reads about 939 million units. [kaggle](https://www.kaggle.com/datasets/andrewmvd/music-sales/tasks) [Wikipedia](https://en.wikipedia.org/wiki/2000s_in_the_music_industry) These are industry-reported manufacturer shipments net of returns, valued at recommended or estimated list price, not consumer sales. [crb](https://crb.gov/proceedings/2006-1/music-choice-exhMC16.pdf) The 1999-to-2000 gain is under 1%, so 2000 is a narrow peak over 1999 in units.", [telecompaper](https://www.telecompaper.com/news/sales-of-cd-singles-suffer-in-2000--260724) [dawtrina](http://www.dawtrina.com/music/riaa.html)
      "field": "economics",
      "kind": "milestone",
      "date": {"earliest": "2000-01-01", "latest": "2000-12-31", "precision": "year"},
      "end": null,
      "dateNote": "Calendar-year RIAA shipment data. Basis: units and retail list value of manufacturers' shipments, net after returns; RIAA later moved to a wholesale basis for physical formats (see riaa_2025_vinyl_cd_wholesale). The DCMS Committee (HC 50 para 15, citing ERA evidence) and the IPO report (p. 23, citing IFPI) date the global CD/recorded-music peak to 2001. [parliament](https://publications.parliament.uk/pa/cm5802/cmselect/cmcumeds/50/5005.htm) [service](https://assets.publishing.service.gov.uk/media/614c760fd3bf7f719095b5ad/music-creators-earnings-report.pdf) That is a different geography and measure, not a contradiction of the US unit peak in 2000.",
      "place": "United States",
      "wikidata": null,
      "sources": ["src_f_riaa_2005_yearend_crb"],
      "tags": ["CD", "RIAA", "industry-reported", "shipments", "retail-value-basis", "physical media"]
    },
    {
      "id": "dvd_spending_rise_2006_deg",
      "title": "DEG year-end 2006: US DVD consumer spending rises to $24.1bn",
      "summary": "In its year-end 2006 report, released at CES in January 2007, DEG put US consumer spending on DVD sell-through at $16.6bn (up from $16.3bn in 2005). DVD rental rose to $7.5bn (from $6.5bn), so total DVD spending was $24.1bn (from $22.8bn). Total home video including VHS slipped to $24.2bn from $24.3bn as VHS eroded. [supermarketnews](https://www.supermarketnews.com/nonfood-pharmacy/deg-reports-hi-def-growth-slight-decrease-in-software-spending) [supermarketnews](https://www.supermarketnews.com/nonfood-pharmacy/deg-reports-hi-def-growth-slight-decrease-in-software-spending) [The Hollywood Reporter](https://www.hollywoodreporter.com/business/business-news/dvd-sales-surge-no-match-127570/) The figures are industry-reported consumer (retail) spending, relayed by trade press.",
      "field": "economics",
      "kind": "milestone",
      "date": {"earliest": "2006-01-01", "latest": "2006-12-31", "precision": "year"},
      "end": null,
      "dateNote": "Year of the figures. Supermarket News (dated 10 Jan 2007) says the report was released at CES 'this week'. [supermarketnews](https://www.supermarketnews.com/nonfood-pharmacy/deg-reports-hi-def-growth-slight-decrease-in-software-spending) [supermarketnews](https://www.supermarketnews.com/nonfood-pharmacy/deg-reports-hi-def-growth-slight-decrease-in-software-spending) The 8 Jan 2007 release date and DEG's own wording were not opened (see openQuestions). On these figures 2006 DVD sell-through exceeded 2005, which conflicts with dvd_sales_peak_2005.", [homemediamagazine](https://www.homemediamagazine.com/consumer-electronics/history-dvd-disc-changed-home-entertainment-39791)
      "place": "United States",
      "wikidata": null,
      "sources": ["src_f_smn_deg_2006"],
      "tags": ["DVD", "DEG", "industry-reported", "consumer-spending", "physical media"]
    }
  ],
  "links": [],
  "groups": [],
  "topics": [],
  "claims": [
    {
      "id": "claim_dcms_hc50_para41_complete_reset",
      "topicId": "streaming_artist_pay",
      "parentClaimId": "claim_dcms_streaming_reset",
      "stance": "refines",
      "text": "HC 50 para 41: streaming 'helped save the music industry' after two decades of piracy, but the problems it seems to create reflect structural problems in recorded music, and 'Streaming needs a complete reset.'", [parliament](https://publications.parliament.uk/pa/cm5802/cmselect/cmcumeds/50/5005.htm) [parliament](https://publications.parliament.uk/pa/cm5802/cmselect/cmcumeds/50/50.pdf)
      "claimant": {"name": "House of Commons Digital, Culture, Media and Sport Committee", "kind": "government", "wikidata": null, "description": "UK parliamentary select committee; Second Report of Session 2021-22 (HC 50), published 15 July 2021", "source": "src_f_dcms_hc50_ch2"},
      "madeAt": "2021-07-15",
      "steelman": "Streaming returned the industry to growth (para 17: since 2014 year-on-year growth; more than 70% of UK recorded revenues), yet the Committee finds the gains concentrated with labels. [parliament](https://publications.parliament.uk/pa/cm5802/cmselect/cmcumeds/50/5005.htm) [parliament](https://publications.parliament.uk/pa/cm5802/cmselect/cmcumeds/50/50.pdf) A reset targets the industry's structure rather than the streaming format itself.",
      "falsifiableBy": "Evidence that creator shares of UK streaming income rose in line with label revenues after 2015, or that the structural problems the Committee cites (contracts, song valuation, market concentration) do not depress creator income.",
      "evidence": [
        {"sourceId": "src_f_dcms_hc50_ch2", "direction": "supports", "relevance": 1, "locator": "HC 50 para 41", "note": "Conclusion text: 'Streaming needs a complete reset.'"},
        {"sourceId": "src_f_dcms_hc50_ch2", "direction": "supports", "relevance": 0.6, "locator": "HC 50 para 26", "note": "Revenue split after VAT: services about 30% (AIM: closer to 35%), master rightsholders about 55% and song rightsholders about 15% of the gross revenue pot."} [parliament](https://publications.parliament.uk/pa/cm5802/cmselect/cmcumeds/50/5005.htm)
      ]
    },
    {
      "id": "claim_dcms_hc50_para58_pitiful_returns",
      "topicId": "streaming_artist_pay",
      "parentClaimId": "claim_dcms_streaming_reset",
      "stance": "refines",
      "text": "HC 50 para 58: 'The pitiful returns from music streaming impact the entire creative ecosystem.' [parliament](https://publications.parliament.uk/pa/cm5802/cmselect/cmcumeds/50/50.pdf) The Committee says successful performers see meagre returns and non-featured performers are frozen out. Para 44 puts the typical emerging major-label royalty at 20-24% of recording revenues, 25-30% for established acts.", [parliament](https://publications.parliament.uk/pa/cm5802/cmselect/cmcumeds/50/5006.htm)
      "claimant": {"name": "House of Commons Digital, Culture, Media and Sport Committee", "kind": "government", "wikidata": null, "description": "UK parliamentary select committee, HC 50", "source": "src_f_dcms_hc50_ch3"},
      "madeAt": "2021-07-15",
      "steelman": "Para 42 cites Will Page: UK major label turnover rose 21% in 2015-2019 and operating margin went from 8.7% to 11.8% while artists did not benefit proportionally. [parliament](https://publications.parliament.uk/pa/cm5802/cmselect/cmcumeds/50/5006.htm) [parliament](https://committees.parliament.uk/publications/6739/documents/72525/default/) Para 48 cites claims that 92% of performers get under 5% of earnings from streaming.", [parliament](https://publications.parliament.uk/pa/cm5802/cmselect/cmcumeds/50/5006.htm)
      "falsifiableBy": "Representative earnings data showing streaming income for professional UK performers rising in proportion to label streaming revenue; note several cited figures come from campaign-commissioned member surveys (Ivors Academy/MU).",
      "evidence": [
        {"sourceId": "src_f_dcms_hc50_ch3", "direction": "supports", "relevance": 1, "locator": "HC 50 para 58", "note": "Bolded conclusion."},
        {"sourceId": "src_f_dcms_hc50_ch3", "direction": "supports", "relevance": 0.7, "locator": "HC 50 paras 42, 44", "note": "Para 42: Ivors Academy/MU member survey, 82% of professional musicians made under GBP 200 from streaming in 2019. Para 44: royalty 20-24% for an emerging artist on a standard deal."} [parliament](https://publications.parliament.uk/pa/cm5802/cmselect/cmcumeds/50/5006.htm)
      ]
    },
    {
      "id": "claim_dcms_hc50_para77_equitable_remuneration",
      "topicId": "streaming_artist_pay",
      "parentClaimId": "claim_dcms_streaming_reset",
      "stance": "refines",
      "text": "HC 50 para 77 recommends legislation so that 'performers enjoy the right to equitable remuneration for streaming income'. It proposes amending the CDPA 1988 so the making available right does not preclude it, with labels (not services) paying. [parliament](https://publications.parliament.uk/pa/cm5802/cmselect/cmcumeds/50/5006.htm) Para 76 calls this a 'digital music remuneration' paid through collecting societies. Para 88 urges valuing the song 'in parity with the recording'.", [parliament](https://publications.parliament.uk/pa/cm5802/cmselect/cmcumeds/50/5006.htm) [parliament](https://publications.parliament.uk/pa/cm5802/cmselect/cmcumeds/50/5006.htm)
      "claimant": {"name": "House of Commons Digital, Culture, Media and Sport Committee", "kind": "government", "wikidata": null, "description": "UK parliamentary select committee, HC 50", "source": "src_f_dcms_hc50_ch3"},
      "madeAt": "2021-07-15",
      "steelman": "ER is non-waivable and not subject to recoupment (para 59), already exists for broadcast and rental in UK law, and paras 73 and 75 cite Spain's system as precedent (since 2006, about GBP 800,000 a year to UK performers via AIE). Labels and the BPI argued streaming is a 'making available' act akin to a sale (paras 62-63).", [parliament](https://publications.parliament.uk/pa/cm5802/cmselect/cmcumeds/50/5006.htm)
      "falsifiableBy": "Evidence from Spain or other ER-on-streaming jurisdictions that the right did not raise performer income or reduced overall licensing revenue; government or IPO findings that the change is unworkable.",
      "evidence": [
        {"sourceId": "src_f_dcms_hc50_ch3", "direction": "supports", "relevance": 1, "locator": "HC 50 paras 76-77", "note": "Recommendation text; para 69 also recommends exploring ER for digital consumption."}, [parliament](https://publications.parliament.uk/pa/cm5802/cmselect/cmcumeds/50/5006.htm)
        {"sourceId": "src_f_dcms_hc50_ch3", "direction": "supports", "relevance": 0.6, "locator": "HC 50 para 88", "note": "Song rightsholders 'not effectively remunerated'; parity of song and recording."} [parliament](https://publications.parliament.uk/pa/cm5802/cmselect/cmcumeds/50/5006.htm) [parliament](https://publications.parliament.uk/pa/cm5802/cmselect/cmcumeds/50/5006.htm)
      ]
    },
    {
      "id": "claim_ipo_2021_per_stream_rates",
      "topicId": "streaming_artist_pay",
      "parentClaimId": "claim_umaw_penny_per_stream",
      "stance": "refines",
      "text": "IPO-commissioned report (p. 17, finding 24): average UK per-stream revenue for 2012-2019 was stable at around GBP 0.011. About GBP 0.006 goes to recording rights-holders, about GBP 0.002 to publishing rights-holders and about GBP 0.004 is retained by DSPs. Finding 25 equates this to about GBP 6,000 per million streams for recording rights-holders; industry sources say GBP 4,000-5,000. Artists' shares depend on contracts.", [service](https://assets.publishing.service.gov.uk/media/614c760fd3bf7f719095b5ad/music-creators-earnings-report.pdf)
      "claimant": {"name": "David Hesmondhalgh, Richard Osborne, Hyojung Sun and Kenny Barr (for the UK Intellectual Property Office)", "kind": "group", "wikidata": null, "description": "Academic research team; report commissioned by the UK IPO, September 2021", "source": "src_f_ipo_mce_2021"},
      "madeAt": "2021-09",
      "steelman": "The authors stress (p. 25) that services do not actually pay a per-stream rate. Per-stream figures are retrospective calculations that fall as streams grow, even when total payments rise.", [service](https://assets.publishing.service.gov.uk/media/614c760fd3bf7f719095b5ad/music-creators-earnings-report.pdf)
      "falsifiableBy": "Audited UK royalty statements showing materially different average per-stream payouts to recording rights-holders for 2012-2019.",
      "evidence": [
        {"sourceId": "src_f_ipo_mce_2021", "direction": "supports", "relevance": 1, "locator": "p. 17, Executive Summary findings 24-25", "note": "Calculated from published UK trade revenues."},
        {"sourceId": "src_f_ipo_mce_2021", "direction": "supports", "relevance": 0.5, "locator": "p. 25, section 1.2", "note": "Per-stream rate is a retrospective calculation, not how DSPs pay."}
      ]
    },
    {
      "id": "claim_ipo_2021_creator_earnings_trends",
      "topicId": "streaming_artist_pay",
      "parentClaimId": "claim_lwma_streaming_underpays",
      "stance": "refines",
      "text": "IPO-commissioned report, pp. 15-16: recording-side creator earnings were GBP 220m in 2008 (GBP 296m in 2019 terms) and GBP 300m in 2019, back to 2008 levels. Over the same period the record companies' remainder fell 19%. But featured artists' and producers' income from physical, download and streaming was GBP 205m in both 2000 and 2019, a 41% real-terms fall; record company revenue from these sources fell 51%.", [service](https://assets.publishing.service.gov.uk/media/614c760fd3bf7f719095b5ad/music-creators-earnings-report.pdf)
      "claimant": {"name": "David Hesmondhalgh, Richard Osborne, Hyojung Sun and Kenny Barr (for the UK Intellectual Property Office)", "kind": "group", "wikidata": null, "description": "Academic research team; IPO-commissioned report", "source": "src_f_ipo_mce_2021"},
      "madeAt": "2021-09",
      "steelman": "Measured from 2008, the streaming era has held creators' recording-rights earnings steady while labels' share fell. Measured from 2000, both creators and labels earn far less in real terms, so the shrinking pie, not only its division, matters.",
      "falsifiableBy": "Contract-level royalty data showing average royalty rates differ materially from those the authors assume.",
      "evidence": [
        {"sourceId": "src_f_ipo_mce_2021", "direction": "supports", "relevance": 1, "locator": "pp. 15-16, findings 14-16 and 20-21", "note": "Based on average royalty rates outlined in the report; inflation-adjusted to 2019."},
        {"sourceId": "src_f_ipo_mce_2021", "direction": "supports", "relevance": 0.6, "locator": "p. 14, finding 10", "note": "About 52% of total streaming revenues (after VAT) goes to recording rights-holders."} [service](https://assets.publishing.service.gov.uk/media/614c760fd3bf7f719095b5ad/music-creators-earnings-report.pdf)
      ]
    },
    {
      "id": "claim_ipo_2021_survey_incomes",
      "topicId": "streaming_artist_pay",
      "parentClaimId": "claim_spotify_streaming_sustains_careers",
      "stance": "refines",
      "text": "IPO-commissioned survey (pp. 18-19): 37% of UK musicians earned GBP 5,000 or less from music in 2019, 47% under GBP 10,000 and 62% GBP 20,000 or less. [academia](https://www.academia.edu/60563118/Music_Creators_Earnings_in_the_Digital_Era) Median income was GBP 51,816 for current major-label artists and GBP 12,944 for self-releasers. About one million UK streams a month may be a rough minimum for a sustainable living; 1,723 artists reached one million UK streams in October 2020.", [service](https://assets.publishing.service.gov.uk/media/614c760fd3bf7f719095b5ad/music-creators-earnings-report.pdf) [parliament](https://committees.parliament.uk/publications/7407/documents/77629/default/)
      "claimant": {"name": "David Hesmondhalgh, Richard Osborne, Hyojung Sun and Kenny Barr (for the UK Intellectual Property Office)", "kind": "group", "wikidata": null, "description": "Academic research team; survey run by AudienceNet with over 700 valid responses", "source": "src_f_ipo_mce_2021"},
      "madeAt": "2021-09",
      "steelman": "The authors say (p. 18, finding 30) there is no evidence of a time when recorded music supported large numbers of musicians. They also note (p. 15, finding 11) that 52% now self-release, reaching audiences in ways not possible before.", [service](https://assets.publishing.service.gov.uk/media/614c760fd3bf7f719095b5ad/music-creators-earnings-report.pdf)
      "falsifiableBy": "Tax or administrative earnings data contradicting the self-reported survey distribution; the authors call surveys the 'least worst' method.",
      "evidence": [
        {"sourceId": "src_f_ipo_mce_2021", "direction": "supports", "relevance": 1, "locator": "p. 18, findings 26-29; p. 19, findings 33-34", "note": "Self-reported 2019 earnings; 720 UK artists estimated as a very rough translation of 1,723."}
      ]
    },
    {
      "id": "claim_mira_2018_streaming_share",
      "topicId": "streaming_artist_pay",
      "parentClaimId": "claim_spotify_streaming_sustains_careers",
      "stance": "refines",
      "text": "MIRA 2018 survey of 1,227 US musicians: 28.1% earned streaming royalties in 2017, but streaming was 1.5% of average music-related income (median $100 among earners). Live performance was 41.6%, earned by 80.8%. The median respondent earned $21,300 from music, and 61% said music income did not cover living expenses.", [aeaweb](https://topcat.aeaweb.org/conference/2020/preliminary/paper/Arez6hTd) [service](https://assets.publishing.service.gov.uk/media/614c760fd3bf7f719095b5ad/music-creators-earnings-report.pdf) [researchgate](https://www.researchgate.net/publication/359129130_Career_challenges_facing_musicians_in_the_United_States)
      "claimant": {"name": "Music Industry Research Association (Alan B. Krueger and Ying Zhen)", "kind": "group", "wikidata": null, "description": "MIRA, a nonprofit industry-research association, with the Princeton University Survey Research Center, in partnership with MusiCares", "source": "src_f_mira_2018_report"},
      "madeAt": "2018-06-19",
      "steelman": "The sample was drawn largely from MusiCares clients and skews older, more educated and higher-income than ACS musicians (pp. 2, 13-14). [aeaweb](https://topcat.aeaweb.org/conference/2020/preliminary/paper/Arez6hTd) [gmu](https://cip2.gmu.edu/wp-content/uploads/sites/31/2020/09/Ying-Zhen-Presentation-Slides.pdf) The 2017 data predate later US streaming growth, so streaming's share may now be higher.",
      "falsifiableBy": "A representative (probability-sampled) survey of US musicians showing a materially larger streaming share of music income.",
      "evidence": [
        {"sourceId": "src_f_mira_2018_report", "direction": "supports", "relevance": 1, "locator": "Table 1 (unnumbered page after p. 17); pp. 3-4", "note": "Table 1 covers up to 787 observations; p. 3 gives median $21,300 music-related income; p. 4 gives 61% insufficient."}, [aeaweb](https://topcat.aeaweb.org/conference/2020/preliminary/paper/Arez6hTd)
        {"sourceId": "src_f_ipo_mce_2021", "direction": "supports", "relevance": 0.5, "locator": "pp. 32-33", "note": "IPO report summarises MIRA (1.5% streaming; 28% earned from it) [researchgate](https://www.researchgate.net/publication/354995982_Music_Creators'_Earnings_in_the_Digital_Era) but its '$20,000-$25,000' median is the ACS 2012-16 benchmark per MIRA p. 3, not the MIRA sample."}, [service](https://assets.publishing.service.gov.uk/media/614c760fd3bf7f719095b5ad/music-creators-earnings-report.pdf)
        {"sourceId": "src_f_psrc_mira_2018_page", "direction": "supports", "relevance": 0.3, "locator": "landing page", "note": "Confirms sample size and field dates."} [princeton](https://psrc.princeton.edu/news/mira-survey-musicians-april-june-2018)
      ]
    }
  ],
  "openQuestions": [
    "Hammersley, 'Audible revolution', The Guardian: the Guardian page could not be opened (fetch rejected; no search result returned the page itself; a USPTO-hosted printout was bot-blocked). Search snippets only (not verified): byline 'Wed 11 Feb 2004 21.50 EST' (= 12 Feb 2004 02:50 GMT, which may explain sources citing 11 or 12 Feb), and the line 'Audioblogging? Podcasting? GuerillaMedia?'. [uspto](https://ptacts.uspto.gov/ptacts/public-informations/petitions/1556547/download-documents?artifactId=cbaelwIMioazu0AEGTjJRdGzqMM5wjq9fhdWeiHVw-JgEjJldUK6PGw) [wikiquote](https://en.wikiquote.org/wiki/Podcast) [Substack](https://blamericapodcast.substack.com/p/everybody-has-a-podcast-heres-what) [thisdayintechhistory](https://thisdayintechhistory.com/02/11/first-use-of-the-word-podcast/) Proposed new event hammersley_podcasting_word_2004 (2004-02-12, day, field culture, kind first; add to group podcasting) once the Guardian page or a Wayback capture is opened.",
    "spotify_launch_2008: change date to 2008-10-07 (precision day); add source src_f_rsms_spotify_2008 (Spotify engineer's blog post dated 7 Oct 2008 quoting the press release: 'Spotify will launch on October 7th 2008' in UK, Germany, France, Italy, Spain, Finland, Norway and Sweden). [rsms](https://rsms.me/archive/2008/spotify-official-release) [rsms](https://rsms.me/archive/2008/spotify-official-release) Also add src_f_spotify_f1_2018 (F-1 p. 1: 'When we launched our Service in 2008', year only). [Seeking Alpha](https://seekingalpha.com/uploads/2018/3/13/5124401/SEC_Spotify_PPospectus_IPO.pdf) [sec](https://sec.gov/Archives/edgar/data/1639920/000119312518063434/d494294df1.htm) Caveat for dateNote: the press release is worded as an announcement; contemporary follow-up headlines listed on the same page call it a 'public beta'. [rsms](https://rsms.me/archive/2008/spotify-official-release) I did not open Spotify's newsroom; a search result for newsroom.spotify.com/company-info/ ('About Spotify') shows 'Since its launch in 2008, Spotify has revolutionised music listening.' (year only; page not fetched).",
    "DVD peak conflict: per DEG year-end 2006 figures (src_f_smn_deg_2006), DVD sell-through rose from $16.3bn (2005) to $16.6bn (2006) and total DVD spending from $22.8bn to $24.1bn. [supermarketnews](https://www.supermarketnews.com/archive/analysts-predict-dvd-sales-will-drop-07) [supermarketnews](https://www.supermarketnews.com/nonfood-pharmacy/deg-reports-hi-def-growth-slight-decrease-in-software-spending) If dvd_sales_peak_2005 means DVD consumer spending peaked in 2005, change its date to 2006 and add source src_f_smn_deg_2006, or retire it in favour of dvd_spending_rise_2006_deg. A search-snippet-only document (not verified) claims a $16.3bn peak in 2005, possibly on revised DEG figures. [amazonaws](https://6qvxwpjda8.execute-api.eu-west-1.amazonaws.com/docs/cqnpVo9cCnIYaH2cc2BNgZ0yk85YEe?sig=66d5d13d452cc21ca4c10aadd32c852a2f2db734eb804cde183062f17d386126) A helper (not opened by me) reports later DEG revisions: a 2009 table giving a 2006 total of $24.5bn and a 2010 table giving 2006 DVD at $20.2bn. [storagenewsletter](https://www.storagenewsletter.com/2009/02/16/deg-us-blu-ray-player-sales-approach-10-million/) [digitaltvnews](https://www.digitaltvnews.net/?p=12326) Keep each figure with its source; do not average.",
    "DEG primary release: not opened. A helper reports the original is 'DEG Year-End 2006 Home Entertainment Sales Update', 8 Jan 2007, at dvdinformation.com/News/press/CES010807.htm, with no Wayback capture found. [ucla](https://www.anderson.ucla.edu/documents/areas/ctr/ccp/ChrisArnwineHDFormatWar.pdf) The Hollywood Reporter ('record heights') and Variety 2008 (2007 DVD sales $16bn, down $600m) were seen only via the helper and snippets. [softspotent](http://softspotent.com/SoftSpot_Theatrical.htm) [The Hollywood Reporter](https://www.hollywoodreporter.com/business/business-news/home-vid-flashback-studios-103439/) [The Hollywood Reporter](https://www.hollywoodreporter.com/business/business-news/dvd-sales-surge-no-match-127570/) [Variety](https://variety.com/2008/digital/features/dvd-sales-down-3-6-in-07-1117978576/) Confirming that 2006 was the all-time peak needs the 2007 and later DEG figures opened.",
    "add us_cd_shipments_peak_2000 to group physical_media_decline",
    "add dvd_spending_rise_2006_deg to group physical_media_decline",
    "RIAA 1999 CD dollar value: illegible in the opened OCR copy; 1999 units read '939' [crb](https://crb.gov/proceedings/2006-1/music-choice-exhMC16.pdf) . A Texas Tech thesis by James Robert Law, citing RIAA's '2002 Year End' (search result only; not verified), says '938.9 million CDs were shipped in 1999.' Stereophile's 'US Music Sales Hit New High in 1999', citing RIAA (search result only; not verified), gives 1999 units of 939 million at a retail value of $12.8 billion. Re-open riaa.com/u-s-sales-database (rejected by the fetch tool this run) to confirm 1999 value and units. Search snippets give $13.3bn (Visual Capitalist, both years) and $13.2bn (UPI) for 2000; these are not verified.", [upi](https://www.upi.com/Top_News/US/2022/03/14/cd-music-sales-increase-first-time-two-decades-riaa-report/7701647283004/) [visualcapitalist](https://www.visualcapitalist.com/cp/visualized-the-rise-and-fall-of-music-sales-by-format/)
    "DCMS '16% artist share': not found in HC 50 paras 8-97 read (chapters 2-3). The 16.5% recording-artist figure is in Fig. 1 ('Allocation of revenues from music streaming (after VAT)') of the Culture, Media and Sport Committee's Fifth Report of Session 2023-24, Creator remuneration (HC 156), published 10 April 2024, per a search result for its official HTML report (not opened by me): 'the recording artist gets about 16.5%'. It is HC 156 Fig. 1, not HC 50. The '13%' figure is on the Committee's Economics of music streaming inquiry page (committees.parliament.uk/work/646), per the enrichment pass (not opened by me): artists 'can be paid as little as 13% of the income generated'. Para 26 (30/55/15 split) and para 44 (20-24% royalty) are the opened figures.", [parliament](https://publications.parliament.uk/pa/cm5802/cmselect/cmcumeds/50/5005.htm)
    "HC 50 conclusions in chapters 4-5 (e.g. para 111 CMA referral, para 171 safe harbour/YouTube) were seen only in search snippets of 5007.htm and 5008.htm; open them before adding paragraph-numbered claims.", [parliament](https://publications.parliament.uk/pa/cm5802/cmselect/cmcumeds/50/5007.htm) [parliament](https://publications.parliament.uk/pa/cm5802/cmselect/cmcumeds/50/5008.htm)
    "MIRA funding: no funder stated in pages read; check the full report PDF (psrc.princeton.edu document 122) and MIRA's site for funding sources."
  ]
}
```