Infinity Timeline: Run D 4c leftovers (delta for social-media-internet-4c-early-social-web)

This delta adds four of the five new events (WeChat, Discord, Mastodon, the Musical.ly–TikTok merger). Pinterest has no event because the S-1 could not be opened. It also corrects Usenet and LinkedIn, adds an AOL IPO event and posts the first claim on the_well_launch_date. Items that could not be checked against an opened page are in openQuestions.

TL;DR
- New events with sources I opened: wechat_launch_2011 (21 Jan 2011; TechNode and Tencent-hosted Weixin Baike, which I translated), discord_launch_2015 (13 May 2015, company-reported), mastodon_launch_2016 (Mastodon's own 2018 blog dates the Hacker News announcement to 6 Oct 2016, but an enrichment pass reports the HN item shows Oct 5, 2016, so it is a range; in development since March 2016) and musically_merges_into_tiktok_2018 (1–2 Aug 2018; TikTok newsroom and Fast Company). Pinterest is held back because neither EDGAR copy of the S-1 would open.
- Corrections: usenet_created moves to January 1980 at month precision (Bellovin 2025: designed fall 1979, announced at the Usenix meeting in Boulder). linkedin_launch moves to 5 May 2003, company-reported from about.linkedin.com. The new event aol_ipo_1992 is dated 19 Mar 1992 from Britannica; an enrichment pass reports a 1999 E-Commerce Times article with the same date, but I did not open it, so it is an openQuestion. Britannica also says AOL was renamed in 1989, against the 1991 date on file.
- Not resolved: The WELL's Feb vs 1 Apr 1985 start. I could only open The WELL's own 2005 press release (1 April 1985, sent as a claim). Hafner's Wired article, the Byte Nov 1978 scan, the Twitter 10 Feb 2016 post and Reddit pages could not be opened, so they are openQuestions.

Caveats: the Wikidata ids are null because wikidata.org could not be fetched. The two Mastodon sources come from the project itself and count as one. Britannica's AOL page contradicts itself on the IPO year. Following your rules, the enrichment-pass findings (HN timestamp, E-Commerce Times) were not opened by me, so they appear only in dateNotes and openQuestions, not as sources.

```json
{
  "bundle": "social-media-internet-4c-early-social-web",
  "researchedAt": "2026-12-02",
  "scope": "delta: Run D 4c leftovers - new events for WeChat/Weixin, Discord, Mastodon and the Musical.ly-TikTok merger; corrected usenet_created and linkedin_launch; new aol_ipo_1992; first claim on the_well_launch_date; Pinterest, CBBS, Reddit, Twitter opt-in and AOL rename left as openQuestions",
  "sources": [
    {
      "id": "src_technode_2013_weixin",
      "title": "Tencent Weixin Reaches 300 Million Users, Releasing A New Version",
      "type": "journalism",
      "authors": ["Tracey Xiang"],
      "publisher": "TechNode",
      "publishedAt": 2013,
      "url": "https://technode.com/2013/01/16/tencent-weixin-reaches-300-million-users/",
      "isbn": null,
      "doi": null,
      "funders": null,
      "notes": "Opened 2026-12-02; full article text read (dated Jan 16, 2013). States Weixin was 'Launched on January 21st, 2011' and that an English version (WeChat) became available in October 2011. The 300 million registered-user figure is attributed to the Weixin team, so it is company-reported." [technode](https://technode.com/2013/01/16/tencent-weixin-reaches-300-million-users/) [technode](https://technode.com/2013/01/16/tencent-weixin-reaches-300-million-users/)
    },
    {
      "id": "src_weixin_baike_wechat",
      "title": "Weixin (WeChat) entry, Weixin Baike encyclopedia",
      "type": "reference_work",
      "authors": [],
      "publisher": "Tencent (Weixin Baike, collaborative encyclopedia hosted at baike.weixin.qq.com)",
      "publishedAt": null,
      "url": "https://baike.weixin.qq.com/v18046480.htm?baike_inner=qiyechanpin",
      "isbn": null,
      "doi": null,
      "funders": null,
      "notes": "Opened 2026-12-02; Chinese text translated by the researcher. Summary: Tencent launched WeChat on 21 Jan 2011, built by the Tencent Guangzhou R&D centre team led by Zhang Xiaolong. History section, 2011: on 21 Jan Tencent released a Weixin 1.0 test (beta) version for iPhone users. History section, 2012: users passed 100 million in March 2012, and in April the 4.0 English version was renamed 'Wechat'. The site calls itself a collaborative encyclopedia, so this is a Tencent-hosted reference page, not an official corporate statement. The fetched copy was cut off in the 2012 section." [qq](https://baike.weixin.qq.com/v18046480.htm?baike_inner=qiyechanpin) [qq](https://baike.weixin.qq.com/v18046480.htm?baike_inner=qiyechanpin)
    },
    {
      "id": "src_discord_blog_2016_birthday",
      "title": "Discord's First Birthday Recap",
      "type": "primary_document",
      "authors": [],
      "publisher": "Discord (Discord Blog on Medium)",
      "publishedAt": 2016,
      "url": "https://medium.com/discord-engineering/discords-first-birthday-recap-ac1e9c056864",
      "isbn": null,
      "doi": null,
      "funders": null,
      "notes": "Opened 2026-12-02. Company-reported: 'Discord launched on May 13th of last year!' The fetched copy shows no date line. The 2016 publication year is inferred from the text, which says '366 days old (LEAP YEAR HYPE)' and refers to celebrating the birthday 'Last Friday'." [medium](https://medium.com/discord-engineering/discords-first-birthday-recap-ac1e9c056864)
    },
    {
      "id": "src_joinmastodon_about",
      "title": "About - Mastodon (We develop Mastodon: Our story)",
      "type": "primary_document",
      "authors": [],
      "publisher": "Mastodon (joinmastodon.org)",
      "publishedAt": null,
      "url": "https://joinmastodon.org/about",
      "isbn": null,
      "doi": null,
      "funders": null,
      "notes": "Opened 2026-12-02. The canonical fetch was cut off before 'Our story', so the full text was read from a query-string variant of the same page. Project-reported: Mastodon started in 2016 as an open-source project by Eugen Rochko; 'The first public launch occurred in October 2016.'" [joinmastodon](https://joinmastodon.org/about?942421@=1)
    },
    {
      "id": "src_mastodon_blog_2018_anniversary",
      "title": "Mastodon's 2 Year Anniversary: A retrospective",
      "type": "primary_document",
      "authors": ["Eugen Rochko"],
      "publisher": "Mastodon Blog",
      "publishedAt": 2018,
      "url": "https://blog.joinmastodon.org/2018/10/mastodons-2-year-anniversary/",
      "isbn": null,
      "doi": null,
      "funders": null,
      "notes": "Opened 2026-12-02 via a tracking-parameter variant of this URL; dated Oct 14, 2018. Project-reported: first announced to the public on Hacker News on October 6, 2016. Development started in March 2016. mastodon.social, then the only server, had 45 registered users. [joinmastodon](https://blog.joinmastodon.org/2018/10/mastodons-2-year-anniversary/?from=hackcv&hmsr=hackcv.com) The fetched copy was cut off in the feature timeline at March 2017. Same organisation as src_joinmastodon_about, so not independent of it."
    },
    {
      "id": "src_tiktok_newsroom_2018_merge",
      "title": "musical.ly and TikTok unite to debut new worldwide short-form video platform upgraded app, titled TikTok, now available globally",
      "type": "primary_document",
      "authors": [],
      "publisher": "TikTok Newsroom",
      "publishedAt": 2018,
      "url": "https://newsroom.tiktok.com/en-us/musical-ly-and",
      "isbn": null,
      "doi": null,
      "funders": null,
      "notes": "Opened 2026-12-02. Posted August 02, 2018 with the dateline 'Los Angeles, Aug. 1, 2018'. [tiktok](https://newsroom.tiktok.com/en-us/musical-ly-and) Company-reported: the apps unite under the TikTok name, and creators' accounts, content and fan base move automatically. Alex Zhu says musical.ly recently reached 100 million monthly active users (company-reported). The fetched copy was cut off mid-quote." [tiktok](https://newsroom.tiktok.com/en-us/musical-ly-and)
    },
    {
      "id": "src_fastcompany_2018_musically",
      "title": "Musical.ly and TikTok are merging into a short-video powerhouse",
      "type": "journalism",
      "authors": ["Emily Price"],
      "publisher": "Fast Company",
      "publishedAt": 2018,
      "url": "https://www.fastcompany.com/90212600/musical-ly-and-tiktok-are-merging-into-a-short-video-powerhouse",
      "isbn": null,
      "doi": null,
      "funders": null,
      "notes": "Opened 2026-12-02; full text read. Published 2018-08-02 (page metadata). Reports that 'As of Wednesday evening' (1 Aug 2018) both apps are available only under the TikTok name. Bytedance bought Musical.ly 'late last year for $1 billion'. [Fast Company](https://www.fastcompany.com/90212600/musical-ly-and-tiktok-are-merging-into-a-short-video-powerhouse) TikTok, also known as Douyin, launched in September 2016. Largely relays ByteDance's announcement." [Fast Company](https://www.fastcompany.com/90212600/musical-ly-and-tiktok-are-merging-into-a-short-video-powerhouse)
    },
    {
      "id": "src_bellovin_2025_netnews",
      "title": "Netnews: The Origin Story",
      "type": "peer_reviewed",
      "authors": ["Steven M. Bellovin"],
      "publisher": "IEEE Annals of the History of Computing 47(1):7-21",
      "publishedAt": 2025,
      "url": "https://www.cs.columbia.edu/~smb/papers/netnews-hist.pdf",
      "isbn": null,
      "doi": "10.1109/MAHC.2024.3420896",
      "funders": null,
      "notes": "Opened 2026-12-02: author's preprint PDF (marked 'to appear'); page numbers below are preprint pages. This is a participant's memoir: Bellovin was one of the original designers and the first implementor. p.2 sec.2 dates the original design to fall 1979; p.5 sec.7 places the public announcement at a Usenix meeting in Boulder, Colorado, in January 1980. The fetched copy was cut off in the reference list." [columbia](https://www.cs.columbia.edu/~smb/papers/netnews-hist.pdf)
    },
    {
      "id": "src_linkedin_about",
      "title": "About LinkedIn",
      "type": "primary_document",
      "authors": [],
      "publisher": "LinkedIn",
      "publishedAt": null,
      "url": "https://about.linkedin.com/",
      "isbn": null,
      "doi": null,
      "funders": null,
      "notes": "Opened 2026-12-02 (page copyright 2026). Company-reported: LinkedIn began in Reid Hoffman's living room in 2002 and 'was officially launched on May 5, 2003.'" [linkedin](https://about.linkedin.com/)
    },
    {
      "id": "src_britannica_aol",
      "title": "AOL",
      "type": "reference_work",
      "authors": ["The Editors of Encyclopaedia Britannica", "David Schepp"],
      "publisher": "Encyclopaedia Britannica (Britannica Money)",
      "publishedAt": 2026,
      "url": "https://www.britannica.com/money/AOL",
      "isbn": null,
      "doi": null,
      "funders": null,
      "notes": "Opened 2026-12-02 (updated Sep. 17, 2026); full text read. Says Quantum Computer Services began in 1985 and 'Four years later it changed its name to America Online'. Its milestone list also has '1989: Renamed America Online' and '1992: Shares begin trading on Nasdaq'. States the IPO was completed on March 19, 1992, but a later section says 'AOL went public in 1991', so the page is internally inconsistent." [britannica](https://www.britannica.com/money/AOL)
    },
    {
      "id": "src_well_pr_2005",
      "title": "THE WELL AT 20: A REUNION OF ONLINE PIONEERS CONVENES",
      "type": "primary_document",
      "authors": [],
      "publisher": "The WELL (then a division of Salon Media Group)",
      "publishedAt": 2005,
      "url": "https://www.well.com/about-2/pr/well-20-reunion-online-pioneers-convenes/",
      "isbn": null,
      "doi": null,
      "funders": null,
      "notes": "Opened 2026-12-02. Press release dated March 31, 2005. Organisation-reported: The WELL 'celebrates 20 years online on April 1' and was 'founded April 1, 1985' by Stewart Brand and Larry Brilliant. The fetched copy was cut off after the founding paragraph." [well](https://www.well.com/about-2/pr/well-20-reunion-online-pioneers-convenes/)
    }
  ],
  "events": [
    {
      "id": "usenet_created",
      "title": "Usenet (Netnews) announced to the public",
      "summary": "Netnews, the software behind Usenet, was designed in fall 1979 by Duke graduate students Tom Truscott and Jim Ellis, with UNC graduate student Steven Bellovin writing the first implementation. It ran over UUCP on dial-up modems, with Duke as the central polling node. It was announced to the public at a Usenix meeting in Boulder, Colorado, in January 1980.", [columbia](https://www.cs.columbia.edu/~smb/papers/netnews-hist.pdf)
      "field": "technology",
      "kind": "first",
      "date": {"earliest": "1980-01-01", "latest": "1980-01-31", "precision": "month"},
      "end": null,
      "dateNote": "Bellovin (src_bellovin_2025_netnews), one of the co-creators, dates the design to fall 1979 and the public announcement to a Usenix meeting in Boulder, Colorado, in January 1980; he gives no day. [columbia](https://www.cs.columbia.edu/~smb/papers/netnews-hist.pdf) This fits the year-level 1980 date already on file from src_hauben_netizens_usenet, which was not re-opened in this run.",
      "place": "Durham and Chapel Hill, North Carolina, United States (announced at Boulder, Colorado)",
      "wikidata": null,
      "sources": ["src_hauben_netizens_usenet", "src_bellovin_2025_netnews"],
      "tags": ["usenet", "netnews", "uucp", "pre-web", "online-community"]
    },
    {
      "id": "linkedin_launch",
      "title": "LinkedIn launches",
      "summary": "LinkedIn, which began in co-founder Reid Hoffman's living room in 2002, officially launched on 5 May 2003 (company-reported).", [linkedin](https://about.linkedin.com/)
      "field": "technology",
      "kind": "release",
      "date": {"earliest": "2003-05-05", "latest": "2003-05-05", "precision": "day"},
      "end": null,
      "dateNote": "The day comes from LinkedIn's own About page (src_linkedin_about) and is company-reported. src_linkedin_s1_2011 is kept from the previous run and was not re-opened.",
      "place": null,
      "wikidata": null,
      "sources": ["src_linkedin_s1_2011", "src_linkedin_about"],
      "tags": ["linkedin", "professional-network", "launch", "company-reported"]
    },
    {
      "id": "aol_ipo_1992",
      "title": "America Online goes public",
      "summary": "America Online completed its initial public offering on 19 March 1992, and its shares began trading on Nasdaq, according to Encyclopaedia Britannica.", [britannica](https://www.britannica.com/money/AOL)
      "field": "economics",
      "kind": "milestone",
      "date": {"earliest": "1992-03-19", "latest": "1992-03-19", "precision": "day"},
      "end": null,
      "dateNote": "Only one opened source (src_britannica_aol, tertiary). Two of its three statements agree on 1992: the dated sentence (March 19, 1992) and the milestone list (1992, Nasdaq). Its 'Corporate transitions' section says 'AOL went public in 1991'. An enrichment helper reports, but I did not open, a 1999 E-Commerce Times article giving the same IPO date at $11.50 a share; see openQuestions.",
      "place": "Vienna, Virginia, United States",
      "wikidata": null,
      "sources": ["src_britannica_aol"],
      "tags": ["aol", "ipo", "nasdaq", "online-services"]
    },
    {
      "id": "wechat_launch_2011",
      "title": "Tencent launches Weixin (WeChat)",
      "summary": "On 21 January 2011 Tencent released Weixin 1.0, a test version for iPhone users. It offered QQ-contact import, instant messaging and photo sharing, according to the Tencent-hosted Weixin Baike entry (translated by the researcher). [qq](https://baike.weixin.qq.com/v18046480.htm?baike_inner=qiyechanpin) TechNode (2013) also gives 21 January 2011. [technode](https://technode.com/2013/01/16/tencent-weixin-reaches-300-million-users/) [technode](https://technode.com/2013/01/16/tencent-weixin-reaches-300-million-users/) [Wikipedia](https://en.wikipedia.org/wiki/WeChat) [eggsist](https://www.eggsist.com/en/insights/10-years-wechat-history/) The sources disagree on the English-language rollout: TechNode says an English version called WeChat arrived in October 2011, while Weixin Baike says the 4.0 English version was renamed WeChat in April 2012.", [technode](https://technode.com/2013/01/16/tencent-weixin-reaches-300-million-users/) [qq](https://baike.weixin.qq.com/v18046480.htm?baike_inner=qiyechanpin) [technode](https://technode.com/2013/01/16/tencent-weixin-reaches-300-million-users/)
      "field": "technology",
      "kind": "release",
      "date": {"earliest": "2011-01-21", "latest": "2011-01-21", "precision": "day"},
      "end": null,
      "dateNote": "The two sources agree on the day: TechNode (src_technode_2013_weixin) and Weixin Baike (src_weixin_baike_wechat, Tencent-hosted, translated by the researcher). Baike describes the 21 Jan 2011 release as a 1.0 test (beta) build for iPhone. [technode](https://technode.com/2013/01/16/tencent-weixin-reaches-300-million-users/) [qq](https://baike.weixin.qq.com/v18046480.htm?baike_inner=qiyechanpin) They differ on when the WeChat English name arrived (Oct 2011 vs Apr 2012); that difference does not affect this event.",
      "place": "Guangzhou, China",
      "wikidata": null,
      "sources": ["src_technode_2013_weixin", "src_weixin_baike_wechat"],
      "tags": ["wechat", "weixin", "tencent", "messaging", "china", "mobile"]
    },
    {
      "id": "discord_launch_2015",
      "title": "Discord launches",
      "summary": "Discord, a voice and text chat app aimed at people playing games, launched on 13 May 2015 (company-reported in Discord's first-birthday blog post).", [medium](https://medium.com/discord-engineering/discords-first-birthday-recap-ac1e9c056864)
      "field": "technology",
      "kind": "release",
      "date": {"earliest": "2015-05-13", "latest": "2015-05-13", "precision": "day"},
      "end": null,
      "dateNote": "Only source is Discord's own post (src_discord_blog_2016_birthday): 'Discord launched on May 13th of last year'. The post's 2016 date is inferred from its leap-year '366 days old' remark. [medium](https://medium.com/discord-engineering/discords-first-birthday-recap-ac1e9c056864) Company-reported, with no independent confirmation opened.",
      "place": null,
      "wikidata": null,
      "sources": ["src_discord_blog_2016_birthday"],
      "tags": ["discord", "chat", "gaming", "launch", "company-reported"]
    },
    {
      "id": "mastodon_launch_2016",
      "title": "Mastodon publicly launched",
      "summary": "Eugen Rochko started Mastodon, open-source decentralized microblogging software, in 2016 and had been developing it since March 2016. Rochko's 2018 blog retrospective says it was first announced to the public on Hacker News on 6 October 2016, when mastodon.social, then the only server, had 45 registered users. The project's About page dates the first public launch to October 2016.", [joinmastodon](https://joinmastodon.org/about?942421@=1)
      "field": "technology",
      "kind": "release",
      "date": {"earliest": "2016-10-05", "latest": "2016-10-06", "precision": "day"},
      "end": null,
      "dateNote": "Development began in March 2016 and the public launch came in October 2016. The 6 Oct 2016 date comes from Rochko's 2018 blog retrospective (src_mastodon_blog_2018_anniversary), and the month from joinmastodon.org/about (src_joinmastodon_about); both are project-reported by the same organisation, so they count as one source. An enrichment helper reports, but I did not open, that the HN Show HN item 12646083 shows 'Oct 5, 2016'. The range covers both dates until that is verified.",
      "place": null,
      "wikidata": null,
      "sources": ["src_joinmastodon_about", "src_mastodon_blog_2018_anniversary"],
      "tags": ["mastodon", "fediverse", "decentralized", "microblogging", "open-source"]
    },
    {
      "id": "musically_merges_into_tiktok_2018",
      "title": "Musical.ly merged into TikTok",
      "summary": "ByteDance combined Musical.ly with TikTok under the TikTok name. TikTok's announcement, datelined Los Angeles 1 August 2018 and posted 2 August, said creators' accounts, content and fans would move automatically to the new app. [tiktok](https://newsroom.tiktok.com/en-us/musical-ly-and) [tiktok](https://newsroom.tiktok.com/en-us/musical-ly-and) Fast Company reported on 2 August 2018 that from Wednesday evening (1 August) both apps were available only as TikTok.", [Fast Company](https://www.fastcompany.com/90212600/musical-ly-and-tiktok-are-merging-into-a-short-video-powerhouse) [Fast Company](https://www.fastcompany.com/90212600/musical-ly-and-tiktok-are-merging-into-a-short-video-powerhouse)
      "field": "technology",
      "kind": "milestone",
      "date": {"earliest": "2018-08-01", "latest": "2018-08-02", "precision": "day"},
      "end": null,
      "dateNote": "Company-reported announcement (src_tiktok_newsroom_2018_merge): dateline 1 Aug 2018, newsroom post dated 2 Aug 2018. [tiktok](https://newsroom.tiktok.com/en-us/musical-ly-and) Fast Company (src_fastcompany_2018_musically, published 2 Aug 2018) dates the switch to Wednesday evening, which was 1 Aug 2018 US time. [Fast Company](https://www.fastcompany.com/90212600/musical-ly-and-tiktok-are-merging-into-a-short-video-powerhouse) The range covers US-evening versus next-day publication.",
      "place": "Los Angeles, California, United States",
      "wikidata": null,
      "sources": ["src_tiktok_newsroom_2018_merge", "src_fastcompany_2018_musically"],
      "tags": ["tiktok", "musical.ly", "bytedance", "short-video", "merger"]
    }
  ],
  "links": [],
  "groups": [],
  "topics": [],
  "claims": [
    {
      "id": "claim_well_founded_1985_04_01",
      "topicId": "the_well_launch_date",
      "parentClaimId": null,
      "stance": null,
      "text": "The WELL was founded on 1 April 1985 by Stewart Brand and Larry Brilliant.", [well](https://www.well.com/about-2/pr/well-20-reunion-online-pioneers-convenes/) [Wikipedia](https://en.wikipedia.org/wiki/The_WELL) [grokipedia](https://grokipedia.com/page/The_WELL)
      "claimant": {
        "name": "The WELL (then a division of Salon Media Group)",
        "kind": "company",
        "wikidata": null,
        "description": "The online community itself, in its 20th-anniversary press release",
        "source": "src_well_pr_2005"
      },
      "madeAt": "2005-03-31",
      "steelman": "An organisation's anniversary date normally comes from its own records, and marking '20 years online on April 1' implies the service went live to users that day.",
      "falsifiableBy": "Contemporaneous 1985 evidence, such as the MicroTimes July 1985 article, Hafner's 1997 Wired reporting or Turner 2005, showing that public operation began earlier, for example in February 1985.",
      "evidence": [
        {
          "sourceId": "src_well_pr_2005",
          "direction": "supports",
          "relevance": 0.8,
          "locator": "press release dated March 31, 2005, paragraphs 1 and 4",
          "note": "Organisation-reported; says it 'celebrates 20 years online on April 1' and was 'founded April 1, 1985'." [well](https://www.well.com/about-2/pr/well-20-reunion-online-pioneers-convenes/)
        }
      ]
    }
  ],
  "openQuestions": [
    "add wechat_launch_2011 to group social_platform_launches",
    "add discord_launch_2015 to group social_platform_launches",
    "add mastodon_launch_2016 to group social_platform_launches",
    "add musically_merges_into_tiktok_2018 to group social_platform_launches",
    "add aol_ipo_1992 to group pre_web_online_communities",
    "pinterest_launch_2010 NOT created: no Pinterest source could be opened. sec.gov returned a client error for d651829ds1.htm, and the EDGAR company browse page is blocked to robots. A helper reported (not verified by me) a partial fetch of https://www.sec.gov/Archives/edgar/data/1506293/000119312519083544/d674330ds1.htm (S-1 filed 2019-03-22). Its Summary says Pinterest was incorporated in Delaware in October 2008 as Cold Brew Labs Inc. and renamed Pinterest, Inc. in April 2012. [sec](https://www.sec.gov/Archives/edgar/data/1506293/000119312519083544/d674330ds1.htm) The helper found no launch-date sentence in the first ~31 pages; Business starts at p.85 and was not read. Leads seen only in snippets: Ben Silbermann quoted as saying 'In March 2010, we launched Pinterest' (Startup Archive posts on X), [x](https://x.com/StartupArchive_/status/1769046026239746294?lang=ar) a founders' letter line 'We launched Pinterest in 2010' (secondary Substack), and per the enrichment helper an Acquired podcast line 'January 2010, they launch'. Next run: open the S-1 Business section or the 424B4 prospectus in parts.",
    "the_well_online: add source src_well_pr_2005 and change date to 1985-04-01 (precision day) only after independent confirmation; for now the date is organisation-reported only. Hafner's 'The Epic Saga of The WELL' (Wired, May 1997) could not be opened: the URL was not permitted and site-limited search did not return it. A helper reported that only Wikipedia (Feb 1985), Grokipedia (founded Feb 1985, public 1 Apr 1985) and an SFGate book review (April Fool's Day 1984, probably an error) mention dates; none is usable. [Wikipedia](https://en.wikipedia.org/wiki/The_WELL) [grokipedia](https://grokipedia.com/page/The_WELL) [SF Gate](https://www.sfgate.com/books/article/dipping-into-a-well-of-stories-2917166.php) Lead: Laurie and Steve Foster, 'A New Dimension In Teleconferencing: THE WELL', MicroTimes, July 1985. [well](https://www.well.com/articles/) The substack transcription I opened was cut off; the search snippet says 'up and running since April, 1985'. [Substack](https://computeradsfromthepast.substack.com/p/microtimes-interviewed-stewart-brand) Open the archive.org scan microtimesvolume00bamp_11 and add a claim if it confirms.",
    "aol_ipo_1992: add source E-Commerce Times (1999) once opened. The enrichment helper reports it says 'America Online went public on March 19, 1992' with an IPO price of $11.50 a share; I did not open it. Snippet-only lead: ALTA/Inman News (21 Mar 2002) says the stock opened at $15.125 on 20 March 1992. Also check AOL's early SEC filings.",
    "aol_renamed_1991: add source src_britannica_aol as a conflicting source. It dates the rename to 1989 ('Four years later' after 1985; milestone '1989: Renamed America Online'). [britannica](https://www.britannica.com/money/AOL) The October 1991 rename was seen only in snippets (an iol.co.za 2000 timeline, an AOL-history fan page, an encyclopedia.com company history). [iol](https://iol.co.za/technology/2000-01-11-high-points-in-the-history-of-aol/) [encyclopedia](https://www.encyclopedia.com/science-and-technology/computers-and-electrical-engineering/computers-and-computing/america-online-inc) [bfxmedia](https://aol.bfxmedia.com/) Check against AOL's early 10-K filings on sec.gov or NYT 1991 coverage before changing the date.",
    "cbbs_first_bbs: unchanged. The Byte Nov 1978 scan (archive.org byte-magazine-1978-11-rescan) could not be opened in this run. Secondary citations give pp. 150-157, and the Computer History Museum catalog 102762491 gives p.150; these page numbers are unverified.", [computerhistory](https://www.computerhistory.org/collections/catalog/102762491) [wikiwand](https://www.wikiwand.com/en/CBBS)
    "twitter_ranked_timeline_2016: please add the Twitter blog post 'Never miss important Tweets from people you follow' as a source once it has been opened. blog.twitter.com and blog.x.com both blocked the fetch (bot detection). Snippets only: dated Wednesday 10 Feb 2016, written by Twitter engineer Mike Jahr (per Inverse), opt-in via 'Show me the best Tweets first', with the feature to be turned on for users 'in coming weeks'. Try a Wayback capture.",
    "reddit_founded: not re-checked in this run (search budget ran out before a redditinc.com or Reddit blog page could be opened); 23 Jun 2005 remains unverified here.",
    "mastodon_launch_2016: verify the HN item https://news.ycombinator.com/item?id=12646083. The enrichment helper reports '364 points by gargron on Oct 5, 2016' for 'Show HN: A new decentralized microblogging platform'; if confirmed, add it as an independent source and narrow the date to 2016-10-05. Snippet-only: Rochko's 2026 mastodon.social post also says Oct 5 and gives the first git commit as March 16, 2016; Wikidata Q27986619 lists inception 16 March 2016. [wikidata](https://www.wikidata.org/wiki/Q27986619) Consider a topic for the start date (Mar 2016 commit vs Oct 2016 launch).",
    "Wikidata Q-ids left null for all new events: wikidata.org could not be fetched in this run ('cache-only' error). Candidate seen in a snippet only: Mastodon Q27986619.", [wikidata](https://www.wikidata.org/wiki/Q27986619)
    "musically_merges_into_tiktok_2018: TechCrunch (2018-08-02) and Billboard were not opened; add them as independent sources if available.",
    "wechat_launch_2011: Tencent's 2011 annual report was not opened. TechNode credits 'Weixin team' for its user figures, so an official Tencent IR statement of 21 Jan 2011 would strengthen the date." [technode](https://technode.com/2013/01/16/tencent-weixin-reaches-300-million-users/)
  ]
}
```