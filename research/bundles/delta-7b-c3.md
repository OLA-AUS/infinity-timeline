# Infinity Timeline delta: Run C 7b leftovers (cultural-shifts-7b-digital-firsts)

Sections 1-3 are mostly done and section 6 is done. Section 4 is partly done: an independent 1994 source (Newsweek) confirms that Deth Specula broadcast on the MBone before the Rolling Stones' 18 November 1994 webcast from the Cotton Bowl in Dallas, but it gives no date. The 18 November date comes from MTV News and Ultimate Classic Rock and was seen in search snippets only. Section 5 is left for the next pass, and those items are listed in openQuestions. Star Wars Kid is also deferred, because none of the established-outlet pages I could find were fetchable.

## TL;DR
- **Wikipedia debate:** the bias side is no longer just Larry Sanger. Greenstein & Zhu (MIS Quarterly, 2018) found that Wikipedia's US-politics articles were more Democratic-slanted and more biased than Britannica's. The gap shrinks with more revisions, and per-word bias hardly differs. Clauson 2008 (drug information) and Rector 2008 (history) add accuracy evidence against Wikipedia. Nature's 2006 editorial and point-by-point rebuttal of Britannica are now on file.
- **Lazy Sunday date:** a dated December 2005 NPR transcript confirms the SNL broadcast on 17 December 2005. Berger & Milkman (2012) is added as a second academic definition of "viral", based on how widely content is shared. [upenn](https://faculty.wharton.upenn.edu/wp-content/uploads/2011/11/Virality.pdf)
- **Selfie and Deth Specula:** Nathan Hope publicly said he did not coin "selfie". Ben Zimmer (Slate) credits Hugo van Kemenade with finding the 2002 citation after Oxford's August 2013 update. [Slate](http://www.slate.com/blogs/lexicon_valley/2013/11/22/selfie_etymology_an_australian_man_takes_a_photo_of_his_lip_after_falling.html) The exact 23 August 1994 Deth Specula date still has no independent contemporary source.

## Key Findings
- **The "23 Mar 2006" date in the brief belongs to Britannica, not Nature.** Nature's own rebuttal says Britannica posted its statement on 23 March and ran its first newspaper advert four days later. [nature](https://nature.com/nature/britannica/eb_advert_response_final.pdf) Nature's "Britannica attacks" editorial (Nature 440, 582) was published online on 29 March and appeared in the 30 March 2006 issue. [nature](https://nature.com/articles/440582b) The link to Nature's "initial formal response" PDF now redirects to a generic press page, so that document could not be opened.
- **Bias evidence is mixed rather than one-sided.** Greenstein & Zhu found more slant in Wikipedia overall. They also found that more revisions reduce the gap and that per-word bias is similar in both encyclopedias. [hbs](https://www.hbs.edu/faculty/Pages/item.aspx?num=52723) This supports refining claim_wikipedia_neutrality_abandoned, not simply endorsing it.
- **Medical and history accuracy:**
  - Clauson et al. found no factual errors in Wikipedia's drug entries. However, Wikipedia answered only 40.0% of questions against 82.5% for Medscape Drug Reference, and it had 48 errors of omission against 14. [medscape](https://www.medscape.com/viewarticle/584450)
  - Rector found an 80% accuracy rate for Wikipedia's history articles against 95-96% in the comparison works. [emerald](https://www.emerald.com/insight/content/doi/10.1108/00907320810851998/full/html?skipTracking=true)
- **Bert is Evil:** Wired's 10 October 2001 article treats the "Bert is Evil" page as already well known. [seclists](https://seclists.org/politech/2001/Oct/45) [seclists](https://seclists.org/politech/2001/Oct/45) It does not give a creation date, so the 1996 vs 30 March 1997 question stays open.
- **Deth Specula:** Newsweek (5 December 1994) says Deth Specula and Severe Tire Damage "beat Mick to the MBone". [Newsweek](https://www.newsweek.com/mbone-cant-you-hear-it-knocking-185526) [std](https://www.std.org/text/history.html) [Newsweek](https://www.newsweek.com/mbone-cant-you-hear-it-knocking-185526) This independently bounds the broadcast to before the Stones' 18 November 1994 MBone webcast, but it does not confirm 23 August. The 18 November date is from MTV News and Ultimate Classic Rock, seen in search snippets only. MTV News reports that the Stones webcast 20 minutes from the Cotton Bowl.

## Caveats
- Several scholarly sources are abstract pages or partial copies:
  - Greenstein & Zhu: HBS abstract page.
  - Rector: Emerald abstract only (paywalled).
  - Clauson: Medscape reprint, abstract and introduction only.
  - Berger & Milkman: Wharton author copy, cut off by the fetch limit.
- The Wired article was read in the author's own repost to his Politech list, which is truncated with "[...]". [seclists](https://seclists.org/politech/2001/Oct/45)
- The ABC News page for Hope's interview shows only a summary because the video has expired. His "not a word I coined" quote is taken from Slate's report of that ABC interview. [Slate](http://www.slate.com/blogs/lexicon_valley/2013/11/22/selfie_etymology_an_australian_man_takes_a_photo_of_his_lip_after_falling.html) [abc](https://www.abc.net.au/news/2013-11-21/modern-selfies-not-in-the-spirit-of-the-thing-says/5107152)

```json
{
  "bundle": "cultural-shifts-7b-digital-firsts",
  "researchedAt": "2026-12-02",
  "scope": "delta: Run C 7b leftovers - sections 1-3 and 6 done; section 4 partly done (Newsweek 1994, undated); section 5 and Star Wars Kid left for next pass",
  "sources": [
    {
      "id": "src_greenstein_zhu_2018_misq",
      "title": "Do Experts or Crowd-Based Models Produce More Bias? Evidence from Encyclopaedia Britannica and Wikipedia",
      "type": "peer_reviewed",
      "authors": ["Shane Greenstein", "Feng Zhu"],
      "publisher": "MIS Quarterly (abstract page hosted by Harvard Business School)",
      "publishedAt": 2018,
      "url": "https://www.hbs.edu/faculty/Pages/item.aspx?num=52723",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Opened the HBS faculty abstract page only, not the full text. Citation on the page: MIS Quarterly 42, no. 3 (September 2018): 945-959. [hbs](https://www.hbs.edu/faculty/Pages/item.aspx?num=52723) The DOI was not shown on the opened page."
    },
    {
      "id": "src_nature_britannica_attacks_2006",
      "title": "Britannica attacks",
      "type": "op_ed",
      "authors": [],
      "publisher": "Nature",
      "publishedAt": 2006,
      "url": "https://www.nature.com/articles/440582b",
      "isbn": null,
      "doi": "10.1038/440582b",
      "funders": [],
      "notes": "Unsigned Nature editorial, Nature 440, 582. The page says published 29 March 2006, issue date 30 March 2006. [nature](https://nature.com/articles/440582b) Full text read. Nature is defending its own 2005 news story, so it has a stake."
    },
    {
      "id": "src_nature_eb_advert_rebuttal_2006",
      "title": "Nature's point-by-point response to Encyclopaedia Britannica's March 2006 advertisements",
      "type": "primary_document",
      "authors": [],
      "publisher": "Nature",
      "publishedAt": 2006,
      "url": "https://www.nature.com/nature/britannica/eb_advert_response_final.pdf",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Undated PDF linked from Nature's 'Nature's responses to Encyclopaedia Britannica' page; full text read. States that Britannica published a statement on its website on 23 March and that its first newspaper advert appeared four days later. [nature](https://nature.com/nature/britannica/eb_advert_response_final.pdf) Interested party (Nature defending its own study). If the existing src_nature_britannica_responses points to this same PDF, merge the two ids."
    },
    {
      "id": "src_clauson_2008_annpharm",
      "title": "Scope, Completeness, and Accuracy of Drug Information in Wikipedia",
      "type": "peer_reviewed",
      "authors": ["Kevin A. Clauson", "Hyla H. Polen", "Maged N. Kamel Boulos", "Joan H. Dzenowagis"],
      "publisher": "The Annals of Pharmacotherapy (reprinted on Medscape)",
      "publishedAt": 2008,
      "url": "https://www.medscape.com/viewarticle/584450",
      "isbn": null,
      "doi": "10.1345/aph.1L474",
      "funders": [],
      "notes": "Ann Pharmacother 2008;42(12):1814-1821. [medscape](https://www.medscape.com/viewarticle/584450) The Medscape copy shows only the abstract and introduction; the rest was cut off. The publisher page (SAGE) blocked automated access."
    },
    {
      "id": "src_rector_2008_rsr",
      "title": "Comparison of Wikipedia and other encyclopedias for accuracy, breadth, and depth in historical articles",
      "type": "peer_reviewed",
      "authors": ["Lucy Holman Rector"],
      "publisher": "Reference Services Review (Emerald)",
      "publishedAt": 2008,
      "url": "https://www.emerald.com/insight/content/doi/10.1108/00907320810851998/full/html?skipTracking=true",
      "isbn": null,
      "doi": "10.1108/00907320810851998",
      "funders": [],
      "notes": "Reference Services Review 36(1): 7-22, published 15 February 2008. [emerald](https://www.emerald.com/insight/content/doi/10.1108/00907320810851998/full/html?skipTracking=true) Only the structured abstract was readable; the full text is paywalled."
    },
    {
      "id": "src_npr_lazysunday_2005",
      "title": "Slate's Culturebox: Rapping to 'Chronicles of Narnia'",
      "type": "journalism",
      "authors": ["Farai Chideya"],
      "publisher": "NPR (Day to Day transcript, republished by Texas Public Radio)",
      "publishedAt": 2005,
      "url": "https://www.tpr.org/2005-12-27/slates-culturebox-rapping-to-chronicles-of-narnia",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Dated 27 December 2005. Full transcript read. The host says the parody aired on Saturday Night Live on December 17th; the year 2005 is implied by the transcript date. Guest: Josh Levin of Slate." [tpr](https://www.tpr.org/2005-12-27/slates-culturebox-rapping-to-chronicles-of-narnia)
    },
    {
      "id": "src_berger_milkman_2012_jmr",
      "title": "What Makes Online Content Viral?",
      "type": "peer_reviewed",
      "authors": ["Jonah Berger", "Katherine L. Milkman"],
      "publisher": "Journal of Marketing Research (author copy, Wharton faculty site)",
      "publishedAt": 2012,
      "url": "https://faculty.wharton.upenn.edu/wp-content/uploads/2011/11/Virality.pdf",
      "isbn": null,
      "doi": "10.1509/jmr.10.0353",
      "funders": ["Wharton Dean's Research Initiative", "Wharton Interactive Media Initiative"],
      "notes": "Ahead-of-print author copy (copyright 2011, American Marketing Association); the final version is JMR 49(2), 2012. [semanticscholar](https://www.semanticscholar.org/paper/What-Makes-Online-Content-Viral-Berger-Milkman/f4b52788278bdfea71c55dea1a82c41845a98fbb) The fetch was cut off after the Study 1 introduction. Funders are as named in the acknowledgements." [upenn](https://faculty.wharton.upenn.edu/wp-content/uploads/2011/11/Virality.pdf)
    },
    {
      "id": "src_wired_osama_new_friend_2001",
      "title": "Osama Has a New Friend (Wired News, reposted by the author to the Politech list)",
      "type": "journalism",
      "authors": ["Declan McCullagh"],
      "publisher": "Wired News (via the Politech mailing-list archive at seclists.org)",
      "publishedAt": 2001,
      "url": "https://seclists.org/politech/2001/Oct/45",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "The author's own repost, dated Wed 10 Oct 2001; the article timestamp is 7:18 a.m. Oct. 10, 2001 PDT. [seclists](https://seclists.org/politech/2001/Oct/45) The repost is truncated with '[...]' after the opening paragraphs. [seclists](https://seclists.org/politech/2001/Oct/45) The original wired.com URL was not opened."
    },
    {
      "id": "src_slate_zimmer_selfie_2013",
      "title": "No, a Drunken Australian Man Did Not Coin the Word Selfie",
      "type": "journalism",
      "authors": ["Ben Zimmer"],
      "publisher": "Slate (Lexicon Valley)",
      "publishedAt": 2013,
      "url": "http://www.slate.com/blogs/lexicon_valley/2013/11/22/selfie_etymology_an_australian_man_takes_a_photo_of_his_lip_after_falling.html",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Dated 22 Nov 2013; full text read. The author chairs the American Dialect Society's New Words Committee and is a former Oxford University Press editor (disclosed in the article). Quotes Nathan Hope's statement from the ABC interview and credits Hugo van Kemenade with finding the 2002 citation." [Slate](http://www.slate.com/blogs/lexicon_valley/2013/11/22/selfie_etymology_an_australian_man_takes_a_photo_of_his_lip_after_falling.html)
    },
    {
      "id": "src_abc_hope_video_2013",
      "title": "Modern selfies 'not in the spirit of the thing' says the man who posted the first one",
      "type": "journalism",
      "authors": ["David Coady"],
      "publisher": "ABC News (Australia)",
      "publishedAt": 2013,
      "url": "https://www.abc.net.au/news/2013-11-21/modern-selfies-not-in-the-spirit-of-the-thing-says/5107152",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Video page posted 21 Nov 2013. The video has expired and only a one-sentence summary is readable. [abc](https://www.abc.net.au/news/2013-11-21/modern-selfies-not-in-the-spirit-of-the-thing-says/5107152) The 'not a word I coined' quote is not visible in the page text; it is taken from src_slate_zimmer_selfie_2013."
    },
    {
      "id": "src_newsweek_mbone_1994",
      "title": "The Mbone: Can't You Hear It Knocking?",
      "type": "journalism",
      "authors": ["Newsweek Editors"],
      "publisher": "Newsweek",
      "publishedAt": 1994,
      "url": "https://www.newsweek.com/mbone-cant-you-hear-it-knocking-185526",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Page metadata gives a publication date of 1994-12-05; full text read. The page credits 'Newsweek Editors'; [Newsweek](https://www.newsweek.com/mbone-cant-you-hear-it-knocking-185526) the attribution to Katie Hafner was seen only in third-party citations. [thereaderwiki](https://thereaderwiki.com/en/Severe_Tire_Damage_%28band%29) [en-academic](https://en-academic.com/dic.nsf/enwiki/716817) Gives no date for the Deth Specula broadcast."
    }
  ],
  "events": [
    {
      "id": "nature_britannica_editorial_2006",
      "title": "Nature's editorial 'Britannica attacks' rejects Britannica's retraction demand",
      "summary": "Nature answered Encyclopaedia Britannica's statement and newspaper advertisements attacking its December 2005 Wikipedia-Britannica comparison. It said reviewers were blinded and that Britannica disputed fewer than half of the 123 errors in question. It declined to retract: 'We stand by the story.'", [nature](https://nature.com/articles/440582b)
      "field": "science",
      "kind": "other",
      "date": {"earliest": "2006-03-29", "latest": "2006-03-30", "precision": "day"},
      "end": null,
      "dateNote": "Nature's article page gives 'Published: 29 March 2006' and 'Issue date: 30 March 2006' (Nature 440, 582). [nature](https://nature.com/articles/440582b) Nature's rebuttal PDF dates Britannica's own statement to 23 March 2006 and its first advert to four days later. [nature](https://nature.com/nature/britannica/eb_advert_response_final.pdf) So 23 March is Britannica's date, not Nature's.",
      "place": null,
      "wikidata": null,
      "sources": ["src_nature_britannica_attacks_2006", "src_nature_eb_advert_rebuttal_2006"],
      "tags": ["wikipedia", "britannica", "nature", "reliability", "2006"]
    }
  ],
  "links": [],
  "groups": [],
  "topics": [],
  "claims": [
    {
      "id": "claim_gz_wikipedia_more_slanted",
      "topicId": "wikipedia_reliable",
      "parentClaimId": "claim_wikipedia_neutrality_abandoned",
      "stance": "refines",
      "text": "In matched articles on US politics, Wikipedia is more Democratic-slanted and more biased than Britannica. The gap narrows as articles are revised, and per-word bias hardly differs because Wikipedia articles are longer.", [hbs](https://www.hbs.edu/faculty/Pages/item.aspx?num=52723)
      "claimant": {"name": "Shane Greenstein and Feng Zhu", "kind": "group", "wikidata": null, "description": "Harvard Business School economists; co-authors of the MIS Quarterly study", "source": "src_greenstein_zhu_2018_misq"},
      "madeAt": "2018",
      "steelman": "The study pairs articles on identical topics and uses a published slant measure based on code phrases, so it compares like with like. Finding more Wikipedia slant gives quantitative support to concerns about neutrality.",
      "falsifiableBy": "Re-running the paired comparison on current article versions, or with a different slant measure, and finding no Democratic lean or no bias gap; or showing the gap disappears once article length is controlled.",
      "evidence": [
        {"sourceId": "src_greenstein_zhu_2018_misq", "direction": "supports", "relevance": 0.9, "locator": "Abstract", "note": "Abstract: Wikipedia articles are 'more slanted towards Democratic views' and more biased. The difference decreases with more revisions, and per-word bias 'hardly differs'. [hbs](https://www.hbs.edu/faculty/Pages/item.aspx?num=52723) The per-word result limits how strongly this supports the claim that Wikipedia abandoned neutrality."}
      ]
    },
    {
      "id": "claim_clauson_drug_omissions",
      "topicId": "wikipedia_reliable",
      "parentClaimId": "claim_wikipedia_medical_errors",
      "stance": "refines",
      "text": "Wikipedia drug entries contained no factual errors in the sample, but were narrower and less complete than Medscape Drug Reference. [medscape](https://www.medscape.com/viewarticle/584450) The main risk is omission rather than error.",
      "claimant": {"name": "Kevin A. Clauson, Hyla H. Polen, Maged N. Kamel Boulos, Joan H. Dzenowagis", "kind": "group", "wikidata": null, "description": "Authors of the 2008 Annals of Pharmacotherapy study", "source": "src_clauson_2008_annpharm"},
      "madeAt": "2008-12",
      "steelman": "Omitted warnings about dosing or interactions can harm patients as much as wrong facts. A comparison against a professionally edited database is directly relevant to consumers looking up medicines.",
      "falsifiableBy": "A repeat study of the same 8 question categories showing that current Wikipedia drug entries match Medscape Drug Reference (or a similar database) for scope and completeness.",
      "evidence": [
        {"sourceId": "src_clauson_2008_annpharm", "direction": "supports", "relevance": 0.85, "locator": "Abstract, Results", "note": "Wikipedia answered 40.0% of questions vs 82.5% for Medscape Drug Reference, and scored 0% on dosing vs 90.0%. Answers were 76.0% vs 95.5% complete. Wikipedia had no factual errors; Medscape Drug Reference had 4 answers conflicting with the answer key. Errors of omission: 48 vs 14. Current Wikipedia entries were better than those from 90 days earlier."} [medscape](https://www.medscape.com/viewarticle/584450)
      ]
    },
    {
      "id": "claim_rector_history_80pct",
      "topicId": "wikipedia_reliable",
      "parentClaimId": "claim_wikipedia_comparable_to_britannica",
      "stance": "opposes",
      "text": "For historical topics, Wikipedia is less accurate than established reference works: about 80% accuracy against 95-96% in a nine-article comparison.", [emerald](https://www.emerald.com/insight/content/doi/10.1108/00907320810851998/full/html?skipTracking=true)
      "claimant": {"name": "Lucy Holman Rector", "kind": "person", "wikidata": null, "description": "Librarian, Harford Community College; author of the 2008 Reference Services Review study", "source": "src_rector_2008_rsr"},
      "madeAt": "2008-02-15",
      "steelman": "The study compared each Wikipedia article against three respected references (Britannica, the Dictionary of American History and American National Biography Online). It found inaccuracies in eight of nine entries and unattributed copied text.", [emerald](https://www.emerald.com/insight/content/doi/10.1108/00907320810851998/full/html?skipTracking=true)
      "falsifiableBy": "A larger, randomly sampled study of Wikipedia history articles finding accuracy comparable to Britannica. The author herself notes that nine articles do not support generalisation.",
      "evidence": [
        {"sourceId": "src_rector_2008_rsr", "direction": "supports", "relevance": 0.75, "locator": "Abstract, Findings and Originality/value", "note": "Wikipedia's accuracy rate was 80 percent vs 95-96 percent in the other sources. There were inaccuracies in 8 of 9 entries and at least five unattributed direct quotations. The abstract says generalisations cannot be made from this paper alone. [emerald](https://www.emerald.com/insight/content/doi/10.1108/00907320810851998/full/html?skipTracking=true) Small sample; abstract only."}
      ]
    },
    {
      "id": "claim_nature_stands_by_study",
      "topicId": "wikipedia_reliable",
      "parentClaimId": "claim_britannica_study_flawed",
      "stance": "opposes",
      "text": "Nature's comparison was fair and unbiased: reviewers were blinded, so any reviewer mistakes would affect both encyclopedias equally. Britannica's objections do not overturn the result.", [nature](https://nature.com/articles/440582b)
      "claimant": {"name": "Nature", "kind": "publication", "wikidata": null, "description": "Journal that published the December 2005 comparison; interested party defending its own study", "source": "src_nature_britannica_attacks_2006"},
      "madeAt": "2006-03-29",
      "steelman": "Blinding means honest reviewer errors should not systematically favour one encyclopedia. Britannica disputed fewer than half of the 123 errors and has since corrected many of them.", [nature](https://nature.com/nature/britannica/eb_advert_response_final.pdf)
      "falsifiableBy": "An independent re-review of the 2005 sample showing that the disputed items, or the inclusion of Book of the Year and combined Britannica texts, changed the relative error rates materially.",
      "evidence": [
        {"sourceId": "src_nature_britannica_attacks_2006", "direction": "supports", "relevance": 0.7, "locator": "Editorial, paragraphs 3-6", "note": "Entries were blinded. 'Of the 123 purported errors in question, Britannica takes issue with fewer than half.' Ends: 'We stand by the story.' [nature](https://nature.com/articles/440582b) Self-defence by an interested party."},
        {"sourceId": "src_nature_eb_advert_rebuttal_2006", "direction": "supports", "relevance": 0.65, "locator": "Sections 'Britannica's complaints' and 'Further points'", "note": "Nature concedes that one aldol-reaction excerpt was combined confusingly. It says 8 serious errors out of 285 were reported, four from each source. [nature](https://nature.com/nature/britannica/eb_advert_response_final.pdf) Same interested party as the editorial, so the two count as one source."}
      ]
    },
    {
      "id": "claim_berger_milkman_arousal_virality",
      "topicId": "first_viral_video",
      "parentClaimId": "claim_viral_requires_network_spread",
      "stance": "refines",
      "text": "Virality can be measured as how highly content is shared person-to-person, for example making the New York Times most e-mailed list. Content that evokes high-arousal emotions (awe, anger, anxiety) is more viral.", [upenn](https://faculty.wharton.upenn.edu/wp-content/uploads/2011/11/Virality.pdf) [semanticscholar](https://www.semanticscholar.org/paper/What-Makes-Online-Content-Viral-Berger-Milkman/f4b52788278bdfea71c55dea1a82c41845a98fbb) [ssrn](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=1528077)
      "claimant": {"name": "Jonah Berger and Katherine L. Milkman", "kind": "group", "wikidata": null, "description": "Wharton School marketing and operations researchers; co-authors of the JMR article", "source": "src_berger_milkman_2012_jmr"},
      "madeAt": "2012-04",
      "steelman": "Measuring virality through actual social transmission of nearly 7,000 articles, with experiments testing causality, gives an operational definition. [upenn](https://faculty.wharton.upenn.edu/wp-content/uploads/2011/11/Virality.pdf) That definition can be applied to early videos without relying on raw view counts.",
      "falsifiableBy": "Studies showing that most-shared status is driven mainly by placement or promotion rather than by person-to-person transmission, or that arousal does not predict sharing outside news articles.",
      "evidence": [
        {"sourceId": "src_berger_milkman_2012_jmr", "direction": "supports", "relevance": 0.7, "locator": "Abstract; 'The Current Research'; Study 1", "note": "Analyses which NYT articles reach the 'most e-mailed list', controlling for prominence on the home page. 'Virality is partially driven by physiological arousal.' [upenn](https://faculty.wharton.upenn.edu/wp-content/uploads/2011/11/Virality.pdf) [semanticscholar](https://www.semanticscholar.org/paper/What-Makes-Online-Content-Viral-Berger-Milkman/f4b52788278bdfea71c55dea1a82c41845a98fbb) The study covers news articles, not videos, so applying it to the first-viral-video question is an extrapolation."}
      ]
    },
    {
      "id": "claim_hope_not_coined",
      "topicId": "first_selfie",
      "parentClaimId": "claim_selfie_word_2002",
      "stance": "refines",
      "text": "The 2002 forum poster did not coin 'selfie'; the word was already common slang for a picture of yourself.", [Slate](http://www.slate.com/blogs/lexicon_valley/2013/11/22/selfie_etymology_an_australian_man_takes_a_photo_of_his_lip_after_falling.html)
      "claimant": {"name": "Nathan Hope", "kind": "person", "wikidata": null, "description": "Author of the 13 Sept 2002 ABC Online forum post containing the earliest known written 'selfie'; only his public 2013 statement is used", "source": "src_slate_zimmer_selfie_2013"},
      "madeAt": "2013-11-21",
      "steelman": "The person best placed to know says he was using an existing word, not inventing one. This matches how Australian -ie hypocoristics usually spread through speech first.",
      "falsifiableBy": "Finding no use of 'selfie' (spoken or written) before September 2002 despite thorough searches of Australian sources, or contemporaries recalling that he introduced the term.",
      "evidence": [
        {"sourceId": "src_slate_zimmer_selfie_2013", "direction": "supports", "relevance": 0.8, "locator": "Paragraphs on the ABC interview", "note": "Quotes Hope: 'It was not a word I coined.' Says ABC News tracked him down. [Slate](http://www.slate.com/blogs/lexicon_valley/2013/11/22/selfie_etymology_an_australian_man_takes_a_photo_of_his_lip_after_falling.html) Hope's recollection is testimony; it does not prove earlier use."},
        {"sourceId": "src_abc_hope_video_2013", "direction": "supports", "relevance": 0.4, "locator": "Page summary", "note": "Confirms that ABC News interviewed Hope (21 Nov 2013). The video has expired, so the quote itself cannot be checked on this page."} [abc](https://www.abc.net.au/news/2013-11-21/modern-selfies-not-in-the-spirit-of-the-thing-says/5107152)
      ]
    },
    {
      "id": "claim_zimmer_first_citation_not_origin",
      "topicId": "first_selfie",
      "parentClaimId": "claim_selfie_word_2002",
      "stance": "refines",
      "text": "The 2002 forum post is the earliest citation found so far, found by Hugo van Kemenade after Oxford's August 2013 update, not the birth of the word.", [Slate](http://www.slate.com/blogs/lexicon_valley/2013/11/22/selfie_etymology_an_australian_man_takes_a_photo_of_his_lip_after_falling.html)
      "claimant": {"name": "Ben Zimmer", "kind": "person", "wikidata": null, "description": "Lexicographer; chair of the American Dialect Society New Words Committee; Slate columnist", "source": "src_slate_zimmer_selfie_2013"},
      "madeAt": "2013-11-22",
      "steelman": "Historical lexicography routinely antedates words. Slang usually circulates orally before anyone writes it down, so a first citation is a lower bound on age, not an origin.", [Slate](http://www.slate.com/blogs/lexicon_valley/2013/11/22/selfie_etymology_an_australian_man_takes_a_photo_of_his_lip_after_falling.html)
      "falsifiableBy": "An antedating that still traces back to the same poster, or evidence that the term was demonstrably invented in that post.",
      "evidence": [
        {"sourceId": "src_slate_zimmer_selfie_2013", "direction": "supports", "relevance": 0.8, "locator": "Paragraphs crediting van Kemenade; closing paragraphs", "note": "Credits van Kemenade, an American Dialect Society list contributor, who 'set about finding the earliest known example' after Oxford Dictionaries' August 2013 update. [Slate](http://www.slate.com/blogs/lexicon_valley/2013/11/22/selfie_etymology_an_australian_man_takes_a_photo_of_his_lip_after_falling.html) The ADS list post itself was not opened."}
      ]
    },
    {
      "id": "claim_newsweek_deth_before_stones",
      "topicId": "first_livestream",
      "parentClaimId": "claim_deth_specula_aug1994_independent",
      "stance": "refines",
      "text": "Independent 1994 press confirms that Deth Specula broadcast on the MBone before the Rolling Stones' November 1994 Internet concert, but gives no date.", [std](https://www.std.org/text/history.html) [Newsweek](https://www.newsweek.com/mbone-cant-you-hear-it-knocking-185526)
      "claimant": {"name": "Newsweek", "kind": "publication", "wikidata": null, "description": "US news magazine; December 1994 feature on the MBone", "source": "src_newsweek_mbone_1994"},
      "madeAt": "1994-12-05",
      "steelman": "This is a contemporary national magazine with no stake in the band, written weeks after the Stones webcast. It independently places Deth Specula ahead of the Stones.",
      "falsifiableBy": "A dated 1994 source placing Deth Specula's broadcast after 18 November 1994, or showing that the Newsweek reference concerned a different (non-concert) MBone appearance.",
      "evidence": [
        {"sourceId": "src_newsweek_mbone_1994", "direction": "supports", "relevance": 0.6, "locator": "Paragraph beginning 'Since then, more than 100 events'", "note": "Says Severe Tire Damage and Deth Specula were 'two lesser known rock bands who beat Mick to the MBone.' [Newsweek](https://www.newsweek.com/mbone-cant-you-hear-it-knocking-185526) Gives no date and no SCO Forum detail. It also names Severe Tire Damage, so it does not establish that Deth Specula was first."} [std](https://www.std.org/text/history.html)
      ]
    }
  ],
  "openQuestions": [
    "replace date of lazy_sunday_snl_2005 with 2005-12-17 (day), source src_npr_lazysunday_2005 (NPR transcript dated 27 Dec 2005: aired on SNL 'on December 17th'); [tpr](https://www.tpr.org/2005-12-27/slates-culturebox-rapping-to-chronicles-of-narnia) keep the existing sources.",
    "add event nature_britannica_editorial_2006 to topic wikipedia_reliable; consider a link nature_britannica_editorial_2006 response_to <the Giles 2005 comparison event id> (event id not visible to this run).",
    "If src_nature_britannica_responses is the same URL as https://www.nature.com/nature/britannica/eb_advert_response_final.pdf, merge it with src_nature_eb_advert_rebuttal_2006.",
    "Nature's 'initial formal response' (the press-release PDF linked from Nature's responses page) now redirects to a generic Nature press page; not opened. The '23 Mar 2006' date in the brief is Britannica's statement date per Nature's rebuttal, not Nature's.",
    "Leithner et al. 2010 (JAMIA 17(4):373-374, DOI 10.1136/jamia.2010.004507, PMID 20595302): the PubMed page returned empty. Next pass: open the PMC full text. Search snippets suggest the authors found Wikipedia's osteosarcoma information 'good but inferior' to the NCI's (snippet only).", [nih](https://pubmed.ncbi.nlm.nih.gov/19390105/?dopt=Abstract) [researchgate](https://www.researchgate.net/publication/51974422_Patient-Oriented_Cancer_Information_on_the_Internet_A_Comparison_of_Wikipedia_and_a_Professionally_Maintained_Database)
    "Greenstein & Zhu 2012 'Is Wikipedia Biased?' (AER Papers & Proceedings 102(3), DOI 10.1257/aer.102.3.343) not opened. A helper (the enricher) reports that MIS Quarterly's own Volume 42, Number 3 (September 2018) contents page (misq.umn.edu/contents-42-3/) lists the paper under Research Notes as 'pp. 945-959; DOI: 10.25300/MISQ/2018/14084'. Open that page and add the DOI to src_greenstein_zhu_2018_misq.",
    "Star Wars Kid event deferred: no established-outlet page was opened. Leads: BBC News 'Star Wars Kid is top viral video' (27 Nov 2006, news.bbc.co.uk/1/hi/entertainment/6187554.stm); NBC News Viral Factory top-10 list (fetch blocked by robots); NYT 2003 'Compressed Data' piece. Snippets say the video first appeared online on 14 April 2003 (court transcripts, via secondary sites) - unverified. [dailydot](https://www.dailydot.com/unclick/star-wars-kid-meme/) [en-academic](https://en-academic.com/dic.nsf/enwiki/11118823) [uchicago](https://voices.uchicago.edu/disruptive/2015/03/26/the-star-wars-kid) [NBC News](https://www.nbcnews.com/news/amp/wbna15958470) Describe the video only, as specified.",
    "Nahon & Hemsley, Going Viral (Polity, 2013) publisher page not opened; it could serve as a third definition of 'viral'.",
    "Bert is Evil creation date (1996 per Rosenzweig vs 30 Mar 1997) unresolved. The Wired 10 Oct 2001 repost calls the page 'infamous' but gives no start date. Leads, all snippets only: a Wayback capture of fractalcow.com/bert/bert4.htm dated 19 Apr 1998; [Wikipedia](https://en.wikipedia.org/wiki/Bert_is_Evil) [seclists](https://seclists.org/politech/2001/Oct/45) a Wikipedia mirror stating 'From March 30, 1997'; a Fast Capitalism essay saying the site won a 1998 Webby. [seclists](https://seclists.org/politech/2001/Oct/45) [wiki2](https://wiki2.org/en/Bert_and_Ernie) [uta](https://fastcapitalism.uta.edu/4_1/brown.html) Next pass: open the earliest Wayback capture of fractalcow.com/bert/ and the SF Chronicle of 12 Oct 2001.",
    "add src_wired_osama_new_friend_2001 to event bert_binladen_poster_2001 (send the event whole once its existing sources are known). Wired says Reuters photos of a rally organised by Jaamiat-e-Talabaye Arabia in Bangladesh showed the Bert collage that week.", [seclists](https://seclists.org/politech/2001/Oct/45)
    "Deth Specula 23 Aug 1994 still lacks an independent contemporary source. NYT Strauss 22 Nov 1994 (C15) could not be opened (URL not permitted). The IUMA Wayback capture (web.archive.org/web/19990202093957/http://www.iuma.com/deth-mbone/) was not opened; [Wikipedia](https://en.wikipedia.org/wiki/Deth_Specula) note that IUMA co-founder Jon Luini was reportedly the band's bassist (helper report, unverified), so IUMA may not be independent. [wikiwand](https://www.wikiwand.com/en/articles/Deth_Specula) [en-academic](https://en-academic.com/dic.nsf/enwiki/9636694) A helper reported a search snippet of the band's site listing 'Feb 8 '94' (not opened; not independent).", [deth](http://www.deth.com/events.html)
    "left for next pass: Nokia / Radiolinja first SMS phone and service (1993 vs 1994), events b7_nokia_sms_feature_1993 and claim claim_sms_phone_to_phone_later.",
    "left for next pass: Google 4 Sep 1998 incorporation day (SEC S-1 2004 / 10-K full text) for google_founding_1998 (existing sources src_google_our_story, src_google_s1_2004).",
    "left for next pass: CERN CDS record 1164399 (https://cds.cern.ch/record/1164399) for b7_cern_web_release_1993.",
    "left for next pass: SLAC history page (https://www.slac.stanford.edu/history/earlyweb/history.shtml) for slac_first_us_web_server_1991.",
    "left for next pass: 20 Dec 1990 first-website date from a CERN, W3C or Berners-Lee primary source for b7_first_web_server.",
    "left for next pass: Apollo 11 Nielsen audience base (Broadcasting, 1 Sep 1969, worldradiohistory.com scan) for apollo11_tv_audience_1969.",
    "left for next pass: Altman's @sama post (x.com/sama/status/1599668808285028353) and Reuters 5 Dec 2022 for chatgpt_one_million_users_2022 (company-reported figure).",
    "Know Your Meme pages surfaced for Lazy Sunday and Star Wars Kid; usable only as leads, not cited."
  ]
}
```