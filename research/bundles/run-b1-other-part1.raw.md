# Infinity Timeline: Run B1 leftovers, part 1. Delta to `movements-2000s-2020s-6b-online-culture`

I could not confirm that a written order on the Tates' 30 Nov 2026 habeas hearing exists as of 3 Dec 2026. The AP story I opened says Judge Melissa Damian "made her ruling from the bench". [PBS](https://www.pbs.org/newshour/world/u-s-judge-again-refuses-bail-for-tate-brothers-as-they-fight-extradition-on-uk-sex-crime-charges) AP's syndicated copy on hngnews.com (David Fischer, published 2026-11-30T21:38:50Z) now carries the changed headline 'Judge appears set to keep Tate brothers jailed as they fight extradition over sex crime'. A helper reported that its correction note says she did not deny bail from the bench and would rule in writing, but the note itself has not been confirmed by a second fetch. So `tate_habeas_hearing_2026` is corrected to "hearing held, written ruling pending", and the docket check is flagged for manual review.

## TL;DR
- **Tates:** As of 3 Dec 2026 I found no opened court record of a written habeas order (S.D. Fla. 1:26-cv-27049), and no other court development after 30 Nov from an opened source. The Romanian charge list is now sourced to DIICOT's 4 Sep 2026 communiqué, quoted by the state news agency Agerpres. DIICOT's own page blocked automated access. All charges are prosecutors' allegations, and the brothers deny them.
- **"Alternative right":** Spencer's Taki's Magazine piece of 6 Aug 2008 does use the phrase "alternative Right". It is the only August 2008 Taki's use I found, so it fits the ADL's "August 2008" dating. PRA (Lyons 2017) credits Spencer. [politicalresearch](https://politicalresearch.org/sites/default/files/2019-05/Lyons_CtrlAltDelete_PRINT.pdf) The Forward (29 Aug 2016) credits Gottfried. [forward](https://forward.com/news/348372/meet-the-jewish-paleoconservative-who-coined-the-term-alternative-right/) Each is added as a new claimant.
- **Venue, injuries, "woke":** The NPI venue (Ronald Reagan Building), Britannica's "19" injured in the car attack, and the exact Kelley date (NYT Magazine, 20 May 1962) are added. [irishtimes](https://www.irishtimes.com/news/world/us/donald-trump-condemns-nazi-salutes-at-alt-right-conference-1.2877723) [britannica](https://www.britannica.com/topic/alt-right) [wordorigins](https://www.wordorigins.org/big-list-entries/woke) The OED's June 2017 entry itself could not be opened; The Washington Times (Ken Shepherd, 27 Jun 2017) reports that it says woke 'now chiefly means alert to racial or social discrimination and injustice'. Merriam-Webster's 'Stay Woke' text (dated September 2017 by the Free Speech Center's First Amendment Encyclopedia, snippet-level only), the Braverman transcript, the Florida appellate brief, the Charlottesville city statement, the Heaphy review, the Hawley page and the CourtListener docket could not be opened and are listed for manual check.

