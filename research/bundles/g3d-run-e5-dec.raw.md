# Infinity Timeline delta: gaming-history-3d-vr-ar-headsets, Run E part 5

**TL;DR**
- This delta adds five new events from pages I opened and read: the US pre-order launch of the consumer Gear VR (10 Nov 2015), Google ending Daydream View sales (15 Oct 2019), the second-generation Ray-Ban Meta glasses going on sale (17 Oct 2023), the M5 Vision Pro becoming available (22 Oct 2025), and Snap's SPECS glasses starting to ship (3 Dec 2026).
- It adds three claims, each with a real claimant: EFF on the Facebook-login requirement for Oculus, Snap on how SPECS protects privacy, and Common Sense Media on kids and VR. It also adds new evidence from Meta's Q3 2026 release (21 Oct 2026). There Meta says it "now expect[s] Reality Labs losses to decline compared to 2025 to a range of $18-19 billion" and to "narrow next year to around $15 billion". Both are company-reported guidance.
- Most leads ended up in openQuestions rather than as events. Many pages showed only navigation or metadata, including Oculus Go, Quest Pro, HoloLens 2, the FTC's Within release and the Cardboard and Half-Life: Alyx confirmations. Two sets of figures came only from helper agents, so they are listed as NOT OPENED. The first is IDC's estimate, in republished releases, that AR/VR headset shipments "grew 10% in 2024". The second is the USENIX Security 2023 result from Nair et al.: 94.33% identification from 100 seconds of motion among 55,541 users.

Notes: I opened all eight listed sources myself. Wikidata is null throughout because I opened no Wikidata items. Figures from Meta, Samsung, Apple and Snap are company-reported.

