# Infinity Timeline, Bundle 4b debates delta (RUN 4-C): under-16 ban, teen mental health, feeds and polarisation

The debates delta is ready as one JSON object below, but the evidence is lopsided. The under-16 ban debate (c) has the strongest new primary sourcing, with eSafety's own compliance data showing both large-scale account removals and a substantial share of under-16s still on platforms.\[1\] Teen mental health (a) and feeds/polarisation (b) gained fewer opened sources than requested because many publisher sites blocked automated access.

## TL;DR
- Under-16 ban: eSafety reports 4.7 million under-16 accounts removed or restricted by mid-December 2025 and more than 300,000 more blocked by March 2026. But eSafety's evaluation "Early days, early insights" (31 Jul 2026, run with Stanford University's Social Media Lab and following 4,000+ children) found account holding among 10–15-year-olds fell only from 52.4% to 42.1%, "a modest but statistically significant decline", and 81.5% still used age-restricted platforms. The most common reason children kept accounts was that platforms "had not yet checked their age", and reliance on workarounds was "relatively low". Opponents include the AHRC, Reddit (as claimant) and an academic open letter whose signatory count is disputed: the ANU says "more than 150 academics and organisations", the Australian Child Rights Taskforce describes about 100 Australian academics, 20 international experts and 20 civil-society groups, and other outlets say 140. The Full High Court heard the Digital Freedom Project and Reddit challenges on 3–4 Nov 2026 and reserved its decision; Jake McKinley Lawyers (6 Nov 2026) expects judgment "early next year". The hearing date comes from search snippets only.
- Teen mental health: the 2023 Surgeon General's advisory (opened) says there is not yet enough evidence that social media is safe for youth. Its doubled-risk figure for more than 3 hours a day comes from one longitudinal cohort of 6,595 US adolescents aged 12–15, adjusted for baseline mental health. The Allcott et al. 2020 AER deactivation RCT found increased subjective well-being, but in adults, so the causal debate remains open.
- Feeds and polarisation: three Meta-academic 2020 Election Project papers (Nyhan et al. Nature; González-Bailón et al. and Guess et al. Science) found high, asymmetric segregation but no detectable attitude change from feed interventions;\[2\]\[3\] the independent rapporteur Michael Wagner judged the work trustworthy but "independence by permission" from Meta, which paid for the study.\[4\]

## Key Findings
- The best evaluation data on Australia's ban so far comes from the regulator itself. Its account numbers are platform-reported under legal notices. eSafety's three-month evaluation found "very little change" in children's offline activities and problematic-use measures, while the share of parents unaware of their child's social media use rose from "one in four" to "one in three". With no independent outcome study opened, effectiveness claims on both sides remain weakly evidenced.
- eSafety's own data cuts both ways: it supports the government's claim that platforms acted at scale, and it supports critics' claim that enforcement is leaky.\[1\]
- On feeds, the null attitude results come from studies run in collaboration with the company whose product was studied; the rapporteur's assessment (no Meta money to academics, but no raw-data access and Meta veto points) is the key context to show alongside the findings.\[4\]
- Allcott and Gentzkow appear both as authors of the independent 2020 deactivation RCT and as co-authors of the Meta 2020 Election Project papers; this is noted as a stake rather than a disqualification.\[5\]\[6\]

## The JSON delta