## Key findings and notes (read before merging)
- **Correcting events.** Corrected events carry only the changed fields. I assume `sources` arrays on corrected events are *appended* to the existing list, not replacing it. If your merger replaces them, keep the existing ids too.
- **Tate habeas hearing.** The AP wire copy I opened (PBS, 30 Nov 2026, 3:41 pm EST) says she ruled from the bench. [PBS](https://www.pbs.org/newshour/world/u-s-judge-again-refuses-bail-for-tate-brothers-as-they-fight-extradition-on-uk-sex-crime-charges) A helper-subagent found the AP correction on a syndicated copy (hngnews.com). A second fetch confirmed that copy's changed headline and its 21:38:50Z timestamp, but not the correction text itself, so the correction sits in openQuestions only. The correction reads: "This story has been updated to correct that the judge did not deny bail from the bench, but will issue a written ruling later". [hngnews](https://www.hngnews.com/nation_world/us-judge-again-refuses-bail-for-tate-brothers-as-they-fight-extradition-on-uk-sex/article_2bd1e0f7-9339-51fa-9d68-e85a20b2e343.html) Its copy is at https://www.hngnews.com/nation_world/us-judge-again-refuses-bail-for-tate-brothers-as-they-fight-extradition-on-uk-sex/article_2bd1e0f7-9339-51fa-9d68-e85a20b2e343.html. Accounts conflict. ITV/PA, Newser and CBS Miami say bail was denied at the hearing. [CBS News](https://cbsnews.com/miami/news/andrew-tate-tristan-tate-miami-court-rape-human-trafficking-november-2026) [newser](https://www.newser.com/story/400840/judge-signals-doubts-about-releasing-tates.html) [expressandstar](https://www.expressandstar.com/uk-news/tate-brothers-bid-for-release-rejected-by-us-judge-amid-escape-concerns-9383888) AP (corrected) and Miami New Times say she only indicated how she would rule. [hngnews](https://www.hngnews.com/nation_world/us-judge-again-refuses-bail-for-tate-brothers-as-they-fight-extradition-on-uk-sex/article_2bd1e0f7-9339-51fa-9d68-e85a20b2e343.html) [miaminewtimes](https://www.miaminewtimes.com/news/no-bugattis-no-champagne-andrew-tate-turns-40-in-miami-jail-40601103/) The summary therefore says only what all sources share.
- **Docket title.** Secondary sources give the civil case as both "Tate et al v. Blanche et al" and "Tate v. United States Attorney General" (1:26-cv-27049). [ibtimes](https://www.ibtimes.co.uk/uk-extradition-filing-andrew-tate-whatsapp-messages-1824909) [thedailyscout](https://thedailyscout.com/s/WccbAUIg6lA) [manospherecult](https://manospherecult.com/people/andrew-tate) This needs checking on the docket.
- **Romania.** DIICOT's communiqué does not name the defendants. It describes "2 inculpați, ambii cetățeni britanici, cu vârstele de 39 și 38 de ani, membri ai aceleași familii". Agerpres attributes the identification as the Tates to "surse judiciare". [agerpres](https://agerpres.ro/justitie/2026/09/04/fratii-tate---trimisi-in-judecata-de-diicot-pentru-trafic-de-minori-act-sexual-cu-un-minor-si-spalar--1590649) The summary keeps that attribution. Nothing about complainants is included.
- **Alt-right coinage.** The 6 Aug 2008 phrase is descriptive ("anyone else on the alternative Right"), not a named movement or headline. [takimag](https://www.takimag.com/article/the_conservative_write/) It predates Gottfried's November 2008 Mencken Club speech. [adl](https://www.adl.org/resources/backgrounder/alt-right-primer-new-white-supremacy) That weakens the claim that Gottfried coined the term but does not settle it, because Hawley reports Spencer crediting Gottfried with "planting the idea". [jstor](https://www.jstor.org/stable/10.7312/hawl18512)
- **PRA.** Its report masthead reads "Challenging the Right, Advancing Social Justice". PRA is a progressive research group, and its funders were not verified this run. [Wikipedia](https://en.wikipedia.org/wiki/Political_Research_Associates) [politicalresearch](https://politicalresearch.org/sites/default/files/2019-05/Lyons_CtrlAltDelete_PRINT.pdf)
- **The Forward.** It gives no primary evidence for its attribution, and its own text says "Gottfried could not be reached for comment." [forward](https://forward.com/news/348372/meet-the-jewish-paleoconservative-who-coined-the-term-alternative-right/)
- **Labels.** "White nationalist", "white supremacist" and "alt-right" appear only inside attributed quotes or source notes.
- **Victims.** No victims or complainants are named anywhere.

```json
{
  "bundle": "movements-2000s-2020s-6b-online-culture",
  "researchedAt": "2026-12-03",
  "scope": "delta: Run B1 leftovers part 1 — Tate habeas hearing status and Romanian charge list (DIICOT via Agerpres); 'alternative right' coinage sources (Taki's 2008, PRA 2017, Forward 2016); NPI 2016 venue; Charlottesville car-attack injury figure (Britannica); Kelley 1962 exact date. OED/M-W 2017, Braverman, Florida brief, Charlottesville city statement, Heaphy review and Hawley p. 51 left as manual checks.",
  "sources": [
    {
      "id": "src_pbs_ap_tate_bail_20261130",
      "title": "U.S. judge again refuses bail for Tate brothers as they fight extradition on UK sex crime charges",
      "type": "journalism",
      "authors": ["David Fischer (Associated Press)", "Jeffrey Collins (Associated Press, contributor)"],
      "publisher": "PBS News (Associated Press wire copy)",
      "publishedAt": 2026,
      "url": "https://www.pbs.org/newshour/world/u-s-judge-again-refuses-bail-for-tate-brothers-as-they-fight-extradition-on-uk-sex-crime-charges",
      "isbn": null,
      "doi": null,
      "funders": ["Associated Press (member-owned cooperative)", "PBS NewsHour underwriters shown on page: BNSF Railway, Consumer Cellular, Raymond James, Friends of the News Hour, viewers"],
      "notes": "Opened 3 Dec 2026; timestamp Nov 30, 2026 3:41 PM EST. This copy is the UNCORRECTED AP text ('The judge made her ruling from the bench'). AP later corrected this (helper finding, see openQuestions). Use for hearing date, judge, parties' arguments and the brothers' denial; do not use for the bench-ruling detail."
    },
    {
      "id": "src_agerpres_diicot_tate_20260904",
      "title": "Frații Tate - trimiși în judecată de DIICOT pentru trafic de minori, act sexual cu un minor și spălarea banilor",
      "type": "journalism",
      "authors": ["AGERPRES (redactor Mihai Stoica)"],
      "publisher": "AGERPRES (Agenția Națională de Presă, Romania)",
      "publishedAt": 2026,
      "url": "https://agerpres.ro/justitie/2026/09/04/fratii-tate---trimisi-in-judecata-de-diicot-pentru-trafic-de-minori-act-sexual-cu-un-minor-si-spalar--1590649",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Opened 3 Dec 2026; dated 04-09-2026 10:42. Quotes DIICOT's 4 Sep 2026 communiqué verbatim (indictment dated 31.08.2026; case sent to Tribunalul București). [agerpres](https://agerpres.ro/justitie/2026/09/04/fratii-tate---trimisi-in-judecata-de-diicot-pentru-trafic-de-minori-act-sexual-cu-un-minor-si-spalar--1590649) Romania's national news agency, a public institution; funding not verified this run. DIICOT's own page (https://www.diicot.ro/mass-media/6590-comunicat-de-presa-04-09-2026) refused automated access and is listed for manual check. Its search-result text matches Agerpres's quotation." [diicot](https://www.diicot.ro/mass-media/6590-comunicat-de-presa-04-09-2026)
    },
    {
      "id": "src_takimag_spencer_conservative_write_20080806",
      "title": "The Conservative Write",
      "type": "op_ed",
      "authors": ["Richard Spencer"],
      "publisher": "Taki's Magazine",
      "publishedAt": 2008,
      "url": "https://www.takimag.com/article/the_conservative_write/",
      "isbn": null,
      "doi": null,
      "funders": ["Reader subscriptions and donations (per site footer)"],
      "notes": "Opened 3 Dec 2026; dated August 06, 2008, byline Richard Spencer, section Media. Primary text. The phrase 'alternative Right' appears in the final paragraph. [takimag](https://www.takimag.com/article/the_conservative_write/) May already be on file if an earlier pass cited it for alternative_right_coined_2008. Check before merging."
    },
    {
      "id": "src_pra_lyons_ctrl_alt_delete_2017",
      "title": "Ctrl-Alt-Delete: The origins and ideology of the Alternative Right",
      "type": "primary_document",
      "authors": ["Matthew N. Lyons"],
      "publisher": "Political Research Associates",
      "publishedAt": 2017,
      "url": "https://politicalresearch.org/sites/default/files/2019-05/Lyons_CtrlAltDelete_PRINT.pdf",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Opened (print PDF) 3 Dec 2026; cover dated January 2017 (web version 20 Jan 2017). [politicalresearch](https://politicalresearch.org/2018/12/05/insurgent-supremacists) Advocacy research report. Masthead: 'Challenging the Right, Advancing Social Justice'. PRA (Somerville, MA) is a progressive group studying the political right; funding not verified this run. Excerpted from Lyons's book Insurgent Supremacists (PM Press/Kersplebedeb)." [Wikipedia](https://en.wikipedia.org/wiki/Political_Research_Associates) [politicalresearch](https://politicalresearch.org/sites/default/files/2019-05/Lyons_CtrlAltDelete_PRINT.pdf) [leftwingbooks](https://www.leftwingbooks.net/book/content/ctrl-alt-delete-antifascist-report-alternative-right)
    },
    {
      "id": "src_forward_gottfried_coined_20160829",
      "title": "Meet the Jewish 'Paleoconservative' Who Coined The Term 'Alternative Right'",
      "type": "journalism",
      "authors": ["Helen Chernikoff", "Ari Feldman (contributed reporting)"],
      "publisher": "The Forward",
      "publishedAt": 2016,
      "url": "https://forward.com/news/348372/meet-the-jewish-paleoconservative-who-coined-the-term-alternative-right/",
      "isbn": null,
      "doi": null,
      "funders": ["Reader donations (nonprofit; donation appeal on page)"],
      "notes": "Opened 3 Dec 2026. The fetched page carried no visible date; 29 Aug 2016 comes from a Naval Postgraduate School thesis citation (DTIC). [wikiwand](https://www.wikiwand.com/en/articles/Paul_Gottfried) Short explainer; states Gottfried 'could not be reached for comment' and cites no primary document for the coinage. A companion Forward piece of 28 Aug 2016 (forward.com/news/national/348370) makes the same attribution (snippet only)." [dtic](https://apps.dtic.mil/sti/trecms/pdf/AD1126352.pdf) [forward](https://forward.com/news/national/348370/is-the-alt-right-reaching-out-to-jews-and-why) [forward](https://forward.com/news/348372/meet-the-jewish-paleoconservative-who-coined-the-term-alternative-right/)
    },
    {
      "id": "src_britannica_alt_right_volle",
      "title": "alt-right",
      "type": "reference_work",
      "authors": ["Adam Volle"],
      "publisher": "Encyclopaedia Britannica",
      "publishedAt": null,
      "url": "https://www.britannica.com/topic/alt-right",
      "isbn": null,
      "doi": null,
      "funders": ["Encyclopaedia Britannica, Inc. (commercial publisher)"],
      "notes": "Opened 3 Dec 2026; undated online entry. Gives '19 others' injured in the car attack and says Gottfried's Nov 2008 speech title may have been Spencer's invention. Probably already on file as the basis of claim_britannica_title_not_in_speech. If so, merge into the existing id rather than adding this one. Britannica's 'Unite the Right rally' and 'Charlottesville' entries say only 'multiple injuries' and 'injuring several others' (snippets)." [britannica](https://www.britannica.com/event/Unite-the-Right-rally) [britannica](https://www.britannica.com/place/Charlottesville) [britannica](https://www.britannica.com/topic/alt-right)
    },
    {
      "id": "src_irishtimes_trump_condemns_npi_20161122",
      "title": "Donald Trump condemns Nazi salutes at alt-right conference",
      "type": "journalism",
      "authors": [],
      "publisher": "The Irish Times",
      "publishedAt": 2016,
      "url": "https://www.irishtimes.com/news/world/us/donald-trump-condemns-nazi-salutes-at-alt-right-conference-1.2877723",
      "isbn": null,
      "doi": null,
      "funders": ["The Irish Times DAC (owned by The Irish Times Trust)"],
      "notes": "Opened 3 Dec 2026 (dated Tue Nov 22 2016 per search result). The fetch returned metadata and page chrome; the body was truncated. The venue sentence ('held a gathering at the federally owned Ronald Reagan Building on Saturday') was read in the search-result text of this same URL. [irishtimes](https://www.irishtimes.com/news/world/us/donald-trump-condemns-nazi-salutes-at-alt-right-conference-1.2877723) CBC's copy of the same wire text refused automated access. Re-open in a browser before merging."
    },
    {
      "id": "src_wordorigins_woke_2021",
      "title": "woke",
      "type": "reference_work",
      "authors": [],
      "publisher": "Wordorigins.org",
      "publishedAt": 2021,
      "url": "https://www.wordorigins.org/big-list-entries/woke",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Opened 3 Dec 2026; dated 31 May 2021. Independent etymology site; author not named on the fetched page. Cites Kelley, 'If You're Woke You Dig It', New York Times Magazine, 20 May 1962, SM45 (ProQuest Historical Newspapers) and the accompanying glossary. [wordorigins](https://www.wordorigins.org/big-list-entries/woke) [wordorigins](https://www.wordorigins.org/big-list-entries/woke) Secondary; the TimesMachine page was not opened."
    }
  ],
  "events": [
    {
      "id": "tate_habeas_hearing_2026",
      "summary": "On 30 Nov 2026 US District Judge Melissa Damian heard Andrew and Tristan Tate's habeas petition challenging their detention in Miami pending UK extradition proceedings, and said she would issue a written order. [thedailyscout](https://thedailyscout.com/s/WccbAUIg6lA) Reports differ on whether she ruled from the bench, and AP corrected its story to say she did not; [hngnews](https://www.hngnews.com/nation_world/us-judge-again-refuses-bail-for-tate-brothers-as-they-fight-extradition-on-uk-sex/article_2bd1e0f7-9339-51fa-9d68-e85a20b2e343.html) no written order had been located in an opened court record as of 3 Dec 2026.", [archynewsy](https://www.archynewsy.com/given-the-nature-of-the-charges-at-minimum-extremely-repulsive-and-involving-violent-acts/)
      "dateNote": "Hearing date 30 Nov 2026 per AP. The written ruling is pending or unverified: the CourtListener docket for S.D. Fla. 1:26-cv-27049 was not opened this run. The UK charges and the Romanian indictment are allegations; the brothers deny all charges (AP).", [PBS](https://www.pbs.org/newshour/world/u-s-judge-again-refuses-bail-for-tate-brothers-as-they-fight-extradition-on-uk-sex-crime-charges)
      "sources": ["src_pbs_ap_tate_bail_20261130"]
    },
    {
      "id": "tate_romania_indictment_2026",
      "summary": "In a communiqué of 4 Sep 2026, Romania's DIICOT announced that, by an indictment dated 31 Aug 2026, it had sent to the Bucharest Tribunal two British brothers aged 39 and 38, identified by judicial sources as Andrew and Tristan Tate. The charges are trafficking of minors, continued money laundering, continued sexual act with a minor and influencing statements (the elder), and complicity in trafficking of minors, continued money laundering and influencing statements (the younger); [agerpres](https://agerpres.ro/justitie/2026/09/04/fratii-tate---trimisi-in-judecata-de-diicot-pentru-trafic-de-minori-act-sexual-cu-un-minor-si-spalar--1590649) these are prosecutors' allegations awaiting trial, which the brothers deny.", [PBS](https://www.pbs.org/newshour/world/u-s-judge-again-refuses-bail-for-tate-brothers-as-they-fight-extradition-on-uk-sex-crime-charges)
      "dateNote": "Indictment (rechizitoriu) dated 31 Aug 2026; DIICOT communiqué and Agerpres report dated 4 Sep 2026 (event date). The communiqué does not name the defendants; the Tate identification is attributed by Agerpres to judicial sources. [agerpres](https://agerpres.ro/justitie/2026/09/04/fratii-tate---trimisi-in-judecata-de-diicot-pentru-trafic-de-minori-act-sexual-cu-un-minor-si-spalar--1590649) The denial is from AP, 30 Nov 2026.", [PBS](https://www.pbs.org/newshour/world/u-s-judge-again-refuses-bail-for-tate-brothers-as-they-fight-extradition-on-uk-sex-crime-charges)
      "sources": ["src_agerpres_diicot_tate_20260904", "src_pbs_ap_tate_bail_20261130"]
    },
    {
      "id": "npi_hail_trump_conference_2016",
      "summary": "On 19 Nov 2016 the National Policy Institute, headed by Richard Spencer, held its annual conference at the federally owned Ronald Reagan Building in Washington, D.C. Video of Spencer's speech there, recorded by The Atlantic, drew condemnation, including from President-elect Trump.", [irishtimes](https://www.irishtimes.com/news/world/us/donald-trump-condemns-nazi-salutes-at-alt-right-conference-1.2877723) [ibtimes](https://www.ibtimes.co.uk/white-nationalists-chant-hail-trump-during-alt-right-conference-washington-dc-1592732)
      "place": "Ronald Reagan Building and International Trade Center, Washington, D.C., United States", [Rolling Stone](https://www.rollingstone.com/politics/politics-features/radically-mainstream-why-the-alt-right-is-celebrating-trumps-win-110791/)
      "sources": ["src_irishtimes_trump_condemns_npi_20161122"]
    },
    {
      "id": "woke_kelley_nyt_1962",
      "date": {"earliest": "1962-05-20", "latest": "1962-05-20", "precision": "day"},
      "dateNote": "New York Times Magazine, Sunday 20 May 1962, p. SM45, with the glossary 'Saying Something Lexicon', per Wordorigins' ProQuest citation. [wordorigins](https://www.wordorigins.org/big-list-entries/woke) [wordorigins](https://www.wordorigins.org/big-list-entries/woke) The TimesMachine page was not opened this run.",
      "sources": ["src_wordorigins_woke_2021"]
    }
  ],
  "links": [],
  "groups": [],
  "topics": [],
  "claims": [
    {
      "id": "claim_pra_spencer_introduced_alt_right",
      "topicId": "topic_alt_right_coinage",
      "parentClaimId": "claim_spencer_coined_alt_right",
      "stance": "supports",
      "text": "Political Research Associates (Matthew N. Lyons) states that the term 'Alternative Right' was introduced by Richard Spencer in 2008 while he was managing editor of Taki's Magazine, as a catch-all for right-wing voices at odds with the conservative establishment.", [politicalresearch](https://politicalresearch.org/sites/default/files/2019-05/Lyons_CtrlAltDelete_PRINT.pdf)
      "claimant": {
        "name": "Political Research Associates (author Matthew N. Lyons)",
        "kind": "institution",
        "wikidata": null,
        "description": "Somerville, MA research group studying the political right; self-described mission 'Challenging the Right, Advancing Social Justice'; funding not verified this run.", [Wikipedia](https://en.wikipedia.org/wiki/Political_Research_Associates) [politicalresearch](https://politicalresearch.org/sites/default/files/2019-05/Lyons_CtrlAltDelete_PRINT.pdf)
        "source": "src_pra_lyons_ctrl_alt_delete_2017"
      },
      "madeAt": 2017,
      "steelman": "Spencer edited Taki's Magazine in 2008 and his own signed article of 6 Aug 2008 uses 'alternative Right' months before Gottfried's November speech; [takimag](https://www.takimag.com/article/the_conservative_write/) Spencer later named his 2010 webzine AlternativeRight.com.", [politicalresearch](https://politicalresearch.org/sites/default/files/2019-05/Lyons_CtrlAltDelete_PRINT.pdf) [adl](https://www.adl.org/resources/backgrounder/alt-right-alt-lite-naming-hate)
      "falsifiableBy": "A dated use of 'alternative right' in this sense by Gottfried or another writer earlier than 6 Aug 2008, or evidence that Gottfried, not Spencer, supplied the November 2008 speech title.",
      "evidence": [
        {"sourceId": "src_pra_lyons_ctrl_alt_delete_2017", "direction": "for", "relevance": 0.6, "locator": "p. 4, 'Early years and growth'", "note": "'The term \u201cAlternative Right\u201d was introduced by Richard Spencer in 2008, when he was managing editor at the paleocon and libertarian Taki\u2019s Magazine.'"}, [politicalresearch](https://politicalresearch.org/sites/default/files/2019-05/Lyons_CtrlAltDelete_PRINT.pdf)
        {"sourceId": "src_takimag_spencer_conservative_write_20080806", "direction": "for", "relevance": 0.8, "locator": "final paragraph", "note": "Primary text dated 6 Aug 2008: 'should give paleos, traditionalists, and anyone else on the alternative Right some cause for optimism'."}, [takimag](https://www.takimag.com/article/the_conservative_write/)
        {"sourceId": "src_britannica_alt_right_volle", "direction": "for", "relevance": 0.5, "locator": "third paragraph", "note": "'the title itself may have been the invention of magazine editor Richard Spencer, who later reprinted the speech.'"}, [britannica](https://www.britannica.com/topic/alt-right)
        {"sourceId": "src_forward_gottfried_coined_20160829", "direction": "against", "relevance": 0.4, "locator": "opening paragraph", "note": "Credits Gottfried instead: 'the original notion of the \u201calternative right,\u201d which Paul Gottfried, a Jewish academic, coined in 2008.'"} [forward](https://forward.com/news/348372/meet-the-jewish-paleoconservative-who-coined-the-term-alternative-right/)
      ]
    },
    {
      "id": "claim_forward_gottfried_coined_alt_right",
      "topicId": "topic_alt_right_coinage",
      "parentClaimId": "claim_gottfried_coined_alt_right",
      "stance": "supports",
      "text": "The Forward states that Paul Gottfried coined the term 'alternative right' in 2008, which later became 'alt-right'.", [forward](https://forward.com/news/348372/meet-the-jewish-paleoconservative-who-coined-the-term-alternative-right/) [forward](https://forward.com/news/national/348370/is-the-alt-right-reaching-out-to-jews-and-why)
      "claimant": {
        "name": "The Forward (reporter Helen Chernikoff)",
        "kind": "publication",
        "wikidata": null,
        "description": "US Jewish nonprofit news outlet funded largely by reader donations; the 29 Aug 2016 piece is a short explainer without primary citations.",
        "source": "src_forward_gottfried_coined_20160829"
      },
      "madeAt": 2016,
      "steelman": "Gottfried's November 2008 Mencken Club address is the first prominent use of 'alternative right' as a title for a movement, [adl](https://www.adl.org/resources/backgrounder/alt-right-primer-new-white-supremacy) and Spencer himself has credited Gottfried with planting the idea.", [dokumen](https://dokumen.pub/making-sense-of-the-alt-right-9780231546003.html) [britannica](https://www.britannica.com/topic/alt-right)
      "falsifiableBy": "Proof that Spencer used and promoted the phrase before Gottfried, or that Spencer, not Gottfried, wrote the November 2008 speech title.",
      "evidence": [
        {"sourceId": "src_forward_gottfried_coined_20160829", "direction": "for", "relevance": 0.4, "locator": "opening paragraph", "note": "'the original notion of the \u201calternative right,\u201d which Paul Gottfried, a Jewish academic, coined in 2008.' No primary source cited."}, [forward](https://forward.com/news/348372/meet-the-jewish-paleoconservative-who-coined-the-term-alternative-right/)
        {"sourceId": "src_takimag_spencer_conservative_write_20080806", "direction": "against", "relevance": 0.7, "locator": "final paragraph", "note": "Spencer used 'anyone else on the alternative Right' on 6 Aug 2008, before Gottfried's November 2008 speech."},
        {"sourceId": "src_britannica_alt_right_volle", "direction": "against", "relevance": 0.5, "locator": "third paragraph", "note": "'The body of the speech did not include the phrase \u201calternative right\u201d'; the title may have been Spencer's invention."}, [britannica](https://www.britannica.com/topic/alt-right)
        {"sourceId": "src_pra_lyons_ctrl_alt_delete_2017", "direction": "against", "relevance": 0.5, "locator": "p. 4", "note": "Attributes the introduction of the term to Spencer at Taki's Magazine in 2008."} [politicalresearch](https://politicalresearch.org/sites/default/files/2019-05/Lyons_CtrlAltDelete_PRINT.pdf)
      ]
    }
  ],
  "openQuestions": [
    "add evidence `src_takimag_spencer_conservative_write_20080806` to `claim_spencer_coined_alt_right`: for, 0.8, final paragraph, 'anyone else on the alternative Right some cause for optimism' (6 Aug 2008). This is the only August 2008 Taki's use found and matches the ADL Primer's 'August 2008 in an article in Taki's Magazine' [adl](https://www.adl.org/resources/backgrounder/alt-right-primer-new-white-supremacy) (ADL page seen as search snippet only; probably already on file). Note the phrase is descriptive and lower-case 'alternative'.",
    "add evidence `src_takimag_spencer_conservative_write_20080806` to `claim_gottfried_coined_alt_right`: against, 0.7, final paragraph, Spencer's use predates Gottfried's Nov 2008 Mencken Club speech.",
    "add evidence `src_takimag_spencer_conservative_write_20080806` to `claim_coinage_spencer_headline`: for, 0.5, final paragraph, shows Spencer was already using the phrase three months before he (reportedly) titled Gottfried's speech.",
    "add evidence `src_forward_gottfried_coined_20160829` to `claim_gottfried_coined_alt_right`: for, 0.4, opening paragraph, Forward credits Gottfried with coining 'alternative right' in 2008 (no primary citation).", [forward](https://forward.com/news/348372/meet-the-jewish-paleoconservative-who-coined-the-term-alternative-right/)
    "add evidence `src_pra_lyons_ctrl_alt_delete_2017` to `claim_spencer_coined_alt_right`: for, 0.6, p. 4, 'introduced by Richard Spencer in 2008' at Taki's Magazine. [politicalresearch](https://politicalresearch.org/sites/default/files/2019-05/Lyons_CtrlAltDelete_PRINT.pdf) Advocacy group, so not sole evidence.",
    "add evidence `src_britannica_alt_right_volle` to `claim_britannica_title_not_in_speech` (only if this URL is not already the source on file): for, 0.7, third paragraph, 'The body of the speech did not include the phrase \u201calternative right\u201d'.", [britannica](https://www.britannica.com/topic/alt-right)
    "Hawley, Making Sense of the Alt-Right (Columbia University Press, 2017; e-ISBN 978-0-231-54600-3; DOI 10.7312/hawl18512). The Spencer quote 'I do take credit for coining Alternative Right and Alt-Right … I would give Paul credit for planting the idea in my mind' was seen only in a JSTOR search snippet and is quoted in Moffitt 2024, Political Studies (Sage, doi 10.1177/00323217221150871; snippet only). [jstor](https://www.jstor.org/stable/10.7312/hawl18512) [sagepub](https://journals.sagepub.com/doi/abs/10.1177/00323217221150871) The JSTOR page blocked automated access, and p. 51 is NOT confirmed. Once confirmed, add as evidence to `claim_coinage_gottfried_cocreated` (for, Spencer credits Gottfried with the idea) and `claim_spencer_coined_alt_right` (for, Spencer's self-claim).",
    "HELPER FINDING (not opened by me): AP corrected its 30 Nov 2026 Tate story. The correction reads 'This story has been updated to correct that the judge did not deny bail from the bench, but will issue a written ruling later.' Seen on the syndicated copy https://www.hngnews.com/nation_world/us-judge-again-refuses-bail-for-tate-brothers-as-they-fight-extradition-on-uk-sex/article_2bd1e0f7-9339-51fa-9d68-e85a20b2e343.html (canonical https://apnews.com/article/andrew-tristan-tate-brothers-extradition-bail-florida-f08f990a11b31a7a866d51ddecd12613). The corrected headline is 'Judge appears set to keep Tate brothers jailed as they fight extradition over sex crime'. [hngnews](https://www.hngnews.com/nation_world/us-judge-again-refuses-bail-for-tate-brothers-as-they-fight-extradition-on-uk-sex/article_2bd1e0f7-9339-51fa-9d68-e85a20b2e343.html) The ABC News and PBS copies still carry the uncorrected text. [abcnews](https://abcnews.com/US/wireStory/tate-brothers-us-judge-bail-fight-extradition-uk-138537841) [PBS](https://www.pbs.org/newshour/world/u-s-judge-again-refuses-bail-for-tate-brothers-as-they-fight-extradition-on-uk-sex-crime-charges) A second fetch (metadata only, published 2026-11-30T21:38:50Z) confirmed the changed headline and the description 'A U.S. judge appears skeptical about granting bail for Andrew and Tristan Tate', but not the correction text. Open one copy and add it as a source to `tate_habeas_hearing_2026`.",
    "Tate habeas docket: the helper could not open https://www.courtlistener.com/docket/74933396/tate-v-united-states-attorney-general/. The case title varies between 'Tate v. United States Attorney General' and 'Tate et al v. Blanche et al'. Secondary sources list ECF 10 (Order to Show Cause, 10 Oct 2026), ECF 19 (government response, 23 Oct), ECF 20 (extension motion, 28 Oct), ECF 22 (Order Setting Hearing, 2 Nov) and ECF 25 (reply, 2 Nov). [manospherecult](https://manospherecult.com/people/andrew-tate) [thedailyscout](https://thedailyscout.com/s/WccbAUIg6lA) [Substack](https://dboomasan.substack.com/p/andrew-and-tristan-tate-denied-bail) No entry dated 30 Nov to 3 Dec 2026 was seen. If a written order exists, update `tate_habeas_hearing_2026` summary and add the order as a primary_document source.",
    "Further Tate developments, 1 to 3 Dec 2026: none found in opened court records or major news. Low-quality aggregators (wisevoter.com, 2 Dec) say no written order had issued and that the defence plans an 11th Circuit appeal. [wisevoter](https://wisevoter.com/world/2026/12/02/judge-doubts-tate-brothers-release-extradition) AP (corrected copy, helper finding) quotes defence lawyer Joseph McBride: 'If we lose this hearing — which I anticipate we will — we will go up to the 11th Circuit'. [rutlandherald](https://www.rutlandherald.com/ap/national/judge-appears-set-to-keep-tate-brothers-jailed-as-they-fight-extradition-over-sex-crime/article_6a36b120-5bb1-5e72-b108-dbb35d30bc6e.html) The final extradition hearing remains reported for 14 to 15 Jan 2027 (`tate_extradition_hearing_2027`).", [newser](https://www.newser.com/story/400840/judge-signals-doubts-about-releasing-tates.html)
    "add `woke_kelley_nyt_1962` to group `word_woke_history` (if not already a member).",
    "Charlottesville injury figures, kept separate and never combined. Car attack: '19 others' injured (Britannica 'alt-right', src_britannica_alt_right_volle, opened). Suggest adding this source to `unite_the_right_car_attack_2017` with the figure in its note. Snippet-only figures, not added: 'Another 19 people were injured' (CNN, 13 Aug 2017); 'injured 19 others' (ABC News timeline); NBC News, 7 Dec 2018: body text '19 others were injured' but page description 'injuring two dozen others' (an internal discrepancy at NBC). Britannica's 'Unite the Right rally' entry says only 'multiple injuries'. Its 'Charlottesville' entry says 'injuring several others'.", [CNN](https://www.cnn.com/2017/08/13/us/charlottesville-white-nationalist-rally-car-crash/index.html) [abcnews](https://abcnews.com/US/timeline-led-violence-unfolded-charlottesville/story?id=49207428) [NBC News](https://www.nbcnews.com/news/crime-courts/james-alex-fields-found-guilty-killing-heather-heyer-during-violent-n945186) [britannica](https://www.britannica.com/event/Unite-the-Right-rally) [britannica](https://www.britannica.com/place/Charlottesville) [britannica](https://www.britannica.com/topic/alt-right)
    "Braverman, 3 Oct 2023 (snippet only; not added as claimant). PA copy via Yahoo and a ukpol.co.uk transcript both report: 'The British people will get to decide if they want to curb woke with Rishi Sunak or let it run riot with Keir take-the-knee Starmer.' The ukpol transcript also contains 'Britain would go properly woke' and 'the privileged woke minority'. [yahoo](https://autos.yahoo.com/suella-braverman-warns-hurricane-immigration-160224724.html) [ukpol](https://www.ukpol.co.uk/suella-braverman-2023-speech-to-conservative-party-conference/) Both pages blocked automated access. Once the official transcript is opened, add Suella Braverman (then Home Secretary) as a claimant in `topic_meaning_of_woke`, attributing the characterisation to her. Sunak: no opened page with a dated use of 'woke'; nothing added.",
    "NPI venue: also named as the Ronald Reagan Building in search snippets from CBC (22 Nov 2016; fetch refused by bot detection), CNN (21 Nov 2016), Times of Israel and PBS NewsHour. [timesofisrael](https://www.timesofisrael.com/nazi-salutes-references-abound-as-alt-right-leader-champions-white-supremacy/) [CNN](https://www.cnn.com/2016/11/21/politics/alt-right-gathering-donald-trump) [cbc](https://www.cbc.ca/news/world/trump-alt-right-1.3861873) [PBS](https://www.pbs.org/newshour/politics/white-nationalist) Re-open the Irish Times body to confirm the venue sentence.",
    "Source counts per side, topic_alt_right_coinage (this delta only): Spencer-origin side 3 (src_takimag_spencer_conservative_write_20080806, src_pra_lyons_ctrl_alt_delete_2017, src_britannica_alt_right_volle); Gottfried-origin side 1 (src_forward_gottfried_coined_20160829).",
    "Source counts per side, topic_meaning_of_woke (this delta only): 0 for, 0 against. One new source (src_wordorigins_woke_2021) dates an event only; the OED and Merriam-Webster items are pending.",
    "Source counts per side, topic_stop_woke_constitutionality (this delta only): 0 for, 0 against. The Florida brief was not opened.",
    "MANUAL CHECK NEEDED: (1) DIICOT communiqué 4 Sep 2026, robots refused: https://www.diicot.ro/mass-media/6590-comunicat-de-presa-04-09-2026 (try https://web.archive.org/web/*/https://www.diicot.ro/mass-media/6590-comunicat-de-presa-04-09-2026). (2) CourtListener docket 1:26-cv-27049: https://www.courtlistener.com/docket/74933396/tate-v-united-states-attorney-general/. (3) AP correction: https://apnews.com/article/andrew-tristan-tate-brothers-extradition-bail-florida-f08f990a11b31a7a866d51ddecd12613. (4) Hawley p. 51: https://www.jstor.org/stable/10.7312/hawl18512 or Google Books. (5) City of Charlottesville statement of 12 Aug 2017: https://web.archive.org/web/2017*/charlottesville.gov*. (6) Heaphy independent review (Hunton & Williams, Dec 2017) for official injury figures. Quartz reports the review drew on interviews with 150 people and more than a half-million documents. Quartz also says the summer's protests 'led to three deaths and at least 35 injuries'; that is Quartz's wording, not the report's, and must stay separate from the car-attack '19'. Cavalier Daily and Georgetown Free Speech Project snippets attach 35 to the car attack itself (unresolved). (7) Kelley in TimesMachine: https://timesmachine.nytimes.com/timesmachine/1962/05/20/ (Magazine p. 45). (8) OED 'woke, adj.' June 2017 new-words notes: https://www.oed.com/ (search 'woke'). The Washington Times (Ken Shepherd, 27 Jun 2017) reports the new sense 'now chiefly means alert to racial or social discrimination and injustice' and quotes OED's Katherine Connor Martin seeking evidence 'that dates from earlier than 2008' (secondary). (9) Merriam-Webster 'Stay Woke: The new sense of woke is gaining popularity', 2017 Wayback copy: https://web.archive.org/web/2017*/https://www.merriam-webster.com/words-at-play/woke-meaning-origin. The Free Speech Center's First Amendment Encyclopedia (MTSU) dates the M-W 'Stay Woke' text to September 2017 (page body truncated; snippet-level only). (10) Braverman 2023 conference speech transcript: https://www.conservatives.com/ or https://web.archive.org/web/2023*/ukpol.co.uk/suella-braverman-2023-speech-to-conservative-party-conference/. (11) Florida's appellate brief in Honeyfund.com v. Governor, 11th Cir. No. 22-13135, or Pernell v. Florida Board of Governors, No. 22-13992 (CourtListener RECAP or https://www.myfloridalegal.com/). Use as 'add evidence' to `claim_stop_woke_conduct`. (12) Irish Times NPI article body: https://www.irishtimes.com/news/world/us/donald-trump-condemns-nazi-salutes-at-alt-right-conference-1.2877723. (13) PRA funding and annual report: https://politicalresearch.org/.",
    "Left for part 2 (separate run): Peterson papers, Warren Farrell, and reach figures (Tate and manosphere audience numbers). None were touched here."
  ]
}
```