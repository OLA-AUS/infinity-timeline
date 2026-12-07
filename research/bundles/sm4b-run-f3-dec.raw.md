# Run F part 3 delta: social-media-internet-4b-regulation

eSafety's own three-month evaluation shows that the under-16 rule has so far cut account holding on age-restricted platforms only modestly. In its July 2026 report "Early days, early insights", the eSafety Commissioner says ownership fell from 52.4% to 42.1% of 10-15-year-olds, while 81.5% (down from 85.9%) still use those platforms, mainly because platforms have not age-checked them. On the mental-health side, the newer evidence I opened points to small benefits from week-plus social media reductions in adults, not to a clean null and not to trials on children.

**TL;DR**
- **Under-16 rule, three months in:** eSafety's July 2026 report says ownership fell from 52.4% to 42.1% (p. 12), while 81.5% still use age-restricted platforms (85.9% before, per eSafety's 31 July 2026 media release). Of those who kept accounts, 50.2% had never been asked to confirm their age (p. 12), and parents unaware of their child's use rose from 23.3% to 33.3% (p. 12). This supports claim_esafety_early_days_implementation_gap. Only the enrichment pass read these figures in the PDF; my own fetch was blocked. The PDF page locators stay listed as NOT OPENED, and the landing page I opened gives rounded figures only.
- **Mental-health evidence:** Thrul et al. (2025) reran Ferguson's data and got a null pooled effect (d = 0.086). But interventions under a week were followed by worse outcomes (d = -0.175) and those of a week or longer by better ones (d = 0.156). Lemahieu et al. (2025) found no abstinence effect on affect or life satisfaction. [nih](https://pmc.ncbi.nlm.nih.gov/articles/PMC11880199) Thimm-Kaiser and Keyes say Burnell et al. show small real benefits, which cuts against Ferguson's claim that Burnell replicated his null. None of these trials involved children.
- **Collective trap and penalty Act:** In the July 2024 NBER revision of Bursztyn et al., users wanted $55 (TikTok) and $47 (Instagram) to quit alone, but would pay $24 and $6 to have everyone quit. Haidt and Rausch's World Happiness Report chapter quotes an older $59 figure. [worldhappiness](https://www.worldhappiness.report/ed/2026/social-media-is-harming-adolescents-at-a-scale-large-enough-to-cause-changes-at-the-population-level/) The penalty Act, the Bills Digest and the APH bill page were bot-blocked, so the passage and assent dates are listed as unverified leads.

Notes: Only pages whose body I read are listed as sources. Anything opened only by the helper, the enrichment pass, or blocked is in openQuestions as NOT OPENED. That includes the page-level figures the helper took from a school-hosted copy of the eSafety PDF.

