# Research prompt: history, culture and contested topics for Infinity Timeline

Paste everything below the line into a new chat with web research turned on. Do one **bundle** per chat (or per reply), e.g. "Bundle 3: history of gaming". Paste each finished JSON back into the Infinity Timeline chat, and it gets checked and added through a pull request.

---

You are researching for **Infinity Timeline**, a public 3D timeline of human history. Every event and claim shows its sources, who made the claim, and who funded them. Accuracy and traceability matter more than volume: a wrong date or an invented source is worse than a missing event.

## Rules (please follow strictly)

1. **Real, checkable sources only.** Every source needs a working URL, DOI or ISBN, and you must have actually found it in this research. Never write a citation from memory. If you can't find a source for something, leave it out or put it in `openQuestions`.
2. **Prefer strong sources:** peer-reviewed work, books by recognised historians, primary documents (laws, decrees, UN resolutions, census tables), major reference works, and established news organisations for recent events. Wikipedia (and AI encyclopedias like Grokipedia) can help you find sources, but cite what they cite, never them.
2a. **Independence on contested points.** An advocacy organisation, on any side of a question (e.g. the ADL, CAMERA, JVP, IfNotNow, Electronic Intifada, a government ministry, a party, a campaign group), can be cited for **what that organisation says**, i.e. as the claimant of a claim. It can never be the only support for a contested fact.
   - **Independent support:** every contested fact also needs at least one independent scholarly or primary source. Two advocacy sources that draw on each other count as one.
   - **Each source's standing:** in `notes`, give its affiliation, its funding (if documented) and any documented reliability disputes about it, each with a source (e.g. Wikipedia's 2024 reliable-sources ruling on the ADL, and the news coverage of it).
   - **Judge the source, not its people:** judge a source by its stake in the specific question and its track record. Never upgrade or downgrade a source because of its authors' religion, ethnicity or nationality.
3. **Summaries in your own words,** at most 2 sentences, neutral, no adjectives of praise or blame. Don't copy text. Quotes from sources go only in `evidence.note`, under 25 words, with a page or section.
4. **Dates:** give the most precise date the sources support, and its precision. If sources disagree, give the range (`earliest`–`latest`) and say why in `dateNote`. Never round a disputed date to look certain.
5. **Contested topics** (e.g. the founding of Israel, the "expelled from 109 countries" claim): don't pick a side.
   - **Each side's claims:** set out the main claims each side actually makes, each with a named claimant (a real person or organisation who said it, with a source showing they said it).
   - **Strongest version and test:** give each claim's strongest form (`steelman`) and what evidence would settle it (`falsifiableBy`).
   - **Evidence both ways:** list evidence for and against each claim, each with its own source.
   - **Funding:** where a claimant or source has a known funder or affiliation that matters, name it with a source. That's context, not proof.
6. **Living people** (e.g. online personalities): only public, notable actions with sources. Labels like "far-right" or "woke" must be attributed: "described as … by [source]", never stated as fact by you. No private details, no family members, nobody under 18.
7. **Numbers** (counts, casualties, adoption figures): only from a source, with that source. If sources give different numbers, list each with its source. Never estimate or average yourself.
8. **Give Wikidata IDs (Q…) where they exist,** so items can be matched to what's already imported.
9. **Only list sources you opened.** Not "found by a subagent", not "via pages quoting it". If you couldn't open a source, leave it out, or put it in `openQuestions` with what you know about it.
10. **Clean JSON only.** The code block must parse as it is:
    - **No citation links in it:** no `[name](url)` anywhere, not in values and not after commas.
    - **Plain URLs:** normal `https://` and `.`, with no look-alike characters.
    - **Numbers:** `publishedAt` is a year as a number, or null.
    - **Fixed values:** `stance` is one of supports, opposes or refines. `claimant.kind` is one of person, institution, company, government, publication or group.

## Output format

Reply with **one JSON object** per bundle, in a single code block, exactly in this shape. Ids are lower_snake_case and unique within the bundle.

```json
{
  "bundle": "gaming-history",
  "researchedAt": "2026-11-29",
  "scope": "One or two sentences on what this bundle covers and what it leaves out.",
  "sources": [
    {
      "id": "src_donovan_replay_2010",
      "title": "Replay: The History of Video Games",
      "type": "book",
      "authors": ["Tristan Donovan"],
      "publisher": "Yellow Ant",
      "publishedAt": 2010,
      "url": "https://…",
      "isbn": "978-0-9565072-0-4",
      "doi": null,
      "funders": [],
      "notes": "anything a reader should know: affiliation, advocacy group, government body…"
    }
  ],
  "events": [
    {
      "id": "magnavox_odyssey_release",
      "title": "Magnavox Odyssey goes on sale",
      "summary": "The first home video game console is released in the United States.",
      "field": "technology",
      "kind": "first",
      "date": { "earliest": "1972-09-01", "latest": "1972-09-30", "precision": "month" },
      "end": null,
      "dateNote": null,
      "place": "United States",
      "wikidata": "Q1474264",
      "sources": ["src_donovan_replay_2010"],
      "tags": ["gaming", "consoles"]
    }
  ],
  "links": [
    { "from": "magnavox_odyssey_release", "to": "pong_arcade_release", "type": "led_to", "note": "…", "sources": ["src_…"] }
  ],
  "groups": [
    {
      "id": "expulsions_of_jews",
      "title": "Expulsions of Jewish communities",
      "description": "What counts as one expulsion here (country, city, region; repeated expulsions counted separately or not).",
      "eventIds": ["expulsion_england_1290", "alhambra_decree_1492"]
    }
  ],
  "topics": [
    {
      "id": "jews_expelled_109_countries",
      "title": "\"Jews have been expelled from 109 countries\"",
      "question": "Is the figure of 109 accurate, where does it come from, and what does it count?",
      "eventIds": ["expulsion_england_1290"],
      "summary": "Neutral one-paragraph background."
    }
  ],
  "claims": [
    {
      "id": "claim_109_figure_origin",
      "topicId": "jews_expelled_109_countries",
      "parentClaimId": null,
      "stance": null,
      "text": "The claim exactly as its claimant makes it.",
      "claimant": { "name": "…", "kind": "person", "wikidata": "Q…", "description": "who they are, one line", "source": "src_… showing they made the claim" },
      "madeAt": 2015,
      "steelman": "The strongest fair version of the claim.",
      "falsifiableBy": "What evidence would show it wrong.",
      "evidence": [
        { "sourceId": "src_…", "direction": "for", "relevance": 0.8, "locator": "p. 34", "note": "What this source shows, briefly." },
        { "sourceId": "src_…", "direction": "against", "relevance": 0.7, "locator": "ch. 2", "note": "…" }
      ]
    }
  ],
  "openQuestions": ["Things you couldn't source, or where sources conflict and you couldn't resolve it."]
}
```

