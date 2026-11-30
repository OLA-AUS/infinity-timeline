# Bundle 7 (cultural turning points): changes made at import

Re-importing a bundle rewrites its files, so these hand changes must be re-applied after any re-import.

## 7a (`cultural-shifts-7a-tv-pill-music-devices`, PR 63)
- **Zworykin's 1923 filing** (`b7_zworykin_iconoscope_patent_1923`): this was sourced only to Farnovision, an advocacy site. It is now dated 29 Dec 1923 from `s_google_patents_us2141059` and `s_britannica_tv_electronic`. A Britannica evidence item was added to `claim_zworykin_1923_inoperable`.
- **Whitlam's removal of the pill tax** (`b7_whitlam_pill_tax_removed`): dated 9 Dec 1972 from `s_conversation_pill_tax_2022`.
- **TCN-9 footage note** (`b7_tcn9_first_broadcast`): now says the familiar clip comes from a 1966 special or a re-creation the following year (NFSA), not 1957.
- **Bailey's study** (`pill_social_effects`): the evidence note now uses the published abstract, and the 2009 erratum (`s_bailey_erratum_2009`) has been added.
- **Goldin & Katz and Bailey links:** changed from Crossref search URLs to doi.org.

## 7b (`cultural-shifts-7b-digital-firsts`, this PR)
- **Livestream debate:** the bundle's `first_livestream` topic duplicated 5a's `first_internet_stream`, so its two claims and two events were merged into `first_internet_stream`. `first_livestream` was deleted. **On a re-import of either 5a or 7b, merge again rather than let one overwrite the other.**
- **First SMS:** HISTORY.com and Smithsonian Magazine were added as sources independent of Vodafone, both as event sources and as claim evidence.
- **First selfie:** a new event, `b7_cornelius_selfportrait_1839`, sourced to the Library of Congress record and blog. A new claim, `claim_cornelius_first_selfie`, was added to `first_selfie`, and the topic summary was rewritten.
- **Apollo 11:** NASA's 650 million estimate was added next to Britannica's 600 million.
- **ChatGPT:** OpenAI's announcement was added as a source; the day comes from HISTORY.com and ITIF.
