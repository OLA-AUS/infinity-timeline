# Run F delta, Bundle 10 ("alliances-and-aid"): 2020 PLOS ONE replication of the PEPFAR adult-mortality study

The 2020 PLOS ONE paper is Hein, Bagenda and Luo, "The President's Emergency Plan for AIDS Relief and adult mortality: A replication study of HIV development assistance effects in Sub-Saharan African countries" (PLoS ONE 15(10):e0233948, 26 Oct 2020). [nih](https://pubmed.ncbi.nlm.nih.gov/33104731/) It independently reproduced the 2012 JAMA finding that PEPFAR focus countries saw a larger fall in all-cause adult mortality, and its authors "cautiously agree" with the original conclusion. [3ieimpact](https://www.3ieimpact.org/evidence-hub/publications/replication-papers/pepfar-and-adult-mortality-replication-study-hiv) [nih](https://pmc.ncbi.nlm.nih.gov/articles/PMC7588097/)

## TL;DR
- The aid_health event (16 May 2012) is confirmed as Bendavid, Holmes, Bhattacharya and Miller, JAMA 307(19):2060-2067, DOI 10.1001/jama.2012.2001. Its fully adjusted odds ratio of adult death in focus vs non-focus countries for 2004-2008 was 0.84 (95% CI 0.72-0.99; P = .03).
- The 2020 PLOS ONE replication (3ie-funded, data and code supplied by Bendavid) re-estimated the same model at 0.84 (95% CI 0.72-0.97; p = 0.02). On the shorter 2000-2006 window used by a conflicting 2010 study, the fully adjusted estimate was 0.87 (95% CI 0.75-1.01; p = 0.07), which falls just short of significance.
- The new claim is therefore a supporting child claim, with caveats. The replication could not test the Tanzania/Rwanda district analysis, could not separate HIV from non-HIV deaths, and kept the original exclusion of Botswana and South Africa. No reply by the original authors was found.

## Key findings
- **Design:** The paper has three parts: a push-button replication using the authors' code and cleaned data, a pure replication from the paper's description, and a "measurement and estimation analysis" (MEA) that applies the original model to the 2000-2006 window used by Duber et al. (2010). [nih](https://pmc.ncbi.nlm.nih.gov/articles/PMC7588097/) [nih](https://pmc.ncbi.nlm.nih.gov/articles/PMC7588097/) The model is a logistic difference-in-differences with country and year fixed effects and clustered robust standard errors. It was run in SAS 9.4 SURVEYLOGISTIC and Stata 14.1. [3ieimpact](https://www.3ieimpact.org/sites/default/files/2018-12/rps15-pepfar-adult-mortality.pdf)
- **Data:** Demographic and Health Survey sibling-survival data covering 27 African countries (9 focus, 18 non-focus) from 1998 to 2008. [nih](https://pmc.ncbi.nlm.nih.gov/articles/PMC3434229) The number of observations and deaths matched the original exactly (Table 1). [3ieimpact](https://www.3ieimpact.org/sites/default/files/2018-12/rps15-pepfar-adult-mortality.pdf)
- **Findings:** The unadjusted OR was 0.80 (0.68-0.95), the country-adjusted OR 0.82 (0.72-0.95) and the fully adjusted OR 0.84 (0.72-0.97). [nih](https://pmc.ncbi.nlm.nih.gov/articles/PMC7588097/) Age-adjusted mortality in 2008 was 4.0 per 1,000 adults (3.4-4.8) in focus countries and 6.8 (6.2-7.6) in non-focus countries, against the original 4.1 and 6.9. For 2000-2006 the unadjusted OR was 0.86 (0.74-1.00; p 0.04), the country-adjusted OR 0.86 (0.76-0.97; p 0.02) and the fully adjusted OR 0.87 (0.75-1.01; p 0.07). [doaj](https://doaj.org/article/41d34a8a1b6c4bbc9b493b115b85e3a3) [3ieimpact](https://www.3ieimpact.org/sites/default/files/2018-12/rps15-pepfar-adult-mortality.pdf) [nih](https://pmc.ncbi.nlm.nih.gov/articles/PMC7588097/)
- **Deaths averted:** The 3ie report's replicated total for deaths averted in 2004-2008 is 930.1 thousand, against the original 740.8 thousand (95% CI 443.3-1,808.5). [nih](https://pmc.ncbi.nlm.nih.gov/articles/PMC3434229) The replicators attribute the gap mainly to Mozambique and Rwanda, and to ambiguity in the original prediction procedure. [3ieimpact](https://www.3ieimpact.org/sites/default/files/2018-12/rps15-pepfar-adult-mortality.pdf)
- **Authors' own caveats:** The replication excluded Botswana and South Africa, as the original did, which "could affect the significance" of the main findings. The district-level data were unavailable. The authors could not say whether the mortality decline came through HIV deaths. They did not update the analysis with newer data. [plos](https://journals.plos.org/plosone/article?id=10.1371%2Fjournal.pone.0233948) [nih](https://pmc.ncbi.nlm.nih.gov/articles/PMC7588097/)
- **Context:** In 2009 Bendavid and Bhattacharya, using modelled UNAIDS data in the Annals of Internal Medicine, found HIV-related deaths 10.5% lower in focus countries (95% CI -16.6 to -4.4; p = 0.001) during 2004-2007. [acpjournals](https://www.acpjournals.org/doi/10.7326/0003-4819-150-10-200905190-00117) [nih](https://pmc.ncbi.nlm.nih.gov/articles/PMC2892894/) [researchgate](https://www.researchgate.net/publication/24260672_The_President's_Emergency_Plan_for_AIDS_Relief_in_Africa_An_Evaluation_of_Outcomes) Duber et al. (2010) found no significant focus vs non-focus difference in 13 of 14 WHO health indicators over 2000-2006. [springer](https://link.springer.com/article/10.1186/1758-2652-13-21) [3ieimpact](https://www.3ieimpact.org/sites/default/files/2018-12/rps15-pepfar-adult-mortality.pdf) [3ieimpact](https://3ieimpact.org/evidence-hub/replication-studies-status/hiv-development-assistance-and-adult-mortality-africa)

## Caveats
- **Stake and track record:** Co-author Charles B. Holmes was at the Office of the US Global AIDS Coordinator, which runs PEPFAR. [jamanetwork](https://jamanetwork.com/journals/jama/fullarticle/1157487) The JAMA paper states that its views are not the State Department's and that the authors had no conflicts. [nih](https://pmc.ncbi.nlm.nih.gov/articles/PMC3434229) The replication was independent: a different team, funding from 3ie and the Gates Foundation, and no competing interests declared. [nih](https://pmc.ncbi.nlm.nih.gov/articles/PMC7588097/)
- **Where the reading comes from:** My own fetch of the 3ie report PDF stopped at about p.24. Its Discussion, Limitations, Conclusions and Appendix B (the push-button report) were read in this run by the research subagent and are flagged as such in the source notes.
- **Not checked:** The PLOS "Comments" tab could not be loaded, so an online reader comment from the original authors cannot be fully excluded.
- **Inconsistencies inside the PLOS paper:**
  - The abstract cites the original CI (0.72-0.99) and frames the window as "1998-2008", while the paper's own Table 3 gives 0.72-0.97 for the 2004-2008 treatment period. [repec](https://ideas.repec.org/a/plo/pone00/0233948.html) [nih](https://pmc.ncbi.nlm.nih.gov/articles/PMC7588097/)
  - The abstract gives p = 0.06 for the 2000-2006 estimate, while Table 5 gives 0.07. [doaj](https://doaj.org/article/41d34a8a1b6c4bbc9b493b115b85e3a3) [nih](https://pmc.ncbi.nlm.nih.gov/articles/PMC7588097/)

```json
{
  "bundle": "alliances-and-aid",
  "researchedAt": "2026-12-03",
  "scope": "delta: Run F PEPFAR replication - adds the 2020 PLOS ONE replication (Hein, Bagenda, Luo) of the 2012 JAMA PEPFAR adult-mortality study, linked to aid_health, with two new claims on aid_topic_development and supporting sources (3ie Replication Paper 15, JAMA 2012, Annals 2009, JIAS 2010).",
  "sources": [
    {
      "id": "aid_src_hein2020_plosone",
      "title": "The President's Emergency Plan for AIDS Relief and adult mortality: A replication study of HIV development assistance effects in Sub-Saharan African countries",
      "type": "peer_reviewed",
      "authors": ["Nicholas A. Hein", "Danstan S. Bagenda", "Jiangtao Luo"],
      "publisher": "PLOS ONE (Public Library of Science)",
      "publishedAt": 2020,
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7588097/",
      "isbn": null,
      "doi": "10.1371/journal.pone.0233948",
      "funders": ["International Initiative for Impact Evaluation (3ie)", "Bill & Melinda Gates Foundation"],
      "notes": "PMC full text opened and read through all body sections (Abstract, 1 Introduction, 2 Methods, 3 Results, 4 Discussion, 5 Limitations, 6 Conclusions, Funding Statement); the fetched copy was cut off inside the reference list. PLoS ONE 15(10):e0233948. Received 13 May 2018, accepted 17 May 2020, published 26 Oct 2020. Academic editor Robyn M Stuart. Competing interests: none declared. Data and code are on Harvard Dataverse (replication_studies)."
    },
    {
      "id": "aid_src_3ie_rps15_2018",
      "title": "PEPFAR and adult mortality: a replication study of HIV development assistance effects in Sub-Saharan African countries (3ie Replication Paper 15)",
      "type": "preprint",
      "authors": ["Nicholas A. Hein", "Danstan S. Bagenda", "Jiangtao Luo"],
      "publisher": "International Initiative for Impact Evaluation (3ie)",
      "publishedAt": 2018,
      "url": "https://www.3ieimpact.org/sites/default/files/2018-12/rps15-pepfar-adult-mortality.pdf",
      "isbn": null,
      "doi": "10.23846/RPS0015",
      "funders": ["3ie Replication Program", "Bill & Melinda Gates Foundation"],
      "notes": "Grey-literature report dated February 2018, the precursor to the PLOS ONE paper. The lead's fetch was cut off around p.24 (inside 3.1.2 Results). Sections 4 Discussion, 5 Limitations, 6 Conclusions and Appendix B (push-button replication report) were read in this run by the research subagent. Front matter says 3ie invites formal replies from the original authors."
    },
    {
      "id": "aid_src_3ie_rps15_landing",
      "title": "PEPFAR and adult mortality: a replication study of HIV development assistance effects in Sub-Saharan African countries (3ie landing page)",
      "type": "primary_document",
      "authors": ["International Initiative for Impact Evaluation (3ie)"],
      "publisher": "International Initiative for Impact Evaluation (3ie)",
      "publishedAt": null,
      "url": "https://www.3ieimpact.org/evidence-hub/publications/replication-papers/pepfar-and-adult-mortality-replication-study-hiv",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Funder's summary page, opened in full. It links the paper, the Dataverse code and the DOI 10.23846/RPS0015. No original-author reply is linked. Undated."
    },
    {
      "id": "aid_src_bendavid2012_jama",
      "title": "HIV Development Assistance and Adult Mortality in Africa",
      "type": "peer_reviewed",
      "authors": ["Eran Bendavid", "Charles B. Holmes", "Jay Bhattacharya", "Grant Miller"],
      "publisher": "JAMA (American Medical Association)",
      "publishedAt": 2012,
      "url": "https://jamanetwork.com/journals/jama/fullarticle/1157487",
      "isbn": null,
      "doi": "10.1001/jama.2012.2001",
      "funders": [],
      "notes": "Publisher full text opened (Abstract, Methods, Results, Comment, references). The Article Information and funding block did not render; funders are recorded on aid_src_bendavid2012_jama_pmc. JAMA 307(19):2060-2067, published online 16 May 2012. Holmes was affiliated with the Office of the US Global AIDS Coordinator, US Department of State. Confirms the likely identity of aid_health."
    },
    {
      "id": "aid_src_bendavid2012_jama_pmc",
      "title": "HIV Development Assistance and Adult Mortality in Africa (NIH author manuscript)",
      "type": "peer_reviewed",
      "authors": ["Eran Bendavid", "Charles Holmes", "Jay Bhattacharya", "Grant Miller"],
      "publisher": "PubMed Central (author manuscript of JAMA 2012;307(19):2060-2067)",
      "publishedAt": 2012,
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3434229/",
      "isbn": null,
      "doi": "10.1001/jama.2012.2001",
      "funders": ["National Institute of Allergy and Infectious Diseases (K01-AI084582)", "Dr. George Rosenkranz Prize for Health Care Research in Developing Countries", "National Institute of Child Health and Development", "National Institute of Aging", "Center on the Demography and Economics of Health and Aging (P30-AG17253)"],
      "notes": "Author manuscript opened in full, including Acknowledgments. It states that funders had no role and that the findings do not represent the views of the US Department of State, and the authors declare no conflicts of interest. The manuscript abstract omits the Rwanda OR that appears in the published abstract."
    },
    {
      "id": "aid_src_bendavid2009_annals",
      "title": "PEPFAR in Africa: An Evaluation of Outcomes",
      "type": "peer_reviewed",
      "authors": ["Eran Bendavid", "Jayanta Bhattacharya"],
      "publisher": "Annals of Internal Medicine (PMC author manuscript)",
      "publishedAt": 2009,
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC2892894/",
      "isbn": null,
      "doi": "10.7326/0003-4819-150-10-200905190-00117",
      "funders": ["Agency for Healthcare Research and Quality (training grant)"],
      "notes": "PMC author manuscript opened; the fetched copy was cut off in Results after Table 3. Ann Intern Med 150(10):688-695, issue date 19 May 2009. Study covers 12 focus and 29 control countries over 1997-2007 using UNAIDS modelled data."
    },
    {
      "id": "aid_src_duber2010_jias",
      "title": "Is there an association between PEPFAR funding and improvement in national health indicators in Africa? A retrospective study",
      "type": "peer_reviewed",
      "authors": ["Herbert C. Duber", "Thomas J. Coates", "Greg Szekeras", "Amy H. Kaji", "Roger J. Lewis"],
      "publisher": "Journal of the International AIDS Society (BioMed Central)",
      "publishedAt": 2010,
      "url": "https://link.springer.com/article/10.1186/1758-2652-13-21",
      "isbn": null,
      "doi": "10.1186/1758-2652-13-21",
      "funders": [],
      "notes": "Springer page opened; the fetched copy was cut off in the Background section, so only the abstract and introduction were read. Funders were not seen. Published 12 June 2010."
    }
  ],
  "events": [
    {
      "id": "aid_pepfar_replication_2020",
      "title": "PLOS ONE publishes independent replication of the PEPFAR adult-mortality study",
      "summary": "Hein, Bagenda and Luo re-ran the 2012 JAMA difference-in-differences analysis of PEPFAR and all-cause adult mortality on the original DHS sibling data (27 African countries, 1998-2008). The fully adjusted OR was 0.84 (95% CI 0.72-0.97) vs 0.84 (0.72-0.99) in the original, and the authors cautiously endorsed the finding. On the 2000-2006 window of a conflicting 2010 study, the fully adjusted OR was 0.87 (0.75-1.01).",
      "field": "medicine",
      "kind": "other",
      "date": {"earliest": "2020-10-26", "latest": "2020-10-26", "precision": "day"},
      "end": null,
      "dateNote": "Published online 26 Oct 2020 (received 13 May 2018, accepted 17 May 2020). The same analysis first appeared as 3ie Replication Paper 15, dated February 2018.",
      "place": null,
      "wikidata": null,
      "sources": ["aid_src_hein2020_plosone", "aid_src_3ie_rps15_2018", "aid_src_3ie_rps15_landing"],
      "tags": ["PEPFAR", "replication", "HIV", "adult mortality", "development assistance for health", "3ie"]
    }
  ],
  "links": [
    {
      "from": "aid_pepfar_replication_2020",
      "to": "aid_health",
      "type": "response_to",
      "note": "Pure and push-button replication of Bendavid et al. (JAMA 2012) using data and code supplied by Bendavid; Acknowledgments thank him for 'providing the data and original computing programs'.",
      "sources": ["aid_src_hein2020_plosone", "aid_src_bendavid2012_jama"]
    }
  ],
  "groups": [
    {
      "id": "aid_group_pepfar_evidence",
      "title": "Evidence on PEPFAR's health effects",
      "description": "Studies estimating whether US HIV assistance under PEPFAR lowered mortality in African focus countries, and their re-examinations.",
      "eventIds": ["aid_health", "aid_pepfar_replication_2020"]
    }
  ],
  "topics": [],
  "claims": [
    {
      "id": "aid_claim_pepfar_mortality",
      "topicId": "aid_topic_development",
      "parentClaimId": null,
      "stance": null,
      "text": "Between 2004 and 2008, all-cause adult mortality declined more in PEPFAR's African focus countries than in non-focus countries; this is robust evidence that a large health-aid programme was associated with lower mortality.",
      "claimant": {
        "name": "Eran Bendavid, Charles B. Holmes, Jay Bhattacharya and Grant Miller",
        "kind": "group",
        "wikidata": null,
        "description": "Authors of the 2012 JAMA study (Stanford University; Office of the US Global AIDS Coordinator; NBER)",
        "source": "aid_src_bendavid2012_jama"
      },
      "madeAt": "2012-05-16",
      "steelman": "The study uses person-level DHS sibling histories for 1,538,612 adults and 60,303 deaths across 27 countries, rather than modelled aggregates. It applies a difference-in-differences design with country and year fixed effects, clustered errors and time-varying covariates. The fully adjusted OR is 0.84 (95% CI 0.72-0.99). The trend checks show a decline relative to pre-existing trends, and within-country analyses give a dose-response (Tanzania OR 0.83, 0.72-0.97; Rwanda 0.75, 0.56-0.99).",
      "falsifiableBy": "The claim would fail if analyses that include the omitted high-prevalence focus countries (Botswana, South Africa), or that model epidemic-phase offset or pre-trends explicitly (event-study or synthetic control), found no relative decline in focus countries in 2004-2008. It would also fail if re-analysis with DHS sampling weights or later survey rounds erased the association.",
      "evidence": [
        {"sourceId": "aid_src_bendavid2012_jama", "direction": "supports", "relevance": 0.95, "locator": "Abstract (Results); Results - Cross-Country Analyses; Table 3", "note": "Unadjusted OR 0.80 (0.68-0.95); country-adjusted 0.83 (0.72-0.95); fully adjusted 0.84 (0.72-0.99), P = .03. Age-adjusted mortality per 1,000 adults: 8.3 (8.0-8.6) vs 8.5 (8.3-8.7) in 2003; 4.1 (3.6-4.6) vs 6.9 (6.3-7.5) in 2008."},
        {"sourceId": "aid_src_bendavid2012_jama", "direction": "supports", "relevance": 0.6, "locator": "Results - Spillover Mortality Effects; Comment", "note": "Estimated 740,914 all-cause adult deaths averted 2004-2008 (95% CI 443,318-1,808,601) vs 631,338 HIV-specific (249,026-1,060,253). The authors write that PEPFAR 'may be the clearest demonstration of aid's effectiveness in recent years'."},
        {"sourceId": "aid_src_bendavid2012_jama", "direction": "opposes", "relevance": 0.5, "locator": "Comment (limitations paragraphs)", "note": "The authors' own caveats: confounding by epidemic phase ('cannot fully rule out the possibility of phase offset'); sibling-survival recall bias; Botswana, South Africa and Cote d'Ivoire excluded; spillover beyond HIV deaths not established because the CIs overlap broadly."},
        {"sourceId": "aid_src_bendavid2012_jama_pmc", "direction": "supports", "relevance": 0.3, "locator": "Acknowledgments (Funding/Support; Role of the Funding Organization)", "note": "NIH and other funders listed; funders had no role in the study. The findings do not represent State Department views."},
        {"sourceId": "aid_src_bendavid2009_annals", "direction": "supports", "relevance": 0.5, "locator": "Abstract (Results); Results - Number of Deaths from HIV/AIDS; Table 3", "note": "Earlier study using UNAIDS modelled data: in 2004-2007 the annual change in HIV-related deaths was 10.5 percentage points lower in 12 focus countries than in 29 controls (95% CI -16.6 to -4.4; p = 0.001). The prevalence trend did not differ."},
        {"sourceId": "aid_src_duber2010_jias", "direction": "opposes", "relevance": 0.6, "locator": "Abstract (Results; Conclusions)", "note": "WHO country aggregates, 2000 vs 2006: no significant focus vs non-focus difference in fractional change for 13 of 14 health indicators. The authors conclude vertical programmes 'may have little or no impact' on untargeted outcomes."}
      ]
    },
    {
      "id": "aid_claim_pepfar_replication",
      "topicId": "aid_topic_development",
      "parentClaimId": "aid_claim_pepfar_mortality",
      "stance": "supports",
      "text": "An independent replication on the original data reproduces the PEPFAR adult-mortality association (fully adjusted OR 0.84, 95% CI 0.72-0.97). The replicators cautiously agree with it, while noting that the effect is borderline on the shorter 2000-2006 window and that the HIV versus non-HIV mechanism cannot be established.",
      "claimant": {
        "name": "Nicholas A. Hein, Danstan S. Bagenda and Jiangtao Luo",
        "kind": "group",
        "wikidata": null,
        "description": "Biostatisticians at the University of Nebraska Medical Center and Eastern Virginia Medical School; 3ie-funded replication team",
        "source": "aid_src_hein2020_plosone"
      },
      "madeAt": "2020-10-26",
      "steelman": "A different team with separate funding reproduced every observation and death count. Its push-button results matched its pure replication exactly. The main OR is unchanged at 0.84, with a slightly narrower CI, and the result holds in leave-one-out runs. The 2000-2006 point estimate of 0.87 lies inside the original CI, which suggests the null in Duber et al. reflects less power and aggregated data rather than no effect.",
      "falsifiableBy": "The claim would be undermined if a replication incorporating the DHS sampling weights (not supplied to the replicators), the unavailable Tanzania/Rwanda district data, or Botswana and South Africa produced a fully adjusted OR whose CI clearly includes 1. The same applies if extending the series beyond 2008 reversed the direction.",
      "evidence": [
        {"sourceId": "aid_src_hein2020_plosone", "direction": "supports", "relevance": 0.95, "locator": "3. Results - Pure replication results; Table 3", "note": "Replicated ORs: unadjusted 0.80 (0.68-0.95), p 0.01; country-adjusted 0.82 (0.72-0.95), p 0.01; fully adjusted 0.84 (0.72-0.97), p 0.02. Age-adjusted 2008 mortality per 1,000 adults: 4.0 (3.4-4.8) focus vs 6.8 (6.2-7.6) non-focus. 'Our replication study supports the findings of BHBM' (6. Conclusions)."},
        {"sourceId": "aid_src_hein2020_plosone", "direction": "supports", "relevance": 0.7, "locator": "3. Results - MEA results; Table 5; 4. Discussion", "note": "Original model on the 2000-2006 window: unadjusted 0.86 (0.74-1.00), p 0.04; country-adjusted 0.86 (0.76-0.97), p 0.02; fully adjusted 0.87 (0.75-1.01), p 0.07. The abstract gives p = 0.06. Linear-trend models point the same way but are non-significant."},
        {"sourceId": "aid_src_hein2020_plosone", "direction": "opposes", "relevance": 0.5, "locator": "4. Discussion; 5. Limitations; 6. Conclusions", "note": "Authors' caveats: district-level Tanzania/Rwanda data unobtainable; Botswana and South Africa excluded, which 'could affect the significance of the main findings'; 'unable to state whether the decrease in all-cause mortality was because of' lower HIV mortality; data not updated. They only 'cautiously agree'."},
        {"sourceId": "aid_src_3ie_rps15_2018", "direction": "supports", "relevance": 0.6, "locator": "2.3 Reproducing the main results; 2.4 Table 4; 2.6 Pure replication conclusions; Appendix B", "note": "The pure replication reproduced results 'very well with some minor differences', and the push-button results were 'an exact match'. Replicated deaths averted in 2004-2008 total 930.1 thousand vs the original 740.8 thousand (443.3-1,808.5). Appendix B, read by the subagent, classifies the push-button replication as 'Incomplete and Minor differences'."},
        {"sourceId": "aid_src_3ie_rps15_landing", "direction": "supports", "relevance": 0.4, "locator": "Summary text", "note": "3ie summary: the replication team 'cautiously support the findings by the original authors'."}
      ]
    }
  ],
  "openQuestions": [
    "aid_health identity: the 16 May 2012 publication date and topic match Bendavid et al., JAMA 307(19):2060-2067, DOI 10.1001/jama.2012.2001 (opened this run). The event's current sources were not visible, so it is not resent. If it lacks this paper, add aid_src_bendavid2012_jama and aid_src_bendavid2012_jama_pmc to its sources.",
    "Topic membership: please add aid_pepfar_replication_2020 to aid_topic_development.eventIds. The topic was not resent because its current contents were not visible.",
    "Original-author reply: none found on the 3ie landing page, the 3ie replication-status page, or in web searches. The PLOS ONE Reader Comments tab could not be loaded (rate-limited) and should be checked.",
    "Seen only in search snippets, not opened: Shelton JD, 'PEPFAR and Adult Mortality', JAMA 2012;308(10):972 (doi 10.1001/jama.2012.9243), with a reply by Bendavid, Holmes and Miller (doi 10.1001/jama.2012.9249). The snippet says Shelton argued deaths averted were overestimated for Nigeria and Ethiopia, and that the authors replied this affects only the deaths-averted estimate. [jamanetwork](https://jamanetwork.com/journals/jama/articlepdf/1357254/jlt120131_972a_973.pdf?resultClick=1) Candidate items for a later run.",
    "Later all-cause mortality studies, seen only in search snippets and not opened; candidate later evidence for aid_claim_pepfar_mortality, to be opened before use. (1) Gaumer G, Luan Y, Hariharan D, Crown W, Kates J, Jordan M, Hurley CL, Nandakumar A, 'Assessing the impact of the president's emergency plan for AIDS relief on all-cause mortality', PLOS Global Public Health 4(1):e0002467 (18 Jan 2024), doi 10.1371/journal.pgph.0002467. Per its PubMed abstract (PMID 38236797), it attributes a 10-21% decline in all-cause mortality rates in 90 recipient countries over 2004-2018 to PEPFAR, and 15-25% in country-operational-plan countries. (2) KFF issue brief 'Assessing PEPFAR's Impact: Analysis of Mortality in PEPFAR Countries' (September 2021): all-cause mortality 20.4% lower than expected, about 26.6% in high-spending countries. (3) KFF 'Assessing PEPFAR's Health Spillover Effects Beyond HIV: An Update': 2.5 fewer deaths per 1,000 over 2004-2022, a 23.4% reduction vs the 2004 baseline, and 28.0% in operational-plan countries.",
    "Wikidata: search snippets show Q36209860 (JAMA 2012 paper) and Q24627714 (Annals 2009 paper), but wikidata.org could not be fetched, so all wikidata fields are null.",
    "Internal inconsistency in the PLOS ONE paper: the abstract reports the original CI (0.72-0.99) framed as '1998-2008', whereas its own Table 3 gives 0.72-0.97 for the 2004-2008 treatment indicator. It also gives p = 0.06 in the abstract vs 0.07 in Table 5 for the 2000-2006 fully adjusted OR. The abstract's statement that over 54% of US global health funding went to 'the Global Fund ... through PEPFAR' conflates two channels and should not be reused.",
    "The 3ie report's Discussion, Limitations, Conclusions and Appendix B were read by the research subagent, not the lead. Spot-check the quoted Appendix B classification before citing it prominently."
  ]
}
```