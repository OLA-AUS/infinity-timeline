# Infinity Timeline delta: gaming-history-3b-releases-industry, Run E part 3

Sensor Tower's independent estimate of 19.1 million copies and $1.84 billion by the morning of 19 November 2026 (a total that, per Men's Journal, "includes months of pre-orders") is far below Take-Two's $3.79 billion figure, and the two measure different things: Sensor Tower's number is a third-party estimate, while Take-Two's is a company estimate of day-one retail sales through the end of 19 November worldwide. [mensjournal](https://www.mensjournal.com/news/gta-6-sales-19-million-copies-gta-v-record)

**TL;DR**
- GTA VI: Sensor Tower (as carried by Men's Journal and FOX 5 DC) put GTA VI at 19.1 million copies and $1.84 billion by release morning, a third-party estimate that Men's Journal says "includes months of pre-orders". Citing Reuters, the same article says Take-Two at that point had described demand only as "unprecedented" or "far exceeding expectations". Take-Two's 8-K exhibit footnotes its $3.79 billion as day-one retail sales "based on company estimates" and separately reports 32.5 million units sold before release.
- Sell-in vs sell-through: Take-Two itself uses both bases. Its 2013 GTA V launch figure was "first day sell-through" of more than $800 million. [sec](https://www.sec.gov/Archives/edgar/data/946581/000110465913070819/a13-20938_1ex99d1.htm) Its lifetime unit totals are "sold-in", and it defines Net Bookings as products "sold digitally or sold-in physically". [sec](https://www.sec.gov/Archives/edgar/data/946581/000162828026072175/ttwo2q27earningsrelease.htm)
- Company figures: Take-Two's FY2026 10-K gives RDR2 more than 80 million and GTA V more than 225 million (both sold-in). [sec](https://www.sec.gov/Archives/edgar/data/946581/000162828026037434/ttwo-20260331.htm) CD Projekt's Q1 2026 release confirms 65 million for The Witcher 3. [cdprojekt](https://www.cdprojekt.com/en/wp-content/uploads-en/2026/05/press-release-q1-2026-earnings.pdf) Nintendo's Wii page still shows Wii Sports at 82.79 million as of 30 Sep 2016, bundled copies included. [nintendo](https://www.nintendo.co.jp/ir/en/sale/software/wii.html) On Minecraft, Xbox Wire's "Introducing XP" post (8 Oct 2026) says the game "grew from an already-record setting 350 million units sold to over 425 million", and PocketGamer.biz reported the same. I saw the Xbox Wire text only in a search snippet, and two checks gave different bylines: Matthew Ball, XBOX Chief Strategy Officer, in one and Xbox Wire editor-in-chief Joe Skrebels in the other.

**Caveats:** Two PUBG pages blocked the fetch, so the PUBG 75M figure comes only from a search snippet. The first is Krafton's 12 Jan 2022 press release ("PUBG: BATTLEGROUNDS IS NOW FREE TO PLAY ON ALL PLATFORMS"), which says the game "has sold more than 75 million copies across PC and consoles"; the second is GameSpot's PUBG article. The Guinness, Minecraft.net, Nintendo UK and TechCrunch pages loaded only their headers. As a result, the Breath of the Wild event, the PUBG 75M event and the Minecraft 350M event are deferred to the status line rather than built from snippets. A secondary report from tbreak (Mufaddal Fakhruddin, 10 Nov 2026) says RDR2 "has passed 89 million units sold, according to Take-Two's fiscal Q2 2027 results". It puts that figure at 30 Sep 2026, after 85M in May and 87M in August. I could not check this against the opened Take-Two release text, and I did not open the Q2 FY2027 slide deck.

```json
{
  "bundle": "gaming-history-3b-releases-industry",
  "researchedAt": "2026-12-07",
  "scope": "delta Run E part 3: independent Sensor Tower estimate for GTA VI launch vs Take-Two's $3.79bn day-one retail figure; Take-Two's own sell-in vs sell-through wording (2013 GTA V launch, FY2026 10-K, Q2 FY2027 Net Bookings definition); company-reported totals for RDR2, GTA V, Witcher 3, Wii Sports and Minecraft; Baldur's Gate 3 PS5 date. Landmark-release backfill deferred (see 3b STATUS).",
  "sources": [
    {
      "id": "src_g3b_e3_t2_gtavi_8k",
      "title": "Grand Theft Auto VI Shatters Entertainment Box Office Records with $3.79 Billion in Day One Retail Sales (Form 8-K Exhibit 99.1)",
      "type": "primary_document",
      "authors": [],
      "publisher": "Take-Two Interactive Software, Inc. / Rockstar Games (SEC EDGAR)",
      "publishedAt": 2026,
      "url": "https://www.sec.gov/Archives/edgar/data/946581/000162828026075217/exhibit9918k.htm",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Opened. Press release dated 20 Nov 2026: day one retail sales reached $3.79bn, footnoted 'based on company estimates through end of day November 19th worldwide'; 32.5 million units sold pre-release; GTA V 'sold-in nearly 235 million units'; GTA series nearly 480 million units; Red Dead Redemption series sold-in nearly 118 million. Company-reported." [sec](https://www.sec.gov/Archives/edgar/data/946581/000162828026075217/exhibit9918k.htm)
    },
    {
      "id": "src_g3b_e3_mensjournal_sensortower",
      "title": "GTA 6 Sold an Estimated 19 Million Copies by Launch Day. GTA V's 24-Hour Record Was 11 Million",
      "type": "journalism",
      "authors": ["Xavier Sintra"],
      "publisher": "Men's Journal",
      "publishedAt": 2026,
      "url": "https://www.mensjournal.com/news/gta-6-sales-19-million-copies-gta-v-record",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Opened. Published 19 Nov 2026. Article description: Sensor Tower's estimate puts GTA VI at 19.1 million copies and about $1.84 billion by the morning of its 19 Nov release; Take-Two had not confirmed any numbers. Attributes the Sensor Tower figure to Reuters reporting. [mensjournal](https://www.mensjournal.com/news/gta-6-sales-19-million-copies-gta-v-record) Body text beyond header metadata did not render in fetch."
    },
    {
      "id": "src_g3b_e3_fox5dc_sensortower",
      "title": "GTA VI pulls in estimated $1.84 billion by release day, more than double GTA V's launch record",
      "type": "journalism",
      "authors": ["Amanda Hurley"],
      "publisher": "FOX 5 DC",
      "publishedAt": 2026,
      "url": "https://www.fox5dc.com/news/gta-vi-pulls-estimated-1-84-billion-release-day-more-than-double-gta-vs-launch-record",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Opened. Dated 19 Nov 2026. Page description: GTA VI 'generated an estimated $1.84 billion in revenue by its Thursday release, according to Sensor Tower'. [fox5dc](https://www.fox5dc.com/news/gta-vi-pulls-estimated-1-84-billion-release-day-more-than-double-gta-vs-launch-record) Fetch rendered metadata and navigation only."
    },
    {
      "id": "src_g3b_e3_t2_gtav_2013_8k",
      "title": "Grand Theft Auto V Retail Sales Exceed $800 Million Worldwide During First Day of Launch (Form 8-K Exhibit 99.1)",
      "type": "primary_document",
      "authors": [],
      "publisher": "Take-Two Interactive Software, Inc. (SEC EDGAR)",
      "publishedAt": 2013,
      "url": "https://www.sec.gov/Archives/edgar/data/946581/000110465913070819/a13-20938_1ex99d1.htm",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Opened. Dated 18 Sep 2013: GTA V launched 17 Sep on PS3 and Xbox 360 and 'achieved first day sell-through of more than $800 million worldwide, excluding the upcoming launch in Japan and Brazil, according to Company estimates'. Company-reported sell-through (dollar value)." [sec](https://www.sec.gov/Archives/edgar/data/946581/000110465913070819/a13-20938_1ex99d1.htm)
    },
    {
      "id": "src_g3b_e3_t2_10k_fy2026",
      "title": "Take-Two Interactive Software, Inc. Form 10-K for fiscal year ended March 31, 2026",
      "type": "primary_document",
      "authors": [],
      "publisher": "Take-Two Interactive Software, Inc. (SEC EDGAR)",
      "publishedAt": 2026,
      "url": "https://www.sec.gov/Archives/edgar/data/946581/000162828026037434/ttwo-20260331.htm",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Opened. Item 1 Business: GTA series 'sold-in over 465 million units'; GTA V 'sold-in over 225 million units'; RDR2 'sold-in more than 80 million units'; GTA VI planned for 19 Nov 2026. Share count dated 11 May 2026. Company-reported sell-in." [sec](https://www.sec.gov/Archives/edgar/data/946581/000162828026037434/ttwo-20260331.htm) [sec](https://www.sec.gov/Archives/edgar/data/946581/000162828026037434/ttwo-20260331.htm)
    },
    {
      "id": "src_g3b_e3_t2_q2fy27_release",
      "title": "Take-Two Interactive Software, Inc. Reports Results for Fiscal Second Quarter 2027 (Form 8-K Exhibit 99.1)",
      "type": "primary_document",
      "authors": [],
      "publisher": "Take-Two Interactive Software, Inc. (SEC EDGAR)",
      "publishedAt": 2026,
      "url": "https://www.sec.gov/Archives/edgar/data/946581/000162828026072175/ttwo2q27earningsrelease.htm",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Opened. Dated 9 Nov 2026: Net Bookings $1.60bn; Net Bookings defined as 'the net amount of products and services sold digitally or sold-in physically during the period'; Zelnick says GTA VI pre-orders reached 'unprecedented levels'. [simulationdaily](https://simulationdaily.com/news/take-two-q2-fy2027-gta5-gta6-pre-orders/) Opened portion contains no per-title unit totals." [sec](https://www.sec.gov/Archives/edgar/data/946581/000162828026072175/ttwo2q27earningsrelease.htm)
    },
    {
      "id": "src_g3b_e3_axios_circana_2023",
      "title": "Gaming has hits, but few know how big they are",
      "type": "journalism",
      "authors": [],
      "publisher": "Axios",
      "publishedAt": 2023,
      "url": "https://www.axios.com/2023/11/02/video-game-sales-circana-npd",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Opened. 2 Nov 2023 article: Circana (formerly NPD) does not regularly release per-title US metrics; charts combine physical sales and digital data from publishers willing to share; Circana analyst Mat Piscatella says digital sales access is 'tightly controlled'. [Axios](https://www.axios.com/2023/11/02/video-game-sales-circana-npd) Byline not shown in fetched text." [Axios](https://www.axios.com/2023/11/02/video-game-sales-circana-npd)
    },
    {
      "id": "src_g3b_e3_windowscentral_mc300m",
      "title": "Minecraft crosses 300 million copies sold as it prepares to celebrate its 15th anniversary",
      "type": "journalism",
      "authors": ["Zachary Boddy"],
      "publisher": "Windows Central",
      "publishedAt": 2023,
      "url": "https://www.windowscentral.com/gaming/minecraft/minecraft-crosses-300-million-copies-sold-as-it-prepares-to-celebrate-its-15th-anniversary",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Opened. Published 15 Oct 2023: Mojang confirmed at Minecraft Live 2023 that Minecraft 'recently crossed over 300 million copies sold'; quotes Helen Chiang, head of Mojang Studios; previous official figure 238 million (April 2021). [windowscentral](https://www.windowscentral.com/gaming/minecraft/minecraft-crosses-300-million-copies-sold-as-it-prepares-to-celebrate-its-15th-anniversary) Company figure; sell-in/sell-through basis not stated." [windowscentral](https://www.windowscentral.com/gaming/minecraft/minecraft-crosses-300-million-copies-sold-as-it-prepares-to-celebrate-its-15th-anniversary)
    },
    {
      "id": "src_g3b_e3_pocketgamer_xp",
      "title": "Xbox creates XP division to expand its gaming franchises",
      "type": "journalism",
      "authors": ["Isa Muhammad"],
      "publisher": "PocketGamer.biz",
      "publishedAt": 2026,
      "url": "https://www.pocketgamer.biz/xbox-creates-xp-division-to-expand-its-gaming-franchises/",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Opened. 9 Oct 2026 report of Xbox's XP announcement: during Kayleen Walters' time at Mojang 'Minecraft sales grew from 350 million units to more than 425m'. [xbox](https://news.xbox.com/en-us/2026/10/08/introducing-xp/) Company figure relayed by trade press; basis (sell-in/sell-through) not stated." [pocketgamer](https://www.pocketgamer.biz/xbox-creates-xp-division-to-expand-its-gaming-franchises/)
    },
    {
      "id": "src_g3b_e3_nintendo_ir_wii",
      "title": "IR Information: Sales Data - Top Selling Title Sales Units - Wii Software",
      "type": "primary_document",
      "authors": [],
      "publisher": "Nintendo Co., Ltd.",
      "publishedAt": 2016,
      "url": "https://www.nintendo.co.jp/ir/en/sale/software/wii.html",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Opened. Table 'As of September 30, 2016': Wii Sports 82.79 million pcs; notes say figures are worldwide consolidated life-to-date and 'Software units include the quantity bundled with hardware'. Page has not been updated past 2016. Company-reported." [nintendo](https://www.nintendo.co.jp/ir/en/sale/software/wii.html)
    },
    {
      "id": "src_g3b_e3_cdpr_q1_2026",
      "title": "CD PROJEKT wraps up the first quarter of 2026 (press release)",
      "type": "primary_document",
      "authors": [],
      "publisher": "CD PROJEKT S.A.",
      "publishedAt": 2026,
      "url": "https://www.cdprojekt.com/en/wp-content/uploads-en/2026/05/press-release-q1-2026-earnings.pdf",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Opened. Headline bullet: 'The Witcher 3: Wild Hunt has reached the 65 million cumulative sales threshold'; body quote from Michal Nowakowski reads 'more than 65 copies' (missing 'million', a typo). Q1 2026 revenue 191m PLN. No Cyberpunk 2077 unit total. Company-reported; basis not stated." [cdprojekt](https://www.cdprojekt.com/en/wp-content/uploads-en/2026/05/press-release-q1-2026-earnings.pdf)
    },
    {
      "id": "src_g3b_e3_digitaltrends_bg3",
      "title": "Baldur's Gate 3's release date just got delayed and moved up at the same time",
      "type": "journalism",
      "authors": ["Tomas Franzese"],
      "publisher": "Digital Trends",
      "publishedAt": 2023,
      "url": "https://www.digitaltrends.com/gaming/baldurs-gate-3-pc-ps5-new-release-dates/",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Opened. Published 29 Jun 2023: the PC version of Baldur's Gate 3 moves to 3 August and the PS5 version 'comes out on September 6'. Pre-release scheduling report, not a confirmation of launch." [digitaltrends](https://www.digitaltrends.com/gaming/baldurs-gate-3-pc-ps5-new-release-dates/)
    }
  ],
  "events": [
    {
      "id": "g3b_e3_gtavi_sensortower_estimate",
      "title": "Sensor Tower estimates GTA VI at 19.1M copies and $1.84bn by release morning",
      "summary": "Market-data firm Sensor Tower estimated that Grand Theft Auto VI had sold 19.1 million copies for about $1.84 billion by the morning of its 19 November 2026 release. Take-Two had not confirmed any figures at that point.", [Yahoo Finance](https://finance.yahoo.com/media-advertising/articles/gta-6-sold-estimated-19-224201473.html)
      "field": "economics",
      "kind": "milestone",
      "date": {"earliest": "2026-11-19", "latest": "2026-11-19", "precision": "day"},
      "end": null,
      "dateNote": "Estimate as of the morning of 19 Nov 2026 per Men's Journal (citing Reuters); third-party estimate, not company data.",
      "place": "Worldwide",
      "wikidata": null,
      "sources": ["src_g3b_e3_mensjournal_sensortower", "src_g3b_e3_fox5dc_sensortower"],
      "tags": ["gta-vi", "sensor-tower", "sales-estimate", "third-party"]
    },
    {
      "id": "g3b_e3_gtav_first_day_2013",
      "title": "Take-Two reports GTA V first-day sell-through above $800 million",
      "summary": "Take-Two announced that Grand Theft Auto V achieved first-day sell-through of more than $800 million worldwide, excluding Japan and Brazil, according to company estimates. The game had launched on 17 September 2013 on PlayStation 3 and Xbox 360.", [sec](https://www.sec.gov/Archives/edgar/data/946581/000110465913070819/a13-20938_1ex99d1.htm)
      "field": "economics",
      "kind": "milestone",
      "date": {"earliest": "2013-09-18", "latest": "2013-09-18", "precision": "day"},
      "end": null,
      "dateNote": "Date of the press release filed as 8-K Exhibit 99.1; the figure covers the first day of sale (17 Sep 2013). Company-reported sell-through in dollars.",
      "place": "Worldwide",
      "wikidata": null,
      "sources": ["src_g3b_e3_t2_gtav_2013_8k"],
      "tags": ["gta-v", "take-two", "sell-through", "launch-sales"]
    },
    {
      "id": "g3b_e3_minecraft_300m_2023",
      "title": "Mojang confirms Minecraft passed 300 million copies sold",
      "summary": "At Minecraft Live 2023 Mojang Studios confirmed that Minecraft had recently crossed 300 million copies sold, up from the 238 million last reported in April 2021. Head of Mojang Studios Helen Chiang announced the figure.", [windowscentral](https://www.windowscentral.com/gaming/minecraft/minecraft-crosses-300-million-copies-sold-as-it-prepares-to-celebrate-its-15th-anniversary) [windowscentral](https://www.windowscentral.com/gaming/minecraft/minecraft-crosses-300-million-copies-sold-as-it-prepares-to-celebrate-its-15th-anniversary)
      "field": "economics",
      "kind": "milestone",
      "date": {"earliest": "2023-10-01", "latest": "2023-10-31", "precision": "month"},
      "end": null,
      "dateNote": "Announced 15 Oct 2023 at Minecraft Live; the exact crossing date is not given ('recently crossed'). Company figure; sell-in/sell-through basis not stated.",
      "place": "Worldwide",
      "wikidata": null,
      "sources": ["src_g3b_e3_windowscentral_mc300m"],
      "tags": ["minecraft", "mojang", "microsoft", "sales-milestone"]
    },
    {
      "id": "g3b_e3_t2_fy2026_unit_totals",
      "title": "Take-Two FY2026 10-K: RDR2 sold-in over 80M, GTA V over 225M",
      "summary": "Take-Two's annual report for the fiscal year ended 31 March 2026 stated that Red Dead Redemption 2 had sold-in more than 80 million units and Grand Theft Auto V over 225 million units worldwide. [sec](https://www.sec.gov/Archives/edgar/data/946581/000162828026037434/ttwo-20260331.htm) Both are company-reported sell-in totals.", [sec](https://www.sec.gov/Archives/edgar/data/946581/000162828026037434/ttwo-20260331.htm)
      "field": "economics",
      "kind": "milestone",
      "date": {"earliest": "2026-05-01", "latest": "2026-05-31", "precision": "month"},
      "end": null,
      "dateNote": "Filing date not shown in the opened text; the share count is dated 11 May 2026, so the filing falls in May 2026. By 20 Nov 2026 Take-Two put GTA V at nearly 235M sold-in.", [sec](https://www.sec.gov/Archives/edgar/data/946581/000162828026075217/exhibit9918k.htm)
      "place": "New York, United States",
      "wikidata": null,
      "sources": ["src_g3b_e3_t2_10k_fy2026"],
      "tags": ["take-two", "rdr2", "gta-v", "sell-in", "10-k"]
    },
    {
      "id": "g3b_e3_bg3_ps5_release",
      "title": "Baldur's Gate 3 PlayStation 5 release",
      "summary": "Larian Studios split the launch of Baldur's Gate 3, moving the PC release to 3 August 2023 and setting the PS5 version for 6 September 2023. The PS5 delay was attributed to work on reaching 60 frames per second.", [digitaltrends](https://www.digitaltrends.com/gaming/baldurs-gate-3-pc-ps5-new-release-dates/)
      "field": "culture",
      "kind": "release",
      "date": {"earliest": "2023-09-06", "latest": "2023-09-06", "precision": "day"},
      "end": null,
      "dateNote": "Date from a 29 Jun 2023 pre-release announcement report; no post-launch confirmation opened.",
      "place": "Worldwide",
      "wikidata": null,
      "sources": ["src_g3b_e3_digitaltrends_bg3"],
      "tags": ["baldurs-gate-3", "larian", "ps5", "release"]
    }
  ],
  "links": [
    {
      "from": "g3b_e3_gtavi_sensortower_estimate",
      "to": "gta_vi_release",
      "type": "part_of",
      "note": "Third-party sales estimate published on GTA VI's launch day.",
      "sources": ["src_g3b_e3_mensjournal_sensortower"]
    },
    {
      "from": "gta_v_release",
      "to": "g3b_e3_gtav_first_day_2013",
      "type": "led_to",
      "note": "The 17 Sep 2013 launch produced the first-day sell-through figure announced on 18 Sep 2013.",
      "sources": ["src_g3b_e3_t2_gtav_2013_8k"]
    },
    {
      "from": "minecraft_release",
      "to": "g3b_e3_minecraft_300m_2023",
      "type": "led_to",
      "note": "Cumulative sales milestone of the game first released in May 2009.",
      "sources": ["src_g3b_e3_windowscentral_mc300m"]
    },
    {
      "from": "g3b_e3_bg3_ps5_release",
      "to": "baldurs_gate_3_release",
      "type": "part_of",
      "note": "Staggered platform rollout: PC on 3 Aug 2023, PS5 on 6 Sep 2023.",
      "sources": ["src_g3b_e3_digitaltrends_bg3"]
    }
  ],
  "groups": [],
  "topics": [
    {
      "id": "g3b_e3_sales_metrics",
      "title": "How video game sales figures are measured",
      "question": "What do publisher launch figures and third-party estimates actually count, and why do they diverge?",
      "eventIds": ["g3b_e3_gtav_first_day_2013", "g3b_e3_gtavi_sensortower_estimate", "gta_vi_launch_sales_2026", "g3b_e3_t2_fy2026_unit_totals"],
      "summary": "Take-Two reports launch-day dollars as retail sales or sell-through estimates, lifetime units as sell-in, and Net Bookings as digital sales plus physical sell-in. Third-party firms such as Sensor Tower publish their own estimates, and Circana's Mat Piscatella says access to digital sales data is tightly controlled." [Axios](https://www.axios.com/2023/11/02/video-game-sales-circana-npd)
    }
  ],
  "claims": [
    {
      "id": "g3b_e3_claim_sensortower_gtavi",
      "topicId": "best_selling_games",
      "parentClaimId": "claim_gta_vi_launch",
      "stance": "refines",
      "text": "GTA VI had sold an estimated 19.1 million copies worth about $1.84 billion by the morning of its 19 November 2026 release.", [Yahoo Finance](https://finance.yahoo.com/media-advertising/articles/gta-6-sold-estimated-19-224201473.html)
      "claimant": {
        "name": "Sensor Tower",
        "kind": "organization",
        "wikidata": null,
        "description": "Market-intelligence firm that publishes third-party estimates of digital game sales",
        "source": "src_g3b_e3_mensjournal_sensortower"
      },
      "madeAt": 2026,
      "steelman": "An outside tracker gives a number that does not depend on the publisher's own estimate, published before Take-Two said anything.",
      "falsifiableBy": "Take-Two's Q3 FY2027 results (due Feb 2027) or a Sensor Tower methodology note showing different coverage or totals.",
      "evidence": [
        {"sourceId": "src_g3b_e3_mensjournal_sensortower", "direction": "for", "relevance": 0.9, "locator": "article description, 19 Nov 2026", "note": "Gives 19.1 million copies and about $1.84 billion by release morning; says Take-Two had not confirmed numbers."},
        {"sourceId": "src_g3b_e3_fox5dc_sensortower", "direction": "for", "relevance": 0.8, "locator": "article description, 19 Nov 2026", "note": "Estimated $1.84 billion in revenue by the Thursday release, according to Sensor Tower."},
        {"sourceId": "src_g3b_e3_t2_gtavi_8k", "direction": "against", "relevance": 0.5, "locator": "paragraph 2 and footnote", "note": "Take-Two reports 32.5 million units sold pre-release and $3.79bn day-one retail sales; different measure and time window, so not like-for-like."}
      ]
    },
    {
      "id": "g3b_e3_claim_t2_gtavi_basis",
      "topicId": "best_selling_games",
      "parentClaimId": "claim_gta_vi_launch",
      "stance": "refines",
      "text": "GTA VI's $3.79 billion is day-one retail sales based on company estimates through the end of 19 November worldwide, and the game sold 32.5 million units pre-release.", [sec](https://www.sec.gov/Archives/edgar/data/946581/000162828026075217/exhibit9918k.htm)
      "claimant": {
        "name": "Take-Two Interactive / Rockstar Games",
        "kind": "organization",
        "wikidata": null,
        "description": "Publisher of Grand Theft Auto VI",
        "source": "src_g3b_e3_t2_gtavi_8k"
      },
      "madeAt": 2026,
      "steelman": "The publisher sees sales across every storefront and retailer, while third-party trackers see only part of the market.",
      "falsifiableBy": "Audited Q3 FY2027 results reporting GTA VI unit or Net Bookings figures inconsistent with the estimate.",
      "evidence": [
        {"sourceId": "src_g3b_e3_t2_gtavi_8k", "direction": "for", "relevance": 0.95, "locator": "headline, paragraphs 1-2, asterisk footnote", "note": "Footnote reads 'based on company estimates through end of day November 19th worldwide'. Company-reported retail sales value, not Net Bookings."},
        {"sourceId": "src_g3b_e3_t2_q2fy27_release", "direction": "for", "relevance": 0.5, "locator": "Net Bookings footnote", "note": "Take-Two's reporting metric counts digital sales plus physical sell-in, a different basis from consumer retail sales value."}
      ]
    },
    {
      "id": "g3b_e3_claim_gtav_2013_sellthrough",
      "topicId": "best_selling_games",
      "parentClaimId": "claim_gta_sell_in_basis",
      "stance": "refines",
      "text": "Grand Theft Auto V achieved first-day sell-through of more than $800 million worldwide, excluding Japan and Brazil, according to company estimates.", [sec](https://www.sec.gov/Archives/edgar/data/946581/000110465913070819/a13-20938_1ex99d1.htm)
      "claimant": {
        "name": "Take-Two Interactive",
        "kind": "organization",
        "wikidata": null,
        "description": "Publisher of Grand Theft Auto V",
        "source": "src_g3b_e3_t2_gtav_2013_8k"
      },
      "madeAt": 2013,
      "steelman": "Shows Take-Two uses sell-through (consumer sales) wording for launch dollars, while its lifetime unit totals are sell-in.",
      "falsifiableBy": "A later Take-Two filing restating the 2013 first-day figure on a different basis.",
      "evidence": [
        {"sourceId": "src_g3b_e3_t2_gtav_2013_8k", "direction": "for", "relevance": 0.95, "locator": "paragraph 1", "note": "'first day sell-through of more than $800 million worldwide'. Company-reported sell-through."},
        {"sourceId": "src_g3b_e3_t2_10k_fy2026", "direction": "for", "relevance": 0.6, "locator": "Item 1 Business, Rockstar Games paragraph", "note": "Lifetime totals for the same game are stated as 'sold-in over 225 million units', a different basis."}
      ]
    },
    {
      "id": "g3b_e3_claim_t2_netbookings_def",
      "topicId": "best_selling_games",
      "parentClaimId": "claim_gta_sell_in_basis",
      "stance": "refines",
      "text": "Net Bookings is the net amount of products and services sold digitally or sold-in physically during the period.", [sec](https://www.sec.gov/Archives/edgar/data/946581/000162828026072175/ttwo2q27earningsrelease.htm)
      "claimant": {
        "name": "Take-Two Interactive",
        "kind": "organization",
        "wikidata": null,
        "description": "Publisher of Grand Theft Auto and Red Dead Redemption",
        "source": "src_g3b_e3_t2_q2fy27_release"
      },
      "madeAt": 2026,
      "steelman": "For physical copies, the company's own operating metric counts shipments to retail, not sales to players.",
      "falsifiableBy": "A Take-Two filing redefining Net Bookings to count physical sell-through.",
      "evidence": [
        {"sourceId": "src_g3b_e3_t2_q2fy27_release", "direction": "for", "relevance": 0.9, "locator": "footnote * under Second Quarter Fiscal 2027 highlights", "note": "Definition quoted directly from the 9 Nov 2026 release."}
      ]
    },
    {
      "id": "g3b_e3_claim_piscatella_digital_opacity",
      "topicId": "best_selling_games",
      "parentClaimId": "claim_gta_sell_in_basis",
      "stance": "refines",
      "text": "Industry revenue now comes heavily from digital sales, and access to those numbers is tightly controlled, limiting public per-title sales data.", [Axios](https://www.axios.com/2023/11/02/video-game-sales-circana-npd) [Axios](https://www.axios.com/2023/11/02/video-game-sales-circana-npd)
      "claimant": {
        "name": "Mat Piscatella",
        "kind": "person",
        "wikidata": null,
        "description": "Video game industry analyst at Circana (formerly NPD)",
        "source": "src_g3b_e3_axios_circana_2023"
      },
      "madeAt": 2023,
      "steelman": "Explains why third-party trackers and publisher figures diverge and why lifetime totals are rarely sell-through.",
      "falsifiableBy": "Platform holders or publishers routinely publishing per-title digital sell-through data.",
      "evidence": [
        {"sourceId": "src_g3b_e3_axios_circana_2023", "direction": "for", "relevance": 0.8, "locator": "'What they're saying' section", "note": "Axios paraphrases Piscatella; also says Circana charts use physical sales plus digital data from willing publishers."}
      ]
    }
  ],
  "openQuestions": [
    "add evidence src_g3b_e3_pocketgamer_xp to claim_minecraft_425m: for, 0.85, paragraph 'Growing franchises', Xbox's XP announcement says Minecraft sales grew from 350 million units to more than 425m; company figure, basis not stated.", [pocketgamer](https://www.pocketgamer.biz/xbox-creates-xp-division-to-expand-its-gaming-franchises/) [xbox](https://news.xbox.com/en-us/2026/10/08/introducing-xp/)
    "correction for claim_minecraft_425m: claimant should be Microsoft/Xbox (Xbox CEO Asha Sharma's post of 26 Sep 2026; Xbox Wire 'Introducing XP', 8 Oct 2026), not GamesRadar+, which only reported it. [twitter](https://twitter.com/asha_shar/status/2103898609393803471) [xbox](https://news.xbox.com/en-us/2026/10/08/introducing-xp/) Primary pages not opened by me (see NOT OPENED).",
    "add evidence src_g3b_e3_cdpr_q1_2026 to claim_witcher3_65m: for, 0.9, headline bullets, 'The Witcher 3: Wild Hunt has reached the 65 million cumulative sales threshold'; company-reported, basis not stated; body quote has typo 'more than 65 copies'.", [cdprojekt](https://www.cdprojekt.com/en/wp-content/uploads-en/2026/05/press-release-q1-2026-earnings.pdf)
    "correction for witcher_3_units_2026: CD Projekt already reported 65M in its Q1 2026 results press release (file path dated 2026/05), so the milestone predates 02 Sep 2026; suggest dating to May 2026 (exact day not on the opened PDF) and adding src_g3b_e3_cdpr_q1_2026.",
    "add evidence src_g3b_e3_nintendo_ir_wii to claim_nintendo_bundles_basis: for, 0.9, table footnote, 'Software units include the quantity bundled with hardware'.", [nintendo](https://www.nintendo.co.jp/ir/en/sale/software/wii.html)
    "correction for wii_sports_units_2016: none needed; Nintendo's Wii top-selling page still shows 82.79 million as of 30 Sep 2016. Higher figures (82.90M) appear only in unopened secondary pages (Statista, Wikipedia).", [statista](https://www.statista.com/statistics/248204/top-selling-nintendo-wii-titles-worldwide/) [wikiwand](https://www.wikiwand.com/en/List_of_best-selling_Nintendo_video_games) [nintendo](https://www.nintendo.co.jp/ir/en/sale/software/wii.html)
    "add evidence src_g3b_e3_t2_gtavi_8k to claim_gta_v_235m: for, 0.9, 'About Rockstar Games' paragraph, GTA V 'has sold-in nearly 235 million units'; company-reported sell-in.", [sec](https://www.sec.gov/Archives/edgar/data/946581/000162828026075217/exhibit9918k.htm)
    "add evidence src_g3b_e3_t2_gtavi_8k to claim_gta_sell_in_basis: for, 0.85, 'About Rockstar Games' paragraph, uses the term 'sold-in' for GTA V and the Red Dead Redemption series (nearly 118 million).", [sec](https://www.sec.gov/Archives/edgar/data/946581/000162828026075217/exhibit9918k.htm)
    "add evidence src_g3b_e3_t2_10k_fy2026 to claim_gta_v_235m: for, 0.5, Item 1 Business, earlier sold-in total of over 225 million as of the FY2026 10-K (May 2026).", [sec](https://www.sec.gov/Archives/edgar/data/946581/000162828026037434/ttwo-20260331.htm)
    "add evidence src_g3b_e3_t2_gtavi_8k to claim_gta_vi_launch: for, 0.95, headline and footnote, $3.79bn day-one retail sales based on company estimates through end of 19 Nov worldwide.", [sec](https://www.sec.gov/Archives/edgar/data/946581/000162828026075217/exhibit9918k.htm)
    "possible duplicate: g3b_e3_t2_fy2026_unit_totals overlaps rdr2_sell_in_2019 and gta_v_sell_in_2026 only in subject; different dates and totals, so kept separate.",
    "RDR2 conflict: the FY2026 10-K (opened) says more than 80M sold-in. tbreak (Mufaddal Fakhruddin, 10 Nov 2026; not opened) says RDR2 'has passed 89 million units sold, according to Take-Two's fiscal Q2 2027 results', as of 30 Sep 2026, after 85M (May) and 87M (Aug). The opened Q2 FY2027 release text has no per-title units; the slide deck and 10-Q were not opened.",
    "NOT OPENED: https://www.krafton.com/en/news/press/pubg-battlegrounds-is-now-free-to-play-on-all-platforms/ (bot-blocked; Krafton press release of 12 Jan 2022; snippet: PUBG free-to-play 12 Jan 2022, 'sold more than 75 million copies across PC and consoles').",
    "NOT OPENED: https://www.gamespot.com/articles/pubg-is-going-free-in-january-but-you-need-to-pay-to-get-all-features/1100-6498855/ (bot-blocked).",
    "NOT OPENED: https://www.guinnessworldrecords.com/world-records/best-selling-video-game (body did not render; snippet: 350,000,000 units, April 2025, citing Mojang's Minecraft Annual 2026; 300M passed 15 Oct 2023).", [guinnessworldrecords](https://www.guinnessworldrecords.com/world-records/best-selling-video-game)
    "NOT OPENED: https://news.xbox.com/en-us/2026/10/08/introducing-xp/ (snippet: 'Under her tenure, Minecraft grew from an already-record setting 350 million units sold to over 425 million'; byline reported as Matthew Ball or Joe Skrebels) and Asha Sharma's X post of 26 Sep 2026 (found only via helper research).",
    "NOT OPENED: https://www.minecraft.net/en-us/article/minecraft-live-2023--the-recap- (page loaded, but only navigation rendered; snippet states 300M copies sold).", [minecraft](https://www.minecraft.net/en-us/article/minecraft-live-2023--the-recap-)
    "NOT OPENED: Reuters and Deadline originals on Sensor Tower's later estimates (GameSpot, 4:19 p.m. PST 19 Nov 2026: 24.58M copies and about $2.36bn, split 18.44M PS5 / $1.77bn and 6.15M Xbox Series X|S / $588M; Deadline: 24.59M; Forbes-reported 47.8M by 22 Nov 2026); Sensor Tower's own GTA VI sales tracker page.",
    "NOT OPENED: https://www.nintendo.com/en-gb/News/2017/January/Nintendo-Switch-launches-on-3rd-March--1173122.html and https://techcrunch.com/2017/01/12/the-nintendo-switch-will-cost-300-and-release-worldwide-on-march-3 (only headers rendered; snippets say Breath of the Wild launches with Switch on 3 Mar 2017).", [nintendo](https://www.nintendo.com/en-gb/News/2017/January/Nintendo-Switch-launches-on-3rd-March--1173122.html) [TechCrunch](https://techcrunch.com/2017/01/12/the-nintendo-switch-will-cost-300-and-release-worldwide-on-march-3)
    "Take-Two Q3 FY2027 results (first quarter that includes GTA VI) are not due until Feb 2027; not attempted.",
    "FUNDERS: none applicable; all sources are company filings or commercial journalism.",
    "add g3b_e3_gtavi_sensortower_estimate to group industry_moments",
    "add g3b_e3_gtav_first_day_2013 to group industry_moments",
    "add g3b_e3_minecraft_300m_2023 to group industry_moments",
    "add g3b_e3_t2_fy2026_unit_totals to group industry_moments",
    "add g3b_e3_bg3_ps5_release to group landmark_releases",
    "3b STATUS: done = GTA VI Sensor Tower claim and Take-Two basis claim; sell-in/sell-through claims (Take-Two 2013, Net Bookings definition, Piscatella); Minecraft 300M event and 425M evidence; Take-Two FY2026 10-K totals; Witcher 3 Q1 2026; Wii Sports check; BG3 PS5. Remaining = Breath of the Wild event (3 Mar 2017; opened pages did not render body); Minecraft 350M event (primary is print annual); PUBG 75M event (Krafton blocked); Super Mario Bros. 40M; Pokemon Red/Green/Blue lifetime; Animal Crossing NH same-day worldwide release; Cyberpunk 2077 total (not in Q1 2026 release); BG3 Larian sales/player figures; all item-5 landmark releases (Tetris GB 1989 through Among Us 2018/2020)."
  ]
}
```