```json
{
  "bundle": "gaming-history-3d-vr-ar-headsets",
  "researchedAt": "2026-12-07",
  "scope": "delta Run E part 5: adds Gear VR consumer pre-order launch (2015), Daydream View discontinuation (2019), Ray-Ban Meta second generation (2023), Apple Vision Pro with M5 (2025) and Snap SPECS shipping (2026); three new claims (EFF, Snap, Common Sense Media); Meta Q3 2026 Reality Labs outlook as evidence. Unopened leads are listed in openQuestions.",
  "sources": [
    {
      "id": "src_g3d_e5_samsung_gearvr_preorder_2015",
      "title": "New $99 Samsung Gear VR Powered by Oculus Available for Pre-Order Today",
      "type": "primary_document",
      "authors": ["Abraham Pai"],
      "publisher": "Samsung Global Newsroom",
      "publishedAt": 2015,
      "url": "https://news.samsung.com/global/new-99-samsung-gear-vr-powered-by-oculus-available-for-pre-order-today",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Opened. Body says the consumer Gear VR is available for US pre-order from 10 Nov 2015 at $99.99 MSRP, shipping as early as November 20, and is 19 percent lighter than the Innovator Edition. [samsung](https://news.samsung.com/global/new-99-samsung-gear-vr-powered-by-oculus-available-for-pre-order-today) Company-reported." [samsung](https://news.samsung.com/global/new-99-samsung-gear-vr-powered-by-oculus-available-for-pre-order-today)
    },
    {
      "id": "src_g3d_e5_roadtovr_daydream_end_2019",
      "title": "Google Discontinues Daydream View Headset, the Final Nail in the Coffin for its Android VR Ambitions",
      "type": "journalism",
      "authors": ["Ben Lang"],
      "publisher": "Road to VR",
      "publishedAt": 2019,
      "url": "https://www.roadtovr.com/google-puts-final-nail-daydream-coffin-discontinues-view-headset/",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Opened. Article dated 15 Oct 2019 reports Google confirmed it will stop selling Daydream View and that Pixel 4 will not support it, quoting Google's statement to Variety on weak adoption." [roadtovr](https://www.roadtovr.com/google-puts-final-nail-daydream-coffin-discontinues-view-headset/) [roadtovr](https://www.roadtovr.com/google-puts-final-nail-daydream-coffin-discontinues-view-headset/)
    },
    {
      "id": "src_g3d_e5_meta_rayban_meta_2023",
      "title": "Introducing the New Ray-Ban | Meta Smart Glasses",
      "type": "primary_document",
      "authors": [],
      "publisher": "Meta Newsroom",
      "publishedAt": 2023,
      "url": "https://about.fb.com/news/2023/09/new-ray-ban-meta-smart-glasses/",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Opened. Body dated 27 Sep 2023 says the next-generation Ray-Ban Meta glasses start at $299 USD and will be available online and in retail stores starting October 17; lists 12 MP camera, livestreaming and Meta AI. Company-reported." [fb](https://about.fb.com/news/2023/09/new-ray-ban-meta-smart-glasses/)
    },
    {
      "id": "src_g3d_e5_apple_vision_pro_m5_2025",
      "title": "Apple Vision Pro upgraded with the powerful M5 chip and comfortable Dual Knit Band",
      "type": "primary_document",
      "authors": [],
      "publisher": "Apple Newsroom",
      "publishedAt": 2025,
      "url": "https://www.apple.com/newsroom/2025/10/apple-vision-pro-upgraded-with-the-m5-chip-and-dual-knit-band/",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Opened. Press release dated 15 Oct 2025 says Vision Pro with M5 is available to pre-order and will be available beginning Wednesday, October 22; renders 10 percent more pixels, up to 120Hz, up to two and a half hours of general use. Company-reported." [apple](https://www.apple.com/newsroom/2025/10/apple-vision-pro-upgraded-with-the-m5-chip-and-dual-knit-band/)
    },
    {
      "id": "src_g3d_e5_snap_specs_shipping_2026",
      "title": "SPECS AR Glasses Begin Shipping: A New Kind of Computing Has Arrived",
      "type": "primary_document",
      "authors": [],
      "publisher": "Snap Inc. Newsroom",
      "publishedAt": 2026,
      "url": "https://newsroom.snap.com/specs-start-shipping-today",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Opened. Post dated 3 Dec 2026 says SPECS began shipping to online pre-order customers, priced $2,195 (US), GBP 1,995 (UK), EUR 2,295 (France), new orders expected early 2027; includes a Privacy by Design section. [ppc](https://ppc.land/snaps-2-195-ar-glasses-reach-their-first-buyers-after-a-decade/) Company-reported." [snap](https://newsroom.snap.com/specs-start-shipping-today)
    },
    {
      "id": "src_g3d_e5_meta_q3_2026_results",
      "title": "Meta Reports Third Quarter 2026 Results",
      "type": "primary_document",
      "authors": [],
      "publisher": "Meta Platforms Investor Relations",
      "publishedAt": 2026,
      "url": "https://investor.atmeta.com/investor-news/press-release-details/2026/Meta-Reports-Third-Quarter-2026-Results/default.aspx",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Opened. Release dated 21 Oct 2026 shows Q3 revenue $64,601M and a $9.89B legal charge; CFO outlook expects 2026 Reality Labs losses of $18-19 billion and around $15 billion in 2027. Segment table not in rendered portion. Company-reported." [atmeta](https://investor.atmeta.com/investor-news/press-release-details/2026/Meta-Reports-Third-Quarter-2026-Results/default.aspx)
    },
    {
      "id": "src_g3d_e5_eff_privacy_dies_vr_2020",
      "title": "If Privacy Dies in VR, It Dies in Real Life",
      "type": "op_ed",
      "authors": ["Rory Mir", "Katitza Rodriguez"],
      "publisher": "Electronic Frontier Foundation",
      "publishedAt": 2020,
      "url": "https://www.eff.org/deeplinks/2020/08/if-privacy-dies-vr-it-dies-real-life",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Opened. Deeplinks post dated 25 Aug 2020 criticises Oculus requiring a Facebook account, arguing it removes meaningful consent and anonymity under Facebook's real-name policy. Only the first sections rendered." [eff](https://www.eff.org/deeplinks/2020/08/if-privacy-dies-vr-it-dies-real-life)
    },
    {
      "id": "src_g3d_e5_commonsense_vr101_2018",
      "title": "Common Sense Report Highlights Potential Impact of Virtual Reality on Children's Development",
      "type": "primary_document",
      "authors": [],
      "publisher": "Common Sense Media",
      "publishedAt": 2018,
      "url": "https://www.commonsensemedia.org/press-releases/common-sense-report-highlights-potential-impact-of-virtual-reality-on-childrens-development",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Opened. Press release dated 4 Apr 2018 on the Virtual Reality 101 report: 60 percent of parents at least somewhat concerned about negative health effects; 62 percent expect educational benefits; survey of 3,613 parents via SurveyMonkey." [commonsensemedia](https://www.commonsensemedia.org/press-releases/common-sense-report-highlights-potential-impact-of-virtual-reality-on-childrens-development)
    }
  ],
  "events": [
    {
      "id": "g3d_e5_gear_vr_consumer_preorder_2015",
      "title": "Samsung opens US pre-orders for the consumer Gear VR",
      "summary": "Samsung opened US pre-orders for the consumer Gear VR powered by Oculus at $99.99 MSRP, with shipping as early as 20 November 2015. Samsung said it is 19 percent lighter than the Innovator Edition and works with the Galaxy Note 5, S6 edge+, S6 and S6 edge.", [samsung](https://news.samsung.com/global/new-99-samsung-gear-vr-powered-by-oculus-available-for-pre-order-today) [samsung](https://news.samsung.com/global/new-99-samsung-gear-vr-powered-by-oculus-available-for-pre-order-today)
      "field": "technology",
      "kind": "release",
      "date": {"earliest": "2015-11-10", "latest": "2015-11-10", "precision": "day"},
      "end": null,
      "dateNote": "Pre-order date per Samsung's 10 Nov 2015 release; the same release gives shipping as early as November 20 and T-Mobile availability from November 27.", [samsung](https://news.samsung.com/global/new-99-samsung-gear-vr-powered-by-oculus-available-for-pre-order-today) [samsung](https://news.samsung.com/global/new-99-samsung-gear-vr-powered-by-oculus-available-for-pre-order-today)
      "place": "United States",
      "wikidata": null,
      "sources": ["src_g3d_e5_samsung_gearvr_preorder_2015"],
      "tags": ["gear-vr", "samsung", "oculus", "mobile-vr", "company-reported"]
    },
    {
      "id": "g3d_e5_daydream_view_discontinued_2019",
      "title": "Google stops selling Daydream View; Pixel 4 drops Daydream support",
      "summary": "Google confirmed it would stop selling the Daydream View headset and that the Pixel 4 would not support Daydream, while the app and store stayed available for existing users. Google said there had not been the broad consumer or developer adoption it had hoped.", [roadtovr](https://www.roadtovr.com/google-puts-final-nail-daydream-coffin-discontinues-view-headset/) [roadtovr](https://www.roadtovr.com/google-puts-final-nail-daydream-coffin-discontinues-view-headset/)
      "field": "technology",
      "kind": "other",
      "date": {"earliest": "2019-10-15", "latest": "2019-10-15", "precision": "day"},
      "end": null,
      "dateNote": "Date of Road to VR's report, which says Google confirmed the decision that day in a statement to Variety.", [roadtovr](https://www.roadtovr.com/google-puts-final-nail-daydream-coffin-discontinues-view-headset/) [roadtovr](https://www.roadtovr.com/google-puts-final-nail-daydream-coffin-discontinues-view-headset/)
      "place": null,
      "wikidata": null,
      "sources": ["src_g3d_e5_roadtovr_daydream_end_2019"],
      "tags": ["google", "daydream", "mobile-vr", "discontinuation"]
    },
    {
      "id": "g3d_e5_rayban_meta_gen2_release_2023",
      "title": "Second-generation Ray-Ban Meta smart glasses go on sale",
      "summary": "Meta and EssilorLuxottica announced the next-generation Ray-Ban Meta smart glasses at Meta Connect, starting at $299 USD, with online and retail availability from 17 October 2023. The glasses add a 12 MP ultra-wide camera, livestreaming to Facebook or Instagram, and the Meta AI assistant.", [fb](https://about.fb.com/news/2023/09/new-ray-ban-meta-smart-glasses/)
      "field": "technology",
      "kind": "release",
      "date": {"earliest": "2023-10-17", "latest": "2023-10-17", "precision": "day"},
      "end": null,
      "dateNote": "Availability date announced in Meta's 27 Sep 2023 newsroom post; the opened page does not separately confirm the on-sale day after the fact.", [Wikipedia](https://en.wikipedia.org/wiki/Meta_smart_glasses)
      "place": null,
      "wikidata": null,
      "sources": ["src_g3d_e5_meta_rayban_meta_2023"],
      "tags": ["meta", "ray-ban", "essilorluxottica", "smart-glasses", "company-reported"]
    },
    {
      "id": "g3d_e5_apple_vision_pro_m5_2025",
      "title": "Apple Vision Pro with M5 chip becomes available",
      "summary": "Apple introduced Vision Pro with the M5 chip and Dual Knit Band on 15 October 2025, with availability beginning 22 October. Apple said it renders 10 percent more pixels, can run up to 120Hz and lasts up to two and a half hours of general use.", [apple](https://www.apple.com/newsroom/2025/10/apple-vision-pro-upgraded-with-the-m5-chip-and-dual-knit-band/)
      "field": "technology",
      "kind": "release",
      "date": {"earliest": "2025-10-22", "latest": "2025-10-22", "precision": "day"},
      "end": null,
      "dateNote": "Availability date from Apple's 15 Oct 2025 press release; pre-orders opened on the announcement day.", [apple](https://www.apple.com/newsroom/2025/10/apple-vision-pro-upgraded-with-the-m5-chip-and-dual-knit-band/)
      "place": null,
      "wikidata": null,
      "sources": ["src_g3d_e5_apple_vision_pro_m5_2025"],
      "tags": ["apple", "vision-pro", "m5", "mixed-reality", "company-reported"]
    },
    {
      "id": "g3d_e5_snap_specs_shipping_2026",
      "title": "Snap begins shipping SPECS consumer AR glasses",
      "summary": "Snap began shipping SPECS AR glasses to online pre-order customers, priced at $2,195 in the US, with new online orders expected to ship in early 2027. [ppc](https://ppc.land/snaps-2-195-ar-glasses-reach-their-first-buyers-after-a-decade/) Snap says the standalone glasses have a 51-degree field of view, dual Snapdragon processors and no external puck or tether.", [snap](https://newsroom.snap.com/specs-start-shipping-today) [TechCrunch](https://techcrunch.com/2026/06/16/snap-finally-debuts-its-long-awaited-ar-glasses-specs-and-oof-they-arent-cheap/) [rbkavin](https://rbkavin.studio/insights/snap-specs-launch-2026.html)
      "field": "technology",
      "kind": "release",
      "date": {"earliest": "2026-12-03", "latest": "2026-12-03", "precision": "day"},
      "end": null,
      "dateNote": "Shipping start per Snap's 3 Dec 2026 newsroom post; 52 mm size ships first, and limited same-day units are sold at a Westfield Century City pop-up in Los Angeles.", [snap](https://newsroom.snap.com/specs-start-shipping-today)
      "place": "United States",
      "wikidata": null,
      "sources": ["src_g3d_e5_snap_specs_shipping_2026"],
      "tags": ["snap", "specs", "ar-glasses", "company-reported"]
    }
  ],
  "links": [
    {
      "from": "apple_vision_pro_launch",
      "to": "g3d_e5_apple_vision_pro_m5_2025",
      "type": "led_to",
      "note": "Apple presents the M5 model as an upgraded Vision Pro; its Dual Knit Band is compatible with the previous-generation Apple Vision Pro.", [apple](https://www.apple.com/newsroom/2025/10/apple-vision-pro-upgraded-with-the-m5-chip-and-dual-knit-band/)
      "sources": ["src_g3d_e5_apple_vision_pro_m5_2025"]
    }
  ],
  "groups": [],
  "topics": [],
  "claims": [
    {
      "id": "g3d_e5_claim_eff_facebook_login_consent",
      "topicId": "vr_headset_privacy",
      "parentClaimId": null,
      "stance": null,
      "text": "Requiring a Facebook account to use Oculus headsets strips users of meaningful consent and of anonymity on their own device.", [eff](https://www.eff.org/deeplinks/2020/08/if-privacy-dies-vr-it-dies-real-life)
      "claimant": {
        "name": "Electronic Frontier Foundation",
        "kind": "organization",
        "wikidata": null,
        "description": "US digital civil liberties nonprofit; post by Rory Mir and Katitza Rodriguez",
        "source": "src_g3d_e5_eff_privacy_dies_vr_2020"
      },
      "madeAt": 2020,
      "steelman": "Once a headset only works with a Facebook account, users must accept Facebook's terms and real-name policy or risk bricking hardware they already bought, so consent is not freely given and vulnerable users lose anonymity.", [eff](https://www.eff.org/deeplinks/2020/08/if-privacy-dies-vr-it-dies-real-life)
      "falsifiableBy": "Evidence that Oculus users kept a practical, fully functional way to use their headsets without a Facebook account or real-name identity after the login change.",
      "evidence": [
        {
          "sourceId": "src_g3d_e5_eff_privacy_dies_vr_2020",
          "direction": "for",
          "relevance": 0.9,
          "locator": "section 'A Step Backwards: Requiring Facebook Login for Oculus'",
          "note": "EFF: 'users can no longer freely give meaningful consent and lose the freedom to be anonymous on their own device'." [eff](https://www.eff.org/deeplinks/2020/08/if-privacy-dies-vr-it-dies-real-life)
        }
      ]
    },
    {
      "id": "g3d_e5_claim_snap_specs_privacy_design",
      "topicId": "vr_headset_privacy",
      "parentClaimId": "claim_glasses_recording_consent_gap",
      "stance": "refines",
      "text": "Snap says its SPECS AR glasses limit bystander privacy risk by design: no facial recognition, no continuous recording, and an external LED when capturing.", [snap](https://newsroom.snap.com/specs-start-shipping-today)
      "claimant": {
        "name": "Snap Inc.",
        "kind": "organization",
        "wikidata": null,
        "description": "Maker of Snapchat and SPECS AR glasses",
        "source": "src_g3d_e5_snap_specs_shipping_2026"
      },
      "madeAt": 2026,
      "steelman": "If glasses never identify faces, never record continuously and always light a prominent LED in the centre of the frame while capturing, bystanders get a visible signal and the device does not build silent records of them.",
      "falsifiableBy": "Independent testing showing SPECS can capture without the LED lighting, performs face identification, or retains continuous audio or video.",
      "evidence": [
        {
          "sourceId": "src_g3d_e5_snap_specs_shipping_2026",
          "direction": "for",
          "relevance": 0.6,
          "locator": "section 'Privacy by Design'",
          "note": "Company statement: 'SPECS AR glasses do not use facial recognition to identify people, and do not continuously record or save audio, video, or photos.' Self-description, not independent verification." [snap](https://newsroom.snap.com/specs-start-shipping-today)
        }
      ]
    },
    {
      "id": "g3d_e5_claim_commonsense_vr_moderation",
      "topicId": "vr_age_limits",
      "parentClaimId": null,
      "stance": null,
      "text": "Children's VR use should be moderated and supervised, and more research is needed, because VR can provoke responses similar to real experiences.", [commonsensemedia](https://www.commonsensemedia.org/press-releases/common-sense-report-highlights-potential-impact-of-virtual-reality-on-childrens-development)
      "claimant": {
        "name": "Common Sense Media",
        "kind": "organization",
        "wikidata": null,
        "description": "US children's media nonprofit; report co-authored with Stanford's Virtual Human Interaction Lab", [commonsensemedia](https://www.commonsensemedia.org/research/virtual-reality-101-what-you-need-to-know-about-kids-and-vr)
        "source": "src_g3d_e5_commonsense_vr101_2018"
      },
      "madeAt": 2018,
      "steelman": "Because VR can provoke responses like actual experiences and young children may struggle to separate virtual from real characters, limits and adult supervision are a prudent default while the evidence base is thin.", [commonsensemedia](https://www.commonsensemedia.org/press-releases/common-sense-report-highlights-potential-impact-of-virtual-reality-on-childrens-development)
      "falsifiableBy": "Longitudinal studies showing unsupervised child VR use produces no greater cognitive, social or physical harm than comparable screen media.",
      "evidence": [
        {
          "sourceId": "src_g3d_e5_commonsense_vr101_2018",
          "direction": "for",
          "relevance": 0.8,
          "locator": "opening paragraphs and key findings",
          "note": "Release: 'leading experts are advocating for moderation, supervision, and additional research as VR becomes increasingly prevalent'; 60 percent of parents at least somewhat concerned about health effects." [commonsensemedia](https://www.commonsensemedia.org/press-releases/common-sense-report-highlights-potential-impact-of-virtual-reality-on-childrens-development)
        }
      ]
    }
  ],
  "openQuestions": [
    "add g3d_e5_gear_vr_consumer_preorder_2015 to group vr_headsets",
    "add g3d_e5_daydream_view_discontinued_2019 to group vr_headsets",
    "add g3d_e5_rayban_meta_gen2_release_2023 to group ar_mixed_reality_headsets",
    "add g3d_e5_apple_vision_pro_m5_2025 to group ar_mixed_reality_headsets",
    "add g3d_e5_snap_specs_shipping_2026 to group ar_mixed_reality_headsets",
    "add evidence src_g3d_e5_meta_q3_2026_results to claim_meta_rl_losses_narrow_ai_shift: for, 0.9, CFO Outlook Commentary, Meta expects losses to narrow next year to around $15 billion as it reallocates investment primarily to AI (company-reported guidance)", [atmeta](https://investor.atmeta.com/investor-news/press-release-details/2026/Meta-Reports-Third-Quarter-2026-Results/default.aspx)
    "add evidence src_g3d_e5_meta_q3_2026_results to claim_meta_long_term_bet: for, 0.4, CFO Outlook Commentary, Meta still guides 2026 Reality Labs losses of $18-19 billion, showing continued but shrinking spending (company-reported)", [atmeta](https://investor.atmeta.com/investor-news/press-release-details/2026/Meta-Reports-Third-Quarter-2026-Results/default.aspx)
    "possible duplicate: src_g3d_e5_meta_q3_2026_results may already be cited by reality_labs_q3_2026_outlook; no new Q3 2026 event added for that reason",
    "NOT OPENED: https://www.sec.gov/Archives/edgar/data/0001326801/000162828026066773/meta-20260930.htm Q3 2026 10-Q; search snippet says RL revenue fell $27 million or 6 percent on lower Quest sales; RL Q3 revenue $443M and operating loss $4,129M seen only in snippets", [q4cdn](https://s21.q4cdn.com/399680738/files/content_files/Meta-09-30-2026-Exhibit-99-1_FINAL.pdf) [sec](https://www.sec.gov/Archives/edgar/data/0001326801/000162828026066773/meta-20260930.htm)
    "NOT OPENED: https://about.fb.com/news/2018/05/oculus-go/ only navigation rendered; Oculus Go 1 May 2018 availability unconfirmed",
    "NOT OPENED: https://www.meta.com/blog/introducing-the-oculus-go-launch-lineup-more-than-1000-titles-available-now/ only header rendered",
    "NOT OPENED: https://www.meta.com/blog/meta-quest-pro-price-release-date-specs/ metadata only; Quest Pro 25 Oct 2022 unconfirmed",
    "NOT OPENED: https://about.fb.com/news/2022/10/meta-quest-pro-social-vr-connect-2022/ only navigation rendered",
    "NOT OPENED: https://blogs.microsoft.com/blog/2019/02/24/microsoft-at-mwc-barcelona-introducing-microsoft-hololens-2/ only navigation rendered; HoloLens 2 24 Feb 2019 unconfirmed", [Wikipedia](https://en.wikipedia.org/wiki/HoloLens_2)
    "NOT OPENED: https://www.engadget.com/2015-11-20-samsung-gear-vr-new.html only navigation rendered",
    "NOT OPENED: https://blog.google/products-and-platforms/products/google-ar-vr/daydream-view-coming-stores-november-10th/ only navigation rendered; Daydream View 10 Nov 2016 launch unconfirmed",
    "NOT OPENED: https://www.ftc.gov/news-events/news/press-releases/2022/07/ftc-seeks-block-virtual-reality-giant-metas-acquisition-popular-app-creator-within only navigation rendered; FTC v. Meta/Within (27 Jul 2022, a competition case) not added", [ftc](https://www.ftc.gov/news-events/news/press-releases/2022/07/ftc-seeks-block-virtual-reality-giant-metas-acquisition-popular-app-creator-within) [ftc](https://www.ftc.gov/news-events/news/press-releases/2022/07/ftc-seeks-block-virtual-reality-giant-metas-acquisition-popular-app-creator-within)
    "NOT OPENED: https://9to5google.com/2014/06/25/google-io-attendees-will-receive-cardboard-and-a-pair-of-smartwatches/ only navigation rendered; no day-precision correction sent for google_cardboard_io_2014", [9to5google](https://9to5google.com/2014/06/25/google-io-attendees-will-receive-cardboard-and-a-pair-of-smartwatches/)
    "NOT OPENED: https://steamcommunity.com/games/546560/announcements/detail/1818831582752497163 only navigation rendered; half_life_alyx_release_2020 left unchanged", [steamcommunity](https://steamcommunity.com/games/546560/announcements/detail/1818831582752497163)
    "NOT OPENED: https://my.idc.com/getdoc.jsp?containerId=prUS53278025 helper-only; per republished IDC releases (EMSNow, Electronics Weekly): 'Global shipments for AR/VR headsets grew 10% in 2024 according to new data from the International Data Corporation (IDC)' (IDC estimate, no unit total); same release reportedly gives Meta 74.6 percent and Apple 5.2 percent share and forecasts a 12 percent decline in 2025",
    "NOT OPENED: https://my.idc.com/getdoc.jsp?containerId=prUS54033425 helper-only; reportedly IDC forecast of 14.5 million XR units in 2025 (+41.6 percent), an IDC estimate", [idc](https://my.idc.com/getdoc.jsp?containerId=prUS54033425)
    "NOT OPENED: https://www.idc.com/resource-center/blog/press-release-type/tracker-press-release/page/2/ helper-only; reportedly IDC estimate that XR shipments grew 44.4 percent in 2025, scope includes smart glasses", [eetasia](https://www.eetasia.com/smart-glasses-propel-growth-of-xr-market-in-2025/) [idc](https://www.idc.com/resource-center/blog/press-release-type/tracker-press-release/page/2/)
    "NOT OPENED: https://www.usenix.org/conference/usenixsecurity23/presentation/nair-identification helper-only; Nair, Guo, Mattern, Wang, O'Brien, Rosenberg and Song, USENIX Security 2023, pp. 895-910: 'a user can be uniquely identified amongst the entire pool of 50,000+ with 94.33% accuracy from 100 seconds of motion' (73.20 percent from 10 seconds; N=55,541); candidate evidence for claim_motion_data_is_biometric once opened",
    "FUNDERS: the EFF post and Common Sense Media press release that were opened do not state their funders",
    "3d STATUS: still to do: HoloLens announcement 2015 and Development Edition 2016; HoloLens 2 shipping Nov 2019; Daydream View launch Nov 2016; Windows Mixed Reality headsets Oct 2017; Oculus Go; Meta Quest Pro; Samsung or XREAL Android XR glasses in 2026; Snap Specs June 2026 unveiling; Meta Ray-Ban Display 30 Sep 2025 retail event; Beat Saber Early Access; Job Simulator; Superhot VR; VRChat Early Access; Gorilla Tag player figures; Cardboard day correction; Half-Life: Alyx date check; Meta Q3 2026 segment figures from 10-Q; IDC FY2024 and FY2025 releases; FTC v. Meta/Within; Meta Quest privacy policy wording; Apple Vision Pro Privacy Overview on eye input; USENIX Nair et al."
  ]
}
```