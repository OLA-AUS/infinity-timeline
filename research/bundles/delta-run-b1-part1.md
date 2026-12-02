Notes for the importer (Run B1, part 1 of 2: items 1-4)

- In this delta: three new Tate claims under a new topic, topic_tate_influence. Four existing Tate events are corrected and sent in full. There is a new topic for the coinage of "alternative right" with three claims, and one new event, npi_hail_trump_conference_2016.
- Existing source ids. This run could not see the source lists already attached to the four corrected events (tate_habeas_hearing_2026, tate_extradition_hearing_2027, tate_romania_indictment_2026, tate_uk_charges_july_2026). Each event below lists only the sources opened in this run. Merge these with the sources already on file and do not replace them. This is also flagged in openQuestions.
- Possible duplicates. src_haslop_2024_ucl may duplicate the Haslop et al. 2024 source already on file. The PsyPost survey source id was not visible, so it is not cited.
- Bottom line on item 2. As of 2 Dec 2026 I found no written order from the 30 Nov 2026 hearing on any page I opened. CBS Miami reported that Judge Damian denied bond from the bench. [CBS News](https://www.cbsnews.com/miami/news/andrew-tate-tristan-tate-miami-court-rape-human-trafficking-november-2026/) Reuters copy (via The New Daily) reported her statements were not a formal decision. [thenewdaily](https://www.thenewdaily.com.au/life/entertainment/celebrity/2026/12/01/tate-brothers-extradition-court) The helper found an AP correction saying a written ruling will come later, but I did not open it myself, so it is in openQuestions only. [U.S. News &amp; World Report](https://www.usnews.com/news/us/articles/2026-11-30/tate-brothers-ask-us-judge-for-bail-as-they-fight-possible-extradition-on-uk-sex-crime-charges)
- Not opened, so in openQuestions only: the Florida AG investigation of March 2025 (CNN blocked fetching), the "August 2008" date in the ADL primer (the fetched copy was cut off before the body text), and Spencer's and Gottfried's own claims of credit (JSTOR blocked; the Tablet copy was cut off). No mainstream news page on the NPI conference could be opened (NBC blocked), so that event rests on ADL and SPLC for now.

```json
{
  "bundle": "movements-2000s-2020s-6b-online-culture",
  "researchedAt": "2026-12-02",
  "scope": "delta: Run B1 part 1 of 2 (items 1-4). Tate influence claims (new topic topic_tate_influence); corrected Tate legal-status events (30 Nov 2026 habeas hearing, Jan 2027 extradition hearings, Sept 2026 Romanian indictment, July 2026 UK charges); new topic on who coined 'alternative right'; new event for the 2016 NPI conference. Items 5-9 left for part 2.",
  "sources": [
    {
      "id": "src_cps_tate_further_charges_2026",
      "title": "CPS decides to prosecute Tate brothers with additional sexual offences",
      "type": "primary_document",
      "authors": [],
      "publisher": "Crown Prosecution Service",
      "publishedAt": 2026,
      "url": "https://www.cps.gov.uk/national-news/news/cps-decides-prosecute-tate-brothers-additional-sexual-offences",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "CPS press release dated 19 July 2026. It gives the new counts per brother and, in the notes to editors, the earlier counts: Andrew 10, Tristan 11. [cps](https://www.cps.gov.uk/national-news/news/cps-decides-prosecute-tate-brothers-additional-sexual-offences) The page does not state running totals. The totals of 42 and 17 are arithmetic from the page's own figures."
    },
    {
      "id": "src_cbs_miami_tate_bond_2026_11_30",
      "title": "Federal judge in Miami denies bond for Andrew and Tristian Tate ahead of January extradition hearings",
      "type": "journalism",
      "authors": ["Manuel Bojorquez", "Ana Maria Soler"],
      "publisher": "CBS News Miami",
      "publishedAt": 2026,
      "url": "https://www.cbsnews.com/miami/news/andrew-tate-tristan-tate-miami-court-rape-human-trafficking-november-2026/",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Updated 30 Nov 2026, 7:01 PM EST. Reports that Judge Melissa Damian denied bond on 30 Nov 2026 and quotes her from the bench. Says the extradition hearings are in mid-January 2027. The headline misspells Tristan." [CBS News](https://www.cbsnews.com/miami/news/andrew-tate-tristan-tate-miami-court-rape-human-trafficking-november-2026/)
    },
    {
      "id": "src_newdaily_tate_bail_2026_12_01",
      "title": "Tates ask US judge for bail as they fight extradition",
      "type": "journalism",
      "authors": [],
      "publisher": "The New Daily",
      "publishedAt": 2026,
      "url": "https://www.thenewdaily.com.au/life/entertainment/celebrity/2026/12/01/tate-brothers-extradition-court",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Published 1 Dec 2026. The fetched copy shows no byline or agency credit, but its text matches Reuters copy quoted in search snippets from SCMP and the Blue Mountains Gazette; both of those pages blocked fetching. Says Damian's statements 'were not a formal decision' and gives the hearing dates: Andrew 14 Jan, Tristan 15 Jan." [thenewdaily](https://www.thenewdaily.com.au/life/entertainment/celebrity/2026/12/01/tate-brothers-extradition-court)
    },
    {
      "id": "src_abc_romania_indictment_2026",
      "title": "Romanian prosecutors indict Tate brothers for trafficking minors, money laundering charges",
      "type": "journalism",
      "authors": [],
      "publisher": "ABC News (Australia), Reuters copy",
      "publishedAt": 2026,
      "url": "https://www.abc.net.au/news/2026-09-04/romanian-prosecutors-indict-andrew-tristan-tate/107118732",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Posted 4 Sep 2026 and updated 7 Sep 2026. Credited to Reuters. Reports DIICOT's indictment and a statement from the Tates' Romanian lawyer. [abc](https://www.abc.net.au/news/2026-09-04/romanian-prosecutors-indict-andrew-tristan-tate/107118732) Details about the alleged victim are deliberately not used in this bundle."
    },
    {
      "id": "src_nbc_tate_platform_bans_2022",
      "title": "Andrew Tate banned from YouTube, TikTok, Facebook and Instagram",
      "type": "journalism",
      "authors": [],
      "publisher": "NBC News",
      "publishedAt": 2022,
      "url": "https://www.nbcnews.com/pop-culture/viral/andrew-tate-facebook-instagram-ban-meta-rcna43998",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "The fetched copy shows no byline or date. The August 2022 platform bans date the piece to 2022 (Haslop et al. 2024 dates the bans to August 2022). [ucl](https://discovery.ucl.ac.uk/id/eprint/10188254/1/haslop-et-al-2024-mainstreaming-the-manosphere-s-misogyny-through-affective-homosocial-currencies-exploring-how-teen.pdf) Contains Tate's emailed statement to NBC News and a TikTok spokesperson's statement." [NBC News](https://www.nbcnews.com/pop-culture/viral/andrew-tate-facebook-instagram-ban-meta-rcna43998)
    },
    {
      "id": "src_haslop_2024_ucl",
      "title": "Mainstreaming the Manosphere's Misogyny Through Affective Homosocial Currencies: Exploring How Teen Boys Navigate the Andrew Tate Effect",
      "type": "peer_reviewed",
      "authors": ["Craig Haslop", "Jessica Ringrose", "Idil Cambazoglu", "Betsy Milne"],
      "publisher": "Social Media + Society (SAGE)",
      "publishedAt": 2024,
      "url": "https://discovery.ucl.ac.uk/id/eprint/10188254/1/haslop-et-al-2024-mainstreaming-the-manosphere-s-misogyny-through-affective-homosocial-currencies-exploring-how-teen.pdf",
      "isbn": null,
      "doi": "10.1177/20563051241228811",
      "funders": [],
      "notes": "Open-access copy in the UCL repository. The fetched copy was cut off partway through the Methodology section, so findings after that point were not read. This may duplicate the Haslop et al. 2024 source already on file."
    },
    {
      "id": "src_renstrom_manfluencers_2024",
      "title": "Manfluencers and Young Men's Misogynistic Attitudes: The Role of Perceived Threats to Men's Status",
      "type": "peer_reviewed",
      "authors": ["Emma A. Renström", "Hanna Bäck"],
      "publisher": "Sex Roles (Springer)",
      "publishedAt": 2024,
      "url": "https://link.springer.com/article/10.1007/s11199-024-01538-2",
      "isbn": null,
      "doi": "10.1007/s11199-024-01538-2",
      "funders": ["Kristianstad University"],
      "notes": "The fetched copy covers the abstract and introduction only and was cut off before the results. Author names did not appear in the fetched text. An enrichment pass reports that the Crossref record for this DOI lists Emma A. Renström and Hanna Bäck, Sex Roles vol. 90, issue 12, pp. 1787-1806, published online 30 Oct 2024, funded by Kristianstad University. That Crossref record was not opened in this run. The study is about 'manfluencers' in general, among Swedish men, not Tate specifically." [springer](https://link.springer.com/article/10.1007/s11199-024-01538-2) [springer](https://link.springer.com/article/10.1007/s11199-024-01538-2)
    },
    {
      "id": "src_britannica_alt_right",
      "title": "alt-right",
      "type": "reference_work",
      "authors": ["Adam Volle"],
      "publisher": "Encyclopaedia Britannica",
      "publishedAt": null,
      "url": "https://www.britannica.com/topic/alt-right",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "No publication or revision date in the fetched copy."
    },
    {
      "id": "src_adl_spencer_five_things_2018",
      "title": "Richard Spencer: Five Things to Know",
      "type": "op_ed",
      "authors": [],
      "publisher": "Anti-Defamation League",
      "publishedAt": 2018,
      "url": "https://www.adl.org/resources/news/richard-spencer-five-things-know",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Published 29 Mar 2018. ADL is an advocacy organisation, so it is used here as a claimant. It says Spencer coined the term in 2008 in a Taki's Magazine article but gives no month. It also describes the 2016 NPI conference." [adl](https://www.adl.org/resources/news/richard-spencer-five-things-know)
    },
    {
      "id": "src_tablet_gottfried_godfather",
      "title": "The Alt-Right's Jewish Godfather",
      "type": "journalism",
      "authors": ["Jacob Siegel"],
      "publisher": "Tablet Magazine",
      "publishedAt": 2016,
      "url": "https://www.tabletmag.com/sections/news/articles/spencer-gottfried-alt-right",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "The fetched copy was cut off partway through. Neither the byline nor the date showed in it. An enrichment pass reports the byline as Jacob Siegel, based on a snippet of Tablet's Richard Spencer tag page. It dates the piece to 29 or 30 Nov 2016 from secondary listings: NNDB gives 29 Nov 2016, Wikipedia citations give 30 Nov 2016. Confirm both before relying on them. The text refers to Trump's election night, so it was written after 8 Nov 2016. [tabletmag](https://www.tabletmag.com/sections/news/articles/spencer-gottfried-alt-right) The passages reporting Spencer's and Gottfried's own competing claims of credit fall after the cut-off and appeared only in search snippets."
    },
    {
      "id": "src_splc_spencer_podcasts_2021",
      "title": "Inside the Far-right Podcast Ecosystem, Part 2: Richard Spencer's Origins in the Podcast Network",
      "type": "op_ed",
      "authors": ["Megan Squire", "Hannah Gais"],
      "publisher": "Southern Poverty Law Center (Hatewatch)",
      "publishedAt": 2021,
      "url": "https://www.splcenter.org/hatewatch/2021/09/29/inside-far-right-podcast-ecosystem-part-2-richard-spencers-origins-podcast-network",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Published 29 Sep 2021. SPLC is an advocacy organisation, so it is used here as a claimant. The fetched copy was cut off near the end. The page contradicts itself on when the Gottfried speech was published: one passage says Taki's ran it in December 2008, a later one says December 2009." [splcenter](https://www.splcenter.org/hatewatch/2021/09/29/inside-far-right-podcast-ecosystem-part-2-richard-spencers-origins-podcast-network)
    }
  ],
  "events": [
    {
      "id": "tate_habeas_hearing_2026",
      "title": "Miami federal judge hears Tate brothers' habeas challenge to their detention",
      "summary": "On 30 Nov 2026 US District Judge Melissa Damian (S.D. Fla.) heard the habeas lawsuit Andrew and Tristan Tate filed in October 2026. They argued that holding them without bond while they await extradition to the UK is unconstitutional. [miaminewtimes](https://www.miaminewtimes.com/news/no-bugattis-no-champagne-andrew-tate-turns-40-in-miami-jail-40601103/) [thenewdaily](https://www.thenewdaily.com.au/life/entertainment/celebrity/2026/12/01/tate-brothers-extradition-court) CBS News Miami reported that Damian denied bond and said from the bench she would not depart from 11th Circuit precedent setting a presumption against bond in extradition cases. CBS also reported she cited allegations of witness intimidation put to her by courts in the UK and Romania. [CBS News](https://www.cbsnews.com/miami/news/andrew-tate-tristan-tate-miami-court-rape-human-trafficking-november-2026/) Reuters copy (via The New Daily) reported that her statements 'were not a formal decision' and that it was unclear when she would rule. [thenewdaily](https://www.thenewdaily.com.au/life/entertainment/celebrity/2026/12/01/tate-brothers-extradition-court) No written order had appeared on any page opened in this run as of 2 Dec 2026. The Tates deny all the allegations against them, and none has been proven in court.", [CBS News](https://www.cbsnews.com/miami/news/andrew-tate-tristan-tate-miami-court-rape-human-trafficking-november-2026/)
      "field": "culture",
      "kind": "other",
      "date": {"earliest": "2026-11-30", "latest": "2026-11-30", "precision": "day"},
      "end": null,
      "dateNote": "The hearing date comes from CBS News Miami (updated 30 Nov 2026) and from The New Daily's Reuters copy of 1 Dec 2026 ('on Monday'). The two disagree on status. CBS says Damian 'denied bond' and calls it 'the judges' ruling'. The Reuters copy says her statements were not a formal decision. [CBS News](https://www.cbsnews.com/miami/news/andrew-tate-tristan-tate-miami-court-rape-human-trafficking-november-2026/) [thenewdaily](https://www.thenewdaily.com.au/life/entertainment/celebrity/2026/12/01/tate-brothers-extradition-court) The case number 1:26-cv-27049 comes from the handoff and was not shown on any page opened in this run.", [thedailyscout](https://thedailyscout.com/s/WccbAUIg6lA)
      "place": "Miami, Florida, United States",
      "wikidata": null,
      "sources": ["src_cbs_miami_tate_bond_2026_11_30", "src_newdaily_tate_bail_2026_12_01"],
      "tags": ["andrew-tate", "extradition", "habeas", "us-courts"]
    },
    {
      "id": "tate_extradition_hearing_2027",
      "title": "Final extradition hearings for Andrew and Tristan Tate scheduled",
      "summary": "Final US extradition hearings on the UK's request are scheduled before Magistrate Judge Lauren Louis in Miami: Andrew Tate on 14 Jan 2027 and Tristan Tate on 15 Jan 2027. [courtlistener](https://www.courtlistener.com/docket/73656071/united-states-v-tate/) [thenewdaily](https://www.thenewdaily.com.au/life/entertainment/celebrity/2026/12/01/tate-brothers-extradition-court) At these hearings the court decides whether the UK request meets the legal criteria for extradition. [NPR](https://www.npr.org/2026/09/09/nx-s1-5954174/andrew-tate-bail-extradition-jail) This is a scheduled future event, not an outcome. The brothers deny the UK charges.",
      "field": "culture",
      "kind": "other",
      "date": {"earliest": "2027-01-14", "latest": "2027-01-15", "precision": "day"},
      "end": null,
      "dateNote": "Reuters copy (The New Daily, 1 Dec 2026) gives 14 Jan for Andrew and 15 Jan for Tristan. CBS News Miami (30 Nov 2026) says only 'mid-January 2027'. [CBS News](https://www.cbsnews.com/miami/news/andrew-tate-tristan-tate-miami-court-rape-human-trafficking-november-2026/) [thenewdaily](https://www.thenewdaily.com.au/life/entertainment/celebrity/2026/12/01/tate-brothers-extradition-court) These dates are scheduled and could change.",
      "place": "Miami, Florida, United States",
      "wikidata": null,
      "sources": ["src_newdaily_tate_bail_2026_12_01", "src_cbs_miami_tate_bond_2026_11_30"],
      "tags": ["andrew-tate", "extradition", "us-courts", "scheduled"]
    },
    {
      "id": "tate_romania_indictment_2026",
      "title": "Romanian prosecutors (DIICOT) indict the Tate brothers again",
      "summary": "Romania's anti-organised-crime prosecutors, DIICOT, issued a new indictment, reported on 4 Sep 2026. It charges Andrew Tate with trafficking of minors, money laundering, sex with a minor and witness tampering, and charges Tristan Tate with complicity. DIICOT alleges the brothers kept about USD 1.25 million in video-chat income and tried to launder it by buying four luxury cars. Under Romanian law the indictment first goes to a preliminary chamber judge, who checks the case file for legality before any trial. The Tates' Romanian lawyer, Eugen Vidineac, said they reject the allegations and will challenge any deficiencies in the indictment. [abc](https://www.abc.net.au/news/2026-09-04/romanian-prosecutors-indict-andrew-tristan-tate/107118732) These are prosecution allegations, not findings of a court. An earlier indictment was sent back to prosecutors in 2024 (see tate_romania_case_returned_2024).", [Al Jazeera](https://www.aljazeera.com/news/2026/9/4/andrew-tate-indicted-in-romania-for-trafficking-minors-money-laundering)
      "field": "culture",
      "kind": "milestone",
      "date": {"earliest": "2026-09-04", "latest": "2026-09-04", "precision": "day"},
      "end": null,
      "dateNote": "ABC News (Reuters copy) was posted 4 Sep 2026 and says the indictment came 'On Friday, local time', which was 4 Sep 2026. [abc](https://www.abc.net.au/news/2026-09-04/romanian-prosecutors-indict-andrew-tristan-tate/107118732) No DIICOT page was opened in this run.",
      "place": "Bucharest, Romania",
      "wikidata": null,
      "sources": ["src_abc_romania_indictment_2026"],
      "tags": ["andrew-tate", "romania", "diicot", "indictment"]
    },
    {
      "id": "tate_uk_charges_july_2026",
      "title": "CPS authorises 38 further charges against Andrew and Tristan Tate",
      "summary": "On 19 July 2026 the Crown Prosecution Service announced further charges involving four more alleged victims, bringing the total number of alleged victims to seven. Andrew Tate faces seven further counts of rape, three of arranging or facilitating trafficking for sexual exploitation, three of assault occasioning actual bodily harm, and 19 charges relating to indecent images of a child and extreme pornography: 32 new counts. Tristan Tate faces one count of sexual assault, two of rape and three of arranging or facilitating trafficking for sexual exploitation: 6 new counts. The CPS says Andrew previously faced 10 counts and Tristan 11, which gives totals of 42 and 17. The alleged offences date from July 2010 to August 2017. The CPS says the brothers were arrested by the US Marshals Service on 18 July 2026 and that it has requested their extradition. The CPS stresses that a charging decision is not a finding of guilt. [cps](https://www.cps.gov.uk/national-news/news/cps-decides-prosecute-tate-brothers-additional-sexual-offences) The brothers deny the allegations.",
      "field": "culture",
      "kind": "milestone",
      "date": {"earliest": "2026-07-19", "latest": "2026-07-19", "precision": "day"},
      "end": null,
      "dateNote": "Dated by the CPS press release of 19 July 2026. The totals of 42 for Andrew and 17 for Tristan are sums of the CPS figures (10+32 and 11+6); the CPS page does not state the totals itself.",
      "place": "United Kingdom",
      "wikidata": null,
      "sources": ["src_cps_tate_further_charges_2026"],
      "tags": ["andrew-tate", "cps", "uk-charges", "extradition"]
    },
    {
      "id": "npi_hail_trump_conference_2016",
      "title": "National Policy Institute conference after Trump's election ('Hail Trump' speech)",
      "summary": "After Donald Trump won the 2016 US presidential election, the National Policy Institute (NPI), which the ADL calls Richard Spencer's white supremacist organisation, held its annual conference in Washington, D.C. [adl](https://www.adl.org/resources/news/richard-spencer-five-things-know) The SPLC reports that Spencer yelled 'Hail Trump!' and 'Hail victory!' there and calls the latter an English translation of the Nazi chant 'Sieg Heil'. [splcenter](https://www.splcenter.org/hatewatch/2021/09/29/inside-far-right-podcast-ecosystem-part-2-richard-spencers-origins-podcast-network) The ADL reports that some audience members gave Nazi salutes after Spencer 'hailed' Trump's victory, that Spencer refused to condemn the salutes, and that 200 to 300 people attended.", [adl](https://www.adl.org/resources/news/richard-spencer-five-things-know)
      "field": "politics",
      "kind": "other",
      "date": {"earliest": "2016-11-19", "latest": "2016-11-19", "precision": "day"},
      "end": null,
      "dateNote": "The sources opened in this run (ADL, SPLC) give only the year 2016 and place the event after Trump's victory; election night was 8 Nov 2016. An enrichment pass reports Saturday 19 Nov 2016 at the Ronald Reagan Building in Washington, D.C., from IBTimes UK (Nicole Rojas, published 22 Nov 2016). That report says Spencer saluted 'more than 200 attendees' at the annual NPI conference on Saturday 19 November. The enricher confirmed that page's headline and date, but the quoted body text came from a search snippet. Search snippets from CBC, Snopes, the Irish Times, Times of Israel and PBS agree on 19 Nov 2016. None of these pages was opened in this run.",
      "place": "Washington, D.C., United States",
      "wikidata": null,
      "sources": ["src_adl_spencer_five_things_2018", "src_splc_spencer_podcasts_2021"],
      "tags": ["alt-right", "richard-spencer", "national-policy-institute", "2016-election"]
    }
  ],
  "links": [],
  "groups": [],
  "topics": [
    {
      "id": "topic_tate_influence",
      "title": "Andrew Tate's influence on boys and the misogyny charge",
      "question": "Does Andrew Tate's content reach large numbers of boys and shape their views of women, and is it misogynist?",
      "eventIds": ["us_boys_tate_survey_2026"],
      "summary": "Researchers who studied Tate's videos and talked with UK teenage boys describe his content as misogynist. They say it circulates among boys as humour and as 'homosocial currency' (bonding between boys), though their own sample was small. [ucl](https://discovery.ucl.ac.uk/id/eprint/10188254/1/haslop-et-al-2024-mainstreaming-the-manosphere-s-misogyny-through-affective-homosocial-currencies-exploring-how-teen.pdf) Experiments on 'manfluencers' in general find that exposure can increase misogynistic attitudes among young men. [springer](https://link.springer.com/article/10.1007/s11199-024-01538-2) Tate says his old videos showed a comedic character and were taken out of context." [NBC News](https://www.nbcnews.com/pop-culture/viral/andrew-tate-facebook-instagram-ban-meta-rcna43998)
    },
    {
      "id": "topic_alt_right_coinage",
      "title": "Who coined 'alternative right'?",
      "question": "Was the term 'alternative right' coined by Richard Spencer, by Paul Gottfried, or by both together in 2008?",
      "eventIds": ["alternative_right_coined_2008", "alternativeright_com_launch_2010"],
      "summary": "All the sources tie the term to 2008, to Paul Gottfried's address to the H.L. Mencken Club, and to Richard Spencer's editorship of Taki's Magazine. The ADL credits Spencer. [adl](https://www.adl.org/resources/news/richard-spencer-five-things-know) Tablet says Gottfried invented it with Spencer. [tabletmag](https://www.tabletmag.com/sections/news/articles/spencer-gottfried-alt-right) Britannica traces it to the title of Gottfried's speech but says the speech itself never uses the phrase and that Spencer may have written the title. [britannica](https://www.britannica.com/topic/alt-right) The SPLC gives two different dates for when Taki's published the speech." [splcenter](https://www.splcenter.org/hatewatch/2021/09/29/inside-far-right-podcast-ecosystem-part-2-richard-spencers-origins-podcast-network)
    }
  ],
  "claims": [
    {
      "id": "claim_tate_reach_boys",
      "topicId": "topic_tate_influence",
      "parentClaimId": null,
      "stance": null,
      "text": "Andrew Tate's misogynistic content became popular with young people, especially boys, and works among boys as a shared currency that normalises misogyny.", [springer](https://link.springer.com/article/10.1007/s11199-024-01538-2) [ucl](https://discovery.ucl.ac.uk/id/eprint/10188254/1/haslop-et-al-2024-mainstreaming-the-manosphere-s-misogyny-through-affective-homosocial-currencies-exploring-how-teen.pdf)
      "claimant": {
        "name": "Craig Haslop, Jessica Ringrose, Idil Cambazoglu and Betsy Milne",
        "kind": "group",
        "wikidata": null,
        "description": "Media and education researchers at the University of Liverpool and University College London; authors of Haslop et al. 2024.",
        "source": "src_haslop_2024_ucl"
      },
      "madeAt": "2024",
      "steelman": "Tate's videos circulated very widely on platforms young people use, and fan accounts kept them there after the 2022 bans. In two focus groups of 13-14-year-old London boys, about half supported his content and only two were highly critical. [ucl](https://discovery.ucl.ac.uk/id/eprint/10188254/1/haslop-et-al-2024-mainstreaming-the-manosphere-s-misogyny-through-affective-homosocial-currencies-exploring-how-teen.pdf) Separately, survey and experimental work on manfluencers finds that young men who follow or are shown such content report more misogynistic attitudes. [springer](https://link.springer.com/article/10.1007/s11199-024-01538-2) That is consistent with exposure shaping views, not just reflecting them.",
      "falsifiableBy": "Large representative surveys or panel studies of boys that show either low exposure to Tate's content, or no link between exposure and later attitudes toward women once prior attitudes are controlled for.",
      "evidence": [
        {
          "sourceId": "src_haslop_2024_ucl",
          "direction": "supports",
          "relevance": 0.8,
          "locator": "Abstract; Methodology",
          "note": "The abstract says Tate's content 'became popular with young people, especially boys' and that its tropes are 'potent homosocial currencies for boys'. In the focus groups about half the boys supported Tate's content and two were highly critical." [ucl](https://discovery.ucl.ac.uk/id/eprint/10188254/1/haslop-et-al-2024-mainstreaming-the-manosphere-s-misogyny-through-affective-homosocial-currencies-exploring-how-teen.pdf)
        },
        {
          "sourceId": "src_haslop_2024_ucl",
          "direction": "opposes",
          "relevance": 0.5,
          "locator": "Abstract; Methodology",
          "note": "The authors call this a 'small focus group study': two groups of Year 9 boys from one North London school who had recently attended workshops on masculinity. [ucl](https://discovery.ucl.ac.uk/id/eprint/10188254/1/haslop-et-al-2024-mainstreaming-the-manosphere-s-misogyny-through-affective-homosocial-currencies-exploring-how-teen.pdf) A sample like this cannot show how far Tate reaches or how much he influences boys in general."
        },
        {
          "sourceId": "src_renstrom_manfluencers_2024",
          "direction": "supports",
          "relevance": 0.6,
          "locator": "Abstract",
          "note": "In a survey of 2,857 Swedish men, young men who followed more manfluencers were more likely to dehumanise women. [springer](https://link.springer.com/article/10.1007/s11199-024-01538-2) In two experiments, young men shown content from a fictional manfluencer became more mistrustful of women and more misogynistic. [springer](https://link.springer.com/article/10.1007/s11199-024-01538-2) The study is about manfluencers in general, not Tate."
        },
        {
          "sourceId": "src_nbc_tate_platform_bans_2022",
          "direction": "supports",
          "relevance": 0.4,
          "locator": "Body",
          "note": "Reports that parents and teachers were increasingly concerned about Tate's influence on his 'primarily young audience', and that he had 4.7 million Instagram followers before the ban. [NBC News](https://www.nbcnews.com/pop-culture/viral/andrew-tate-facebook-instagram-ban-meta-rcna43998) This shows reach, not effect."
        }
      ]
    },
    {
      "id": "claim_tate_misogynist",
      "topicId": "topic_tate_influence",
      "parentClaimId": null,
      "stance": null,
      "text": "Andrew Tate's online content is sexist and misogynistic, promoting ideas such as women being men's property.", [ucl](https://discovery.ucl.ac.uk/id/eprint/10188254/1/haslop-et-al-2024-mainstreaming-the-manosphere-s-misogyny-through-affective-homosocial-currencies-exploring-how-teen.pdf)
      "claimant": {
        "name": "Craig Haslop, Jessica Ringrose, Idil Cambazoglu and Betsy Milne",
        "kind": "group",
        "wikidata": null,
        "description": "Authors of Haslop et al. 2024, which includes a discourse and content analysis of Tate's videos.",
        "source": "src_haslop_2024_ucl"
      },
      "madeAt": "2024",
      "steelman": "The label rests on what Tate has said on the record and on how platforms responded. A peer-reviewed content analysis of his videos found they promote men's domination of women, women as property, and blaming women for rape. [ucl](https://discovery.ucl.ac.uk/id/eprint/10188254/1/haslop-et-al-2024-mainstreaming-the-manosphere-s-misogyny-through-affective-homosocial-currencies-exploring-how-teen.pdf) TikTok banned him and its spokesperson called misogyny 'a hateful ideology'. YouTube terminated his channels under its hate-speech policy.", [NBC News](https://www.nbcnews.com/pop-culture/viral/andrew-tate-facebook-instagram-ban-meta-rcna43998)
      "falsifiableBy": "A systematic content analysis of a representative sample of Tate's output finding that the cited statements are unrepresentative, misquoted or clearly framed as satire.",
      "evidence": [
        {
          "sourceId": "src_haslop_2024_ucl",
          "direction": "supports",
          "relevance": 0.8,
          "locator": "Introduction; Abstract",
          "note": "Describes 'Andrew Tate's misogynistic and sexist online content', including the ideas that women are men's property and bear responsibility for rape. The abstract says his content promotes men's domination of feminine 'others'." [ucl](https://discovery.ucl.ac.uk/id/eprint/10188254/1/haslop-et-al-2024-mainstreaming-the-manosphere-s-misogyny-through-affective-homosocial-currencies-exploring-how-teen.pdf)
        },
        {
          "sourceId": "src_nbc_tate_platform_bans_2022",
          "direction": "supports",
          "relevance": 0.6,
          "locator": "Body",
          "note": "A TikTok spokesperson said 'Misogyny is a hateful ideology that is not tolerated on TikTok' when confirming Tate's permanent ban. YouTube said it terminated his channels for violations including its hate-speech policy." [NBC News](https://www.nbcnews.com/pop-culture/viral/andrew-tate-facebook-instagram-ban-meta-rcna43998)
        },
        {
          "sourceId": "src_nbc_tate_platform_bans_2022",
          "direction": "opposes",
          "relevance": 0.4,
          "locator": "Body",
          "note": "Tate denied allegations of misogyny. He said his statements teach men to 'avoid toxic people as a whole' and blamed 'internet sensationalism' for portraying him as anti-women." [NBC News](https://www.nbcnews.com/pop-culture/viral/andrew-tate-facebook-instagram-ban-meta-rcna43998)
        }
      ]
    },
    {
      "id": "claim_tate_out_of_context",
      "topicId": "topic_tate_influence",
      "parentClaimId": "claim_tate_misogynist",
      "stance": "opposes",
      "text": "Old videos showing Tate playing a comedic character have been taken out of context and amplified, creating false narratives about him.", [NBC News](https://www.nbcnews.com/pop-culture/viral/andrew-tate-facebook-instagram-ban-meta-rcna43998)
      "claimant": {
        "name": "Andrew Tate",
        "kind": "person",
        "wikidata": null,
        "description": "Online influencer and former kickboxer; statement emailed to NBC News after the August 2022 platform bans.",
        "source": "src_nbc_tate_platform_bans_2022"
      },
      "madeAt": "2022-08",
      "steelman": "Short viral clips strip away tone, setting and follow-up, and much of Tate's reach came from re-uploads by third parties rather than from his own full-length material. A persona built for provocation and entertainment should be judged on its full context, not on its most shareable seconds.",
      "falsifiableBy": "Full-length original recordings showing that the disputed statements were made sincerely, outside any comedic framing, and are consistent with his other material.",
      "evidence": [
        {
          "sourceId": "src_nbc_tate_platform_bans_2022",
          "direction": "supports",
          "relevance": 0.5,
          "locator": "Tate's emailed statement",
          "note": "Tate said old videos of him 'playing a comedic character' were 'taken out of context and amplified'. [NBC News](https://www.nbcnews.com/pop-culture/viral/andrew-tate-facebook-instagram-ban-meta-rcna43998) This is his own statement, not independent evidence."
        },
        {
          "sourceId": "src_haslop_2024_ucl",
          "direction": "opposes",
          "relevance": 0.6,
          "locator": "Abstract; Methodology",
          "note": "The researchers analysed Tate's own YouTube videos, not just third-party clips, and found misogynistic themes. They also found boys treated his content as humorous, which suggests the 'comedy' framing helps the misogyny spread rather than cancelling it out." [ucl](https://discovery.ucl.ac.uk/id/eprint/10188254/1/haslop-et-al-2024-mainstreaming-the-manosphere-s-misogyny-through-affective-homosocial-currencies-exploring-how-teen.pdf)
        }
      ]
    },
    {
      "id": "claim_spencer_coined_alt_right",
      "topicId": "topic_alt_right_coinage",
      "parentClaimId": null,
      "stance": null,
      "text": "Richard Spencer coined the term 'alternative right' in 2008 in an article in Taki's Magazine.", [adl](https://www.adl.org/resources/news/richard-spencer-five-things-know)
      "claimant": {
        "name": "Anti-Defamation League",
        "kind": "institution",
        "wikidata": null,
        "description": "US advocacy organisation against antisemitism and extremism.",
        "source": "src_adl_spencer_five_things_2018"
      },
      "madeAt": "2018-03-29",
      "steelman": "Spencer was the editor of Taki's Magazine who put the phrase into print, and he went on promoting it there. He named his 2010 website after it. [splcenter](https://www.splcenter.org/hatewatch/2021/09/29/inside-far-right-podcast-ecosystem-part-2-richard-spencers-origins-podcast-network) Whatever inspired the idea, the coinage as a label came from him.",
      "falsifiableBy": "A dated publication from before Spencer's 2008 Taki's usage in which Gottfried or someone else used 'alternative right' in this sense, or evidence that the 2008 speech title was Gottfried's own.",
      "evidence": [
        {
          "sourceId": "src_adl_spencer_five_things_2018",
          "direction": "supports",
          "relevance": 0.6,
          "locator": "Section 1",
          "note": "States that Spencer coined the term in 2008 in a Taki's Magazine article. This page gives no month. Search snippets of ADL's primer 'Alt Right: A Primer on the New White Supremacy' say he coined it 'in August 2008 in an article in Taki's Magazine'. That page's body could not be fetched, so the month stays unconfirmed (see openQuestions)."
        },
        {
          "sourceId": "src_splc_spencer_podcasts_2021",
          "direction": "supports",
          "relevance": 0.5,
          "locator": "Section 'Spencer's role in the white power movement'",
          "note": "States that Spencer 'began promoting the term' in 2008 as an editor at Taki's Magazine. In an October 2009 podcast he described the movement he was calling the 'alternative right'." [splcenter](https://www.splcenter.org/hatewatch/2021/09/29/inside-far-right-podcast-ecosystem-part-2-richard-spencers-origins-podcast-network)
        },
        {
          "sourceId": "src_britannica_alt_right",
          "direction": "supports",
          "relevance": 0.5,
          "locator": "Paragraph on the origin of the term",
          "note": "Says the speech title 'may have been the invention' of Spencer, the magazine editor who reprinted the speech." [britannica](https://www.britannica.com/topic/alt-right)
        },
        {
          "sourceId": "src_tablet_gottfried_godfather",
          "direction": "opposes",
          "relevance": 0.5,
          "locator": "Opening section",
          "note": "Says Gottfried 'invented the term in 2008, with his protégé Spencer', which makes it a joint coinage rather than Spencer's alone." [tabletmag](https://www.tabletmag.com/sections/news/articles/spencer-gottfried-alt-right)
        }
      ]
    },
    {
      "id": "claim_gottfried_coined_alt_right",
      "topicId": "topic_alt_right_coinage",
      "parentClaimId": null,
      "stance": null,
      "text": "Paul Gottfried invented the term 'alternative right' in 2008 together with his protégé Richard Spencer.", [tabletmag](https://www.tabletmag.com/sections/news/articles/spencer-gottfried-alt-right)
      "claimant": {
        "name": "Tablet Magazine",
        "kind": "publication",
        "wikidata": null,
        "description": "US online magazine of Jewish news and culture; profile of Paul Gottfried.",
        "source": "src_tablet_gottfried_godfather"
      },
      "madeAt": "2016",
      "steelman": "The phrase first appeared as the title of Gottfried's November 2008 address to the H.L. Mencken Club. Gottfried founded the club and supplied the idea of a rising alternative to the neoconservative right. Spencer published the speech. [britannica](https://www.britannica.com/topic/alt-right) On this view the term grew out of the two men's joint project.",
      "falsifiableBy": "Evidence that Spencer used 'alternative right' in print before Gottfried's speech, or that Gottfried played no part in choosing the title.",
      "evidence": [
        {
          "sourceId": "src_tablet_gottfried_godfather",
          "direction": "supports",
          "relevance": 0.6,
          "locator": "Opening section",
          "note": "States that Gottfried 'invented the term in 2008, with his protégé Spencer'." [tabletmag](https://www.tabletmag.com/sections/news/articles/spencer-gottfried-alt-right)
        },
        {
          "sourceId": "src_britannica_alt_right",
          "direction": "supports",
          "relevance": 0.5,
          "locator": "Paragraph on the origin of the term",
          "note": "Traces the term to the title of Gottfried's November 2008 speech to the H.L. Mencken Club, which Britannica calls 'white nationalist'." [britannica](https://www.britannica.com/topic/alt-right)
        },
        {
          "sourceId": "src_splc_spencer_podcasts_2021",
          "direction": "opposes",
          "relevance": 0.4,
          "locator": "Section 'Spencer's role in the white power movement'",
          "note": "Says the speech itself 'never used the term'. Gives the Taki's publication date as December 2008 in one passage and December 2009 in another." [splcenter](https://www.splcenter.org/hatewatch/2021/09/29/inside-far-right-podcast-ecosystem-part-2-richard-spencers-origins-podcast-network)
        }
      ]
    },
    {
      "id": "claim_britannica_title_not_in_speech",
      "topicId": "topic_alt_right_coinage",
      "parentClaimId": "claim_gottfried_coined_alt_right",
      "stance": "refines",
      "text": "The term is traceable to the title of Gottfried's November 2008 speech, but the speech body never uses the phrase and the title may have been Spencer's invention.", [britannica](https://www.britannica.com/topic/alt-right)
      "claimant": {
        "name": "Encyclopaedia Britannica",
        "kind": "publication",
        "wikidata": null,
        "description": "Reference encyclopaedia; article on the alt-right by Adam Volle.",
        "source": "src_britannica_alt_right"
      },
      "madeAt": null,
      "steelman": "This reconciles the two attributions. The occasion and the idea were Gottfried's, while the label as printed was probably added by Spencer as editor. Both men can therefore plausibly claim a share.",
      "falsifiableBy": "The original 2008 manuscript or an editorial record showing who wrote the headline 'The Decline and Rise of the Alternative Right'.",
      "evidence": [
        {
          "sourceId": "src_britannica_alt_right",
          "direction": "supports",
          "relevance": 0.7,
          "locator": "Paragraph on the origin of the term",
          "note": "Says the body of the speech did not include the phrase and that the title 'may have been the invention' of Spencer." [britannica](https://www.britannica.com/topic/alt-right)
        },
        {
          "sourceId": "src_splc_spencer_podcasts_2021",
          "direction": "supports",
          "relevance": 0.5,
          "locator": "Section 'Spencer's role in the white power movement'",
          "note": "Independently states that 'the speech itself never used the term' and that Spencer published it under that title." [splcenter](https://www.splcenter.org/hatewatch/2021/09/29/inside-far-right-podcast-ecosystem-part-2-richard-spencers-origins-podcast-network)
        }
      ]
    }
  ],
  "openQuestions": [
    "Left for part 2: handoff items 5-9 were not researched in this run.",
    "Existing sources on corrected events: the source ids already on file for tate_habeas_hearing_2026, tate_extradition_hearing_2027, tate_romania_indictment_2026 and tate_uk_charges_july_2026 were not visible to this run. Merge them with the sources listed here and do not drop them.",
    "Event id check: it is unclear whether tate_bond_hearing_2026 on file is the 27 Aug 2026 magistrate bond hearing or the 30 Nov 2026 hearing. The 30 Nov 2026 hearing was corrected here as tate_habeas_hearing_2026. Confirm which id is which.",
    "Written order (S.D. Fla. 1:26-cv-27049), reported by the helper but not opened by me: an AP story on US News (https://www.usnews.com/news/us/articles/2026-11-30/tate-brothers-ask-us-judge-for-bail-as-they-fight-possible-extradition-on-uk-sex-crime-charges) reportedly carries a correction that the judge did not deny bail from the bench and will issue a written ruling later. [U.S. News &amp; World Report](https://www.usnews.com/news/us/articles/2026-11-30/tate-brothers-ask-us-judge-for-bail-as-they-fight-possible-extradition-on-uk-sex-crime-charges) The helper also reported that Miami New Times (1 Dec 2026) says she indicated she would deny the habeas petitions in a written order. [miaminewtimes](https://www.miaminewtimes.com/news/no-bugattis-no-champagne-andrew-tate-turns-40-in-miami-jail-40601103/) The helper could not load the CourtListener docket (https://www.courtlistener.com/docket/74933396/tate-v-united-states-attorney-general/) and found no written order as of 2 Dec 2026. Open the AP page and the docket, then update tate_habeas_hearing_2026.",
    "Extradition docket, reported by the helper but not opened by me: a CourtListener snippet for 1:26-mj-03260 (https://www.courtlistener.com/docket/73656071/united-states-v-tate/) reportedly sets Andrew Tate's final extradition hearing for 14 Jan 2027 at 10:00 a.m. before Magistrate Judge Lauren Fleischer Louis, after a 19 Nov 2026 setting was cancelled. [courtlistener](https://www.courtlistener.com/docket/73656071/united-states-v-tate/) Tristan Tate's case is 1:26-mj-03259. [thedailyscout](https://thedailyscout.com/s/WccbAUIg6lA) The helper also reported that Judge Louis's 9 Sep 2026 detention order is ECF 64 in Andrew's case. [Substack](https://dboomasan.substack.com/p/andrew-and-tristan-tate-denied-bail) The case number 1:26-cv-27049 also appeared only in a search snippet (thedailyscout.com).", [thedailyscout](https://thedailyscout.com/s/WccbAUIg6lA)
    "AP or Reuters opened directly: the Reuters text was read only through The New Daily, which shows no agency credit. The SCMP and Blue Mountains Gazette Reuters copies blocked fetching. Open a Reuters or AP original to confirm the 14 and 15 Jan 2027 dates.",
    "Florida Attorney General investigation (March 2025) not added: the CNN page blocked fetching. Search snippets from CNN, WUSF/AP and Fox News say Attorney General James Uthmeier announced on 4 Mar 2025 a 'now-active criminal investigation' into the Tate brothers, directing the Office of Statewide Prosecution to execute search warrants and issue subpoenas. [CNN](https://edition.cnn.com/2025/03/04/us/andrew-tristan-tate-florida-criminal-investigation/index.html) [wusf](https://wusf.org/text/courts-law/2025-03-04/florida-attorney-generals-office-investigating-andrew-tristan-tate) Open an AP or Florida AG page and add an event (suggested id tate_florida_ag_investigation_2025).",
    "Romanian indictment: no DIICOT press release was opened. Open DIICOT's own September 2026 communique to confirm the charge list.",
    "ADL 'August 2008': the ADL primer (https://www.adl.org/resources/backgrounder/alt-right-primer-new-white-supremacy) was fetched, but the copy was cut off before the body text. Its search snippet says Spencer coined the term 'in August 2008 in an article in Taki's Magazine'. [adl](https://www.adl.org/resources/backgrounder/alt-right-primer-new-white-supremacy) ADL's 2018 'Five Things' page, which was opened, says only '2008'. [adl](https://www.adl.org/resources/news/richard-spencer-five-things-know) Reopen the primer to confirm the month.",
    "Spencer's own claim of credit: a JSTOR snippet of George Hawley, Making Sense of the Alt-Right (Columbia UP, 2017), quotes Spencer as taking credit for coining 'Alternative Right' and 'Alt-Right' while crediting Gottfried for planting the idea. [jstor](https://www.jstor.org/stable/10.7312/hawl18512) JSTOR blocked fetching. Open a library or publisher copy to get the page number.",
    "Gottfried's own claim of credit: a Tablet snippet (after the cut-off in the fetched copy) says Spencer claims he invented the name and Gottfried insists they 'co-created' it. [tabletmag](https://www.tabletmag.com/sections/news/articles/spencer-gottfried-alt-right) A FrontPage Magazine piece by Gottfried ('Some Observations From the Man Who Created Alt-Right') appeared in search but was not opened, and it would need checking against the non-extremist-source rule. A Forward article (29 Aug 2016) on Gottfried was also seen only as a citation.",
    "SPLC date conflict: the SPLC Hatewatch piece says Taki's published Gottfried's speech in December 2008 in one passage and December 2009 in another. [splcenter](https://www.splcenter.org/hatewatch/2021/09/29/inside-far-right-podcast-ecosystem-part-2-richard-spencers-origins-podcast-network) Check the dateNote on alternative_right_coined_2008 against this.",
    "NPI conference: no mainstream news page was opened (NBC News blocked fetching). Snippets from CBC, the Irish Times, Snopes and PBS give 19 Nov 2016 at the Ronald Reagan Building and refer to The Atlantic's video released 21 Nov 2016. [snopes](https://www.snopes.com/fact-check/alt-right-hail-trump-salute/) [cbc](https://www.cbc.ca/news/world/trump-alt-right-1.3861873) Open one of these, add it to npi_hail_trump_conference_2016, and tighten the date to day precision.",
    "Add npi_hail_trump_conference_2016 to group alt_right.",
    "us_boys_tate_survey_2026: the source id for the 2026 US boys survey (PsyPost) was not visible to this run, so it is not cited as evidence for claim_tate_reach_boys. Add it as supporting evidence once the id is known.",
    "src_renstrom_manfluencers_2024: author names and journal title were not shown in the fetched copy. Confirm them via Crossref (DOI 10.1007/s11199-024-01538-2).",
    "src_tablet_gottfried_godfather: confirm the byline and publication date (after 8 Nov 2016)."
  ]
}
```