```json
{
  "bundle": "social-media-internet-4b-regulation",
  "researchedAt": "2026-11-30",
  "scope": "Debates delta (RUN 4-C, item 5) to 4b v2: adds the under-16 ban debate and updates the teen mental health and feeds/polarisation debates; Section 230 debate deferred.",
  "sources": [
    {
      "id": "src_deb_esafety_compliance_2026_03",
      "title": "Social Media Minimum Age: Compliance update (March 2026)",
      "type": "primary_document",
      "authors": ["Office of the eSafety Commissioner"],
      "publisher": "eSafety Commissioner, Australian Government",
      "publishedAt": 2026,
      "url": "https://www.esafety.gov.au/sites/default/files/2026-03/SocialMediaMinimumAgeComplianceUpdateMarch2026.pdf",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Regulator enforcing the law, so it has a stake in showing the scheme works; account figures are platform-reported under legally enforceable notices and only published in aggregate (p.11)."\[1\]
    },
    {
      "id": "src_deb_npr_reddit_2025",
      "title": "Reddit challenges Australia's world-first law banning children under 16 from social media",
      "type": "journalism",
      "authors": [],
      "publisher": "NPR",
      "publishedAt": 2025,
      "url": "https://www.npr.org/2025/12/12/g-s1-101828/reddit-challenges-australias-social-media-law",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Established US public broadcaster; quotes Reddit's and the Australian Government's statements, so it is used here for claimant statements and filing facts only."
    },
    {
      "id": "src_deb_ahrc_submission_2024",
      "title": "Social media ban (AHRC submission on the Online Safety Amendment (Social Media Minimum Age) Bill 2024)",
      "type": "primary_document",
      "authors": ["Australian Human Rights Commission"],
      "publisher": "Australian Human Rights Commission",
      "publishedAt": 2024,
      "url": "https://humanrights.gov.au/our-work/legal/submission/social-media-ban",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Independent statutory human-rights body; the opened page summarises the submission (submission PDF dated 22 Nov 2024 could not be opened)."
    },
    {
      "id": "src_deb_anu_open_letter_2024",
      "title": "Experts say social media ban a 'blunt instrument'",
      "type": "journalism",
      "authors": [],
      "publisher": "ANU Reporter, Australian National University",
      "publishedAt": 2024,
      "url": "https://reporter.anu.edu.au/all-stories/experts-say-social-media-ban-a-blunt-instrument",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "University news report (dated 9 Oct 2024) on the open letter organised by Faith Gordon (ANU), Rhys Farthing (Reset Tech, an advocacy group) and James McDougall (Australian Child Rights Taskforce)."\[7\]
    },
    {
      "id": "src_deb_hhs_sg_advisory_2023",
      "title": "Social Media and Youth Mental Health: The U.S. Surgeon General's Advisory",
      "type": "primary_document",
      "authors": ["Office of the Surgeon General"],
      "publisher": "US Department of Health and Human Services",
      "publishedAt": 2023,
      "url": "https://www.hhs.gov/sites/default/files/sg-youth-mental-health-social-media-advisory.pdf",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Official public-health advisory; it states it is not an exhaustive literature review (p.3) and prioritises meta-analyses and systematic reviews."\[8\]
    },
    {
      "id": "src_deb_allcott_aer_2020",
      "title": "The Welfare Effects of Social Media",
      "type": "rct",
      "authors": ["Hunt Allcott", "Luca Braghieri", "Sarah Eichmeyer", "Matthew Gentzkow"],
      "publisher": "American Economic Review 110(3):629-76",
      "publishedAt": 2020,
      "url": "https://www.aeaweb.org/articles?id=10.1257%2Faer.20190658",
      "isbn": null,
      "doi": "10.1257/aer.20190658",
      "funders": [],
      "notes": "Randomised Facebook deactivation of US adults before the 2018 midterms; funding not checked in this run; Allcott and Gentzkow later co-authored Meta 2020 Election Project papers."\[9\]
    },
    {
      "id": "src_deb_nyhan_nature_2023",
      "title": "Like-minded sources on Facebook are prevalent but not polarizing",
      "type": "peer_reviewed",
      "authors": ["Brendan Nyhan", "Jaime Settle", "Emily Thorson", "Magdalena Wojcieszak", "Pablo Barbera", "et al."],
      "publisher": "Nature 620:137-144 (summary page at NYU Center for Social Media, AI, and Politics)",
      "publishedAt": 2023,
      "url": "https://csmapnyu.org/research/academic-research/like-minded-sources-on-facebook-are-prevalent-but-not-polarizing",
      "isbn": null,
      "doi": "10.1038/s41586-023-06297-w",
      "funders": [],
      "notes": "Meta-academic US 2020 Election Project paper with Meta-employed co-authors; the Nature full text was blocked, so only the NYU CSMaP summary was opened."
    },
    {
      "id": "src_deb_gonzalez_bailon_science_2023",
      "title": "Asymmetric ideological segregation in exposure to political news on Facebook",
      "type": "peer_reviewed",
      "authors": ["Sandra Gonzalez-Bailon", "David Lazer", "Pablo Barbera", "Meiqing Zhang", "et al."],
      "publisher": "Science 381:392-398 (summary page at NYU Center for Social Media, AI, and Politics)",
      "publishedAt": 2023,
      "url": "https://csmapnyu.org/research/academic-research/asymmetric-ideological-segregation-in-exposure-to-political-news-on-facebook",
      "isbn": null,
      "doi": "10.1126/science.ade7138",
      "funders": [],
      "notes": "Meta-academic 2020 Election Project paper; Barbera and Zhang were the Meta lead authors; Science full text not opened."\[10\]
    },
    {
      "id": "src_deb_guess_reshares_science_2023",
      "title": "Reshares on social media amplify political news but do not detectably affect beliefs or opinions",
      "type": "peer_reviewed",
      "authors": ["Andrew M. Guess", "Neil Malhotra", "Jennifer Pan", "Pablo Barbera", "et al."],
      "publisher": "Science 381:404-408 (summary page at NYU Center for Social Media, AI, and Politics)",
      "publishedAt": 2023,
      "url": "https://csmapnyu.org/research/academic-research/reshares-on-social-media-amplify-political-news-but-do-not-detectably-affect-beliefs-or-opinions",
      "isbn": null,
      "doi": "10.1126/science.add8424",
      "funders": [],
      "notes": "Meta-academic 2020 Election Project field experiment over 3 months; Science full text not opened."\[11\]\[12\]
    },
    {
      "id": "src_deb_wagner_techpolicy_2023",
      "title": "Examining the Meta 2020 US Election Research Partnership",
      "type": "journalism",
      "authors": ["Justin Hendrix"],
      "publisher": "Tech Policy Press",
      "publishedAt": 2023,
      "url": "https://www.techpolicy.press/examining-the-meta-2020-us-election-research-partnership/",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Interview with project rapporteur Michael W. Wagner (UW-Madison) summarising his Science Policy Forum 'Independence by permission' (doi 10.1126/science.adi2430, not opened)."\[4\]
    }
  ],
  "events": [
    {
      "id": "dfp_high_court_challenge_filed",
      "title": "Digital Freedom Project files High Court challenge to under-16 law",
      "summary": "A Sydney-based rights group filed a constitutional challenge on behalf of two 15-year-olds, arguing the law infringes the implied freedom of political communication.",\[13\]
      "field": "politics",
      "kind": "conflict",
      "date": {"earliest": "2025-11", "latest": "2025-11", "precision": "month"},
      "end": null,
      "dateNote": "NPR (12 Dec 2025) says the case was filed 'last month'.",
      "place": "Australia",
      "wikidata": null,
      "sources": ["src_deb_npr_reddit_2025"],
      "tags": ["under-16 ban", "High Court", "litigation"]
    },
    {
      "id": "reddit_high_court_challenge_filed",
      "title": "Reddit files High Court challenge to under-16 law",
      "summary": "Reddit asked the High Court to declare the minimum-age law invalid or, alternatively, that Reddit is not an age-restricted platform, while saying it would comply meanwhile.",\[13\]
      "field": "politics",
      "kind": "conflict",
      "date": {"earliest": "2025-12-12", "latest": "2025-12-12", "precision": "day"},
      "end": null,
      "dateNote": "NPR report dated 12 Dec 2025 says the suit was filed 'on Friday'.",
      "place": "Australia",
      "wikidata": null,
      "sources": ["src_deb_npr_reddit_2025"],
      "tags": ["under-16 ban", "High Court", "Reddit"]
    },
    {
      "id": "esafety_47m_accounts_update",
      "title": "eSafety reports 4.7 million under-16 accounts removed or restricted",
      "summary": "eSafety published platform-reported figures showing about 4.7 million age-restricted accounts removed or restricted as at mid-December 2025.",\[1\]
      "field": "politics",
      "kind": "milestone",
      "date": {"earliest": "2026-01-16", "latest": "2026-01-16", "precision": "day"},
      "end": null,
      "dateNote": "Date of the public update as stated in eSafety's March 2026 compliance update (p.11).",
      "place": "Australia",
      "wikidata": null,
      "sources": ["src_deb_esafety_compliance_2026_03"],
      "tags": ["under-16 ban", "evaluation data", "eSafety"]
    },
    {
      "id": "au_smma_rule_amended_2026_03_25",
      "title": "Minister registers rule tying age restriction to harmful features",
      "summary": "The Minister for Communications registered a new legislative rule linking the definition of age-restricted platform to addictive or harmful design features; eSafety said its platform list did not change.",\[1\]
      "field": "politics",
      "kind": "law",
      "date": {"earliest": "2026-03-25", "latest": "2026-03-25", "precision": "day"},
      "end": null,
      "dateNote": null,
      "place": "Australia",
      "wikidata": null,
      "sources": ["src_deb_esafety_compliance_2026_03"],
      "tags": ["under-16 ban", "legislative rule"]
    },
    {
      "id": "esafety_compliance_update_2026_03",
      "title": "eSafety March 2026 compliance update opens five investigations",
      "summary": "eSafety reported over 300,000 further accounts blocked but said many under-16s retained accounts, and announced investigations into Facebook, Instagram, Snapchat, TikTok and YouTube.",\[1\]
      "field": "politics",
      "kind": "milestone",
      "date": {"earliest": "2026-03", "latest": "2026-03", "precision": "month"},
      "end": null,
      "dateNote": "Report is dated March 2026; exact publication day not stated in the opened text.",
      "place": "Australia",
      "wikidata": null,
      "sources": ["src_deb_esafety_compliance_2026_03"],
      "tags": ["under-16 ban", "evaluation data", "enforcement"]
    }
  ],
  "links": [
    {"from": "au_under16_rule_starts", "to": "esafety_47m_accounts_update", "type": "led_to", "note": "First legal information notices went to platforms on 11 Dec 2025, the day after commencement.",\[1\] "sources": ["src_deb_esafety_compliance_2026_03"]},
    {"from": "au_under16_rule_starts", "to": "reddit_high_court_challenge_filed", "type": "led_to", "note": "Reddit filed two days after the obligation took effect.",\[13\] "sources": ["src_deb_npr_reddit_2025"]},
    {"from": "esafety_47m_accounts_update", "to": "esafety_compliance_update_2026_03", "type": "led_to", "note": "Further notices produced the March figures and compliance concerns.",\[1\] "sources": ["src_deb_esafety_compliance_2026_03"]}
  ],
  "groups": [],
  "topics": [
    {
      "id": "teen_mental_health_social_media",
      "title": "Does social media harm teen mental health?",
      "question": "Is social media use a substantial cause of the rise in adolescent depression and anxiety?",
      "eventIds": [],
      "summary": "Advocates of a causal link cite correlational trends, experiments and official advisories; critics argue effects are small, mostly correlational and possibly reversed. Randomised reduction studies exist but mostly involve adults or students over short periods."
    },
    {
      "id": "feeds_and_polarisation",
      "title": "Do algorithmic feeds drive political polarisation?",
      "question": "Do social media feed designs measurably increase political polarisation?",
      "eventIds": [],
      "summary": "Large 2020 Meta-academic experiments found segregated exposure but no detectable attitude change from feed changes, while independent deactivation and later X studies found some effects.\[2\]\[3\]\[14\] The industry collaboration's independence is itself debated."\[4\]\[15\]
    },
    {
      "id": "under16_social_media_ban",
      "title": "Should under-16s be banned from social media?",
      "question": "Is a legal minimum age of 16 for social media accounts an effective and proportionate way to protect children?",
      "eventIds": ["au_under16_rule_starts", "esafety_platforms_named", "dfp_high_court_challenge_filed", "reddit_high_court_challenge_filed", "esafety_47m_accounts_update", "au_smma_rule_amended_2026_03_25", "esafety_compliance_update_2026_03"],
      "summary": "Australia's government and regulator argue a minimum age gives children time to build resilience and shifts the burden to platforms.\[1\] Human-rights bodies, academics and platforms argue it is blunt, rights-limiting and easily evaded."\[7\]\[16\]
    }
  ],
  "claims": [
    {
      "id": "claim_haidt_causal",
      "topicId": "teen_mental_health_social_media",
      "parentClaimId": null,
      "stance": null,
      "text": "Social media use is a major cause of the rise in adolescent depression and anxiety since the early 2010s.",\[17\]
      "claimant": {"name": "Jonathan Haidt", "kind": "person", "wikidata": null, "description": "NYU Stern social psychologist; author of The Anxious Generation (2024), which gives him a book and campaign stake.", "source": "src_haidt_afterbabel_2024"},
      "madeAt": "2024",
      "steelman": "Timing, dose-response correlations, cross-national trends and reduction experiments converge, and waiting for perfect proof risks ongoing harm.",
      "falsifiableBy": "Well-powered, long-term randomised reductions among adolescents showing no mental-health improvement, or trends that do not track adoption across countries.",
      "evidence": [
        {"sourceId": "src_haidt_afterbabel_2024", "direction": "for", "relevance": "Claimant's own evidence summary.", "locator": "existing 4b source", "note": "Claimant source; not independent."},
        {"sourceId": "src_deb_hhs_sg_advisory_2023", "direction": "for", "relevance": "Official advisory citing longitudinal evidence of risk.", "locator": "p.6", "note": "Adolescents over 3 hours a day 'faced double the risk of experiencing poor mental health outcomes'."},
        {"sourceId": "src_deb_allcott_aer_2020", "direction": "for", "relevance": "Randomised deactivation improved well-being, but in US adults.", "locator": "abstract", "note": "Four-week Facebook deactivation 'increased subjective well-being'."},\[9\]
        {"sourceId": "src_nasem_2024", "direction": "against", "relevance": "National Academies review did not endorse a population-level causal conclusion.", "locator": "existing 4b source", "note": "See 4b v2 entry for quote."},
        {"sourceId": "src_orben_2019", "direction": "against", "relevance": "Specification-curve analysis finds very small associations.", "locator": "existing 4b source", "note": "See 4b v2 entry for quote."},
        {"sourceId": "src_odgers_nature_2024", "direction": "against", "relevance": "Critic's review in Nature disputes causal evidence.", "locator": "existing 4b source", "note": "See 4b v2 entry for quote."}
      ]
    },
    {
      "id": "claim_odgers_no_evidence",
      "topicId": "teen_mental_health_social_media",
      "parentClaimId": "claim_haidt_causal",
      "stance": "opposes",
      "text": "The research does not show that social media use causes adolescent mental illness; associations are small and may reflect reverse causation.",\[18\]
      "claimant": {"name": "Candice Odgers", "kind": "person", "wikidata": null, "description": "Developmental psychologist (UC Irvine); has publicly denied being paid to critique Haidt's book.", "source": "src_odgers_nature_2024"},
      "madeAt": "2024",
      "steelman": "Most evidence is correlational with small effect sizes, and blaming social media may divert attention from better-established causes and treatments.",
      "falsifiableBy": "Replicated adolescent RCTs or natural experiments showing clinically meaningful mental-health gains from reduced use.",
      "evidence": [
        {"sourceId": "src_odgers_nature_2024", "direction": "for", "relevance": "Claimant's review.", "locator": "existing 4b source", "note": "Claimant source."},
        {"sourceId": "src_orben_2019", "direction": "for", "relevance": "Independent large-sample analysis of small associations.", "locator": "existing 4b source", "note": "See 4b v2 entry."},
        {"sourceId": "src_nasem_2024", "direction": "for", "relevance": "Academies review found evidence insufficient for population-level causation.", "locator": "existing 4b source", "note": "See 4b v2 entry."},
        {"sourceId": "src_deb_hhs_sg_advisory_2023", "direction": "against", "relevance": "Official advisory sees enough risk to act.", "locator": "p.4", "note": "Warns of 'profound risk of harm to the mental health' of youth."},
        {"sourceId": "src_deb_allcott_aer_2020", "direction": "against", "relevance": "Randomised design shows causal well-being effect, though in adults.", "locator": "abstract", "note": "Deactivation 'increased subjective well-being'."},\[9\]
        {"sourceId": "src_odgers_substack", "direction": "for", "relevance": "Stake disclosure: claimant denies payment for critique.", "locator": "existing 4b source", "note": "Stake note only."}
      ]
    },
    {
      "id": "claim_sg_precautionary",
      "topicId": "teen_mental_health_social_media",
      "parentClaimId": "claim_haidt_causal",
      "stance": "refines",
      "text": "There is not yet enough evidence to show social media is safe for children, and there are ample indicators of risk, so precautionary action is warranted.",
      "claimant": {"name": "Office of the US Surgeon General (Vivek H. Murthy)", "kind": "government", "wikidata": null, "description": "US federal public-health office; issued the advisory in May 2023.",\[19\] "source": "src_deb_hhs_sg_advisory_2023"},
      "madeAt": "2023-05",
      "steelman": "Up to 95% of US 13-17-year-olds report using a social media platform, more than a third 'almost constantly' (HHS advisory p.4); with no independent safety testing of so widely used a product, the burden of proof should sit with the product, not the users.",
      "falsifiableBy": "Independent safety analyses showing no meaningful harm across adolescent subgroups and use levels.",
      "evidence": [
        {"sourceId": "src_deb_hhs_sg_advisory_2023", "direction": "for", "relevance": "Core statement.", "locator": "p.4", "note": "'do not yet have enough evidence to determine if social media is sufficiently safe'."},
        {"sourceId": "src_deb_hhs_sg_advisory_2023", "direction": "for", "relevance": "Notes absence of independent safety research.", "locator": "p.4", "note": "No 'robust independent safety analyses on the impact of social media' yet."},
        {"sourceId": "src_deb_hhs_sg_advisory_2023", "direction": "against", "relevance": "The advisory itself acknowledges benefits and limits of its review.", "locator": "p.3, p.5", "note": "'not an exhaustive review of the literature'; potential 'to both benefit and harm'."},
        {"sourceId": "src_nasem_2024", "direction": "against", "relevance": "Academies review was more cautious about causation.", "locator": "existing 4b source", "note": "See 4b v2 entry."}
      ]
    },
    {
      "id": "claim_allcott_deactivation_rct",
      "topicId": "teen_mental_health_social_media",
      "parentClaimId": "claim_haidt_causal",
      "stance": "supports",
      "text": "Randomly assigned Facebook deactivation for four weeks increased users' subjective well-being and cut later use.",\[9\]
      "claimant": {"name": "Allcott, Braghieri, Eichmeyer and Gentzkow", "kind": "group", "wikidata": null, "description": "Economists (then NYU, UCSD, Stanford) reporting a pre-registered randomised experiment.", "source": "src_deb_allcott_aer_2020"},
      "madeAt": "2020-03",
      "steelman": "Randomisation removes the reverse-causation problem that weakens correlational studies.",
      "falsifiableBy": "Replications in adolescents or over longer periods finding no well-being effect.",
      "evidence": [
        {"sourceId": "src_deb_allcott_aer_2020", "direction": "for", "relevance": "Randomised experiment.", "locator": "abstract", "note": "'deactivating Facebook for the four weeks before the 2018 US midterm election'."},\[9\]
        {"sourceId": "src_orben_2019", "direction": "against", "relevance": "Independent analysis suggests typical effects are small.", "locator": "existing 4b source", "note": "Sample was adults, not adolescents; generalisation contested."}
      ]
    },
    {
      "id": "claim_guess_no_polarisation",
      "topicId": "feeds_and_polarisation",
      "parentClaimId": null,
      "stance": null,
      "text": "Changing Facebook and Instagram feed algorithms during the 2020 US election did not detectably change users' polarisation or political attitudes.",
      "claimant": {"name": "Guess et al. (US 2020 Facebook and Instagram Election Study)", "kind": "group", "wikidata": null, "description": "Academic and Meta co-authors of the 2023 Science and Nature papers.", "source": "src_guess_science_2023"},
      "madeAt": "2023-07",
      "steelman": "Very large, pre-registered field experiments with precise null estimates are stronger evidence than correlational or anecdotal claims.",
      "falsifiableBy": "Comparable experiments of longer duration or outside an election finding attitude effects.",
      "evidence": [
        {"sourceId": "src_guess_science_2023", "direction": "for", "relevance": "Chronological feed experiment.", "locator": "existing 4b source", "note": "See 4b v2 entry."},
        {"sourceId": "src_deb_nyhan_nature_2023", "direction": "for", "relevance": "Reducing like-minded content had no attitude effects.", "locator": "summary page", "note": "'no measurable effects on eight preregistered attitudinal measures'."},\[14\]
        {"sourceId": "src_deb_guess_reshares_science_2023", "direction": "for", "relevance": "Removing reshares did not detectably shift beliefs.", "locator": "title", "note": "Reshares 'do not detectably affect beliefs or opinions'."},\[3\]\[12\]
        {"sourceId": "src_deb_allcott_aer_2020", "direction": "against", "relevance": "Independent deactivation RCT found reduced polarisation.", "locator": "abstract", "note": "'reduced both factual news knowledge and political polarization'."},\[9\]
        {"sourceId": "src_nature_x_2026", "direction": "against", "relevance": "Later X feed study found attitude shifts.", "locator": "existing 4b source", "note": "See 4b v2 entry."},
        {"sourceId": "src_bagchi_2024", "direction": "against", "relevance": "eLetter argues Meta's concurrent algorithm changes affected the comparison.", "locator": "existing 4b source", "note": "See 4b v2 entry."},
        {"sourceId": "src_deb_wagner_techpolicy_2023", "direction": "against", "relevance": "Rapporteur notes Meta funding and limits on researcher access.", "locator": "transcript", "note": "'Meta paid for the study.'"}
      ]
    },
    {
      "id": "claim_nyhan_like_minded",
      "topicId": "feeds_and_polarisation",
      "parentClaimId": "claim_guess_no_polarisation",
      "stance": "supports",
      "text": "Like-minded sources dominate what US Facebook users see, but cutting that exposure by about a third did not reduce polarisation.",\[14\]\[20\]\[21\]
      "claimant": {"name": "Nyhan, Settle, Thorson, Wojcieszak et al.", "kind": "group", "wikidata": null, "description": "Academic and Meta co-authors in the US 2020 Election Project.", "source": "src_deb_nyhan_nature_2023"},
      "madeAt": "2023-07",
      "steelman": "Echo chambers exist but are not the main driver of attitudes, so breaking them up may not cure polarisation.",
      "falsifiableBy": "Longer or larger-dose reductions of like-minded exposure producing measurable attitude change.",
      "evidence": [
        {"sourceId": "src_deb_nyhan_nature_2023", "direction": "for", "relevance": "Field experiment.", "locator": "summary page", "note": "Interventions 'reduced their exposure to content from like-minded sources'."},\[14\]
        {"sourceId": "src_deb_wagner_techpolicy_2023", "direction": "against", "relevance": "Independence caveat on the whole project.", "locator": "transcript", "note": "'they didn't have access to the raw data'."}
      ]
    },
    {
      "id": "claim_gonzalez_bailon_segregation",
      "topicId": "feeds_and_polarisation",
      "parentClaimId": "claim_guess_no_polarisation",
      "stance": "refines",
      "text": "Exposure to political news on Facebook in 2020 was ideologically segregated and asymmetric, shaped by both algorithmic curation and user engagement.",\[2\]\[22\]
      "claimant": {"name": "Gonzalez-Bailon, Lazer et al.", "kind": "group", "wikidata": null, "description": "Academic and Meta co-authors in the US 2020 Election Project.", "source": "src_deb_gonzalez_bailon_science_2023"},
      "madeAt": "2023-07",
      "steelman": "Even without attitude effects, platform-level segregation shapes which audiences see which news and misinformation.",\[2\]
      "falsifiableBy": "Platform-wide data showing similar segregation for liberal and conservative audiences or none after curation.",
      "evidence": [
        {"sourceId": "src_deb_gonzalez_bailon_science_2023", "direction": "for", "relevance": "Aggregate platform data analysis.", "locator": "summary page", "note": "Compared how 'exposure to political news on users' feeds is affected by algorithmic curation'."},
        {"sourceId": "src_deb_wagner_techpolicy_2023", "direction": "against", "relevance": "Data access limited to Meta-run code checks.", "locator": "transcript", "note": "'they didn't have access to the raw data'."}
      ]
    },
    {
      "id": "claim_wagner_independence",
      "topicId": "feeds_and_polarisation",
      "parentClaimId": "claim_guess_no_polarisation",
      "stance": "refines",
      "text": "The 2020 Meta-academic studies were rigorous and trustworthy, but their independence existed only by Meta's permission, so the project is not a model.",\[4\]\[15\]
      "claimant": {"name": "Michael W. Wagner", "kind": "person", "wikidata": null, "description": "UW-Madison journalism professor; independent rapporteur of the Meta 2020 Election Project.",\[4\] "source": "src_deb_wagner_techpolicy_2023"},
      "madeAt": "2023-07",
      "steelman": "Academics kept control over design and interpretation and took no Meta money, but Meta funded the study, held the data and could veto on privacy or legal grounds.",\[4\]
      "falsifiableBy": "Documentation showing academics had raw-data access and no Meta veto points.",
      "evidence": [
        {"sourceId": "src_deb_wagner_techpolicy_2023", "direction": "for", "relevance": "Rapporteur's own summary.", "locator": "transcript", "note": "'independence by permission from Meta'."},\[4\]
        {"sourceId": "src_deb_wagner_techpolicy_2023", "direction": "for", "relevance": "Funding arrangement.", "locator": "transcript", "note": "'Meta paid for the study.' Academics 'took no money from Meta'."},
        {"sourceId": "src_deb_wagner_techpolicy_2023", "direction": "against", "relevance": "Same assessor vouches for quality.", "locator": "transcript", "note": "'rigorous, carefully checked, transparent, ethical, and path breaking studies'."}\[4\]
      ]
    },
    {
      "id": "claim_au_minimum_age_protects",
      "topicId": "under16_social_media_ban",
      "parentClaimId": null,
      "stance": null,
      "text": "A legal minimum age of 16 for social media accounts protects children by giving them more time to build digital literacy and resilience, with the burden on platforms.",\[1\]
      "claimant": {"name": "Australian Government and eSafety Commissioner", "kind": "government", "wikidata": null, "description": "Federal government and online-safety regulator that legislated and enforce the minimum age.", "source": "src_deb_esafety_compliance_2026_03"},
      "madeAt": "2026-03",
      "steelman": "Individual parental limits fail against network effects; a universal rule changes norms and forces platforms to act.",
      "falsifiableBy": "Longitudinal evaluation showing no fall in under-16 account holding or harms, or displacement to riskier services.",
      "evidence": [
        {"sourceId": "src_deb_esafety_compliance_2026_03", "direction": "for", "relevance": "Stated purpose.", "locator": "p.5", "note": "To 'give Australian children more time to develop their digital literacy skills and resilience'."},\[1\]
        {"sourceId": "src_deb_esafety_compliance_2026_03", "direction": "for", "relevance": "Platform-reported removals.", "locator": "p.11", "note": "'4.7 million age-restricted accounts were removed or restricted from platforms'."},\[1\]
        {"sourceId": "src_deb_esafety_compliance_2026_03", "direction": "for", "relevance": "Further blocking by March 2026.", "locator": "p.12", "note": "'more than 300,000 additional accounts were prevented from signing in'."},\[1\]
        {"sourceId": "src_deb_esafety_compliance_2026_03", "direction": "for", "relevance": "Anecdotal educator feedback.", "locator": "p.6", "note": "'some students appeared relieved they were no longer on social media'."},\[1\]
        {"sourceId": "src_deb_esafety_compliance_2026_03", "direction": "against", "relevance": "Accounts are not children.", "locator": "p.12", "note": "Figure is 'not the number of users who have lost access'."},\[1\]
        {"sourceId": "src_deb_ahrc_submission_2024", "direction": "against", "relevance": "Independent human-rights body opposed the bill.", "locator": "para 2", "note": "'serious concerns about the human rights implications of a blanket ban'."},\[16\]
        {"sourceId": "src_deb_anu_open_letter_2024", "direction": "against", "relevance": "Academic open letter.", "locator": "para 6", "note": "'too blunt an instrument to address the risks effectively'."}\[7\]
      ]
    },
    {
      "id": "claim_esafety_compliance_gaps",
      "topicId": "under16_social_media_ban",
      "parentClaimId": "claim_au_minimum_age_protects",
      "stance": "refines",
      "text": "Three months in, platforms had removed many accounts but a substantial proportion of under-16s kept, recreated or verified their way back into accounts.",\[1\]
      "claimant": {"name": "Office of the eSafety Commissioner", "kind": "government", "wikidata": null, "description": "Australian online-safety regulator.", "source": "src_deb_esafety_compliance_2026_03"},
      "madeAt": "2026-03",
      "steelman": "Early leakage reflects weak platform age assurance rather than a flaw in the rule, and is the target of enforcement.",
      "falsifiableBy": "Later evaluation showing account retention fell to low levels after enforcement.",
      "evidence": [
        {"sourceId": "src_deb_esafety_compliance_2026_03", "direction": "for", "relevance": "Regulator's finding.", "locator": "p.5", "note": "Children 'continue to retain accounts, create new accounts, or pass platforms' age assurance systems'."},\[1\]
        {"sourceId": "src_deb_esafety_compliance_2026_03", "direction": "for", "relevance": "Five investigations opened.", "locator": "p.6", "note": "eSafety is 'actively investigating potential non-compliance'."},\[1\]
        {"sourceId": "src_deb_esafety_compliance_2026_03", "direction": "for", "relevance": "Baseline from parent pulse survey (n=898, 19 Jan-2 Feb 2026).", "locator": "p.13", "note": "'Almost half (49.7%) of surveyed parents reported their child had their own account'."}\[1\]
      ]
    },
    {
      "id": "claim_ahrc_blanket_ban_wrong",
      "topicId": "under16_social_media_ban",
      "parentClaimId": "claim_au_minimum_age_protects",
      "stance": "opposes",
      "text": "A blanket ban disproportionately limits children's rights to expression, information, privacy and participation; a duty of care on platforms and digital literacy are better.",\[16\]
      "claimant": {"name": "Australian Human Rights Commission", "kind": "institution", "wikidata": null, "description": "Independent national human-rights statutory body.", "source": "src_deb_ahrc_submission_2024"},
      "madeAt": "2024-11",
      "steelman": "Rights limits must be necessary and proportionate, and less restrictive options such as a statutory duty of care were available.",\[16\]
      "falsifiableBy": "Evaluation showing large child-wellbeing gains with no measurable loss of access to information, support or participation.",
      "evidence": [
        {"sourceId": "src_deb_ahrc_submission_2024", "direction": "for", "relevance": "Claimant's submission.", "locator": "Alternative approaches", "note": "'The Commission recommends that the Bill should not be passed in its current form.'"},\[16\]
        {"sourceId": "src_deb_esafety_compliance_2026_03", "direction": "against", "relevance": "Regulator reports educator-observed relief among students.", "locator": "p.6", "note": "'some students appeared relieved they were no longer on social media'."}
      ]
    },
    {
      "id": "claim_academics_blunt_instrument",
      "topicId": "under16_social_media_ban",
      "parentClaimId": "claim_au_minimum_age_protects",
      "stance": "opposes",
      "text": "An age ban is too blunt to address social media risks and should give way to safety-by-design regulation of platforms.",\[7\]
      "claimant": {"name": "Open-letter signatories (organised by Faith Gordon, Rhys Farthing and James McDougall)", "kind": "group", "wikidata": null, "description": "Academics and organisations, including the advocacy group Reset Tech, writing to the Prime Minister in October 2024.",\[7\] "source": "src_deb_anu_open_letter_2024"},
      "madeAt": "2024-10",
      "steelman": "A ban does not make products safer for anyone, and evaded bans may push children to less safe spaces without adult support.",\[23\]
      "falsifiableBy": "Evaluation showing reduced harms without displacement to less regulated services.",
      "evidence": [
        {"sourceId": "src_deb_anu_open_letter_2024", "direction": "for", "relevance": "Letter's core claim.", "locator": "para 6", "note": "'We're concerned a ban is too blunt an instrument'."},\[7\]
        {"sourceId": "src_deb_esafety_compliance_2026_03", "direction": "for", "relevance": "Regulator documents evasion.", "locator": "p.5", "note": "Children 'create new accounts, or pass platforms' age assurance systems'."},\[1\]
        {"sourceId": "src_deb_esafety_compliance_2026_03", "direction": "against", "relevance": "Large numbers of accounts were removed.", "locator": "p.11", "note": "'4.7 million age-restricted accounts were removed or restricted from platforms'."}
      ]
    },
    {
      "id": "claim_reddit_better_ways",
      "topicId": "under16_social_media_ban",
      "parentClaimId": "claim_au_minimum_age_protects",
      "stance": "opposes",
      "text": "The law imposes intrusive verification on adults, isolates teens from political discussion and covers platforms inconsistently; other measures would protect youth better.",\[13\]
      "claimant": {"name": "Reddit, Inc.", "kind": "company", "wikidata": null, "description": "Platform designated age-restricted; litigant in the High Court.", "source": "src_deb_npr_reddit_2025"},
      "madeAt": "2025-12-12",
      "steelman": "Account bans leave content viewable while forcing age checks on everyone, so they may cost privacy without reducing exposure.",\[24\]
      "falsifiableBy": "Evidence that age assurance under the law was minimally intrusive for adults and reduced under-16 exposure.",
      "evidence": [
        {"sourceId": "src_deb_npr_reddit_2025", "direction": "for", "relevance": "Claimant statement.", "locator": "para 4", "note": "'more effective ways for the Australian government to accomplish our shared goal'."},\[13\]
        {"sourceId": "src_deb_npr_reddit_2025", "direction": "for", "relevance": "Privacy argument.", "locator": "para 5", "note": "'intrusive and potentially insecure verification processes on adults as well as minors'."},\[13\]
        {"sourceId": "src_deb_npr_reddit_2025", "direction": "against", "relevance": "Government response.", "locator": "para 7", "note": "Government is 'on the side of Australian parents and kids, not platforms'."}\[13\]
      ]
    }
  ],
  "openQuestions": [
    "Source counts (opened this run): under-16 debate: pro side 1 (eSafety, government claimant; government statement also via NPR), against side 3 (AHRC, ANU open-letter report, NPR for Reddit); independent of government and platforms: AHRC, ANU Reporter, NPR; independent outcome studies: 0.",
    "Source counts: teen mental health: harm side 2 new (Surgeon General advisory, official; Allcott et al. RCT, independent peer-reviewed); no-harm side 0 new (relies on existing src_orben_2019, src_odgers_nature_2024, src_nasem_2024).",
    "Source counts: feeds and polarisation: 3 new Meta-collaboration papers (count as one cluster for independence), 1 independent assessment (Wagner interview), 1 independent RCT (Allcott et al.).",
    "Not opened (blocked or snippet only), so not cited: eSafety 'Early days, early insights' evaluation (31 Jul 2026; reported 52.4% to 42.1% fall in under-16 account holding, 4,000+ families, Stanford Social Media Lab); verify and add as event.",\[25\]\[26\]\[27\]
    "Not opened: Explanatory Memorandum of the Social Media Minimum Age Bill 2024; Minister Anika Wells releases of 25 Mar 2026 and 28 Jun 2026 (penalty doubled to $99m); later reports of a $109.2m maximum need checking.",\[28\]\[29\]
    "High Court hearing: the Full High Court heard The Digital Freedom Project Inc and Ors v Commonwealth (S163/2025, filed 27 Nov 2025) and Reddit, Inc. v Commonwealth on 3-4 Nov 2026 and reserved its decision (Dig.Watch, 5 Nov 2026, search snippet only); Jake McKinley Lawyers (6 Nov 2026) expects judgment 'early next year'. Not opened; add as event once verified.",
    "Open-letter signatory count conflict: ANU Reporter and the ANU College of Law page (9 Oct 2024) say more than 150 academics and organisations; the Australian Child Rights Taskforce describes over 100 Australian academics, 20 international experts and 20 civil-society organisations; LSE and Sydney blogs say 140 (latter sources not opened here).",
    "Teen mental health gaps: Haidt-Rausch-Twenge Collaborative Review (Google Doc), Twenge papers or iGen, Ferguson 2024 meta-analysis (27 experiments, null pooled effect) and its 2025 reanalysis, Hunt et al. 2018, newer Orben/Przybylski work, and the 2024 warning-label call were not opened.",\[30\]
    "Stake documentation for Twenge, Orben, Przybylski and Ferguson (books, consultancies, platform funding) not yet sourced.",
    "Wagner's Science Policy Forum (doi 10.1126/science.adi2430), Science's editorial, Meta's own statements and the full texts of the three 2020 papers were blocked; only summaries were opened.",
    "Independent (non-eSafety) evaluation of the Australian ban, e.g. Bursztyn et al. 'Understanding the Limits of Social Media Bans', not opened.",\[31\]
    "Platform statements from Meta, Google/YouTube, Snap and TikTok on the ban not found or opened.",
    "Section 230 debate (d) not started.",
    "Wikidata Q-ids left null throughout because no Wikidata items were opened in this run."
  ]
}
```