```json
{
  "bundle": "social-media-internet-4b-regulation",
  "researchedAt": "2026-12-07",
  "scope": "delta Run F part 3: adds evidence on eSafety's three-month evaluation (landing page and recap), three 2025 papers on social media reduction experiments (Thrul et al., Lemahieu et al., Thimm-Kaiser and Keyes), the NBER revision of Bursztyn et al., the Haidt and Rausch World Happiness Report 2026 chapter, the October 2024 open letter text and Reset's funders; penalty Act, Bills Digest, AER final version and High Court items could not be opened and are logged as leads.",
  "sources": [
    {
      "id": "src_sm4b_f3_esafety_early_days_page",
      "title": "Early days, early insights: Understanding experiences of social media age restrictions at the three-month follow-up (report page and recap transcript)",
      "type": "primary_document",
      "authors": [],
      "publisher": "eSafety Commissioner (Australia)",
      "publishedAt": 2026,
      "url": "https://www.esafety.gov.au/research/social-media-age-restrictions-evaluation/early-days-early-insights-three-months-report",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Opened. Report landing page with a recap transcript giving rounded figures. Ownership of an account on at least one age-restricted platform among children aged 10 to 15 went from around 52% to 42%; the report PDF, p. 12, read only by the enrichment pass, gives 52.4% and 42.1%. Use of at least one age-restricted platform went from almost 86% to more than 81%; eSafety's 31 July 2026 media release gives 85.9% and 81.5%. Around half of children who kept accounts said the platform had not checked their age; PDF p. 12 gives 50.2%, plus 18.2% whose age was incorrectly estimated and 37.1% who listed themselves as 16 or older. Parents unaware of their child's use went from around one in four to one in three; PDF p. 12 gives 23.3% and 33.3%. Daily use went from about 61% to about 58%. Almost two thirds of children reported no impact; PDF p. 13 gives 65.4%. Parental support was stable at around two in three; PDF p. 13 gives 68.6% at baseline and 68.1% at three months. Baseline was November to December 2025 and follow-up March to April 2026. The page says more than 4,000 children were followed; PDF pp. 15-16 give 4,121 children aged 10 to 16 at baseline, a follow-up subset of 1,021 and an analysed sample of 803 aged 10 to 15. The page names Stanford University's Social Media Lab as partner; the PDF acknowledgements call it the Lead Academic Partner that peer reviewed the report. The report was reissued for a minor editorial correction on page 15. My own fetch of the PDF was bot-blocked."
    },
    {
      "id": "src_sm4b_f3_thrul_2025",
      "title": "Social Media Reduction or Abstinence Interventions Are Providing Mental Health Benefits - Reanalysis of a Published Meta-Analysis",
      "type": "peer_reviewed",
      "authors": ["Johannes Thrul", "Janardan Devkota", "Dahlia AlJuboori", "Timothy Regan", "Saud Alomairah", "Carol Vidal"],
      "publisher": "Psychology of Popular Media (American Psychological Association); author manuscript on PubMed Central",
      "publishedAt": 2025,
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12125955/",
      "isbn": null,
      "doi": "10.1037/ppm0000574",
      "funders": ["Aramco Services Company (subsidiary of Saudi Aramco)", "National Institute on Drug Abuse T32 DA007292", "American Academy of Child and Adolescent Psychiatry K12 DA000357", "Maryland Department of Health"],
      "notes": "Opened. Full author manuscript (Psychol Pop Media 2025 Apr;14(2):207-209). Uses Ferguson's OSF data: all 27 studies d = 0.086, non-significant; after excluding 7 non-reduction studies, k = 20, d = 0.081, non-significant; 4 studies under one week d = -0.175 (p = .010); 16 studies of one week or longer d = 0.156 (p = .016); moderator p = .006; quadratic length effects in k = 19 (weeks p = .013). Concludes ideal length may be around 3 weeks. [apa](https://psycnet.apa.org/doiLanding?doi=10.1037%2Fppm0000574) [nih](https://pmc.ncbi.nlm.nih.gov/articles/PMC12125955/) Funding statement in Acknowledgments; authors declare no conflicts." [nih](https://pmc.ncbi.nlm.nih.gov/articles/PMC12125955/)
    },
    {
      "id": "src_sm4b_f3_thimm_kaiser_keyes_2025",
      "title": "Small effects, big questions: the unfinished business of social media restriction science",
      "type": "peer_reviewed",
      "authors": ["Marco Thimm-Kaiser", "Katherine Keyes"],
      "publisher": "SSM - Mental Health; author manuscript on PubMed Central",
      "publishedAt": 2025,
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12421657/",
      "isbn": null,
      "doi": "10.1016/j.ssmmh.2025.100467",
      "funders": ["Grant R01-DA048853 (Keyes); agency not named on the page"],
      "notes": "Opened. Invited commentary on Burnell et al. (2025), a meta-analysis of 32 RCTs: small but significant effects on 5 of 10 wellbeing sub-domains (depressive symptoms, anxiety symptoms, stress, self-esteem, self-rated wellbeing); no robust effects on loneliness, positive and negative affect, happiness or life satisfaction, which it says Lemahieu et al. corroborate. None of the trials focused on children or adolescents; 22 of 32 (69%) intervened for a week or two; 15 of 26 reporting baseline use had two hours a day or less. Recounts the Ferguson versus Rausch and Haidt dispute. [nih](https://pmc.ncbi.nlm.nih.gov/articles/PMC12421657) No competing interests declared." [nih](https://pmc.ncbi.nlm.nih.gov/articles/PMC12421657)
    },
    {
      "id": "src_sm4b_f3_lemahieu_2025",
      "title": "The effects of social media abstinence on affective well-being and life satisfaction: a systematic review and meta-analysis",
      "type": "meta_analysis",
      "authors": ["Laura Lemahieu", "Yannick Vander Zwalmen", "Marthe Mennes", "Ernst H. W. Koster", "Mariek M. P. Vanden Abeele", "Karolien Poels"],
      "publisher": "Scientific Reports (Nature Portfolio); PubMed Central",
      "publishedAt": 2025,
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11880199/",
      "isbn": null,
      "doi": "10.1038/s41598-025-90984-3",
      "funders": [],
      "notes": "Opened (abstract, introduction and methods). Preregistered on PROSPERO (CRD42023428990); 10 studies, N = 4674, 38 effect sizes; no significant effects of abstinence on positive affect, negative affect or life satisfaction; duration also non-significant. Only complete-abstinence interventions in adults; studies of minors excluded. [nih](https://pmc.ncbi.nlm.nih.gov/articles/PMC11880199) Funding statement not in the portion read."
    },
    {
      "id": "src_sm4b_f3_acrt_open_letter_2024",
      "title": "Open letter: Re: Proposed social media bans for children under 16-year olds",
      "type": "primary_document",
      "authors": ["Australian Child Rights Taskforce"],
      "publisher": "Reset.Tech Australia (host)",
      "publishedAt": 2024,
      "url": "https://au.reset.tech/uploads/ACRT-Open-letter-re-social-media-bans.pdf",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Opened. Eight-page letter dated October 9th 2024 to the Prime Minister and Premiers. Page 1 says a ban is too blunt an instrument to address risks effectively and lists concerns on rights, parental consent, age assurance and platform incentives; page 2 proposes systemic regulation instead. Signatories run from the Australian Child Rights Task Force through Australian academics (Faith Gordon p. 4, Dr Rys Farthing p. 5) to international experts and three international organisations on pp. 7-8. The letter gives no signatory totals." [reset](https://au.reset.tech/uploads/ACRT-Open-letter-re-social-media-bans.pdf)
    },
    {
      "id": "src_sm4b_f3_luminate_reset_2024",
      "title": "A new chapter for Reset",
      "type": "primary_document",
      "authors": ["Stephen King", "Ben Scott"],
      "publisher": "Luminate",
      "publishedAt": 2024,
      "url": "https://luminategroup.com/posts/news/a-new-chapter-for-reset",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Opened. Statement of 11 January 2024 by the CEOs of Luminate and Reset. Luminate and the Sandler Foundation incubated Reset in 2020; it expanded to Australia among other regions; its work has been supported by Luminate, the Sandler Foundation, Omidyar Network, the Skoll Foundation and the Packard Foundation; it has been independent since 1 January 2024. Reset.Tech Australia is not named separately." [luminategroup](https://luminategroup.com/posts/news/a-new-chapter-for-reset)
    },
    {
      "id": "src_sm4b_f3_bursztyn_nber_2024",
      "title": "When Product Markets Become Collective Traps: The Case of Social Media (NBER Working Paper 31771, revised July 2024)",
      "type": "preprint",
      "authors": ["Leonardo Bursztyn", "Benjamin R. Handel", "Rafael Jimenez", "Christopher Roth"],
      "publisher": "National Bureau of Economic Research",
      "publishedAt": 2024,
      "url": "https://www.nber.org/system/files/working_papers/w31771/w31771.pdf",
      "isbn": null,
      "doi": "10.3386/w31771",
      "funders": ["Deutsche Forschungsgemeinschaft (DFG), Germany's Excellence Strategy EXC 2126/1-390838866 (Roth)"],
      "notes": "Opened (title page to p. 15). The October 2023 paper, revised July 2024; it thanks the AER editors. US college students recruited via College Pulse; TikTok survey July 2023 (final sample 707, of whom 371 users), Instagram survey August-September 2023 (235 users). Pp. 2-3: individual WTA $55 (TikTok) and $47 (Instagram), with 92% and 86% positive; 60% and 46% of active users have negative product-market welfare; average WTP $24 and $6 to have everyone deactivate; WTA falls to $39 and $37 when the network is removed; product-market surplus for a Maps control stays positive. [uchicago](https://home.uchicago.edu/bursztyn/CollectiveTraps_June2024.pdf) [nber](https://www.nber.org/system/files/working_papers/w31771/w31771.pdf) [nber](https://www.nber.org/system/files/working_papers/w31771/w31771.pdf) Not the typeset AER version."
    },
    {
      "id": "src_sm4b_f3_whr_2026_ch3",
      "title": "Social media is harming adolescents at a scale large enough to cause changes at the population level (World Happiness Report 2026, Chapter 3)",
      "type": "book",
      "authors": ["Jonathan Haidt", "Zachary Rausch"],
      "publisher": "World Happiness Report (Wellbeing Research Centre, University of Oxford)",
      "publishedAt": 2026,
      "url": "https://www.worldhappiness.report/ed/2026/social-media-is-harming-adolescents-at-a-scale-large-enough-to-cause-changes-at-the-population-level/",
      "isbn": null,
      "doi": "10.18724/WHR-G490-BG86",
      "funders": [],
      "notes": "Opened (key insights through Exhibit B). Argues the answer to the product safety question is no, asks readers to use a preponderance-of-evidence standard, and says the authors are making the case for the prosecution. Exhibit A cites Bursztyn's 2023 study as $59 and $47 for TikTok and Instagram, and 58% and 57% of students preferring a world without Instagram and TikTok. [worldhappiness](https://www.worldhappiness.report/ed/2026/social-media-is-harming-adolescents-at-a-scale-large-enough-to-cause-changes-at-the-population-level/) No funding statement in the portion read."
    }
  ],
  "events": [
    {
      "id": "sm4b_f3_thrul_reanalysis_2025",
      "title": "Thrul et al. reanalysis finds intervention length matters in Ferguson's social media experiment data",
      "summary": "Johns Hopkins researchers reanalysed Ferguson's 2024 meta-analysis data and found the pooled effect stayed non-significant, but interventions shorter than one week had worse outcomes (d = -0.175) and those of one week or longer had better outcomes (d = 0.156). They suggest an ideal length of around three weeks.", [apa](https://psycnet.apa.org/doiLanding?doi=10.1037%2Fppm0000574) [nih](https://pmc.ncbi.nlm.nih.gov/articles/PMC12125955/)
      "field": "science",
      "kind": "other",
      "date": {"earliest": "2025-04-01", "latest": "2025-04-30", "precision": "month"},
      "end": null,
      "dateNote": "PMC records publication in final edited form in Psychol Pop Media 2025 Apr;14(2):207-209.", [nih](https://pmc.ncbi.nlm.nih.gov/articles/PMC12125955/) [nih](https://pmc.ncbi.nlm.nih.gov/articles/PMC12125955/)
      "place": null,
      "wikidata": null,
      "sources": ["src_sm4b_f3_thrul_2025"],
      "tags": ["meta-analysis", "social media reduction", "mental health", "Ferguson debate"]
    },
    {
      "id": "sm4b_f3_lemahieu_meta_2025",
      "title": "Lemahieu et al. meta-analysis finds no effect of social media abstinence on affect or life satisfaction",
      "summary": "A preregistered meta-analysis of 10 abstinence studies (N = 4674) found no significant effects on positive affect, negative affect or life satisfaction, and no effect of abstinence duration. It covered adults only.", [nih](https://pmc.ncbi.nlm.nih.gov/articles/PMC11880199)
      "field": "science",
      "kind": "other",
      "date": {"earliest": "2025-03-04", "latest": "2025-03-04", "precision": "day"},
      "end": null,
      "dateNote": "PMC header gives Sci Rep. 2025 Mar 4;15:7581; received 14 Oct 2024, accepted 17 Feb 2025.", [nih](https://pmc.ncbi.nlm.nih.gov/articles/PMC11880199)
      "place": null,
      "wikidata": null,
      "sources": ["src_sm4b_f3_lemahieu_2025"],
      "tags": ["meta-analysis", "social media abstinence", "wellbeing"]
    },
    {
      "id": "sm4b_f3_thimm_keyes_commentary_2025",
      "title": "Thimm-Kaiser and Keyes commentary judges Burnell et al. restriction meta-analysis convincing but effects small",
      "summary": "A Columbia commentary in SSM - Mental Health said Burnell et al.'s meta-analysis of 32 RCTs gives convincing evidence that restricting social media improves some wellbeing domains to a small degree. It noted that none of the trials focused on children or adolescents.", [nih](https://pmc.ncbi.nlm.nih.gov/articles/PMC12421657)
      "field": "science",
      "kind": "other",
      "date": {"earliest": "2025-06-06", "latest": "2025-06-06", "precision": "day"},
      "end": null,
      "dateNote": "PMC lists the commentary as published before final editing in SSM Ment Health on 2025 Jun 6.", [nih](https://pmc.ncbi.nlm.nih.gov/articles/PMC12421657)
      "place": null,
      "wikidata": null,
      "sources": ["src_sm4b_f3_thimm_kaiser_keyes_2025"],
      "tags": ["commentary", "social media restriction", "RCT", "adolescents"]
    }
  ],
  "links": [],
  "groups": [],
  "topics": [],
  "claims": [
    {
      "id": "sm4b_f3_claim_thrul_duration_matters",
      "topicId": "teen_mental_health_social_media",
      "parentClaimId": "claim_ferguson_experiments_null",
      "stance": "opposes",
      "text": "Social media reduction or abstinence interventions of one week or longer confer mental health benefits, while those under one week give worse outcomes; an ideal length may be around three weeks.", [apa](https://psycnet.apa.org/doiLanding?doi=10.1037%2Fppm0000574) [nih](https://pmc.ncbi.nlm.nih.gov/articles/PMC12125955/) [nih](https://pmc.ncbi.nlm.nih.gov/articles/PMC12125955/)
      "claimant": {"name": "Johannes Thrul and colleagues (Devkota, AlJuboori, Regan, Alomairah, Vidal)", "kind": "person", "wikidata": null, "description": "Researchers at Johns Hopkins Bloomberg School of Public Health and partner institutions; authors of a reanalysis of Ferguson's 2024 meta-analysis", "source": "src_sm4b_f3_thrul_2025"},
      "madeAt": 2025,
      "steelman": "Using Ferguson's own OSF data, the pooled null came from mixing lengths: 4 studies under one week gave d = -0.175, 16 studies of a week or longer gave d = 0.156 (p = .016), and the length moderator was significant (p = .006).", [nih](https://pmc.ncbi.nlm.nih.gov/articles/PMC12125955/)
      "falsifiableBy": "A preregistered meta-regression on a larger, independently coded set of reduction trials that finds no difference between interventions under and over one week.",
      "evidence": [
        {"sourceId": "src_sm4b_f3_thrul_2025", "direction": "for", "relevance": 1.0, "locator": "Abstract; Results, paragraph 1", "note": "Stratified d = -0.175 under one week versus d = 0.156 for one week or longer; quadratic length effect in k = 19."}, [apa](https://psycnet.apa.org/doiLanding?doi=10.1037%2Fppm0000574) [nih](https://pmc.ncbi.nlm.nih.gov/articles/PMC12125955/)
        {"sourceId": "src_sm4b_f3_lemahieu_2025", "direction": "against", "relevance": 0.6, "locator": "Abstract", "note": "In 10 abstinence studies (N = 4674), duration was not significantly related to positive affect, negative affect or life satisfaction."} [nih](https://pmc.ncbi.nlm.nih.gov/articles/PMC11880199)
      ]
    },
    {
      "id": "sm4b_f3_claim_lemahieu_abstinence_null",
      "topicId": "teen_mental_health_social_media",
      "parentClaimId": "claim_ferguson_experiments_null",
      "stance": "supports",
      "text": "Temporarily abstaining from social media had no significant effects on positive affect, negative affect or life satisfaction, so stepping away may not be the most optimal way to enhance individual well-being.", [nih](https://pmc.ncbi.nlm.nih.gov/articles/PMC11880199)
      "claimant": {"name": "Laura Lemahieu and colleagues (Vander Zwalmen, Mennes, Koster, Vanden Abeele, Poels)", "kind": "person", "wikidata": null, "description": "Communication and psychology researchers at the University of Antwerp and Ghent University", "source": "src_sm4b_f3_lemahieu_2025"},
      "madeAt": 2025,
      "steelman": "The review was preregistered, pooled 38 effect sizes from 10 studies with 4,674 participants, analysed each outcome separately rather than as a composite, and still found no effect of abstinence or of its duration.", [nih](https://pmc.ncbi.nlm.nih.gov/articles/PMC11880199)
      "falsifiableBy": "Adequately powered trials of complete abstinence showing reliable improvements in affect or life satisfaction.",
      "evidence": [
        {"sourceId": "src_sm4b_f3_lemahieu_2025", "direction": "for", "relevance": 1.0, "locator": "Abstract", "note": "No significant effects on any of the three outcomes; duration non-significant."}, [nih](https://pmc.ncbi.nlm.nih.gov/articles/PMC11880199)
        {"sourceId": "src_sm4b_f3_thimm_kaiser_keyes_2025", "direction": "for", "relevance": 0.5, "locator": "Section 'Remaining questions about the effects of social media restriction', paragraph 2", "note": "Says Burnell et al. also found no robust effects on affect and life satisfaction, corroborated by Lemahieu et al."}, [nih](https://pmc.ncbi.nlm.nih.gov/articles/PMC12421657)
        {"sourceId": "src_sm4b_f3_thrul_2025", "direction": "against", "relevance": 0.4, "locator": "Results, paragraph 1", "note": "Reduction interventions of one week or longer improved a composite mental health outcome (d = 0.156)."} [apa](https://psycnet.apa.org/doiLanding?doi=10.1037%2Fppm0000574) [nih](https://pmc.ncbi.nlm.nih.gov/articles/PMC12125955/)
      ]
    },
    {
      "id": "sm4b_f3_claim_thimm_keyes_small_effects",
      "topicId": "teen_mental_health_social_media",
      "parentClaimId": "claim_ferguson_reply_replicated",
      "stance": "opposes",
      "text": "Burnell et al. present convincing evidence that reducing or pausing social media use improves, to a relatively small degree, some domains of wellbeing for some people; the debate is far from settled.", [nih](https://pmc.ncbi.nlm.nih.gov/articles/PMC12421657)
      "claimant": {"name": "Marco Thimm-Kaiser and Katherine Keyes", "kind": "person", "wikidata": null, "description": "Epidemiologists at Columbia University Mailman School of Public Health", "source": "src_sm4b_f3_thimm_kaiser_keyes_2025"},
      "madeAt": 2025,
      "steelman": "Per the commentary, Burnell et al. pooled 32 RCTs and found effects that held across main and sensitivity analyses on five of ten sub-domains, including depressive and anxiety symptoms, with 14 of 16 depression studies using validated scales.", [nih](https://pmc.ncbi.nlm.nih.gov/articles/PMC12421657)
      "falsifiableBy": "An independent reanalysis of the 32 trials in which the five sub-domain effects lose significance.",
      "evidence": [
        {"sourceId": "src_sm4b_f3_thimm_kaiser_keyes_2025", "direction": "for", "relevance": 1.0, "locator": "Introduction; section 'An important contribution in the context of ongoing controversy'", "note": "States the conclusion and lists the five sub-domains with small significant effects."}, [nih](https://pmc.ncbi.nlm.nih.gov/articles/PMC12421657)
        {"sourceId": "src_sm4b_f3_thrul_2025", "direction": "for", "relevance": 0.5, "locator": "Results, paragraph 1", "note": "Week-plus reduction interventions show a small benefit (d = 0.156)."}, [apa](https://psycnet.apa.org/doiLanding?doi=10.1037%2Fppm0000574) [nih](https://pmc.ncbi.nlm.nih.gov/articles/PMC12125955/)
        {"sourceId": "src_sm4b_f3_lemahieu_2025", "direction": "against", "relevance": 0.4, "locator": "Abstract", "note": "Abstinence-only trials show no significant effect on affect or life satisfaction; the commentary treats this as consistent for those outcomes only."} [nih](https://pmc.ncbi.nlm.nih.gov/articles/PMC11880199)
      ]
    },
    {
      "id": "sm4b_f3_claim_thimm_keyes_no_child_trials",
      "topicId": "teen_mental_health_social_media",
      "parentClaimId": "claim_haidt_causal",
      "stance": "refines",
      "text": "None of the social media restriction trials focused specifically on children or adolescents, so it is unclear how the results generalise to the young people of most interest.", [nih](https://pmc.ncbi.nlm.nih.gov/articles/PMC12421657)
      "claimant": {"name": "Marco Thimm-Kaiser and Katherine Keyes", "kind": "person", "wikidata": null, "description": "Epidemiologists at Columbia University Mailman School of Public Health", "source": "src_sm4b_f3_thimm_kaiser_keyes_2025"},
      "madeAt": 2025,
      "steelman": "Most attention on social media harm concerns children and adolescents, yet the 32 trials recruited motivated volunteers, often with two hours or less of daily use, and 22 of 32 lasted only a week or two.", [nih](https://pmc.ncbi.nlm.nih.gov/articles/PMC12421657)
      "falsifiableBy": "Randomised restriction trials in under-16s with heavy baseline use that replicate the adult effect sizes.",
      "evidence": [
        {"sourceId": "src_sm4b_f3_thimm_kaiser_keyes_2025", "direction": "for", "relevance": 1.0, "locator": "Section 'Remaining questions about the effects of social media restriction', paragraph 1", "note": "None of the trials focused on children or adolescents; 15 of 26 reported two hours of use a day or less."}, [nih](https://pmc.ncbi.nlm.nih.gov/articles/PMC12421657)
        {"sourceId": "src_sm4b_f3_lemahieu_2025", "direction": "for", "relevance": 0.5, "locator": "Methods, 'Inclusion and exclusion criteria'", "note": "Included studies involved adults; studies of minors were excluded."} [nih](https://pmc.ncbi.nlm.nih.gov/articles/PMC11880199)
      ]
    }
  ],
  "openQuestions": [
    "add evidence src_sm4b_f3_esafety_early_days_page to claim_esafety_early_days_implementation_gap: for, 0.9, recap transcript (key takeaways and closing), eSafety says ineffective age assurance appears to be the primary reason accounts remain active and that effective platform implementation does not yet appear to be met.", [esafety](https://www.esafety.gov.au/research/social-media-age-restrictions-evaluation/early-days-early-insights-three-months-report)
    "add evidence src_sm4b_f3_esafety_early_days_page to claim_esafety_compliance_gaps: for, 0.7, recap transcript (why children kept accounts), around half of children who kept accounts said the platform had not yet checked their age (50.2% per the report PDF p. 12, read only by the enrichment pass); workarounds such as VPNs or another person's ID were reported by small proportions.",
    "add evidence src_sm4b_f3_esafety_early_days_page to claim_au_minimum_age_protects: for, 0.4, recap transcript (account ownership; parental support), ownership on at least one age-restricted platform fell from around 52% to 42% (52.4% to 42.1% per the report PDF p. 12), with significant drops on YouTube, Snapchat and TikTok; parental support stayed at around two in three (68.6% to 68.1% per PDF p. 13).",
    "add evidence src_sm4b_f3_esafety_early_days_page to claim_au_minimum_age_protects: against, 0.5, recap transcript (platform use; impacts), more than 81% still used an age-restricted platform (85.9% to 81.5% per eSafety's 31 July 2026 media release); daily use moved only from around 61% to 58%; almost two thirds of children reported no impact (65.4% per PDF p. 13); parental unawareness rose from one in four to one in three (23.3% to 33.3% per PDF p. 12).",
    "add evidence src_sm4b_f3_thrul_2025 to claim_ferguson_experiments_null: against, 0.8, Results paragraph 1, the pooled effect is non-significant (d = 0.086 for all 27; d = 0.081 for 20 reduction studies) but interventions of one week or longer give d = 0.156, p = .016.", [nih](https://pmc.ncbi.nlm.nih.gov/articles/PMC12125955/)
    "add evidence src_sm4b_f3_thrul_2025 to claim_rausch_haidt_reanalysis: for, 0.5, Introduction and Results, an independent team using Ferguson's OSF data says blending experiment types and lengths hides benefits; Thrul et al. do not cite Rausch and Haidt.",
    "add evidence src_sm4b_f3_lemahieu_2025 to claim_ferguson_experiments_null: for, 0.6, Abstract, 10 abstinence studies (N = 4674) show no significant effects on positive affect, negative affect or life satisfaction; adults only.", [nih](https://pmc.ncbi.nlm.nih.gov/articles/PMC11880199)
    "add evidence src_sm4b_f3_lemahieu_2025 to claim_ferguson_reply_replicated: for, 0.6, Abstract, no significant abstinence effects and no duration effect, consistent with Ferguson's null for these outcomes; limited to adults and to affect and life satisfaction.", [nih](https://pmc.ncbi.nlm.nih.gov/articles/PMC11880199)
    "add evidence src_sm4b_f3_thimm_kaiser_keyes_2025 to claim_ferguson_reply_replicated: against, 0.8, Introduction and section 'An important contribution in the context of ongoing controversy', the commentary says Burnell et al. (32 RCTs) give convincing evidence of small benefits on five of ten sub-domains, not a null replication.", [nih](https://pmc.ncbi.nlm.nih.gov/articles/PMC12421657)
    "add evidence src_sm4b_f3_thimm_kaiser_keyes_2025 to claim_haidt_causal: against, 0.4, section 'Remaining questions', none of the 32 restriction trials focused on children or adolescents, 22 of 32 lasted a week or two, and average effects were small.", [nih](https://pmc.ncbi.nlm.nih.gov/articles/PMC12421657)
    "add evidence src_sm4b_f3_whr_2026_ch3 to claim_haidt_causal: for, 0.9, Key insights and Introduction, Haidt and Rausch answer the product safety question no and argue harms are large enough to change population-level mental health.", [worldhappiness](https://www.worldhappiness.report/ed/2026/social-media-is-harming-adolescents-at-a-scale-large-enough-to-cause-changes-at-the-population-level/)
    "add evidence src_sm4b_f3_bursztyn_nber_2024 to claim_bursztyn_collective_trap: for, 1.0, pp. 2-3 (Introduction), WTA $55 for TikTok and $47 for Instagram; 60% and 46% of active users have negative product-market welfare; average WTP $24 and $6 to have everyone, including themselves, deactivate.", [nber](https://www.nber.org/system/files/working_papers/w31771/w31771.pdf) [nber](https://www.nber.org/system/files/working_papers/w31771/w31771.pdf)
    "add evidence src_sm4b_f3_whr_2026_ch3 to claim_bursztyn_collective_trap: for, 0.4, Exhibit A, Haidt and Rausch cite the study as $59 and $47 and say valuations fell below zero when peers also quit; the $59 does not match the $55 in the July 2024 revision.", [worldhappiness](https://www.worldhappiness.report/ed/2026/social-media-is-harming-adolescents-at-a-scale-large-enough-to-cause-changes-at-the-population-level/)
    "add evidence src_sm4b_f3_acrt_open_letter_2024 to claim_academics_blunt_instrument: for, 1.0, p. 1 (concerns) and p. 2 (alternative), the letter dated 9 October 2024 says a ban is too blunt an instrument and proposes systemic regulation; Faith Gordon is listed on p. 4 and Dr Rys Farthing on p. 5.", [reset](https://au.reset.tech/uploads/ACRT-Open-letter-re-social-media-bans.pdf)
    "correction for claim_academics_blunt_instrument: the opened letter spells the organiser Dr Rys Farthing (Associate Investigator, ARC Centre of Excellence for the Digital Child), not Rhys; James McDougall does not appear in the visible signatory list; the letter names the Australian Child Rights Task Force as first signatory and gives no totals.", [anu](https://law.anu.edu.au/news-and-events/news/social-media-ban-blunt-instrument) [reset](https://au.reset.tech/uploads/ACRT-Open-letter-re-social-media-bans.pdf)
    "correction for esafety_early_insights_evaluation_2026: add source src_sm4b_f3_esafety_early_days_page; the page calls the report the first in a series over a two-year evaluation run with Stanford University's Social Media Lab (named in the PDF acknowledgements as Lead Academic Partner that peer reviewed the report) and an Academic Advisory Group, and says it was reissued for a minor editorial correction on page 15 with no substantive change.",
    "correction for teen_mental_health_social_media: add eventIds sm4b_f3_thrul_reanalysis_2025, sm4b_f3_lemahieu_meta_2025, sm4b_f3_thimm_keyes_commentary_2025.",
    "FUNDERS: Thrul et al. 2025 (src_sm4b_f3_thrul_2025) were supported in part by Aramco Services Company (a Saudi Aramco subsidiary), NIDA T32 DA007292, AACAP K12 DA000357 and the Maryland Department of Health; no conflicts declared.", [nih](https://pmc.ncbi.nlm.nih.gov/articles/PMC12125955/)
    "FUNDERS: Thimm-Kaiser and Keyes 2025 funded by grant R01-DA048853 (Keyes); no competing interests declared.", [nih](https://pmc.ncbi.nlm.nih.gov/articles/PMC12421657)
    "FUNDERS: Bursztyn et al. NBER w31771 (July 2024): Roth acknowledges DFG funding under Germany's Excellence Strategy EXC 2126/1-390838866; no other funder named.", [githubusercontent](https://raw.githubusercontent.com/cproth/papers/master/collectivetraps_final.pdf) [nber](https://www.nber.org/system/files/working_papers/w31771/w31771.pdf)
    "FUNDERS: Reset (parent of Reset.Tech Australia, which hosts the open letter): per Luminate's 11 January 2024 statement, incubated by Luminate and the Sandler Foundation and supported by Luminate, Sandler Foundation, Omidyar Network, Skoll Foundation and Packard Foundation; independent since 1 January 2024. Reset.Tech Australia's own funder list was not found (its site rendered only a home page).", [reset](https://au.reset.tech/news/open-letter-about-social-media-bans/) [luminategroup](https://luminategroup.com/posts/news/a-new-chapter-for-reset)
    "FUNDERS: Lemahieu et al. 2025 and the Haidt and Rausch WHR 2026 chapter: no funding statement in the portions read.",
    "NOT OPENED: https://www.esafety.gov.au/sites/default/files/2026-08/Early-days-Early-Insights-SMMA-Evaluation-Understanding-experiences-of-social-media-age-restrictions-August2026.pdf (bot-blocked). Helper leads from a school-hosted copy of the July 2026 PDF, page numbers as printed: 52.4% to 42.1% on pp. 12-13 and 22-23, measured in Table 1 (n = 803) as 'Used in past 4 weeks and had own account' on any age-restricted platform; 81.5% on pp. 22-25 (Table 2; baseline 85.9% past 4 weeks, 91.7% past 12 months); 50.2% not asked to verify age on pp. 12-13 and 30-31 (Table 4, n = 357); parental unawareness 23.3% to 33.3% on p. 13 and pp. 36-37 (Table 6, n = 703 and 680), covering all social media; 10-12s 35.4% to 49.1%, girls 20.2% to 33.2%.", [mariansw](https://www.mariansw.catholic.edu.au/uploads/Newsletter/2026-Edition-5/Early-days-early-insights-SMMA-evaluation-three-months-July-2026-2.pdf) [esafety](https://www.esafety.gov.au/sites/default/files/2026-08/Early-days-Early-Insights-SMMA-Evaluation-Understanding-experiences-of-social-media-age-restrictions-August2026.pdf)
    "NOT OPENED: https://www.mariansw.catholic.edu.au/uploads/Newsletter/2026-Edition-5/Early-days-early-insights-SMMA-evaluation-three-months-July-2026-2.pdf (opened only by the helper). Leads: baseline 4,121 children aged 10 to 16 plus a parent, November-December 2025 (p. 15); three-month follow-up subset of 1,021 children and parents, March-April 2026 (p. 16); analysed sample 803 children aged 10-15 (336 aged 10-12, 467 aged 13-15; 452 boys, 336 girls, 11 trans or gender diverse); significance p < .01; effect sizes d .09 to .27.", [mariansw](https://www.mariansw.catholic.edu.au/uploads/Newsletter/2026-Edition-5/Early-days-early-insights-SMMA-evaluation-three-months-July-2026-2.pdf)
    "NOT OPENED: https://www.esafety.gov.au/sites/default/files/2026-11/SMMA_Evaluation_Understanding_experiences_of_social_media_age_restrictions_update.pdf (November 2026 reissue, seen only in search snippets); check whether page numbers moved after the page-15 correction.", [esafety](https://www.esafety.gov.au/sites/default/files/2026-11/SMMA_Evaluation_Understanding_experiences_of_social_media_age_restrictions_update.pdf?v=1795219200021)
    "NOT OPENED: https://www.aph.gov.au/Parliamentary_Business/Bills_Legislation/Bills_Search_Results/Result?bId=r7512 (bot-blocked). Search snippet shows: Senate third reading and House agreement to Senate amendments 10 Sep 2026; finally passed both Houses 10 Sep 2026; assent 11 Sep 2026, Act No. 83 of 2026.", [aph](https://www.aph.gov.au/Parliamentary_Business/Bills_Legislation/Bills_Search_Results/Result?bId=r7512)
    "NOT OPENED: https://www.aph.gov.au/Parliamentary_Business/Bills_Legislation/bd/bd2627/27bd012 (Bills Digest No. 12, 2026-27, 14 August 2026; bot-blocked). Snippet: items 1-3 raise the Division 2 Part 4A maximum from 30,000 to 60,000 penalty units; effective corporate maximum 300,000 penalty units, equal to $109.2 million at $364 per unit from 1 July 2026; item 5 raises the section 63H maximum from 500 to 1,000 units.", [aph](https://www.aph.gov.au/Parliamentary_Business/Bills_Legislation/bd/bd2627/27bd012) [apo](https://apo.org.au/node/335481)
    "correction for au_smma_penalty_doubling_2026 (unverified, sources not opened): if the event dates final passage to 11 Sep 2026, change it to 10 Sep 2026 (final passage) and note assent on 11 Sep 2026; note that the government's $99 million figure uses the older penalty-unit value while the Bills Digest gives $109.2 million at $364 per unit.", [aph](https://www.aph.gov.au/Parliamentary_Business/Bills_Legislation/Bills_Search_Results/Result?bId=r7512) [aph](https://www.aph.gov.au/Parliamentary_Business/Bills_Legislation/bd/bd2627/27bd012) [pm](https://www.pm.gov.au/media/stronger-powers-and-double-penalties-world-leading-social-media-law) [openaustralia](https://www.openaustralia.org.au/debates/?id=2026-06-30.20.1&m=754)
    "NOT OPENED: https://www.legislation.gov.au/C2021A00076/2026-09-12/2026-09-12/text/original/pdf (Online Safety Act compilation of 12/09/2026, seen in search only); C2026A00083 itself could not be fetched; the maximum-penalty section and commencement clause remain unverified.", [legislation](https://www.legislation.gov.au/C2021A00076/2026-09-12/2026-09-12/text/original/pdf)
    "NOT OPENED: https://www.aeaweb.org/articles?id=10.1257%2Faer.20231468 and https://raw.githubusercontent.com/cproth/papers/master/collectivetraps_final.pdf (the AER PDF returned binary only). Helper leads: the final AER 115(12):4105-36 keeps $55 and $47 WTA, 92% and 86%, WTP $24 and $6, and 60% and 46%; non-users would pay $65 and $39; 83% and 56% of non-users willing to pay; DFG EXC 2126/1 acknowledged on p. 4105. The October 2023 version had $59 and $47, WTP $28 and $10, 64% and 48%, and non-user WTP $67 and $39.", [tse-fr](https://www.tse-fr.eu/sites/default/files/TSE/documents/sem2023/eco_platforms/jimenez-duran.pdf) [githubusercontent](https://raw.githubusercontent.com/cproth/papers/master/collectivetraps_final.pdf) [aeaweb](https://www.aeaweb.org/articles?id=10.1257%2Faer.20231468)
    "NOT OPENED: https://home.uchicago.edu/bursztyn/CollectiveTraps_June2024.pdf (helper only); same headline figures and DFG sentence as the final version.", [uchicago](https://home.uchicago.edu/bursztyn/CollectiveTraps_June2024.pdf)
    "NOT OPENED: NBER w35162 'Tipping Points and Australia's Social Media Ban' (helper mention; cites DFG EXC 2126/2). [nber](https://www.nber.org/system/files/working_papers/w35162/revisions/w35162.rev1.pdf) This applies the collective-trap idea to the Australian age rule; priority for the next run.",
    "NOT OPENED: Brookings Hamilton Project paper (June 2026, helper mention) citing the AER with product-market WTP including non-users of $43 and $9 and preference shares of 57% and 58%; probably different measures from the headline WTP.", [brookings](https://www.brookings.edu/wp-content/uploads/2026/06/20260602_THP_Handel_SocialMedia_Paper.pdf)
    "NOT OPENED: https://truthonthemarket.com/2026/11/09/fear-of-missing-out-meets-fear-of-letting-families-decide/ (critique arguing a college-student deactivation study says little about banning children; search snippet only).", [truthonthemarket](https://truthonthemarket.com/2026/11/09/fear-of-missing-out-meets-fear-of-letting-families-decide/)
    "NOT OPENED: https://journals.plos.org/plosmedicine/article?id=10.1371%2Fjournal.pmed.1005099 (PLOS Medicine essay citing Bursztyn et al. on age limits; search snippet only).", [plos](https://journals.plos.org/plosmedicine/article?id=10.1371%2Fjournal.pmed.1005099)
    "NOT OPENED: https://www.researchgate.net/publication/380304294_Do_social_media_experiments_prove_a_link_with_mental_health_A_methodological_and_meta-analytic_review (Ferguson 2024, DOI 10.1037/ppm0000541). [researchgate](https://www.researchgate.net/publication/380304294_Do_social_media_experiments_prove_a_link_with_mental_health_A_methodological_and_meta-analytic_review) Secondary snippets give k = 27, d = 0.088, CI -0.018 to 0.197, p = .104 and quote p. 205; the SESOI of .21 is still unverified from the paper.", [frontiersin](https://www.frontiersin.org/journals/public-health/articles/10.3389/fpubh.2025.1548504/full) [anxiousgeneration](https://www.anxiousgeneration.com/research/HaidtRausch_WHR_2026_Jan14.pdf)
    "NOT OPENED: https://psycnet.apa.org/doiLanding?doi=10.1037%2Fppm0000592 (Ferguson 2025 reply to Thrul, Psychol Pop Media 14(2):210-212; abstract snippet says length does not moderate success).", [apa](https://psycnet.apa.org/doiLanding?doi=10.1037%2Fppm0000592)
    "NOT OPENED: https://papers.ssrn.com/sol3/papers.cfm?abstract_id=5224958 (Rausch and Haidt commentary, April 2025, revised 13 Jan 2026). The NYU Stern page lists it as in press at Psychology of Popular Media, and a Sage reference cites it as 2026; the formal journal version was not found.", [sagepub](https://journals.sagepub.com/doi/10.1177/17456916261482033) [nyu](https://www.stern.nyu.edu/experience-stern/about/departments-centers-initiatives/academic-departments/business-society-program/tech-and-society-lab/publications-and-resources/academic-publications) [ssrn](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=5224958)
    "NOT OPENED: https://www.rti.org/publication/the-effects-of-social-media-restriction-meta-analytic-evidence-fr (Burnell et al. 2025, SSM Mental Health 7:100459; snippet: subjective wellbeing g = 0.17, mean age 23.38, 70% female). Open the full text before scoring it against claim_ferguson_reply_replicated.", [rti](https://www.rti.org/publication/the-effects-of-social-media-restriction-meta-analytic-evidence-fr)
    "NOT OPENED: https://au.reset.tech/news/open-letter-about-social-media-bans/ (only the site home rendered). The snippet describes signatories as over 100 Australian academics, 20 international experts and 20 Australian civil society organisations.", [reset](https://au.reset.tech/news/open-letter-about-social-media-bans/)
    "NOT OPENED: https://dig.watch/updates/australia-social-media-ban-faces-high-court-challenge and https://www.startupdaily.net/topic/social-media/reddit-argues-australias-social-media-ban-creates-the-worst-outcome-in-high-court-challenge/ (navigation only). Snippets say S163/2025 and the Reddit matter were heard together on 3-4 Nov 2026 and the court reserved its decision. The judgment in S163/2025 and S166/2025 is reserved and expected in 2027; no hcourt.gov.au transcript was opened.", [dig](https://dig.watch/updates/australia-social-media-ban-faces-high-court-challenge) [startupdaily](https://www.startupdaily.net/topic/social-media/reddit-argues-australias-social-media-ban-creates-the-worst-outcome-in-high-court-challenge/)
    "possible duplicate: sm4b_f3_thrul_reanalysis_2025 may overlap an existing event in teen_mental_health_social_media if Run F part 2 logged the Thrul comment; merge if so.",
    "4b STATUS: done = eSafety landing-page evidence, Thrul, Lemahieu, Thimm-Kaiser and Keyes, NBER Bursztyn, WHR chapter, open-letter text, Reset funders via Luminate. Left = eSafety PDF page locators (opened copy needed), Act No. 83 of 2026 text and commencement, Bills Digest, Ferguson 2024 full text (SESOI), Rausch and Haidt journal comment, Burnell full text, AER typeset version, NBER w35162 on Australia's ban, hcourt.gov.au transcripts, Reset.Tech Australia's own funders page."
  ]
}
```