- **Allowed values:**
  - `field`: politics, science, medicine, economics, technology, culture.
  - `kind` (events): first, milestone, adoption, release, founding, law, conflict, movement, other.
  - `type` (sources): peer_reviewed, book, primary_document, reference_work, journalism, preprint, op_ed, social_post, meta_analysis, rct.
  - `precision`: day, month, year, decade, century.
  - `links.type`: caused, led_to, part_of, response_to (a cause must come before its effect).
- **Groups:** use `groups` for sets someone would want to scroll through as their own timeline (every expulsion, every element's discovery, every major console).

## Bundles to research (one per chat)

1. **Expulsions of Jewish communities.**
   - **The events:** every documented expulsion, one event per place and per expulsion: country, kingdom, region, city or town. Give each its own dates (decree, deadline, readmission if any) and its own source. Aim for every location the scholarly literature records.
   - **Main datasets:** the Encyclopaedia Judaica entries, and the city-level data in Anderson, Johnson & Koyama (Economic Journal, 2017) and its replication files.
   - **The "109 countries" claim:**
     - Find the actual list the figure comes from (an archived copy is fine), and check **each entry**: was it an expulsion, what kind of place was it, when, and is it a repeat? Give a source for each, and record entries with no record of an expulsion as `unsupported`.
     - Then trace where the figure comes from, using sources independent of the advocacy groups on either side, and say how the claim is used today.
   - **Group:** `expulsions_of_jews`. Also add a group per kind of place (`expulsions_of_jews_kingdoms`, `expulsions_of_jews_cities`).
   - **1b (follow-up):** a gazetteer in the same `events` format covering German, Swiss, Italian, Spanish and other city and territory expulsions not yet listed.
2. **The founding of Israel (roughly 1897–1949).**
   - **Events:** the First Zionist Congress, the Balfour Declaration, the British Mandate, the 1936–39 revolt, the Peel Commission, the 1939 White Paper, UN Resolution 181, the 1947–49 war, the Declaration of Independence, the Nakba and refugee displacement, the 1949 armistice agreements.
   - **Topics with claims from Israeli, Palestinian, Arab and international historians:** why Palestinians left or were expelled in 1948, the legitimacy of the partition plan, land ownership figures, and other questions the sources show are central.
   - Sources from more than one side for every contested claim.
3. **History of gaming.**
   - **Firsts:** first computer games, first arcade game, first home console, first PC games, first online multiplayer.
   - **Each console generation:** with launch dates.
   - **Landmark releases:** best-selling and most influential.
   - **Industry moments:** the 1983 crash, the rise of esports, mobile gaming, free-to-play, game streaming.
4. **Social media and the internet.** The first social networks, each major platform's launch and its widespread-adoption milestone (with the source's user numbers), smartphones, algorithmic feeds, key regulation and court cases.
5. **Streaming and media shifts.** The first internet radio and video streams, YouTube, Netflix streaming, Spotify, live streaming (Justin.tv/Twitch), the decline of physical media, podcasts.
6. **Cultural and political movements of the 2000s–2020s.**
   - **Covered:** Occupy, the Arab Spring's online side, #MeToo, Black Lives Matter, the use and history of the word "woke", the alt-right, the manosphere and its best-known figures.
   - **Described neutrally,** with every label attributed to its source.
   - **Claims:** include topics where people make competing claims about these movements, with each side's sources.
7. **Other cultural shift moments** you find the sources treat as turning points: e.g. television's arrival, the birth control pill, the Walkman/iPod, the first website, the first text message, the first selfie, the first viral video, and the first livestreamed event.

8. **The US–Israel relationship** (aid, MOUs, lobbying, the ADL, public opinion) and 9. **Nuclear-weapons states** (declared and undeclared arsenals, US non-proliferation law and aid). Imported 29 Nov 2026; 10. **Other alliances and aid** is still to do.

Start with Bundle 1 unless told otherwise. Aim for completeness within the bundle. If it's too big for one reply, split it (e.g. "Bundle 3a: firsts and consoles") and say what's left.