## Caveats
- Existing topics `teen_mental_health_social_media` and `feeds_and_polarisation` are sent with empty `eventIds` because their 4b v2 arrays were not available to this run; merge them with the existing arrays rather than overwrite.
- The texts of `claim_haidt_causal` and `claim_guess_no_polarisation` were rewritten from the brief; check them against 4b v2 wording before import.
- The three Meta 2020 Election Project sources point to NYU CSMaP summary pages, with DOIs, because Nature and Science blocked automated access.
- eSafety account figures are platform-reported accounts, not unique children, and come from the regulator enforcing the law.\[1\]
- Several figures in the TL;DR and Key Findings (from eSafety's July 2026 evaluation, the High Court hearing and the signatory counts) came from the enrichment pass. I did not open those sources myself, so they appear in the notes and openQuestions only, not as JSON sources.

## Sources

1. <https://www.esafety.gov.au/sites/default/files/2026-03/SocialMediaMinimumAgeComplianceUpdateMarch2026.pdf>
2. [Asymmetric ideological segregation in exposure to political news on Facebook - ADS](https://ui.adsabs.harvard.edu/abs/2023Sci...381..392G/abstract)
3. [Reshares on social media amplify political news but do not detectably affect beliefs or opinions - PubMed](https://pubmed.ncbi.nlm.nih.gov/37499012)
4. [Examining the Meta 2020 US Election Research Partnership](https://www.techpolicy.press/examining-the-meta-2020-us-election-research-partnership/)
5. [The relationship between offline partisan geographical segregation and online partisan segregation](https://arxiv.org/pdf/2512.07121)
6. [Like-minded sources on Facebook are prevalent but not polarizing](https://www.scienceopen.com/document?vid=b5d63cf8-7c8f-4190-aded-08e963363ecb)
7. [Experts say social media ban a 'blunt instrument'](https://reporter.anu.edu.au/all-stories/experts-say-social-media-ban-a-blunt-instrument)
8. <https://www.hhs.gov/sites/default/files/sg-youth-mental-health-social-media-advisory.pdf>
9. [The Welfare Effects of Social Media - American Economic Association](https://www.aeaweb.org/articles?id=10.1257%2Faer.20190658)
10. [Asymmetric ideological segregation in exposure to political news on Facebook](https://www.science.org/doi/abs/10.1126/science.ade7138)
11. [Reshares on Social Media Amplify Political News But Do Not Detectably Affect Beliefs or Opinions - NYU’s Center for Social Media, AI, and Politics](https://csmapnyu.org/research/academic-research/reshares-on-social-media-amplify-political-news-but-do-not-detectably-affect-beliefs-or-opinions)
12. [Contents](https://www.science.org/toc/science/381/6656)
13. <https://www.npr.org/2025/12/12/g-s1-101828/reddit-challenges-australias-social-media-law>
14. [Like-Minded Sources On Facebook Are Prevalent But Not Polarizing - NYU’s Center for Social Media and Politics](https://csmapnyu.org/research/academic-research/like-minded-sources-on-facebook-are-prevalent-but-not-polarizing)
15. [Independence by permission](https://www.semanticscholar.org/paper/Independence-by-permission-Wagner/fd98b6c4ca66da9cd9089994ba9ca396afba5147)
16. <https://humanrights.gov.au/our-work/legal/submission/social-media-ban>
17. [Welcome to the After Babel Substack - by Jon Haidt](https://www.afterbabel.com/p/welcome-to-the-after-babel-substack)
18. [Sex, Drugs and Economics: Jonathan Haidt and Candice Odgers debate the relationship between social media and mental health](https://sex-drugs-economics.blogspot.com/2024/04/jonathan-haidt-and-candice-odgers.html)
19. [Surgeon General’s Advisory on Social Media and Youth Mental Health](https://integrationacademy.ahrq.gov/news-and-events/news/surgeon-generals-advisory-social-media-and-youth-mental-health)
20. [Like-minded sources on Facebook are prevalent but not polarizing - PubMed](https://pubmed.ncbi.nlm.nih.gov/37500978/)
21. [Like-minded sources on Facebook are prevalent but not polarizing - Princeton University](https://collaborate.princeton.edu/en/publications/like-minded-sources-on-facebook-are-prevalent-but-not-polarizing/)
22. [Asymmetric Ideological Segregation In Exposure To Political News on Facebook - NYU’s Center for Social Media, AI, and Politics](https://csmapnyu.org/research/academic-research/asymmetric-ideological-segregation-in-exposure-to-political-news-on-facebook)
23. [\[LINK\] APO Open letter regarding proposed social media bans for children](https://mailman.anu.edu.au/pipermail/link/2024-October/041950.html)
24. [Reddit challenges social media ban in court](https://ia.acs.org.au/article/2025/reddit-challenges-social-media-ban-in-court.html)
25. [Social media age restrictions](https://www.esafety.gov.au/about-us/industry-regulation/social-media-age-restrictions)
26. [Early days, early insights: Understanding experiences of social media age restrictions at the three-month follow-up](https://policycommons.net/artifacts/60029466/early-days-early-insights/60927518/)
27. [Early insights from eSafety’s comprehensive evaluation project](https://www.esafety.gov.au/newsroom/media-releases/early-insights-from-esafetys-comprehensive-evaluation-project)
28. [Stronger powers and double the penalties for world-leading social media law](https://minister.infrastructure.gov.au/wells/media-release/stronger-powers-and-double-penalties-world-leading-social-media-law)
29. [The under-16 social media rules, nearly a year on: What we know and what still helps](https://mindhealth.com.au/under-16-social-media-ban-one-year-on-parents/)
30. [Social Media Reduction or Abstinence Interventions Are Providing Mental Health Benefits—Reanalysis of a Published Meta-Analysis - Johns Hopkins University](https://pure.johnshopkins.edu/en/publications/social-media-reduction-or-abstinence-interventions-are-providing-/)
31. [Understanding the Limits of Social Media Bans](https://home.uchicago.edu/bursztyn/SocialMediaBans.pdf)
