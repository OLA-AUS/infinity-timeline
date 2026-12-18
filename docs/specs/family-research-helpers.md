# Family research helpers: filling a tree from inside the app

Asked for by the owner (18 Dec 2026): make it easy for a family to fill in their tree, each person's details, their stories and their history without leaving the app, using genealogy and archive services where they allow it.

Status marks: ✅ built · 🟡 partly · ⬜ not yet.

## What the services allow (checked 18 Dec 2026)

| Service | API? | What it means here |
|---|---|---|
| Trove (National Library of Australia) | ✅ free key; non-commercial use without asking, commercial use needs the Library's permission; keys expire after 12 months; 200 calls a minute with a key | Phase 1, with each user's own key. A 2023 report says the API can send a header twice, which makes browsers refuse the reply; the app falls back to opening the search on Trove. |
| Papers Past (National Library of New Zealand, through DigitalNZ) | ✅ key optional; non-commercial; 10,000 calls a day per key | Phase 1, works without a key. |
| WikiTree | ✅ read-only, public profiles only, no key; asks for an `appId` and limits calls per user | Phase 1. Another family's tree, so kept as leads, never as records. |
| FamilySearch | 🟡 free, but closed to the public: only organisations accepted into its partner programme (a business with a website, a product plan and projected users), never personal use | Phase 3, once the backend and the business exist. |
| Ancestry | ⬜ no public API; trees come out as GEDCOM (no photos, no stories); scraping tools have been sent cease and desist letters | Import its GEDCOM ✅ and join it onto the tree ✅. Never scrape. |
| MyHeritage | ⬜ its developer API has been retired | GEDCOM only. |
| Find a Grave, BillionGraves | ⬜ no public API | Links only (the Find tab). |
| NSW, NZ and other birth, death and marriage indexes | ⬜ no API | Prefilled search links ✅ (`recordSearches`), certificates ordered by hand. |

## Rules that hold in every phase

- Never search for living people. A first name alone is never searched.
- A search sends only the person's name (later, years and places where an archive takes them) to the archive the user picked. Nothing goes to us until there is a backend, and then only what the user asked for.
- Nothing is added until the user keeps it. A kept record becomes a source; a dated newspaper article can become an event; a date that disagrees becomes a proposal beside the current one, never an overwrite (the same rule as `applyFinding` and `treeJoin.ts`).
- Other people's trees (WikiTree, later FamilySearch's tree) are leads, labelled as such.
- Each archive's terms are linked where its key is entered, and each result shows where it came from.

## Phase 1: look up records on the person's page ✅ (this build)

- **Where**: a person's Find tab, "Look up records here" (`RecordLookup.tsx`, logic in `src/lib/recordLookup.ts`, tests in `recordLookup.test.ts`).
- **Archives**: Trove, Papers Past and WikiTree, ordered by where the person lived (`archivesFor`).
- **Keys**: under "Your keys", with a **Get a free key** button to each archive's own page, the steps to follow, its terms of use, and Remove. Keys stay in this browser (`recordKeys.ts`, localStorage) and are sent only to their archive. They are not in backups or exports.
- **Results**: title, newspaper or profile, date, a short snippet. Buttons: Read it, **Keep as a source** (or **Keep as a lead** for WikiTree), and **Add to their river** for a dated article (`keepHit`).
- **When the browser can't reach an archive** (no connection, or the archive's reply is refused by the browser), the same search opens on the archive's own site (`siteSearchUrl`).
- The only network code in personal spaces; PERSONAL_SPACES.md and CLAUDE.md say so.

## Phase 2: with the backend ⬜

1. **A small search proxy** holding the app's own keys, so users don't need keys. It also fixes browsers refusing replies, caches searches and respects each archive's limits. Owner to do first: ask the National Library of Australia and DigitalNZ for permission for commercial use if the site charges for anything. **Ask the owner before adding any key or paid service.**
2. **Hints**: an opt-in background check of open archives for people who have died, shown as a small badge on the person ("3 possible records"). Nothing added without a tap. Stored per user; the living are never checked.
3. **Compare with WikiTree**: when a lead's dates differ from the tree's, offer them as proposals with the profile as the source.
4. **More archives with APIs** as they're found (state libraries, archives with open search APIs), each with its terms, through the same proxy.
5. **Shared family rivers**: family members invited to a river fill in their own branch; their additions arrive as suggestions to review, like an import. River chat is already designed (`docs/specs/river-chat.md`) and waits for this relay. Minors and the living stay private, with a guardian on any private chat with a minor.

## Phase 3: FamilySearch ⬜

1. Apply to FamilySearch's partner programme (needs: the business running, a website, a roadmap, expected users). The owner decides when.
2. Each user signs in with their own FamilySearch account. Show their tree's ancestors, and FamilySearch's record hints (its Person Match) on each person, as leads to keep.
3. Keep each person's FamilySearch ID with our person (like `refn`), so a re-sync joins rather than duplicates.
4. Writing back to FamilySearch only after a separate write-compatibility review.

## Phase 4: stories and memories ⬜

1. **Interview mode**: a relative answers the person's question boxes one at a time (the questions already exist in `personMap.ts` and `familyInsights.ts`), by typing or voice. Each answer becomes a story on the right event, credited to who told it.
2. **Voice**: recordings kept as audio in Photos & files with the story. Speech to text: the browser's own speech recognition may send audio to the browser maker's servers, so say so and ask first, or use an on-device model; never automatic.
3. **Documents and photos**: photograph a certificate, headstone or letter on the phone, then read it with the bring-your-own-AI prompt (built: 📖 Import a document). Built-in reading would need an AI key and hosting; the owner chose bring-your-own-AI on 7 Dec 2026.
4. **Next best step** for each person: the research to-do (`familyChecks.ts`) ranked by what one search or certificate would settle, with the cost of the certificate where known.

## Decisions for the owner

- When to ask the National Library of Australia and DigitalNZ about commercial use.
- When to build the search proxy and hold the app's own keys (needs the backend; a secret key).
- When to apply to FamilySearch.
- Whether speech to text may use the browser maker's servers, with consent, or must stay on the device.
