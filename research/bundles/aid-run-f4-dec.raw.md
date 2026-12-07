# Infinity Timeline delta: alliances-and-aid, Run F part 4 (PEPFAR mortality evidence)

**TL;DR**
- In the JAMA 2012 exchange, Shelton (USAID) argued that Bendavid et al. probably overestimated deaths averted because they gave Nigeria and Ethiopia, which have low HIV prevalence, the same 15% reduction. The authors replied that this affects only the deaths-averted count, not the main risk estimate. [jamanetwork](https://jamanetwork.com/journals/jama/article-abstract/1357254) I'm sending it as a "refines" child of aid_claim_pepfar_mortality.
- Later difference-in-differences work by the Brandeis–KFF team (Gaumer et al. 2024; KFF 2021 and its May 2026 update) attributes a 10–21% all-cause mortality decline in 90 recipient countries (2004–2018) to PEPFAR. [plos](https://journals.plos.org/globalpublichealth/article?id=10.1371%2Fjournal.pgph.0002467) [nih](https://pmc.ncbi.nlm.nih.gov/articles/PMC10796053) The 2004–2022 update puts it at 23.4%, plus a 29.1% maternal and a 38.0% child mortality reduction. [kff](https://www.kff.org/page/15/?p=0) [kff](https://www.kff.org/global-health-policy/assessing-pepfars-health-spillover-effects-beyond-hiv-an-update/) All of these figures come from one research team and one quasi-experimental design.
- I couldn't open the Wikidata items, the PLOS ONE reader comments, KFF's funding page or the Gaumer 2024 funding statement myself. They are listed in openQuestions as NOT OPENED leads, with the helper's unverified findings.

**Key Findings**
- The JAMA 2012 exchange is a refinement, not a refutation: Shelton questioned how the deaths-averted projection was weighted, and the reply partly accepted his point while defending the overall mortality estimate. [jamanetwork](https://jamanetwork.com/journals/jama/article-abstract/1357254)
- The later evidence points the same way as aid_claim_pepfar_mortality but is less independent than it looks. Gaumer et al. 2024, the KFF 2021 brief, BMJ Open 2023 and the KFF 2026 update share authors (Kates, Nandakumar, Crown, Gaumer, Jordan) and the same 90-versus-67-country panel. [nih](https://pmc.ncbi.nlm.nih.gov/articles/PMC10748962) [nih](https://pmc.ncbi.nlm.nih.gov/articles/PMC10796053)
- The most cautious specification in Gaumer et al. 2024 (Model 5) gives much smaller effects that are not significant for the medium- and low-spending cohorts. The authors flag its time-varying covariates as endogenous. [plos](https://journals.plos.org/globalpublichealth/article?id=10.1371%2Fjournal.pgph.0002467) [nih](https://pmc.ncbi.nlm.nih.gov/articles/PMC10796053)
- Bendavid & Bhattacharya 2009 (Annals) is the earlier, HIV-specific evaluation. It reports a 10.5% relatively lower annual change in HIV-related deaths with no change in prevalence. [doi](https://doi.org/10.7326/0003-4819-150-10-200905190-00117) [annals](https://annals.org/aim/fullarticle/744499/president-s-emergency-plan-aids-relief-africa-evaluation-outcomes) It goes in as a new event and claim.

**Caveats**
- Only the first paragraph of each JAMA letter rendered (the rest is paywalled), so the claim and evidence rest on those paragraphs.
- The JAMA Network Open Kenya PMTCT study (Barnhart et al. 2019) rendered only metadata, so it is NOT OPENED.

```json
{
  "bundle": "alliances-and-aid",
  "researchedAt": "2026-12-07",
  "scope": "delta Run F part 4: JAMA 2012 Shelton letter and Bendavid-Holmes-Miller reply; later all-cause mortality and spillover studies of PEPFAR (Gaumer et al. 2024, BMJ Open 2023, KFF 2021 brief and KFF 2026 update); Bendavid and Bhattacharya 2009 Annals evaluation as a new event; Wikidata and PLOS ONE comment checks recorded as open questions.",
  "sources": [
    {
      "id": "src_aid_f4_shelton_2012",
      "title": "PEPFAR and Adult Mortality",
      "type": "primary_document",
      "authors": ["James D. Shelton"],
      "publisher": "JAMA (American Medical Association)",
      "publishedAt": 2012,
      "url": "https://jamanetwork.com/journals/jama/article-abstract/1357253",
      "isbn": null,
      "doi": "10.1001/jama.2012.9243",
      "funders": [],
      "notes": "Opened. Letter to the editor, JAMA 2012;308(10):972-973, published online September 12, 2012; author affiliation Bureau for Global Health, USAID. Only the first paragraph of the letter body rendered; the rest is behind the paywall. No funding statement visible."
    },
    {
      "id": "src_aid_f4_reply_2012",
      "title": "PEPFAR and Adult Mortality - Reply",
      "type": "primary_document",
      "authors": ["Eran Bendavid", "Charles B. Holmes", "Grant Miller"],
      "publisher": "JAMA (American Medical Association)",
      "publishedAt": 2012,
      "url": "https://jamanetwork.com/journals/jama/article-abstract/1357254",
      "isbn": null,
      "doi": "10.1001/jama.2012.9249",
      "funders": [],
      "notes": "Opened. Authors' reply, JAMA 2012;308(10):972-973, published online September 12, 2012; affiliations Stanford University (Bendavid, Miller) and Office of the US Global AIDS Coordinator (Holmes). Only the first paragraph rendered; the rest is behind the paywall. No funding statement visible."
    },
    {
      "id": "src_aid_f4_gaumer_2024",
      "title": "Assessing the impact of the president's emergency plan for AIDS relief on all-cause mortality",
      "type": "peer_reviewed",
      "authors": ["Gary Gaumer", "Yiqun Luan", "Dhwani Hariharan", "William Crown", "Jennifer Kates", "Monica Jordan", "Clare L. Hurley", "Allyala Nandakumar"],
      "publisher": "PLOS Global Public Health",
      "publishedAt": 2024,
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10796053/",
      "isbn": null,
      "doi": "10.1371/journal.pgph.0002467",
      "funders": [],
      "notes": "Opened. PMC full text (published 2024-01-18): abstract, methods, Tables 1-3, discussion, limitations, conclusions and references. Affiliations Brandeis University and KFF. [nih](https://pmc.ncbi.nlm.nih.gov/articles/PMC10796053) The funding statement did not appear in the rendered PMC body, so funders are left empty; see the FUNDERS line."
    },
    {
      "id": "src_aid_f4_gaumer_bmjopen_2023",
      "title": "Analysis of maternal and child health spillover effects in PEPFAR countries",
      "type": "peer_reviewed",
      "authors": ["Gary Gaumer", "William H Crown", "Jennifer Kates", "Yiqun Luan", "Dhwani Hariharan", "Monica Jordan", "Clare L Hurley", "Allyala Nandakumar"],
      "publisher": "BMJ Open",
      "publishedAt": 2023,
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10748962",
      "isbn": null,
      "doi": "10.1136/bmjopen-2022-070221",
      "funders": [],
      "notes": "Opened. PMC text (published 2023-12-21): structured abstract, strengths and limitations, introduction with literature review, and start of methods. The page was cut off before the funding statement, so funders are left empty; see the FUNDERS line."
    },
    {
      "id": "src_aid_f4_kff_2021",
      "title": "Assessing PEPFAR's Impact: Analysis of Mortality in PEPFAR Countries",
      "type": "primary_document",
      "authors": ["Jennifer Kates", "Allyala Nandakumar", "Gary Gaumer", "Dhwani Hariharan", "William Crown", "Adam Wexler", "Stephanie Oum", "Anna Rouw"],
      "publisher": "KFF",
      "publishedAt": 2021,
      "url": "https://www.kff.org/global-health-policy/assessing-pepfars-impact-analysis-of-mortality-in-pepfar-countries/",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Opened. KFF issue brief published Sep 27, 2021: key findings, introduction (done with Brandeis University researchers) and findings sections. The rendered page shows no funding statement; KFF's own funding-model page did not render (see NOT OPENED)."
    },
    {
      "id": "src_aid_f4_kff_2026",
      "title": "Assessing PEPFAR's Health Spillover Effects Beyond HIV: An Update",
      "type": "primary_document",
      "authors": ["Jennifer Kates", "William Crown", "Collins Gaba", "Monica Jordan", "Allyala Nandakumar"],
      "publisher": "KFF",
      "publishedAt": 2026,
      "url": "https://www.kff.org/global-health-policy/assessing-pepfars-health-spillover-effects-beyond-hiv-an-update/",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Opened. KFF analysis published May 20, 2026, by researchers at KFF and Boston University: summary, introduction and findings on all-cause, maternal and child mortality for 2004-2022. The text says it updates the 2021 mortality and maternal-child health briefs. [kff](https://www.kff.org/global-health-policy/assessing-pepfars-health-spillover-effects-beyond-hiv-an-update/) No funding statement in the rendered part."
    },
    {
      "id": "src_aid_f4_annals_2009",
      "title": "The President's Emergency Plan for AIDS Relief in Africa: An Evaluation of Outcomes",
      "type": "peer_reviewed",
      "authors": ["Eran Bendavid", "Jayanta Bhattacharya"],
      "publisher": "Annals of Internal Medicine",
      "publishedAt": 2009,
      "url": "https://annals.org/aim/fullarticle/744499/president-s-emergency-plan-aids-relief-africa-evaluation-outcomes",
      "isbn": null,
      "doi": "10.7326/0003-4819-150-10-200905190-00117",
      "funders": ["Agency for Healthcare Research and Quality", "National Institute on Aging"],
      "notes": "Opened. Annals page showing the structured abstract, the grant support statement, the conflict of interest statement (none disclosed), the reproducible research statement and the table and figure captions. Citation Ann Intern Med. 2009;150(10):688-695." [annals](https://annals.org/aim/fullarticle/744499/president-s-emergency-plan-aids-relief-africa-evaluation-outcomes)
    }
  ],
  "events": [
    {
      "id": "aid_f4_shelton_exchange",
      "title": "USAID's James Shelton challenges JAMA PEPFAR adult-mortality projection; authors reply",
      "summary": "JAMA printed a letter from James D. Shelton of USAID's Bureau for Global Health arguing that Bendavid and colleagues may have overestimated PEPFAR's association with adult mortality by applying essentially the same 15% reduction to low-prevalence Nigeria and Ethiopia. In the same issue, Bendavid, Holmes and Miller replied that the concern applies only to the deaths-averted estimate and not to the main mortality risk estimate.",
      "field": "medicine",
      "kind": "other",
      "date": {"earliest": "2012-09-12", "latest": "2012-09-12", "precision": "day"},
      "end": null,
      "dateNote": "Both JAMA pages show Published Online: September 12, 2012, JAMA 2012;308(10):972-973.",
      "place": "United States",
      "wikidata": null,
      "sources": ["src_aid_f4_shelton_2012", "src_aid_f4_reply_2012"],
      "tags": ["PEPFAR", "adult mortality", "letter", "critique", "JAMA"]
    },
    {
      "id": "aid_f4_annals_2009",
      "title": "Bendavid and Bhattacharya publish first-wave evaluation of PEPFAR outcomes in Africa",
      "summary": "Comparing 12 African focus countries with 29 control countries (1997-2007), the authors found that between 2004 and 2007 the annual change in HIV-related deaths was 10.5% lower in focus countries (P = 0.001), while trends in adult HIV prevalence did not differ. They noted that focus countries were not chosen at random, which limits how far the results generalize.", [annals](https://annals.org/aim/fullarticle/744499/president-s-emergency-plan-aids-relief-africa-evaluation-outcomes)
      "field": "medicine",
      "kind": "milestone",
      "date": {"earliest": "2009-01-01", "latest": "2009-12-31", "precision": "year"},
      "end": null,
      "dateNote": "The opened Annals page shows Ann Intern Med. 2009;150(10):688-695 without a day. The ACP Journals record for this DOI gives Published online and in issue 19 May 2009, matching PubMed's citation 2009 May 19, but I saw it only as a search snippet and did not open it, so precision is kept at year until it is opened.",
      "place": "United States",
      "wikidata": null,
      "sources": ["src_aid_f4_annals_2009"],
      "tags": ["PEPFAR", "HIV-related deaths", "difference-in-differences", "Annals of Internal Medicine"]
    },
    {
      "id": "aid_f4_kff_2021",
      "title": "KFF and Brandeis analysis links PEPFAR to 20% lower all-cause mortality",
      "summary": "A KFF issue brief, written with Brandeis University researchers, found the all-cause mortality rate in 90 PEPFAR countries was 20.4% lower over 2004-2018 than would have been expected without PEPFAR, compared with 67 control countries. The reduction was about 25.7% in countries that prepared Country Operational Plans and 16.6% in those that did not.",
      "field": "medicine",
      "kind": "other",
      "date": {"earliest": "2021-09-27", "latest": "2021-09-27", "precision": "day"},
      "end": null,
      "dateNote": "KFF page shows Published: Sep 27, 2021.",
      "place": "United States",
      "wikidata": null,
      "sources": ["src_aid_f4_kff_2021"],
      "tags": ["PEPFAR", "all-cause mortality", "KFF", "difference-in-differences"]
    },
    {
      "id": "aid_f4_bmjopen_2023",
      "title": "BMJ Open study reports PEPFAR maternal and child health spillovers",
      "summary": "Using panel data on 157 low- and middle-income countries (90 PEPFAR recipients, 67 comparators) and difference-in-differences models covering 2004-2018, Gaumer and colleagues reported large favourable PEPFAR effects on childhood immunisation, child mortality and maternal mortality. They found no evidence of crowding out.", [nih](https://pmc.ncbi.nlm.nih.gov/articles/PMC10748962)
      "field": "medicine",
      "kind": "other",
      "date": {"earliest": "2023-12-21", "latest": "2023-12-21", "precision": "day"},
      "end": null,
      "dateNote": "PMC record shows Published: 2023-12-21.", [nih](https://pmc.ncbi.nlm.nih.gov/articles/PMC10748962)
      "place": null,
      "wikidata": null,
      "sources": ["src_aid_f4_gaumer_bmjopen_2023"],
      "tags": ["PEPFAR", "spillover", "child mortality", "maternal mortality", "immunisation"]
    },
    {
      "id": "aid_f4_gaumer_2024",
      "title": "PLOS Global Public Health study attributes 10-21% all-cause mortality decline to PEPFAR",
      "summary": "Gaumer and colleagues estimated with five difference-in-differences models that PEPFAR presence was associated with a 10.2-21.0% reduction in all-cause mortality across 90 recipient countries over 2004-2018. Reductions were larger in Country Operational Plan countries (14.7-24.5% in Table 2, rounded to 15-25% in the abstract) and in the highest-spending countries (16.5-27.4%, abstract 17-27%), and averaged 7.6%, 5.5% and 4.7% across the three successive 5-year periods, but the model with yearly domestic health spending gave much smaller estimates that were not significant for the medium- and low-spending cohorts.",
      "field": "medicine",
      "kind": "other",
      "date": {"earliest": "2024-01-18", "latest": "2024-01-18", "precision": "day"},
      "end": null,
      "dateNote": "PMC record shows Published: 2024-01-18.", [nih](https://pmc.ncbi.nlm.nih.gov/articles/PMC10796053)
      "place": null,
      "wikidata": null,
      "sources": ["src_aid_f4_gaumer_2024"],
      "tags": ["PEPFAR", "all-cause mortality", "difference-in-differences", "spillover"]
    },
    {
      "id": "aid_f4_kff_2026",
      "title": "KFF update extends PEPFAR spillover estimates through 2022",
      "summary": "KFF and Boston University researchers found that over 2004-2022 PEPFAR was associated with an all-cause mortality rate 2.5 deaths per 1,000 lower than expected (a 23.4% reduction from the 2004 baseline), and with 29.1% and 38.0% reductions in maternal and child mortality. The page says the COVID-19 uptick in mortality occurred in both PEPFAR and comparison countries.", [kff](https://www.kff.org/global-health-policy/assessing-pepfars-health-spillover-effects-beyond-hiv-an-update/)
      "field": "medicine",
      "kind": "other",
      "date": {"earliest": "2026-05-20", "latest": "2026-05-20", "precision": "day"},
      "end": null,
      "dateNote": "KFF page shows Published: May 20, 2026.", [kff](https://www.kff.org/global-health-policy/assessing-pepfars-health-spillover-effects-beyond-hiv-an-update/)
      "place": "United States",
      "wikidata": null,
      "sources": ["src_aid_f4_kff_2026"],
      "tags": ["PEPFAR", "spillover", "all-cause mortality", "maternal mortality", "child mortality", "KFF"]
    }
  ],
  "links": [
    {
      "from": "aid_health",
      "to": "aid_f4_shelton_exchange",
      "type": "led_to",
      "note": "Shelton's letter responds directly to the analysis by Dr Bendavid and colleagues and cites its eTable 3.",
      "sources": ["src_aid_f4_shelton_2012"]
    },
    {
      "from": "aid_f4_kff_2021",
      "to": "aid_f4_kff_2026",
      "type": "led_to",
      "note": "The 2026 KFF page says it represents an update of the 2021 mortality and maternal-child health analyses, extending estimates through 2022.", [kff](https://www.kff.org/global-health-policy/assessing-pepfars-health-spillover-effects-beyond-hiv-an-update/)
      "sources": ["src_aid_f4_kff_2026"]
    }
  ],
  "groups": [],
  "topics": [],
  "claims": [
    {
      "id": "aid_f4_claim_shelton",
      "topicId": "aid_topic_development",
      "parentClaimId": "aid_claim_pepfar_mortality",
      "stance": "refines",
      "text": "Bendavid and colleagues' projection of PEPFAR-associated adult deaths averted is probably too high, because it applied essentially the same 15% mortality reduction to Nigeria and Ethiopia, where HIV prevalence is much lower, instead of weighting by prevalence and population size.",
      "claimant": {
        "name": "James D. Shelton",
        "kind": "person",
        "wikidata": null,
        "description": "Physician at the Bureau for Global Health, US Agency for International Development (affiliation as printed in JAMA)",
        "source": "src_aid_f4_shelton_2012"
      },
      "madeAt": 2012,
      "steelman": "Nigeria and Ethiopia together hold 60% of the population of the 9 focus countries but have HIV prevalence of 3.6% and 1.4%, against an average of 8.5% in the other 7. If treatment numbers there are similar to the smaller countries, a uniform 15% mortality reduction would inflate the total.",
      "falsifiableBy": "Country-specific re-estimation showing that the deaths-averted estimates for Nigeria and Ethiopia were already well below 15% and correctly weighted by prevalence and population.",
      "evidence": [
        {
          "sourceId": "src_aid_f4_shelton_2012",
          "direction": "for",
          "relevance": 0.9,
          "locator": "Letter, first paragraph",
          "note": "States the analysis may have overestimated the association; Nigeria and Ethiopia are 60% of focus-country population with prevalence 3.6% and 1.4% versus an 8.5% average elsewhere; eTable 3 projected essentially the same 15% reduction."
        },
        {
          "sourceId": "src_aid_f4_reply_2012",
          "direction": "against",
          "relevance": 0.8,
          "locator": "Reply, first paragraph",
          "note": "Authors say the concern is only relevant to the deaths-averted estimate, not the main risk estimate. Country-specific deaths-averted estimates ranged from 2.4% to 17.4%. They call his low-prevalence point well taken and stress uncertainty: 95% CI 443,300 to 1,808,500, point estimate 740,800."
        }
      ]
    },
    {
      "id": "aid_f4_claim_gaumer_acm",
      "topicId": "aid_topic_development",
      "parentClaimId": "aid_claim_pepfar_mortality",
      "stance": "supports",
      "text": "PEPFAR presence was associated with a 10-21% reduction in all-cause mortality across 90 recipient countries over 2004-2018, with larger reductions where funding and planning were most intensive, suggesting spillover benefits beyond HIV.", [nih](https://pmc.ncbi.nlm.nih.gov/articles/PMC10796053)
      "claimant": {
        "name": "Gary Gaumer",
        "kind": "person",
        "wikidata": null,
        "description": "Lead author, Institute for Global Health and Development, Heller School, Brandeis University",
        "source": "src_aid_f4_gaumer_2024"
      },
      "madeAt": 2024,
      "steelman": "Across five model specifications on a 157-country panel, every all-PEPFAR estimate is negative and significant. Effects scale with funding intensity (16.5-27.4% in high-spending countries against 5.5-14.0% in low-spending ones), and the authors report that the parallel-trends tests on pre-2004 data were upheld.", [nih](https://pmc.ncbi.nlm.nih.gov/articles/PMC10796053)
      "falsifiableBy": "A design that controls for country-specific post-2003 health policies, or uses staggered or alternative difference-in-differences estimators, and finds no significant all-cause mortality effect.",
      "evidence": [
        {
          "sourceId": "src_aid_f4_gaumer_2024",
          "direction": "for",
          "relevance": 0.9,
          "locator": "Abstract; Table 2, Approximate % reduction in ACM row",
          "note": "All PEPFAR 10.2-21.0%; COP 14.7-24.5%; high intensity 16.5-27.4%; low intensity 5.5-14.0%; mean 2004 ACM 10.5 per 1,000 in PEPFAR countries." [nih](https://pmc.ncbi.nlm.nih.gov/articles/PMC10796053)
        },
        {
          "sourceId": "src_aid_f4_gaumer_2024",
          "direction": "against",
          "relevance": 0.6,
          "locator": "Table 2, Model 5; Results and Strengths and limitations sections",
          "note": "With yearly domestic health spending added, the coefficients drop to -1.072 (all PEPFAR) and are not significant for the medium (-0.638) and low (-0.527) spending cohorts. The Hausman test found the time-varying covariates endogenous, and the authors say the effect could be over- or underestimated." [nih](https://pmc.ncbi.nlm.nih.gov/articles/PMC10796053)
        },
        {
          "sourceId": "src_aid_f4_kff_2021",
          "direction": "for",
          "relevance": 0.7,
          "locator": "Findings section",
          "note": "Same research team's earlier brief: ACM 20.4% lower than expected; 26.6% in high-spending countries; 25.7% in COP versus 16.6% in non-COP countries. KFF cautions that there may be other unobserved differences between control and PEPFAR countries."
        },
        {
          "sourceId": "src_aid_f4_kff_2026",
          "direction": "for",
          "relevance": 0.7,
          "locator": "Findings, first subsection",
          "note": "Extending the analysis to 2004-2022, ACM was 2.5 deaths per 1,000 lower than expected, a 23.4% reduction from the 2004 baseline; 28.0% in COP countries." [kff](https://www.kff.org/global-health-policy/assessing-pepfars-health-spillover-effects-beyond-hiv-an-update/)
        }
      ]
    },
    {
      "id": "aid_f4_claim_kff_spillover",
      "topicId": "aid_topic_development",
      "parentClaimId": "aid_claim_pepfar_mortality",
      "stance": "refines",
      "text": "PEPFAR's health effects extend beyond HIV: its investments were associated with significantly lower maternal and child mortality and higher childhood immunization in recipient countries, persisting through 2022.", [kff](https://www.kff.org/global-health-policy/assessing-pepfars-health-spillover-effects-beyond-hiv-an-update/)
      "claimant": {
        "name": "KFF",
        "kind": "organization",
        "wikidata": null,
        "description": "US health policy research organization; KFF Global Health and HIV Policy program authored the analyses with academic partners",
        "source": "src_aid_f4_kff_2026"
      },
      "madeAt": 2026,
      "steelman": "Over 2004-2022, maternal mortality was 119.1 per 100,000 live births lower than expected (29.1%) and child mortality 30 per 1,000 live births lower (38.0%), with larger effects in COP countries (31.3% and 40.3%). [kff](https://www.kff.org/global-health-policy/assessing-pepfars-health-spillover-effects-beyond-hiv-an-update/) The peer-reviewed BMJ Open version found no crowding out across seven indicators.", [nih](https://pmc.ncbi.nlm.nih.gov/articles/PMC10748962)
      "falsifiableBy": "Analyses showing that maternal and child mortality declines in PEPFAR countries are explained by unobserved country differences or other donors' programmes, or showing displacement of non-HIV services.",
      "evidence": [
        {
          "sourceId": "src_aid_f4_kff_2026",
          "direction": "for",
          "relevance": 0.8,
          "locator": "Findings, second subsection",
          "note": "Maternal mortality ratio 119.1 per 100,000 lower (29.1%); child mortality 30 per 1,000 lower (38.0%); COP countries 31.3% and 40.3%." [kff](https://www.kff.org/global-health-policy/assessing-pepfars-health-spillover-effects-beyond-hiv-an-update/)
        },
        {
          "sourceId": "src_aid_f4_gaumer_bmjopen_2023",
          "direction": "for",
          "relevance": 0.8,
          "locator": "Abstract, Results and Conclusions",
          "note": "Large, favourable effects on childhood immunisation, child mortality and maternal mortality in all segments of recipient countries; no evidence of crowding out." [nih](https://pmc.ncbi.nlm.nih.gov/articles/PMC10748962)
        },
        {
          "sourceId": "src_aid_f4_gaumer_bmjopen_2023",
          "direction": "against",
          "relevance": 0.5,
          "locator": "Introduction, literature review paragraphs",
          "note": "The paper itself notes earlier studies found PEPFAR not significantly associated with infant or under-5 mortality, HIV funding associated with reduced immunizations, and inconclusive early spillover results." [nih](https://pmc.ncbi.nlm.nih.gov/articles/PMC10748962)
        }
      ]
    },
    {
      "id": "aid_f4_claim_bendavid_2009",
      "topicId": "aid_topic_development",
      "parentClaimId": null,
      "stance": null,
      "text": "After 4 years of PEPFAR activity, HIV-related deaths fell faster in the African focus countries than in control countries, but trends in adult HIV prevalence did not differ.", [annals](https://annals.org/aim/fullarticle/744499/president-s-emergency-plan-aids-relief-africa-evaluation-outcomes)
      "claimant": {
        "name": "Eran Bendavid",
        "kind": "person",
        "wikidata": null,
        "description": "Lead author, Stanford University (with Jayanta Bhattacharya)",
        "source": "src_aid_f4_annals_2009"
      },
      "madeAt": 2009,
      "steelman": "Using 451 country-year observations from 12 focus and 29 control countries, the authors found the 2004-2007 difference significant (10.5%, P = 0.001), while pre-2003 trends in HIV-related deaths did not differ, and estimates were stable after sensitivity analysis.", [annals](https://annals.org/aim/fullarticle/744499/president-s-emergency-plan-aids-relief-africa-evaluation-outcomes)
      "falsifiableBy": "Evidence that focus-country selection or other concurrent programmes, rather than PEPFAR, account for the post-2004 divergence in HIV-related deaths.",
      "evidence": [
        {
          "sourceId": "src_aid_f4_annals_2009",
          "direction": "for",
          "relevance": 0.9,
          "locator": "Abstract, Results and Conclusion",
          "note": "Annual change in HIV-related deaths 10.5% lower in focus countries 2004-2007 (P = 0.001); prevalence change did not significantly differ." [annals](https://annals.org/aim/fullarticle/744499/president-s-emergency-plan-aids-relief-africa-evaluation-outcomes)
        },
        {
          "sourceId": "src_aid_f4_annals_2009",
          "direction": "against",
          "relevance": 0.5,
          "locator": "Abstract, Limitation; summary Caution",
          "note": "Focus countries were not selected at random, and many factors other than PEPFAR could have contributed to the findings." [annals](https://annals.org/aim/fullarticle/744499/president-s-emergency-plan-aids-relief-africa-evaluation-outcomes)
        }
      ]
    }
  ],
  "openQuestions": [
    "add aid_f4_shelton_exchange to group aid_group_pepfar_evidence",
    "add aid_f4_gaumer_2024 to group aid_group_pepfar_evidence",
    "add aid_f4_kff_2021 to group aid_group_pepfar_evidence",
    "add aid_f4_kff_2026 to group aid_group_pepfar_evidence",
    "add aid_f4_bmjopen_2023 to group aid_group_pepfar_evidence",
    "add aid_f4_annals_2009 to group aid_group_pepfar_evidence",
    "add evidence src_aid_f4_reply_2012 to aid_claim_pepfar_mortality: for, 0.6, Reply first paragraph, authors maintain the main mortality risk estimate is unaffected and give point estimate 740,800 deaths averted (95% CI 443,300 to 1,808,500)",
    "add evidence src_aid_f4_gaumer_2024 to aid_claim_pepfar_mortality: for, 0.7, Discussion and Strengths and limitations, authors say their estimates are similar in size to Bendavid (2012) and attribute 10-21% ACM decline to PEPFAR", [nih](https://pmc.ncbi.nlm.nih.gov/articles/PMC10796053)
    "add evidence src_aid_f4_gaumer_bmjopen_2023 to aid_claim_pepfar_mortality: against, 0.3, Introduction final literature paragraph, describes the 2003-2008 DHS study's all-cause reductions beyond HIV deaths as not statistically significant and deemed inconclusive by its authors", [nih](https://pmc.ncbi.nlm.nih.gov/articles/PMC10748962)
    "add evidence src_aid_f4_gaumer_2024 to aid_claim_pepfar_replication: for, 0.4, Discussion, independent country-panel design finds ACM reductions consistent with the replicated finding",
    "NOT OPENED: https://www.wikidata.org/wiki/Q36209860 fetch failed (site cache-only); the helper reports that search snippets show it as HIV development assistance and adult mortality in Africa, JAMA 2012, authors Bendavid, Holmes, Bhattacharya, Miller, DOI 10.1001/JAMA.2012.2001. Not verified by me, so no correction for aid_health is sent.",
    "NOT OPENED: https://www.wikidata.org/wiki/Q24627714 fetch failed (site cache-only); the helper reports that snippets show The President's Emergency Plan for AIDS Relief in Africa: an evaluation of outcomes, Annals of Internal Medicine, 19 May 2009, DOI 10.7326/0003-4819-150-10-200905190-00117. [wikidata](https://www.wikidata.org/wiki/Q24627714) Candidate wikidata for aid_f4_annals_2009 once opened.",
    "NOT OPENED: https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0233948 reader comments tab for Hein, Bagenda and Luo 2020 not loaded (helper hit rate limits); no reply by Bendavid et al. found in searches. This is not evidence that no reply exists.",
    "NOT OPENED: https://journals.plos.org/globalpublichealth/article?id=10.1371/journal.pgph.0002467 only metadata rendered.",
    "NOT OPENED: https://www.kff.org/more-about-us/ only navigation rendered (second attempt failed); KFF funding model not verified on its own site.",
    "NOT OPENED: https://jamanetwork.com/journals/jamanetworkopen/fullarticle/2749781 Barnhart et al. 2019, PEPFAR PMTCT funding and child mortality in Kenya; only metadata and author list rendered.",
    "NOT OPENED: https://pubmed.ncbi.nlm.nih.gov/19349625/ blocked by a captcha.",
    "NOT OPENED: https://www.ncbi.nlm.nih.gov/pmc/articles/PMC2895577/ Duber et al. 2010 J Int AIDS Soc, no-association study of PEPFAR and national health indicators; candidate for an opposing claim.", [nih](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC2895577/)
    "FUNDERS: src_aid_f4_annals_2009 - the opened Annals page shows grant support from the Agency for Healthcare Research and Quality (training grant, Bendavid) and the National Institute on Aging (Bhattacharya); conflicts none disclosed. Stanford FSI's abstract page for the paper (search snippet, not opened) lists Primary Funding Source: Agency for Healthcare Research and Quality.",
    "FUNDERS: src_aid_f4_gaumer_2024 - funding statement not in the rendered PMC body. The PLOS Global Public Health article page's funding statement, seen in a search snippet (the full fetch was cut off before it), reads: produced in part with funding from the Bill and Melinda Gates Foundation to AN under grant INV-046299, from Palladium International, LLC to AN under subcontract number 217730-Brandeis-01, and Prime Contract number 2021-002516 from the Global Fund to Fight AIDS. The helper reports the same; AN is Allyala Nandakumar.",
    "FUNDERS: src_aid_f4_gaumer_bmjopen_2023 - funding statement not reached in the rendered text. The helper reports the same three funders and numbers from a search snippet (unverified).",
    "FUNDERS: src_aid_f4_kff_2021 and src_aid_f4_kff_2026 - KFF funding model not verified on a page I opened. KFF's External Funding page (last modified 2026-09-24; opened by the enricher, not by me) says external funding represents about 30% of its overall operating budget and mostly comes from foundations and a small number of individual donors. KFF's How to Cite Us page (search snippet) says it does not accept government or corporate funding and that about 70% of its operating budget comes from its large endowment. Note that KFF's Jennifer Kates co-authored Gaumer et al. 2024 and 2023.", [nih](https://pmc.ncbi.nlm.nih.gov/articles/PMC10796053)
    "FUNDERS: src_aid_f4_shelton_2012 and src_aid_f4_reply_2012 - letters; no funding statement visible in the rendered text.",
    "possible duplicate: aid_f4_kff_2021 and aid_f4_gaumer_2024 report overlapping analyses by the same team (the 2021 brief's final-model estimates versus the paper's five-model ranges).",
    "PEPFAR STATUS: still to do - open the Wikidata items and send the aid_health wikidata correction; check the PLOS ONE comments tab for Hein et al. 2020; open the Gaumer 2024 and BMJ Open funding statements; open KFF's funding page; open Barnhart et al. 2019 (Kenya PMTCT, infant mortality) and Duber et al. 2010 (opposing evidence); review the full text of the JAMA letters; consider the 2016 Bendavid review on spillovers."
  ]
}
```