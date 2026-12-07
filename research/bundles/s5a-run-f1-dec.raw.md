# Infinity Timeline delta, Run F part 1: streaming-media-5a-audio-music

The most important result is the DVD peak: DEG figures put US consumer spending on DVD sell-through at its highest in 2006, not 2005. They rise from $16.3 billion in 2005 to $16.6 billion in 2006, then fall to $16 billion in 2007, so the JSON below sends a correction for dvd_sales_peak_2005. [supermarketnews](https://www.supermarketnews.com/archive/analysts-predict-dvd-sales-will-drop-07) [Variety](https://variety.com/2008/digital/features/dvd-sales-down-3-6-in-07-1117978576/)

**TL;DR**
- DVD: on DEG's consumer-spending-on-sell-through measure (dollars, not units), 2006 was the US peak. On the broader measure of all home-video spending (DVD plus VHS, sales plus rentals), 2005 was slightly higher, at $24.3bn against $24.2bn.
- Hammersley: the Guardian page would not open here. Wordorigins.org (opened) quotes the "Audioblogging? Podcasting? GuerillaMedia?" sentence but dates it 13 February 2004. Search snippets only (not opened): Wikiquote dates the piece "February 12, 2004", and Wikipedia cites it at theguardian.com/media/2004/feb/12/broadcasting.digitalmedia under the title "Why online radio is booming". That points to 12 Feb (print), with 11 Feb 21.50 EST as the online timestamp. None of this is opened, so the new event stays at month precision. No opened source links it causally to the 2005 Word of the Year, so no link is sent.
- UK and RIAA: the HC 50 copy I opened confirms "Streaming needs a complete reset" (para 41) and 15 July 2021 publication. [musictechpolicy](https://musictechpolicy.com/wp-content/uploads/2021/07/report-economics-of-music-streaming-embargoed.pdf&gsessionid=WB8vuBuEDAMcI1m3pYssbUC57Bw3UpGOSnoCG946h0GAjOwp2fy2HQ) Paragraph numbers 111 (CMA referral) and 178 (UGC/safe harbour), and the RIAA 1999/2000 CD figures (2000 is both the unit and the retail-dollar peak), were read only by a helper, so they are listed as NOT OPENED.

Notes: in the HC 156 report.html page, the Figure 1 text appears only in a search snippet, because the alt-text did not render in the opened page. The snippet sits under "1: Allocation of revenues from music streaming (after VAT)" and reads: "The streaming service gets around 30%, the recording artist gets about 16.5% and the songwriters and composers get in total 10.5%." Its footnote 226 points to HC 50 para 26. The new claim therefore rests on paragraph 74's 55%/15%/30% split, which did render. [parliament](https://publications.parliament.uk/pa/cm5804/cmselect/cmcumeds/156/report.html) MIRA's funders are still not established. A reprint by A2IM of MIRA's 26 June 2017 launch release was opened only by the enricher, a helper, so it does not count as opened here. That release names Krueger as President and Jeannie Wilkinson (ex-Live Nation) as Executive Director, and it lists an industry advisory board that includes RIAA's Cary Sherman, Sony Music's Dennis Kooker and Warner Music Group's Ron Wilcox.

```json
{
  "bundle": "streaming-media-5a-audio-music",
  "researchedAt": "2026-12-07",
  "scope": "delta Run F part 1: Hammersley 2004 podcasting coinage event; DVD sell-through peak correction (2006 per DEG); HC 50 and HC 156 evidence and a new Committee claim on streaming revenue splits; RIAA 1999-2000 CD figures and MIRA funders logged as open questions where pages could not be opened directly.",
  "sources": [
    {
      "id": "src_s5a_f1_wordorigins_casting",
      "title": "Casting",
      "type": "reference_work",
      "authors": ["David Wilton"],
      "publisher": "Wordorigins.org",
      "publishedAt": 2020,
      "url": "https://www.wordorigins.org/harmless-drudge/casting",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Opened. Etymology entry (posted March 9, 2020, headed 4 March 2005) quoting Hammersley: 'But what to call it? Audioblogging? Podcasting? GuerillaMedia?', attributed to 'Audible Revolution', The Guardian, 13 February 2004; says it is the earliest usage found and Hammersley 'may well have coined it'." [wordorigins](https://www.wordorigins.org/harmless-drudge/casting)
    },
    {
      "id": "src_s5a_f1_macworld_podcast_woty_2005",
      "title": "Podcast is 2005 Word of the Year",
      "type": "journalism",
      "authors": ["Mathew Honan"],
      "publisher": "Macworld",
      "publishedAt": 2005,
      "url": "https://www.macworld.com/article/178001/podcastword.html",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Opened. Dated Dec 5, 2005; says New Oxford American Dictionary editors chose 'podcast' as 2005 Word of the Year; Erin McKean says the word was considered the previous year but rejected as not in wide-enough usage. Does not mention Hammersley." [macworld](https://www.macworld.com/article/178001/podcastword.html) [macworld](https://www.macworld.com/article/178001/podcastword.html)
    },
    {
      "id": "src_s5a_f1_supermarketnews_dvd_2007",
      "title": "Analysts Predict DVD Sales Will Drop in '07",
      "type": "journalism",
      "authors": ["Jeff Wells"],
      "publisher": "Supermarket News",
      "publishedAt": 2007,
      "url": "https://www.supermarketnews.com/archive/analysts-predict-dvd-sales-will-drop-07",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Opened. Dated February 12, 2007. Reports DEG figures: consumer spending on DVD sell-through rose from $16.3 billion (2005) to $16.6 billion (2006); DVD rental plus sell-through from $22.8 billion to $24.1 billion; total home video (DVD and VHS, rental and sell-through) fell from $24.3 billion to $24.2 billion. Dollar measures only; no unit counts." [supermarketnews](https://www.supermarketnews.com/archive/analysts-predict-dvd-sales-will-drop-07)
    },
    {
      "id": "src_s5a_f1_variety_dvd_2007",
      "title": "DVD sales down 3.6% in '07",
      "type": "journalism",
      "authors": [],
      "publisher": "Variety",
      "publishedAt": 2008,
      "url": "https://variety.com/2008/digital/features/dvd-sales-down-3-6-in-07-1117978576/",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Opened. Reports DEG pegged 2007 DVD sales at $16 billion, 'down $600 million from the previous year', rentals flat at $7.5 billion, $23.4 billion consumer spending on DVD, and overall spending $23.7 billion, down 2% from $24.2 billion in 2006. Dollar (consumer spending) measures." [Variety](https://variety.com/2008/digital/features/dvd-sales-down-3-6-in-07-1117978576/)
    },
    {
      "id": "src_s5a_f1_dcms_hc50_embargoed",
      "title": "Economics of music streaming: Second Report of Session 2021-22 (HC 50), embargoed advance copy",
      "type": "primary_document",
      "authors": [],
      "publisher": "House of Commons Digital, Culture, Media and Sport Committee (copy hosted by musictechpolicy.com)",
      "publishedAt": 2021,
      "url": "https://musictechpolicy.com/wp-content/uploads/2021/07/report-economics-of-music-streaming-embargoed.pdf&gsessionid=WB8vuBuEDAMcI1m3pYssbUC57Bw3UpGOSnoCG946h0GAjOwp2fy2HQ",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Opened. Embargoed advance copy; title page says ordered to be printed 9 July 2021 and published on 15 July 2021. Text read through para 98 only (truncated): Summary (p.3) calls for CMA advice on the recorded music market and greater licensing obligations on UGC-hosting services; para 26 gives approx 55% master, 15% song, 30% service shares; para 41 says 'Streaming needs a complete reset.'; para 77 recommends equitable remuneration. [musictechpolicy](https://musictechpolicy.com/wp-content/uploads/2021/07/report-economics-of-music-streaming-embargoed.pdf&gsessionid=WB8vuBuEDAMcI1m3pYssbUC57Bw3UpGOSnoCG946h0GAjOwp2fy2HQ) Paras 111, 171 and 178 not reached."
    },
    {
      "id": "src_s5a_f1_cms_hc156_2024",
      "title": "Creator remuneration (HC 156)",
      "type": "primary_document",
      "authors": [],
      "publisher": "House of Commons Culture, Media and Sport Committee",
      "publishedAt": 2024,
      "url": "https://publications.parliament.uk/pa/cm5804/cmselect/cmcumeds/156/report.html",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Opened. Full report HTML: para 62 recalls the Music streaming report's call for a 'complete reset'; para 64 says the CMA launched a market study after a ministers' letter responding to that report, reporting in November 2022; para 74 gives 55% recording and 15% publishing after about 30% to streaming services (after VAT), with 'Fig. 1: Allocation of revenues from music streaming (after VAT)'. [parliament](https://publications.parliament.uk/pa/cm5804/cmselect/cmcumeds/156/report.html) Figure values (image alt-text) did not render."
    },
    {
      "id": "src_s5a_f1_springer_zhen_2022",
      "title": "Career challenges facing musicians in the United States",
      "type": "peer_reviewed",
      "authors": ["Ying Zhen"],
      "publisher": "Journal of Cultural Economics (Springer)",
      "publishedAt": 2022,
      "url": "https://link.springer.com/article/10.1007/s10824-022-09442-x",
      "isbn": null,
      "doi": "10.1007/s10824-022-09442-x",
      "funders": [],
      "notes": "Opened. Abstract, notes, acknowledgements, funding statement and appendix rendered; main text paywalled. Survey of 1227 musicians by MIRA and Princeton Survey Research Center with MusiCares, April 12 to June 2, 2018; [springer](https://link.springer.com/article/10.1007/s10824-022-09442-x) funding statement reads 'Not applicable.' No MIRA funders or members listed." [springer](https://link.springer.com/article/10.1007/s10824-022-09442-x)
    }
  ],
  "events": [
    {
      "id": "hammersley_podcasting_word_2004",
      "title": "Ben Hammersley floats 'podcasting' in The Guardian's 'Audible Revolution'",
      "summary": "In a Guardian article titled 'Audible Revolution', Ben Hammersley asked 'But what to call it? Audioblogging? Podcasting? GuerillaMedia?' about amateur online audio. [opxnetworks](https://opxnetworks.com/blog/https-smartermsp.com-pioneers-in-tech-happy-birthday-to-ben-hammersley-who-coined-the-term-podcast-mkt_tok-mzi2lujlqy00mziaaagz024ptoqqdmmiar4rurw2tvd91sfsgsbqazxr1ydeiefsvs9qi44gb11p1mjqhceave0abld4bz6wcmzzpym9ag4kx56ktg6pluvoiz7sc_hx012g) [originsquiz](https://originsquiz.com/origins/podcast) Wordorigins.org calls this the earliest usage it found and says Hammersley may well have coined the word.", [wordorigins](https://www.wordorigins.org/harmless-drudge/casting)
      "field": "culture",
      "kind": "first",
      "date": {"earliest": "2004-02-01", "latest": "2004-02-29", "precision": "month"},
      "end": null,
      "dateNote": "Wordorigins.org (opened) dates the Guardian article 13 February 2004; the Guardian page itself was not opened, so month precision is used.",
      "place": null,
      "wikidata": null,
      "sources": ["src_s5a_f1_wordorigins_casting"],
      "tags": ["podcasting", "etymology", "first-use", "guardian"]
    },
    {
      "id": "dvd_sales_peak_2005",
      "title": "US consumer spending on DVD sell-through peaks (2006, DEG)",
      "summary": "DEG figures show US consumer spending on DVD sell-through rose from $16.3 billion in 2005 to $16.6 billion in 2006, then fell to $16 billion in 2007. Total home video spending (DVD and VHS, rental and sell-through) was $24.3 billion in 2005 and $24.2 billion in 2006.", [supermarketnews](https://www.supermarketnews.com/archive/analysts-predict-dvd-sales-will-drop-07) [Variety](https://variety.com/2008/digital/features/dvd-sales-down-3-6-in-07-1117978576/)
      "date": {"earliest": "2006-01-01", "latest": "2006-12-31", "precision": "year"},
      "dateNote": "Measure is consumer spending on DVD sell-through in dollars, per DEG as reported by Supermarket News (2005 and 2006) and Variety (2007); unit figures not found.",
      "sources": ["src_s5a_f1_supermarketnews_dvd_2007", "src_s5a_f1_variety_dvd_2007"]
    }
  ],
  "links": [
    {
      "from": "dcms_economics_of_music_streaming_2021",
      "to": "cma_music_streaming_study_2022",
      "type": "led_to",
      "note": "HC 156 para 64: after a ministers' letter responding to the Music streaming report, the CMA launched a market study that reported in November 2022.", [parliament](https://publications.parliament.uk/pa/cm5804/cmselect/cmcumeds/156/report.html)
      "sources": ["src_s5a_f1_cms_hc156_2024"]
    }
  ],
  "groups": [],
  "topics": [],
  "claims": [
    {
      "id": "s5a_f1_claim_cms_2024_revenue_split",
      "topicId": "streaming_artist_pay",
      "parentClaimId": null,
      "stance": "supports",
      "text": "After VAT, about 30% of UK streaming revenue goes to streaming services, with recording rights taking about 55% and publishing rights about 15%, a split that under-rewards songwriters and composers. For context only, from a search snippet and not opened: a CMA press release says the publishing share rose from 8% in 2008 to 15% in 2021.",
      "claimant": {
        "name": "House of Commons Culture, Media and Sport Committee",
        "kind": "organization",
        "wikidata": null,
        "description": "UK parliamentary select committee (formerly DCMS Committee) that reported on music streaming in 2021 and creator remuneration in 2024",
        "source": "src_s5a_f1_cms_hc156_2024"
      },
      "madeAt": 2024,
      "steelman": "The split is drawn from the Committee's own 2021 inquiry evidence, restated in 2024, and the CMA itself said competition policy cannot fix the split, leaving it to Government.", [parliament](https://publications.parliament.uk/pa/cm5804/cmselect/cmcumeds/156/report.html)
      "falsifiableBy": "Audited label, publisher and service accounts showing materially different UK shares of after-VAT streaming revenue, e.g. publishing well above 15%.",
      "evidence": [
        {
          "sourceId": "src_s5a_f1_cms_hc156_2024",
          "direction": "for",
          "relevance": 0.9,
          "locator": "para 74; Fig. 1",
          "note": "States recording and publishing shares 'broadly equate to 55% and 15%' after about 30% to streaming services (after VAT)." [parliament](https://publications.parliament.uk/pa/cm5804/cmselect/cmcumeds/156/report.html)
        },
        {
          "sourceId": "src_s5a_f1_dcms_hc50_embargoed",
          "direction": "for",
          "relevance": 0.8,
          "locator": "para 26",
          "note": "2021 report: services generally assumed 30% (AIM posits closer to 35%), masters approx 55%, songs approx 15% of the gross revenue pot." [musictechpolicy](https://musictechpolicy.com/wp-content/uploads/2021/07/report-economics-of-music-streaming-embargoed.pdf&gsessionid=WB8vuBuEDAMcI1m3pYssbUC57Bw3UpGOSnoCG946h0GAjOwp2fy2HQ)
        }
      ]
    }
  ],
  "openQuestions": [
    "NOT OPENED: https://www.theguardian.com/media/2004/feb/12/broadcasting.digitalmedia - fetch refused by tool; snippets (Wikiquote; a USPTO PTAB printout of the page) show headline 'Audible revolution', byline time 'Wed 11 Feb 2004 21.50 EST' and the sentence 'But what to call it? Audioblogging? Podcasting? GuerillaMedia?'. [originsquiz](https://originsquiz.com/origins/podcast) [uspto](https://ptacts.uspto.gov/ptacts/public-informations/petitions/1556547/download-documents?artifactId=cbaelwIMioazu0AEGTjJRdGzqMM5wjq9fhdWeiHVw-JgEjJldUK6PGw) Wordorigins (opened) says 13 February 2004; reconcile to a day once the Guardian page is opened.",
    "add hammersley_podcasting_word_2004 to group podcasting",
    "No link sent from hammersley_podcasting_word_2004 to podcast_word_of_the_year_2005: Macworld (opened) does not mention Hammersley and no opened source says the coinage led to the 2005 choice.", [macworld](https://www.macworld.com/article/178001/podcastword.html)
    "NOT OPENED: https://www.stereophile.com/content/us-music-sales-hit-new-high-1999 - site blocked fetch; snippet: 1999 CD units shipped rose 10.8% to 939 million, 'representing a retail value of $12.8 billion', calculated from manufacturers' suggested list price.", [stereophile](https://www.stereophile.com/content/us-music-sales-hit-new-high-1999)
    "NOT OPENED: https://www.musicaememoria.com/docs/riaa-year-end-report-2008.pdf - read only by a helper: RIAA year-end table, CD albums 1999 938.9 million units and $12,816.3 million; 2000 942.5 million units and $13,214.5 million; footnote says retail value is value of shipments at recommended or estimated list price (retail, not wholesale); units are units shipped, net after returns; all-format total value 1999 $14,584.7 million vs 2000 $14,323.7 million.", [musicaememoria](https://www.musicaememoria.com/docs/riaa-year-end-report-2008.pdf)
    "correction for us_cd_shipments_peak_2000: none sent yet; if the helper-read RIAA table is confirmed, 2000 is both the CD-album unit peak (942.5M vs 938.9M units) and the CD-album dollar peak at retail list value ($13,214.5M vs $12,816.3M), while total all-format retail value peaked in 1999.",
    "NOT OPENED: https://www.telecompaper.com/news/sales-of-cd-singles-suffer-in-2000--260724 - helper snippet: CDs rose 0.4% to 942.5 mil units from 938.9 mil units.", [telecompaper](https://www.telecompaper.com/news/sales-of-cd-singles-suffer-in-2000--260724)
    "NOT OPENED: https://www.riaa.com/wp-content/uploads/2004/01/art-the-impact-of-digital-file-sharing-on-the-music-industry-michel-2006.pdf - snippet: CD net units shipped 939 (1999) and 943 (2000) million; dollar rows are in constant 2003 dollars, not nominal.", [riaa](https://www.riaa.com/wp-content/uploads/2004/01/art-the-impact-of-digital-file-sharing-on-the-music-industry-michel-2006.pdf)
    "correction for dvd_sales_peak_2005: sent in events (title, summary, date, dateNote, sources). The id still says 2005 but the DEG sell-through dollar peak is 2006; on DEG total home video spending (DVD and VHS, sale and rental) 2005 ($24.3bn) edged 2006 ($24.2bn). Consider renaming the id.",
    "NOT OPENED: https://www.homemediamagazine.com/consumer-electronics/history-dvd-disc-changed-home-entertainment-39791 - snippet: DEG said DVD purchase spending topped out at $16.6 billion in 2006 vs $16.3 billion the previous year; [homemediamagazine](https://www.homemediamagazine.com/consumer-electronics/history-dvd-disc-changed-home-entertainment-39791) the DEG year-end 2006 release itself (about 8 Jan 2007) was not found; DVD unit peak not established.",
    "NOT OPENED: https://variety.com/vip/rip-dvd-business-2024-1236322977/ - snippet: 2024 physical disc sales a '94.2% decrease from DVD sales' all-time high of $16.6 billion in 2006'.", [Variety](https://variety.com/vip/rip-dvd-business-2024-1236322977/)
    "add evidence src_s5a_f1_dcms_hc50_embargoed to claim_dcms_streaming_reset: for, 0.95, para 41, 'Streaming needs a complete reset.'", [musictechpolicy](https://musictechpolicy.com/wp-content/uploads/2021/07/report-economics-of-music-streaming-embargoed.pdf&gsessionid=WB8vuBuEDAMcI1m3pYssbUC57Bw3UpGOSnoCG946h0GAjOwp2fy2HQ)
    "add evidence src_s5a_f1_dcms_hc50_embargoed to claim_dcms_streaming_reset: for, 0.6, Summary p.3, calls for CMA advice on whether recorded-music competition is distorted and greater licensing obligations on UGC-hosting services.", [musictechpolicy](https://musictechpolicy.com/wp-content/uploads/2021/07/report-economics-of-music-streaming-embargoed.pdf&gsessionid=WB8vuBuEDAMcI1m3pYssbUC57Bw3UpGOSnoCG946h0GAjOwp2fy2HQ)
    "add evidence src_s5a_f1_cms_hc156_2024 to claim_dcms_streaming_reset: for, 0.7, para 62, 2024 report restates that the Economics of music streaming report called for a 'complete reset'.", [parliament](https://publications.parliament.uk/pa/cm5804/cmselect/cmcumeds/156/report.html)
    "NOT OPENED: https://publications.parliament.uk/pa/cm5802/cmselect/cmcumeds/50/5007.htm - read only by a helper: para 111 recommends 'the Government refer a case to the Competition and Markets Authority (CMA), to undertake a full market study into the economic impact of the majors' dominance'.", [parliament](https://publications.parliament.uk/pa/cm5802/cmselect/cmcumeds/50/5007.htm)
    "NOT OPENED: https://publications.parliament.uk/pa/cm5802/cmselect/cmcumeds/50/5008.htm - read only by a helper: para 178 says Government 'should introduce robust and legally enforceable obligations to normalise licensing arrangements for UGC-hosting services'; para 171 is the safe-harbour conclusion; para 172 suggests strategic market status for YouTube; para 183 refers back to para 111.", [Wikipedia](https://en.wikipedia.org/wiki/Broken_Record_campaign) [parliament](https://publications.parliament.uk/pa/cm5802/cmselect/cmcumeds/50/5008.htm) [parliament](https://publications.parliament.uk/pa/cm5802/cmselect/cmcumeds/50/5008.htm)
    "NOT OPENED: https://publications.parliament.uk/pa/cm5802/cmselect/cmcumeds/50/50.pdf - blocked; snippet shows '(as recommended in paragraph 111)' and safe-harbour conclusion tagged '(Paragraph 171)'.", [parliament](https://publications.parliament.uk/pa/cm5802/cmselect/cmcumeds/50/50.pdf)
    "NOT OPENED: https://committees.parliament.uk/publications/44143/documents/219382/default/ - HC 156 PDF snippet gives Fig. 1 alt-text: 'The streaming service gets around 30%, the recording artist gets about 16.5% and the songwriters and composers get in total 10.5%.' [parliament](https://committees.parliament.uk/publications/44143/documents/219382/default/) It measures an illustrative share of after-VAT streaming revenue reaching the recording artist; the alt-text did not render in the opened HTML.",
    "NOT OPENED: https://committees.parliament.uk/work/646/economics-of-music-streaming/news/120055/dcms-committee-examine-impact-of-streaming-on-future-of-the-music-industry/ - blocked; snippet of the 15 Oct 2020 inquiry launch: UK streaming brings in more than GBP 1 billion from 114 billion streams, 'however artists can be paid as little as 13% of the income generated'. [parliament](https://committees.parliament.uk/work/646/economics-of-music-streaming/news/120055/dcms-committee-examine-impact-of-streaming-on-future-of-the-music-industry/) [musically](https://musically.com/2020/10/15/british-parliament-launches-inquiry-into-economics-of-music-streaming/) It is a launch-statement share of streaming income reaching artists; no basis given in the snippet.",
    "correction for dcms_economics_of_music_streaming_2021: none; opened copy confirms published 15 July 2021 (ordered to be printed 9 July 2021). [musictechpolicy](https://musictechpolicy.com/wp-content/uploads/2021/07/report-economics-of-music-streaming-embargoed.pdf&gsessionid=WB8vuBuEDAMcI1m3pYssbUC57Bw3UpGOSnoCG946h0GAjOwp2fy2HQ) The HC 719 response snippet says 'On 9 July 2021' the report was published, which conflicts with the title page.", [parliament](https://committees.parliament.uk/publications/7407/documents/77629/default/)
    "FUNDERS: MIRA (Music Industry Research Association) funders and members not established from any opened page. Zhen 2022 (opened) gives funding 'Not applicable.' and names MusiCares as recruitment partner and Princeton Survey Research Center as implementer. [springer](https://link.springer.com/article/10.1007/s10824-022-09442-x) [sagepub](https://journals.sagepub.com/doi/full/10.1177/05694345221092958) Opened only by a helper (the enricher): A2IM's reprint of MIRA's 26 June 2017 launch release names Krueger as President and Jeannie Wilkinson (former SVP Global Research, Live Nation) as Executive Director. Its Industry Advisory Board includes Richard James Burgess (A2IM), James Donio (Music Business Association), Dennis Kooker (Sony Music), Barry Massarsky, Cary Sherman (RIAA) and Ron Wilcox (Warner Music Group); its academic board includes Connolly, Mortimer, Reiley (Pandora), Ryan (Amazon Music), Sorensen and Waldfogel. Snippet only from the Pollstar page, now 404: Krueger aimed to make MIRA 'sustainable by self-funding' through conference fees of $125 to $250 that included membership. Freakonomics 2017 (snippet) names Krueger, Joel Waldfogel and Julie Mortimer as founders. Leave funders[] of the existing MIRA 2018 source empty.",
    "NOT OPENED: https://www.pollstar.com/article/krueger-launches-mira-conference-132506 - returned 404 when fetched.", [pollstar](https://www.pollstar.com/article/krueger-launches-mira-conference-132506)
    "NOT OPENED: https://freakonomics.com/2017/06/mira-conference/ - snippet: MIRA formed by economists including Alan Krueger, Joel Waldfogel and Julie Mortimer; first conference 10-11 August 2017 at UCLA.", [freakonomics](https://freakonomics.com/2017/06/mira-conference/)
    "5a STATUS: done - Hammersley event (month precision), DVD peak correction, HC 50 para 41 and Summary evidence, HC 156 claim and link, FUNDERS line. Remaining - open the Guardian page to fix the day; open an RIAA primary table for 1999-2000 CD figures; locate DEG's January 2007 release and DVD unit data; personally open HC 50 paras 111, 171 and 178; open HC 156 Fig. 1 values; open theMIRA.org for members and funding."
  ]
}
```