# Run C 7b delta, part 1 of 2: first selfie (Fitz), SMS, the web and four turning points

The Smithsonian does give Henry Fitz Jr. a rival claim to Cornelius, but its record says "first self-portrait taken in the United States", dated "as early as the fall of 1839" (catalogued 1839-11). [si](https://si.edu/object/daguerreotype-self-portrait-henry-fitz-jr%3Anmah_694883) [si](https://si.edu/object/daguerreotype-self-portrait-henry-fitz-jr%3Anmah_694883) It does not say he took the world's first selfie. Most of the requested web, selfie-word and turning-point facts were confirmed on opened pages. The Nokia/Radiolinja firsts and Google's 4 Sep 1998 incorporation day were not, so they go in openQuestions.

## TL;DR
- The Fitz claim is added as an "opposes" child of claim_cornelius_first_selfie, using the Smithsonian's own (US-only, "as early as") wording. Two Oxford-derived pages (Oxford Today and ABC News) that I opened confirm the day for the word "selfie": 13 Sep 2002. [ox](http://www.oxfordtoday.ox.ac.uk/news/2013-11-26-selfie-word-2013)
- Web dates are now pinned to W3C and CERN Web@30 text. SLAC's server outside Europe is dated 12 Dec 1991. CERN's public-domain declaration is dated 30 Apr 1993; no opened source dates the decision to 21 Apr, which is Mosaic's first official release according to CERN. [w3](https://www.w3.org/History.html) [cern](https://web30.web.cern.ch/web-history.html) Mosaic's release date conflicts across sources (21 Apr 1993 CERN, Sep 1993 W3C, Nov 1993 Illinois) and is stored as a range. [illinois](https://archives.library.illinois.edu/collections/topic-guides/history-of-science-and-technology-resources/mosaic-a-guide-to-archival-holdings/) [cern](https://web30.web.cern.ch/web-history.html) The first website is dated Nov-Dec 1990: no opened primary source confirms 20 Dec 1990.
- New turning-point events: MTV (1 Aug 1981), Apollo 11 and ChatGPT reaching 1 million users (5 Dec 2022, company-reported). For Apollo 11, the Smithsonian NASM says "93% of televisions" without stating the base; Broadcasting magazine (1 Sep 1969), as cited by Television Obscurities, gives 93.9% of TV households (53.5 million) watching coverage across 14-27 July. Google's founding is dated September 1998 from its 2015 Form 10-Q on sec.gov, which says "incorporated in California in September 1998"; the 4 Sep day is not confirmed. Ian Harris's "test" text is added as a "refines" claim based on Vodafone UK's account, which gives no date.

## Details

```json
{
  "bundle": "cultural-shifts-7b-digital-firsts",
  "researchedAt": "2026-12-02",
  "scope": "delta: Run C 7b part 1 of 2 - first selfie rival claim (Henry Fitz Jr.), 'selfie' word day precision, Ian Harris test SMS, Nokia/Radiolinja 1993 (unresolved), web dates (first website/server 1990, SLAC Dec 1991, CERN 30 Apr 1993 public-domain declaration, Mosaic release range), and turning points (MTV 1981, Google 1998, Apollo 11 US TV audience 1969, ChatGPT 1 million users 2022). Viral video, livestream and Wikipedia-reliability are deferred to part 2.",
  "sources": [
    {
      "id": "src_si_fitz_selfportrait_nmah",
      "title": "Daguerreotype self-portrait of Henry Fitz Jr. (object record nmah_694883, ID PG.004114A)",
      "type": "reference_work",
      "authors": [],
      "publisher": "Smithsonian Institution, National Museum of American History",
      "publishedAt": null,
      "url": "https://si.edu/object/daguerreotype-self-portrait-henry-fitz-jr%3Anmah_694883",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Opened in full. Description says the image was taken 'as early as the fall of 1839' and calls it 'the first self-portrait taken in the United States'. Date made field: 1839-11. Place made: Baltimore, Maryland. Ninth-plate daguerreotype, said to be a five-minute exposure. Status: currently on loan. [si](https://si.edu/object/daguerreotype-self-portrait-henry-fitz-jr%3Anmah_694883) The americanhistory.si.edu copy and the sibling record PG.004114B (dated 1839-1840 in a snippet) were bot-blocked and not opened." [si](https://americanhistory.si.edu/collections/object/nmah_554434)
    },
    {
      "id": "src_vodafone_uk_sms30_2022",
      "title": "'Merry Christmas': The 30th anniversary of the first text message",
      "type": "journalism",
      "authors": ["Matt Wall"],
      "publisher": "Vodafone UK News Centre",
      "publishedAt": 2022,
      "url": "https://www.vodafone.co.uk/newscentre/our-network/merry-christmas-the-30th-anniversary-of-the-first-text-message/",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Company newsroom article, so it has a stake; treat as company-reported. Opened in full, published 3 Dec 2022. Says Dave Pearce, then Vodafone SMS product manager, recalls the first text he saw was the word 'test', sent by Vodafone engineer Ian Harris 'during the development phase'. [vodafone](https://www.vodafone.co.uk/newscentre/our-network/merry-christmas-the-30th-anniversary-of-the-first-text-message/) No date is given for that message. Also says Vodafone commercialised SMS in 1994 and that texts could be sent across any network from 1999. Calls 'Merry Christmas' 'the official version'." [vodafone](https://www.vodafone.co.uk/newscentre/our-network/merry-christmas-the-30th-anniversary-of-the-first-text-message/)
    },
    {
      "id": "src_abc_selfie_woty_2013",
      "title": "'Selfie', coined on ABC Online in 2002, beats 'twerk' to be named as Oxford's 2013 word of the year",
      "type": "journalism",
      "authors": [],
      "publisher": "ABC News (Australian Broadcasting Corporation)",
      "publishedAt": 2013,
      "url": "https://www.abc.net.au/news/2013-11-19/selfie-beats-twerk-as-word-of-the-year/5102154",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Opened in full, published 19 Nov 2013. Caption says an ABC Science online forum from 13 Sep 2002 'features the first documented use'. Quotes the post and attributes it to a user called 'Hopey'. [abc](https://www.abc.net.au/news/2013-11-19/selfie-beats-twerk-as-word-of-the-year/5102154) ABC hosted the forum, so it has some stake in the origin story."
    },
    {
      "id": "src_oxford_today_selfie_2013",
      "title": "Selfie: The Word of 2013",
      "type": "journalism",
      "authors": [],
      "publisher": "Oxford Today (University of Oxford), reproducing the University of Oxford news page",
      "publishedAt": 2013,
      "url": "http://www.oxfordtoday.ox.ac.uk/news/2013-11-26-selfie-word-2013",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Opened. Reproduces the Oxford Dictionaries announcement, including the citation line 'ABC Online (forum posting), 13 Sepember 2002' ([sic] spelling). [ox](http://www.oxfordtoday.ox.ac.uk/news/2013-11-26-selfie-word-2013) Quotes Judy Pearsall on Australian -ie words supporting an Australian origin. Says selfie was added to Oxford's online dictionary in August 2013. This is not the OUPblog post itself, which was not opened. Note the page is served over http only."
    },
    {
      "id": "src_w3c_little_history",
      "title": "A Little History of the World Wide Web",
      "type": "reference_work",
      "authors": ["Robert Cailliau", "Dan Connolly"],
      "publisher": "World Wide Web Consortium (W3C)",
      "publishedAt": null,
      "url": "https://www.w3.org/History.html",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Opened in full (revision 1.64; created circa 1995 by Cailliau, maintained by Connolly). Entries used: November 1990, first web server nxoc01.cern.ch and first web page. Christmas 1990, browsers demonstrable. Dec 12 1991, Paul Kunz installs first Web server outside of Europe, at SLAC. February 1993, NCSA first alpha of Mosaic for X. April 30 1993, date on the CERN directors' declaration. September 1993, NCSA working Mosaic versions for X, PC/Windows and Macintosh. No 20 Dec 1990 date appears."
    },
    {
      "id": "src_cern_web30_history",
      "title": "Web History | Web at 30: Celebrating the 30th Anniversary of the Invention of the Web",
      "type": "reference_work",
      "authors": [],
      "publisher": "CERN",
      "publishedAt": null,
      "url": "https://web30.web.cern.ch/web-history.html",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Opened in full. Written ahead of the March 2019 Web@30 event; no exact publication date. Says the first browser/editor, website and server went live 'By Christmas 1990' (December 1990). SLAC server: 12 December 1991, with access to SPIRES. Mosaic: pre-releases from January 1993, first official release 21 April 1993. Public domain: 30 April 1993 statement. The timeline.web.cern.ch pages required CERN login and were not readable."
    },
    {
      "id": "src_deutschland_first_website_2015",
      "title": "The first website in the world",
      "type": "journalism",
      "authors": [],
      "publisher": "deutschland.de",
      "publishedAt": 2015,
      "url": "https://www.deutschland.de/en/topic/business/innovation-technology/the-first-website-in-the-world",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Opened in full, published 17 Dec 2015 and updated 2019. States that on 20 December 1990 Berners-Lee put the first website online. This is a secondary source drawing on the recollection of CERN physicist Bernd Pollermann (spelled Pollarmann on the page). It cites no primary document for the exact day."
    },
    {
      "id": "src_illinois_archives_mosaic",
      "title": "Mosaic: A Guide to Archival Holdings",
      "type": "reference_work",
      "authors": [],
      "publisher": "University of Illinois Archives, University Library",
      "publishedAt": null,
      "url": "https://archives.library.illinois.edu/collections/topic-guides/history-of-science-and-technology-resources/mosaic-a-guide-to-archival-holdings/",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Opened in full. Says Mosaic was created by Marc L. Andreessen and Eric J. Bina and 'released in November 1993'. Gives no day and no version number. The home university has an interest in its legacy."
    },
    {
      "id": "src_nasm_apollo11_story",
      "title": "Apollo 11: The Moon Landing",
      "type": "reference_work",
      "authors": [],
      "publisher": "Smithsonian National Air and Space Museum",
      "publishedAt": 2021,
      "url": "https://airandspace.si.edu/explore/stories/apollo-11-moon-landing",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Opened in full; page metadata published 29 Jul 2021. Watching from Earth section: 'In the United States, 93% of televisions tuned in'. Also gives an estimated 650 million viewers. It does not say whether the 93% is of sets in use, of TV homes or of all sets, and it cites no ratings source."
    },
    {
      "id": "src_history_mtv_launch",
      "title": "MTV launches | August 1, 1981",
      "type": "reference_work",
      "authors": ["HISTORY.com Editors"],
      "publisher": "A&E Television Networks (HISTORY.com)",
      "publishedAt": 2009,
      "url": "https://www.history.com/this-day-in-history/august-1/mtv-launches",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Opened in full; first published 13 Nov 2009, last updated 14 Jul 2026. Says MTV went on air on 1 Aug 1981 with John Lack's words 'Ladies and gentlemen, rock and roll'. The first video was the Buggles' 'Video Killed the Radio Star', and the channel was initially available only in parts of New Jersey. A&E is a media company with no ownership stake in MTV."
    },
    {
      "id": "src_google_our_story",
      "title": "How we started and where we are today - Google - About Google",
      "type": "primary_document",
      "authors": [],
      "publisher": "Google",
      "publishedAt": null,
      "url": "https://about.google/company-info/our-story/",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Company page; facts are company-reported. Opened during this run by the research subagent, not fetched directly by the lead. Says that in August 1998 Andy Bechtolsheim wrote a $100,000 check and 'Google Inc. was officially born'. It then refers to 'the newly incorporated team' moving to a Menlo Park garage. [about](https://about.google/company-info/our-story/) The page has neither the 4 September 1998 date nor any 27 September birthday."
    },
    {
      "id": "src_google_s1_2004",
      "title": "Google Inc. Form S-1 Registration Statement (filed 29 April 2004)",
      "type": "primary_document",
      "authors": [],
      "publisher": "U.S. Securities and Exchange Commission (EDGAR)",
      "publishedAt": 2004,
      "url": "https://www.sec.gov/Archives/edgar/data/1288776/000119312504073639/ds1.htm",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Opened, but the fetched copy was cut off after the cover page, table of contents and the start of the Founders' Letter. The passage stating the incorporation date was not reached, so this source supports only that Google Inc. was then a Delaware registrant filing for its IPO."
    },
    {
      "id": "src_entrepreneur_chatgpt_1m_2022",
      "title": "Internet Sensation ChatGPT Crosses 1 Million Users In 5 Days",
      "type": "journalism",
      "authors": ["Paromita Gupta"],
      "publisher": "Entrepreneur India (Entrepreneur Media)",
      "publishedAt": 2022,
      "url": "https://www.entrepreneur.com/en-in/news-and-trends/internet-sensation-chatgpt-crosses-1-million-users-in-5-days/440390",
      "isbn": null,
      "doi": null,
      "funders": [],
      "notes": "Opened in full, published 5 Dec 2022. Says OpenAI announced ChatGPT on 30 Nov 2022. Embeds Sam Altman's 5 Dec 2022 post: 'ChatGPT launched on wednesday. today it crossed 1 million users!' The figure is company-reported and the article does not verify it independently. The original post was not opened directly."
    }
  ],
  "events": [
    {
      "id": "b7_first_web_server",
      "title": "First web server and first website go live at CERN",
      "summary": "Tim Berners-Lee's server nxoc01.cern.ch (later info.cern.ch), running on a NeXT computer at CERN, hosted the first web page, which described the World Wide Web project. By Christmas 1990 the first browser/editor and server software were working.", [w3](https://www.w3.org/History.html) [cern](https://web30.web.cern.ch/web-history.html)
      "field": "technology",
      "kind": "first",
      "date": {"earliest": "1990-11-01", "latest": "1990-12-25", "precision": "month"},
      "end": null,
      "dateNote": "Corrected in Run C. It also covers the requested first_website_online_1990, which is the same event, so no separate event was created. W3C's Little History lists the first web server and first web page under November 1990 and says browsers were demonstrable at Christmas 1990. [w3](https://www.w3.org/History.html) CERN's Web@30 history says browser/editor, website and server went live 'By Christmas 1990' (December 1990). [cern](https://web30.web.cern.ch/web-history.html) deutschland.de (2015), a secondary account drawing on a CERN colleague's recollection, gives 20 December 1990. [deutschland](https://www.deutschland.de/en/topic/business/innovation-technology/the-first-website-in-the-world) No opened CERN or W3C page states that day, so 20 Dec 1990 sits inside the range as a widely repeated but unconfirmed day.",
      "place": "CERN, Geneva, Switzerland",
      "wikidata": null,
      "sources": ["src_w3c_little_history", "src_cern_web30_history", "src_deutschland_first_website_2015", "src_cern_short_history", "src_cern_birth_web"],
      "tags": ["web", "first-website", "cern", "date-contested"]
    },
    {
      "id": "slac_first_us_web_server_1991",
      "title": "First web server outside Europe goes online at SLAC",
      "summary": "Paul Kunz installed a web server at the Stanford Linear Accelerator Center (SLAC) in California, the first outside Europe. It gave access to SPIRES, a high-energy-physics database that could be searched for publications.", [w3](https://www.w3.org/History.html) [cern](https://web30.web.cern.ch/web-history.html)
      "field": "technology",
      "kind": "first",
      "date": {"earliest": "1991-12-12", "latest": "1991-12-12", "precision": "day"},
      "end": null,
      "dateNote": "W3C's Little History ('Dec 12') and CERN's Web@30 history ('On 12 December 1991') agree. [w3](https://www.w3.org/History.html) [cern](https://web30.web.cern.ch/web-history.html) SLAC's own early-web history page was linked from CERN but not opened in this run.",
      "place": "Stanford Linear Accelerator Center (SLAC), California, USA",
      "wikidata": null,
      "sources": ["src_w3c_little_history", "src_cern_web30_history"],
      "tags": ["web", "slac", "first-outside-europe", "united-states"]
    },
    {
      "id": "b7_cern_web_release_1993",
      "title": "CERN declares World Wide Web software free for anyone to use",
      "summary": "CERN's directors signed a declaration that WWW technology could be used by anyone with no fees payable to CERN, putting the web software in the public domain. [Wikipedia](https://en.wikipedia.org/wiki/WorldWideWeb) [historyofinformation](https://www.historyofinformation.com/detail.php?id=1048) [Wikipedia](https://en.wikipedia.org/wiki/World_Wide_Web) CERN's Web@30 history says the move had an immediate effect on the web's spread.", [w3](https://www.w3.org/History.html) [cern](https://web30.web.cern.ch/web-history.html)
      "field": "technology",
      "kind": "law",
      "date": {"earliest": "1993-04-30", "latest": "1993-04-30", "precision": "day"},
      "end": null,
      "dateNote": "Corrected in Run C and pinned to day precision. W3C says 'April 30: Date on the declaration by CERN's directors'. CERN Web@30 says 'On 30 April 1993, CERN issued a statement'. [w3](https://www.w3.org/History.html) [cern](https://web30.web.cern.ch/web-history.html) The CERN Document Server record 1164399 (CERN-IT-9304003) was behind a bot check and could not be read; its snippet also gives 'Date: 30 Apr 1993'. [cern](https://cds.cern.ch/record/1164399?ln=en) [cern](http://cdsweb.cern.ch/record/1164399) No opened source says the decision was announced on 21 April 1993. That date belongs to Mosaic's first official release in CERN's own timeline, which may explain the mix-up.",
      "place": "CERN, Geneva, Switzerland",
      "wikidata": null,
      "sources": ["src_w3c_little_history", "src_cern_web30_history", "src_cern_short_history", "src_cern_birth_web"],
      "tags": ["web", "public-domain", "cern", "open-standard"]
    },
    {
      "id": "b7_mosaic_release",
      "title": "NCSA Mosaic browser released",
      "summary": "NCSA at the University of Illinois released Mosaic, a graphical web browser created by Marc Andreessen and Eric Bina. It first ran on the Unix X Window System and later on PC/Windows and Macintosh. CERN says it quickly became the browser of choice.", [w3](https://www.w3.org/History.html) [illinois](https://archives.library.illinois.edu/collections/topic-guides/history-of-science-and-technology-resources/mosaic-a-guide-to-archival-holdings/) [cern](https://web30.web.cern.ch/web-history.html)
      "field": "technology",
      "kind": "release",
      "date": {"earliest": "1993-04-21", "latest": "1993-11-30", "precision": "month"},
      "end": null,
      "dateNote": "Corrected in Run C; the sources disagree on which release counts. CERN Web@30: pre-releases for X from January 1993, 'first official release' 21 April 1993, PC and Mac versions later that year. [cern](https://web30.web.cern.ch/web-history.html) W3C: first alpha of 'Mosaic for X' in February 1993, and in September 1993 working versions for X, PC/Windows and Macintosh. [w3](https://www.w3.org/History.html) University of Illinois Archives: 'released in November 1993'. [illinois](https://archives.library.illinois.edu/collections/topic-guides/history-of-science-and-technology-resources/mosaic-a-guide-to-archival-holdings/) The range runs from CERN's first official release to the Illinois month. Day-level claims for November 1993 (X 2.0 on 10 Nov, Windows 1.0 on 11 Nov) were seen only in snippets.", [historyofdomainnames](https://historyofdomainnames.com/mosaic-the-history-of-domain-names/)
      "place": "NCSA, University of Illinois at Urbana-Champaign, Illinois, USA",
      "wikidata": null,
      "sources": ["src_cern_web30_history", "src_w3c_little_history", "src_illinois_archives_mosaic"],
      "tags": ["web", "browser", "mosaic", "date-contested"]
    },
    {
      "id": "b7_selfie_word_first_use",
      "title": "Earliest known use of the word 'selfie'",
      "summary": "A user called 'Hopey' posted a photo of his injured lip on an ABC Online science forum in Australia and wrote 'sorry about the focus, it was a selfie'. Oxford Dictionaries later cited this post as the earliest known use of the word.", [vocabulary](https://www.vocabulary.com/articles/blogexcerpts/how-selfie-was-born-in-australia-and-took-over-the-world/) [ox](http://www.oxfordtoday.ox.ac.uk/news/2013-11-26-selfie-word-2013) [abc](https://www.abc.net.au/news/2013-11-19/selfie-beats-twerk-as-word-of-the-year/5102154) [ox](http://www.oxfordtoday.ox.ac.uk/news/2013-11-26-selfie-word-2013)
      "field": "culture",
      "kind": "first",
      "date": {"earliest": "2002-09-13", "latest": "2002-09-13", "precision": "day"},
      "end": null,
      "dateNote": "Corrected to day precision from opened text. Oxford Today reproduces the Oxford Dictionaries citation as 'ABC Online (forum posting), 13 Sepember 2002' [sic]. [ox](http://www.oxfordtoday.ox.ac.uk/news/2013-11-26-selfie-word-2013) ABC News (19 Nov 2013) calls it the 'September 13 post' and its caption gives 13 September 2002. [abc](https://www.abc.net.au/news/2013-11-19/selfie-beats-twerk-as-word-of-the-year/5102154) [ox](http://www.oxfordtoday.ox.ac.uk/news/2013-11-26-selfie-word-2013) Neither the OUPblog original nor the archived forum post was opened. 'Earliest known' is Oxford's own framing; the poster's account of whether he coined the word was not opened.",
      "place": "Australia (ABC Online forum)",
      "wikidata": null,
      "sources": ["src_oxford_today_selfie_2013", "src_abc_selfie_woty_2013", "src_vocab_selfie"],
      "tags": ["selfie", "word-origin", "australia", "oxford-dictionaries"]
    },
    {
      "id": "vodafone_sms_commercial_1994",
      "title": "Vodafone commercialises SMS in the UK",
      "summary": "According to Vodafone UK, building the billing systems behind its commercial SMS service involved '18 months of pain' (Dave Pearce). Vodafone launched the service through its commercial division Vodata.", [vodafone](https://www.vodafone.co.uk/newscentre/our-network/merry-christmas-the-30th-anniversary-of-the-first-text-message/)
      "field": "technology",
      "kind": "adoption",
      "date": {"earliest": "1994-01-01", "latest": "1994-12-31", "precision": "year"},
      "end": null,
      "dateNote": "Company-reported: Vodafone UK's 2022 newsroom article says only 'commercialisation of SMS in 1994'. [maketecheasier](https://maketecheasier.com/first-text-message-merry-christmas-1992/) [vodafone](https://www.vodafone.co.uk/newscentre/our-network/merry-christmas-the-30th-anniversary-of-the-first-text-message/) No month is given and no independent source was opened.",
      "place": "United Kingdom",
      "wikidata": null,
      "sources": ["src_vodafone_uk_sms30_2022"],
      "tags": ["sms", "vodafone", "company-reported"]
    },
    {
      "id": "mtv_launch_1981",
      "title": "MTV launches",
      "summary": "MTV: Music Television went on air with John Lack's words 'Ladies and gentlemen, rock and roll'. The first music video it aired was the Buggles' 'Video Killed the Radio Star'. At first the channel reached only households in parts of New Jersey.", [history](https://www.history.com/this-day-in-history/august-1/mtv-launches)
      "field": "culture",
      "kind": "founding",
      "date": {"earliest": "1981-08-01", "latest": "1981-08-01", "precision": "day"},
      "end": null,
      "dateNote": "HISTORY.com (A&E) gives 1 August 1981. MTV's or Paramount's own page was not opened. Snippets from Britannica and others give 12:01 a.m. on that day.", [britannica](https://www.britannica.com/today-in-history/August-1-The-Music-Video-Revolution-Begins) [Wikipedia](https://en.wikipedia.org/wiki/MTV)
      "place": "United States",
      "wikidata": null,
      "sources": ["src_history_mtv_launch"],
      "tags": ["television", "music-video", "turning-point"]
    },
    {
      "id": "google_founding_1998",
      "title": "Google Inc. incorporated",
      "summary": "After Sun co-founder Andy Bechtolsheim wrote Larry Page and Sergey Brin a $100,000 check, Google Inc. was formally created, and the newly incorporated team moved into a garage in Menlo Park, California (company-reported).", [sqmagazine](https://sqmagazine.co.uk/how-old-is-google/) [retirehub](https://retirehub.org/time-capsule/2026-09-27/sunday-1998-google-retroactive-birthday/) [about](https://about.google/company-info/our-story/) [about](https://about.google/company-info/our-story/)
      "field": "technology",
      "kind": "founding",
      "date": {"earliest": "1998-09-01", "latest": "1998-09-30", "precision": "month"},
      "end": null,
      "dateNote": "Google's own 'Our story' page (opened by the run's subagent) says that in August 1998, after the check, 'Google Inc. was officially born'. [about](https://about.google/company-info/our-story/) It gives no day and does not mention a 27 September birthday. The widely cited incorporation date of 4 September 1998 was seen only in search snippets and on a Google UK page that was not opened. [sqmagazine](https://sqmagazine.co.uk/how-old-is-google/) [scribd](https://www.scribd.com/document/44592547/Google) [about](https://about.google/intl/ALL_uk/our-story/) The 2004 S-1 on sec.gov was opened but cut off before the incorporation passage. [sec](https://sec.gov/Archives/edgar/data/1288776/000119312504073639/ds1.htm) Google's Form 10-Q for the quarter ending 30 Sep 2015 (Note 1, sec.gov) says 'We were incorporated in California in September 1998', which narrows the date to September 1998 and rules out August as the incorporation month. The 4 September day is still unconfirmed on any opened primary page.",
      "place": "Menlo Park, California, USA",
      "wikidata": null,
      "sources": ["src_google_our_story", "src_google_s1_2004"],
      "tags": ["google", "search", "founding", "company-reported", "turning-point"]
    },
    {
      "id": "apollo11_tv_audience_1969",
      "title": "Apollo 11 moonwalk draws most US televisions",
      "summary": "During Neil Armstrong's first steps on the Moon, the Smithsonian National Air and Space Museum says '93% of televisions' in the United States were tuned in. It estimates 650 million viewers worldwide.", [si](https://airandspace.si.edu/explore/stories/apollo-11-moon-landing)
      "field": "culture",
      "kind": "milestone",
      "date": {"earliest": "1969-07-20", "latest": "1969-07-20", "precision": "day"},
      "end": null,
      "dateNote": "Date is 20 July 1969 (US time) per NASM. NASM's wording, 'In the United States, 93% of televisions tuned in', does not say whether the base is sets in use, TV households or all sets, and it cites no ratings source. [si](https://airandspace.si.edu/explore/stories/apollo-11-moon-landing) Television Obscurities (Robert Jay, 20 Jul 2009), citing Broadcasting's 1 Sep 1969 article 'Apollo 11 turns out as biggest show on earth', says 93.9% of US television households (53.5 million) watched an average of 15 hours 35 minutes of network coverage between 14 and 27 July. It also says about 125 million US viewers watched the moonwalk. That base is TV households across the whole two-week mission, not the moonwalk alone, and the page is secondary. An NBC News op-ed gives a '93 percent share of households'. [NBC News](https://www.nbcnews.com/think/opinion/apollo-11-moon-landing-was-moment-national-unity-because-television-ncna1030911) Treat 93% as a share-of-viewing figure from 1969 ratings, not a census count.",
      "place": "United States",
      "wikidata": null,
      "sources": ["src_nasm_apollo11_story"],
      "tags": ["television", "audience", "apollo-11", "turning-point"]
    },
    {
      "id": "chatgpt_one_million_users_2022",
      "title": "ChatGPT passes 1 million users five days after launch",
      "summary": "OpenAI launched ChatGPT on 30 November 2022. On 5 December 2022 OpenAI CEO Sam Altman posted that it had crossed 1 million users. The figure is company-reported and was not independently audited.", [world-today-news](https://www.world-today-news.com/this-day-in-history-openai-released-chatgpt-as-free-research-preview-in-2022/) [Entrepreneur](https://www.entrepreneur.com/en-in/news-and-trends/internet-sensation-chatgpt-crosses-1-million-users-in-5-days/440390)
      "field": "technology",
      "kind": "adoption",
      "date": {"earliest": "2022-12-05", "latest": "2022-12-05", "precision": "day"},
      "end": null,
      "dateNote": "Entrepreneur India (5 Dec 2022) gives the 30 Nov 2022 announcement and embeds Altman's 5 Dec 2022 post ('today it crossed 1 million users!'). [Entrepreneur](https://www.entrepreneur.com/en-in/news-and-trends/internet-sensation-chatgpt-crosses-1-million-users-in-5-days/440390) The post says the launch was on 'wednesday', which matches 30 Nov 2022. The milestone is company-reported. Altman's post (Sam Altman, @sama, 5 Dec 2022: 'ChatGPT launched on wednesday. today it crossed 1 million users!') was seen only through mirrors and embeds. Entrepreneur India (Paromita Gupta) adds that Altman tweeted on 1 Dec that ChatGPT was live. Reuters' 5 Dec 2022 report was not opened. 'Users' is not defined (sign-ups rather than active users is likely, but unconfirmed).",
      "place": null,
      "wikidata": null,
      "sources": ["src_entrepreneur_chatgpt_1m_2022"],
      "tags": ["ai", "chatgpt", "adoption-speed", "company-reported", "turning-point"]
    }
  ],
  "links": [
    {
      "from": "b7_first_web_server",
      "to": "slac_first_us_web_server_1991",
      "type": "led_to",
      "note": "The CERN server software and project led to the first server outside Europe at SLAC a year later (W3C, CERN Web@30).", [w3](https://www.w3.org/History.html) [cern](https://web30.web.cern.ch/web-history.html)
      "sources": ["src_w3c_little_history", "src_cern_web30_history"]
    },
    {
      "from": "b7_web_announced_newsgroups",
      "to": "b7_mosaic_release",
      "type": "led_to",
      "note": "Indirect: after the WWW files were posted to newsgroups in Aug 1991, third-party X browsers (Midas, Erwise, Viola) appeared by Jan 1993, followed by NCSA's Mosaic alpha in Feb 1993 (W3C). [w3](https://www.w3.org/History.html) No opened source says the announcement directly prompted Mosaic.",
      "sources": ["src_w3c_little_history", "src_cern_web30_history"]
    },
    {
      "from": "b7_first_sms",
      "to": "vodafone_sms_commercial_1994",
      "type": "led_to",
      "note": "Vodafone UK presents the Dec 1992 test message as the start of the service it commercialised in 1994 (company-reported).", [vodafone](https://www.vodafone.co.uk/newscentre/our-network/merry-christmas-the-30th-anniversary-of-the-first-text-message/)
      "sources": ["src_vodafone_uk_sms30_2022"]
    }
  ],
  "groups": [
    {
      "id": "b7_web_spread_1990_1993",
      "title": "From one CERN server to a public web, 1990-1993",
      "description": "The first server and website, the public announcement, the first server outside Europe, the Mosaic browser and CERN's public-domain declaration.",
      "eventIds": ["b7_first_web_server", "b7_web_announced_newsgroups", "slac_first_us_web_server_1991", "b7_mosaic_release", "b7_cern_web_release_1993"]
    },
    {
      "id": "b7_media_turning_points",
      "title": "Mass-media and digital turning points",
      "description": "Moments when a medium or service reached a mass audience unusually fast or changed what audiences expected.",
      "eventIds": ["apollo11_tv_audience_1969", "mtv_launch_1981", "google_founding_1998", "chatgpt_one_million_users_2022"]
    }
  ],
  "topics": [],
  "claims": [
    {
      "id": "claim_fitz_first_selfie",
      "topicId": "first_selfie",
      "parentClaimId": "claim_cornelius_first_selfie",
      "stance": "opposes",
      "text": "Henry Fitz Jr.'s daguerreotype self-portrait, taken in Baltimore as early as fall 1839 (catalogued 1839-11), was the first self-portrait taken in the United States, rivalling Robert Cornelius's claim.", [si](https://si.edu/object/daguerreotype-self-portrait-henry-fitz-jr%3Anmah_694883) [si](https://si.edu/object/daguerreotype-self-portrait-henry-fitz-jr%3Anmah_694883)
      "claimant": {
        "name": "Smithsonian National Museum of American History",
        "kind": "institution",
        "wikidata": null,
        "description": "US national museum that holds the Fitz daguerreotype (PG.004114A), donated by the Fitz family.", [artfixdaily](https://www.artfixdaily.com/artwire/release/4284-hindman-auctions-to-offer-one-of-the-earliest-photographic-portra) [si](https://si.edu/object/daguerreotype-self-portrait-henry-fitz-jr%3Anmah_694883)
        "source": "src_si_fitz_selfportrait_nmah"
      },
      "madeAt": null,
      "steelman": "The Smithsonian holds the object and its provenance, and its catalogue dates it to November 1839, the same autumn as Cornelius's Philadelphia plate. Fitz worked with Wolcott and Johnson, who were among the first to make portraits in America. [luminous-lint](http://www.luminous-lint.com/app/image/11155330831301198626/) [artfixdaily](https://www.artfixdaily.com/artwire/release/4284-hindman-auctions-to-offer-one-of-the-earliest-photographic-portra) The Smithsonian's own wording is narrower than the 'world's first selfie' framing: 'first self-portrait taken in the United States', 'as early as the fall of 1839'. Its sibling record is dated 1839-1840. [si](https://americanhistory.si.edu/collections/object/nmah_554434) The date is therefore uncertain, and priority over Cornelius rests on a hedged 'as early as'.",
      "falsifiableBy": "Dated contemporary documentation (letters, newspaper notices, plate inscriptions) placing Fitz's plate after Cornelius's October/November 1839 plate. A curatorial re-dating to 1840. Or evidence that the sitter was photographed by Wolcott or Johnson rather than by Fitz himself.",
      "evidence": [
        {
          "sourceId": "src_si_fitz_selfportrait_nmah",
          "direction": "supports",
          "relevance": 0.85,
          "locator": "Description and 'Date made' fields, record nmah_694883",
          "note": "Says 'first self-portrait taken in the United States', made 'as early as the fall of 1839'; date field 1839-11. [si](https://si.edu/object/daguerreotype-self-portrait-henry-fitz-jr%3Anmah_694883) The claim is US-only and hedged, not 'first in the world'."
        }
      ]
    },
    {
      "id": "claim_harris_test_sms",
      "topicId": "first_text_message",
      "parentClaimId": "claim_papworth_first_sms",
      "stance": "refines",
      "text": "Before or alongside the official 'Merry Christmas' message, Vodafone engineer Ian Harris sent a test text reading 'test' during SMS development; it was the first text Vodafone's SMS product manager ever saw.", [vodafone](https://www.vodafone.co.uk/newscentre/our-network/merry-christmas-the-30th-anniversary-of-the-first-text-message/) [vodafone](https://www.vodafone.co.uk/newscentre/our-network/merry-christmas-the-30th-anniversary-of-the-first-text-message/)
      "claimant": {
        "name": "Dave Pearce (former Vodafone SMS product manager), as published by Vodafone UK",
        "kind": "person",
        "wikidata": null,
        "description": "Vodafone's SMS product manager at the time, responsible for commercialising the service; his recollection was published in Vodafone UK's 2022 newsroom article.", [vodafone](https://www.vodafone.co.uk/newscentre/our-network/merry-christmas-the-30th-anniversary-of-the-first-text-message/)
        "source": "src_vodafone_uk_sms30_2022"
      },
      "madeAt": "2022-12-03",
      "steelman": "Engineering systems are tested many times before a showcase message. Vodafone itself calls 'Merry Christmas' 'the official version' and acknowledges 'much testing of the system behind the scenes'. [vodafone](https://www.vodafone.co.uk/newscentre/our-network/merry-christmas-the-30th-anniversary-of-the-first-text-message/) That makes it plausible that unrecorded test messages such as Harris's 'test' came before Papworth's 3 Dec 1992 message, so 'first SMS' really means first publicised SMS.",
      "falsifiableBy": "Dated SMSC logs, Sema Group or Vodafone engineering records, or Harris's own account showing that his test came after 3 Dec 1992 or was not a phone-delivered SMS. The account is undated and comes from a single company-published memory.",
      "evidence": [
        {
          "sourceId": "src_vodafone_uk_sms30_2022",
          "direction": "supports",
          "relevance": 0.6,
          "locator": "Paragraphs after 'The text is far from dead'",
          "note": "Company-published recollection. It gives no date and does not say the test came before 3 Dec 1992, only that it was sent 'during the development phase'. No Sema Group or independent source was opened."
        }
      ]
    },
    {
      "id": "claim_selfie_word_2002",
      "topicId": "first_selfie",
      "parentClaimId": null,
      "stance": null,
      "text": "The earliest known use of the word 'selfie' is an ABC Online (Australia) forum post dated 13 September 2002.", [Wikipedia](https://en.wikipedia.org/wiki/%F0%9F%A4%B3) [abc](https://www.abc.net.au/news/2013-11-19/selfie-beats-twerk-as-word-of-the-year/5102154) [ox](http://www.oxfordtoday.ox.ac.uk/news/2013-11-26-selfie-word-2013)
      "claimant": {
        "name": "Oxford Dictionaries (Oxford University Press)",
        "kind": "publication",
        "wikidata": null,
        "description": "Dictionary publisher that named 'selfie' its 2013 Word of the Year and published the 2002 citation.", [goodreads](https://www.goodreads.com/author/show/2901941.Oxford_University_Press/blog?page=878)
        "source": "src_oxford_today_selfie_2013"
      },
      "madeAt": "2013-11",
      "steelman": "Oxford's lexicographers searched corpora and archives and found evidence of 'selfie' in 2003, then pushed it back to this 13 Sep 2002 post. [goodreads](https://www.goodreads.com/author/show/2901941.Oxford_University_Press/blog?page=878) The Australian fondness for -ie diminutives supports an Australian origin. [goodreads](https://www.goodreads.com/author/show/2901941.Oxford_University_Press/blog?page=878) [ox](http://www.oxfordtoday.ox.ac.uk/news/2013-11-26-selfie-word-2013) [Wikipedia](https://en.wikipedia.org/wiki/Selfie) [idiomintel](https://idiomintel.com/selfie-word-origin/) Corrected in Run C to day precision from opened Oxford-derived and ABC text; the claimant is now named as Oxford Dictionaries.",
      "falsifiableBy": "Any dated, verifiable use of 'selfie' (or 'selfy') for a self-taken photograph before 13 September 2002, for example in archived forums, Usenet or print.",
      "evidence": [
        {
          "sourceId": "src_oxford_today_selfie_2013",
          "direction": "supports",
          "relevance": 0.85,
          "locator": "Citation block 'ABC Online (forum posting), 13 Sepember 2002'",
          "note": "Reproduces Oxford's own announcement, so it is the claimant's text and not independent confirmation."
        },
        {
          "sourceId": "src_abc_selfie_woty_2013",
          "direction": "supports",
          "relevance": 0.7,
          "locator": "Image caption and quoted post",
          "note": "ABC confirms the post existed on its forum, dated September 13 (2002). It relies on Oxford for the 'first documented' status. [abc](https://www.abc.net.au/news/2013-11-19/selfie-beats-twerk-as-word-of-the-year/5102154) Change note: the claim was corrected to day precision."
        }
      ]
    }
  ],
  "openQuestions": [
    "CERN Document Server record 1164399 (CERN-IT-9304003) could not be read because of a bot check. A snippet gives 'Date: 30 Apr 1993' and the title 'Software release of WWW into public domain'. [cern](https://cds.cern.ch/record/1164399?ln=en) [cern](http://cdsweb.cern.ch/record/1164399) Re-open it to add as a primary_document.",
    "The OUPblog post 'Oxford Dictionaries Word of the Year 2013: selfie' (18 Nov 2013) was seen only through a Goodreads mirror snippet citing '2002 ABC Online (forum posting) 13 Sept.'. [goodreads](https://www.goodreads.com/author/show/2901941.Oxford_University_Press/blog?page=878) The original ABC forum post (topic169861) and the OED entry were not opened.",
    "Henry Fitz Jr.: the sibling NMAH record PG.004114B (americanhistory.si.edu/collections/object/nmah_554434), dated 1839-1840 in a snippet, was bot-blocked. Hindman's 2021 auction listing and PetaPixel (snippets only) report that the Fitz family claimed the Smithsonian plate is the earliest self-portrait of a living human. They also describe another Fitz portrait from January 1840. [petapixel](https://petapixel.com/2021/10/15/this-photo-from-1840-is-one-of-the-earliest-portraits-taken-in-america/) [artfixdaily](https://www.artfixdaily.com/artwire/release/4284-hindman-auctions-to-offer-one-of-the-earliest-photographic-portra) A Luminous-Lint snippet links the plate to the Wolcott-Johnson mirror camera trials. [luminous-lint](http://www.luminous-lint.com/app/image/11155330831301198626/) Need an opened curatorial essay dating Fitz versus Cornelius.",
    "Ian Harris test SMS: no date found and no Sema Group or independent source. Whether it came before Papworth's 3 Dec 1992 message is unconfirmed.",
    "Nokia and Radiolinja (task item 4) are unresolved. The opened Nokia 'Our history' and Elisa history pages do not mention SMS. Secondary sources (snippets only) disagree on the first SMS-sending Nokia phone (1011, 2010 or 2110; 1993 or 1994; the 2010 and 2110 were announced in January 1994). [falkonsms](https://www.falkonsms.com/post/first-text-message-ever) [crm-messaging](https://crm-messaging.cloud/blog/the-history-and-evolution-of-text-messaging/) [Wikipedia](https://en.wikipedia.org/wiki/Nokia_2110) [Wikipedia](https://en.wikipedia.org/wiki/Nokia_2010) [luxurydaily](https://www.luxurydaily.com/as-the-text-message-turns-25-do-you-remember-your-first-time/) They also disagree on when Radiolinja launched commercial person-to-person SMS (1993 vs 1994; an Elisa page archived in 2011 may be the origin). [Wikipedia](https://en.wikipedia.org/wiki/Radiolinja) [Wikipedia](https://en.wikipedia.org/wiki/Text_messaging) [Wikipedia](https://en.wikipedia.org/wiki/SMS) b7_nokia_sms_feature_1993 and claim_sms_phone_to_phone_later are left uncorrected.",
    "Google's incorporation day: Google's Form 10-Q for the quarter ending 30 Sep 2015 (Note 1, sec.gov) gives only the month ('incorporated in California in September 1998'). The day, 4 September 1998, was not read on any opened page: the 2004 S-1 was cut off before the incorporation passage, and the Google UK 'our story' fact box (snippet) was not opened. Google's 27 September birthday convention is also unconfirmed from an opened page.",
    "20 December 1990 as the first website's day appears only in deutschland.de (2015, secondary) and later blogs; no CERN or W3C primary text gives it. Possible origin: Berners-Lee's own NeXT server logs or his book Weaving the Web, neither of which was opened.",
    "SLAC's own early-web history page (slac.stanford.edu/history/earlyweb) was linked from CERN but not opened. Physics World (snippet) gives the host slacvm.slac.stanford.edu and says Berners-Lee announced it within 24 hours.", [physicsworld](https://physicsworld.com/a/going-global-the-world-the-web-has-wrought/)
    "Apollo 11 audience base: Television Obscurities (Robert Jay, 2009), citing Broadcasting's 1 Sep 1969 article, gives 93.9% of US TV households (53.5 million) watching coverage across 14-27 July, with about 125 million US viewers for the moonwalk. NBC News gives a 93 percent share of households. [NBC News](https://www.nbcnews.com/think/opinion/apollo-11-moon-landing-was-moment-national-unity-because-television-ncna1030911) Need the original Nielsen or Broadcasting figure to resolve sets-in-use versus households.",
    "ChatGPT: Sam Altman's post (@sama, 5 Dec 2022, 'ChatGPT launched on wednesday. today it crossed 1 million users!'; twitter.com/sama/status/1599668808285028353) was seen only through mirrors and embeds, and Reuters' 5 Dec 2022 explainer was not opened, so the post was not added as a social_post source.",
    "MTV/Paramount's own launch page was not opened. AARP (Craig Rosen, 'MTV's 40th Anniversary') reports that when MTV went live at 12:01 a.m. on 1 Aug 1981, only some 800,000 households, mostly in smaller cities and towns, had the channel.",
    "Mosaic day-level dates (X 2.0 on 10 Nov 1993; Windows 1.0 on 11 Nov 1993; announcement on 23 Jan 1993) were seen only in snippets. [historyofdomainnames](https://historyofdomainnames.com/mosaic-the-history-of-domain-names/) The NCSA archive page was not opened."
  ]
}
```

## Caveats
Unfinished:
- Nokia/Radiolinja 1993 (task item 4) was not resolved from Nokia's own pages; nothing was corrected.
- Google's 4 Sep 1998 incorporation day and 27 Sep birthday are not confirmed (S-1 copy truncated).
- CDS 1164399, the OUPblog original and SLAC's own history page were not opened.
- The Fitz sibling record (1839-1840) and Apollo 11's audience base (sets vs households) are unresolved.
- Ian Harris's test text is undated.