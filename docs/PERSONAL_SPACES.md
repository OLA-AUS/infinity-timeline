# Personal spaces

Personal spaces (Family, Diary, Friends, Work or your own) are private timelines that run beside the main river. You might put Grandad enlisting next to the start of WW2, or your first job next to the dot-com crash. This document covers what version 1 does today and what the next phase will need.

## Version 1: on this device only

### Where the data lives

- **Storage:** a space is stored in **IndexedDB, in your browser, on your device**. The code is in `src/lib/personalStore.ts` and `src/lib/usePersonalSpaces.ts`.
- **No server, no accounts, no analytics.** There is no network code anywhere near personal data, and no fallback that sends it somewhere when storage fails. The one exception is on a tap: **Look up records here** on a person who has died sends their name, and nothing else, from the user's browser to the archive they tapped (Trove, Papers Past or WikiTree; `RecordLookup.tsx`, spec [family-research-helpers.md](specs/family-research-helpers.md)). The living are never searched, and the user's archive keys stay in this browser. If IndexedDB is unavailable (some private-browsing modes), spaces last only until the tab closes, and the app says so.
- **Never in the site build.** Personal data is merged into the river at run time (`withSpaces` in `src/lib/personal.ts`) and never written to `data/`:
  - Every personal id starts with `p:<space id>:`.
  - The data validator (`scripts/lib/validate.mjs` → `personalIdErrors`) rejects any data file containing one, so CI fails before private data can reach a pull request.
  - `.gitignore` covers `*.infinity-space.json` exports and `*.ged` family trees, so a file saved in the repo folder by accident isn't committed.
- **Export and import:**
  - **Export** downloads the whole space, history included, as `<name>.infinity-space.json`. Use it as a backup, or to move a space to another device.
  - **Import** checks the file thoroughly (`spaceErrors`) and explains any problem in plain English.
  - If a space with the same id is already on the device, the import becomes a copy under a new id, so the two never clash on the river.

### What a space holds

All of these are defined in `src/lib/personal.ts`:

| Item | What it is |
|---|---|
| Person | A name, optional born and died dates (FuzzyDate), and a `living` flag. |
| Event | A title, a FuzzyDate (optionally an end date), notes, the people involved and the sources backing it. |
| Source | A certificate, letter, photo, family bible, newspaper cutting or family-tree site. Trust is worked out like any source's, and the Explain breakdown shows why. |
| Story | A typed memory about an event, with who told it and when ("Christmas 2019"). |
| Link | A typed link (*caused*, *led to*, *part of*, *response to*) from a personal event to a world event or to another event in the space. |
| Date proposal | "Uncle Ray says 1962": a claim by a person in the space, proposing a date, with evidence for and against. |
| Log | The space's append-only history: every change, with the version it replaced. |

### How it reuses the public machinery

- **Dates:** every personal date is an ordinary `FuzzyDate`.
  - People type dates the way they say them: *1962*, *May 1962*, *around 1920*, *the 1920s*, *1918..1922*, *before 1920* or *Christmas 2019*. The parser is `src/lib/dateInput.ts`.
  - Vague dates glow as spans, exactly like uncertain public dates.
  - Text the parser can't read is refused; it never guesses.
- **Date disputes** work exactly as they do on public events:
  - Each proposal becomes a claim in a date-dispute topic (`Topic.dateOf`, `Claim.proposedDate`), and earns a status from **evidence only**.
  - "Agree" votes never move it. Two people's memories with no evidence leave the recorded date standing.
  - With enough documents behind one proposal, it becomes Established and the river uses its date.
- **Lanes:** each visible space is its own lane on the river's right bank, in its own colour, on its own strip of water, with its name floating on the lane.
  - Personal events are ordinary events, so they cluster, fan out in rings, take part in "Expand these N events", and follow the scale bar.
  - They always get a bubble on the full river (importance factor "Your own event", +25).
  - The legend has a chip for each space that slides the camera over to its lane. On phones the lane sits beyond the screen's edge, so this matters there.
  - Each space can be shown or hidden. A hidden space is left out entirely: no lane, no search results, no links.
- **Links to world history:** "Grandad enlists —part of→ World War II begins" is an ordinary `EventLink` with `origin: 'personal'`.
  - Its Explain breakdown says *Drawn by you (personal space, only on this device)*.
  - The linked personal event appears in WW2's topic river, but only in this browser.
  - "Well sourced" votes change the link's strength; "agree" votes don't.
- **Mind maps and topic rivers:** opening a personal event shows its mind map. Its people, stories, sources, date disputes and linked world events are all bubbles.
  - Events that share a person are related (`peopleIds`, strength 0.6 for one shared person), so one person's events form a topic river of their life, and you can glide along it.
  - World events have no `peopleIds`, so their own topic rivers are unchanged.
- **Nothing is deleted:**
  - Editing keeps the previous version in the log.
  - "Remove" archives an item: it stays in history but goes off the river.
  - The one exception is **deleting a whole space**. That wipes it from the device, because it is your data on your device. The app asks first and suggests exporting.

### GEDCOM import

`src/lib/gedcom.ts` reads `.ged` files from Ancestry, FamilySearch, MyHeritage, Gramps and others:

- **People and events:** each person (`INDI`) becomes a person. Every dated life event becomes an event: births, baptisms, christenings, confirmations, adoptions, graduations, census, arrivals (`IMMI`) and emigrations, naturalisation, retirement, wills, deaths, burials, cremations and probate. Dated jobs (`OCCU`), homes (`RESI`), education, religion, titles and custom `EVEN` / `FACT` lines (titled by their `TYPE`, e.g. "Convicted", "Ticket of leave") become events too. Every occurrence counts, not just the first.
- **Details:** each event keeps its place (also in `place`), age, cause of death, agency and the source pages cited (`PAGE`).
- **Family events (`FAM`):** marriages, engagements, banns, licences, settlements, divorces and annulments become events for both partners. Undated ones go into both partners' profiles, naming the other.
- **Stories:** a `NOTE` under an event becomes a story on that event; a person's own notes become stories on their birth (or first dated) event, and a family's notes on the marriage. Shared note records (`@N1@`) are resolved. A story is "told by" the author (`AUTH`) of the source it cites, else of the file's first source. This puts the notes in each event's mind map.
- **Profile:** facts with no date (a job, a home, a burial place), other names and nicknames, and person-level source pages go into the person's note, so nothing in the file is lost.
- **Photos (`OBJE`):** inline and record media links (5.5.1 and 7.0) come back as `media` (file, caption from `TITL`, `_PAGE`, `NOTE`, everyone who names it; a `FAM` link names both partners). One image is one photo however many people name it. See [Importing photos](#importing-photos).
- **Sources:** `SOUR` records become sources (with author, publication and notes), and citations under an event back that event.
- **Dates:** GEDCOM's date words (`ABT`, `BEF`, `AFT`, `BET … AND`, `EST`, `CAL`, `FROM … TO`) keep their fuzziness. Undated events stay off the river (they're kept in the profile).
- **Skipped items:** anything unreadable is listed for the user, never guessed.
- **Living people:** worked out by the family rule in `familyLiving.ts`: not living if a death, burial or cremation is recorded (even "1 DEAT Y"); living if born (or baptised) within the last 90 years; with no dates, a birth is estimated from a parent born in 1912 or later (+25 years, passed down the generations) or else from a partner, and anyone with nothing to go by is not living. A person can be set living or not by hand on their page (`livingSet`), which always wins. Birth dates are still imported; living only means private.
- **What the file says about living people is believed:** `_LIVING Y` or a note starting "Living" keeps the person living (private) even when the family rule would not, unless a death is recorded. A file's reference number (`REFN`) is kept on the person (`refn`) for joining trees.
- **Joining onto a tree already here:** when some people in the file are already in the river (a second side of the family, an updated research file, the same file again), the import first shows **Join onto this tree** (`treeJoin.ts`): who is already here and why, who might be (Same person · Keep separate), and what's different. Joined people keep their place and gain the file's relatives, sources and notes; a different date is added as a proposal; living in either file stays living. An updated file (the next round of research) adds only what's new: sources the tree doesn't have, new note and story lines, and a more exact date as a suggestion. Nothing is joined until **Add to the tree**.
- **Partners and siblings:** a family with two partners gives each `partnerIds`; children with no recorded parents in a family become each other's `siblingIds`.
- **Sex:** `SEX M/F` is kept as the person's `sex` (used by the tree checks).
- **Family links:** `CHIL` gives each child their parents (`parentIds`), `DIV` becomes a `divorce` event, `IMMI` an `arrival` and `EMIG` an emigration.

### Family tools

A family river's page opens with a row of tool cards, each saying what it found ("4 possible", "3 to look at"). Tapping a person's name, anywhere (the people list, a check, a shared ship, or their ◆ on the river), opens **their page** (`PersonPanel.tsx`). Everything runs on the device from pure functions in `src/lib/family*.ts`; nothing is sent anywhere until the person taps a link or pastes text into a chat themselves.

| Tool | What it does | Code |
|---|---|---|
| 📖 Import a document | A family book, certificate, headstone photo, letter or notes, read by an AI chat; or a GEDCOM file. Copy the instructions (the versioned prompt plus the bundle JSON schema), open a chat with the document attached, and bring back its reply (every part of a long book at once, as files or pasted). A summary card and the review list follow; nothing joins the tree until **Add to the tree**. See [Importing a family document](#importing-a-family-document). The document only goes to the chat the person chooses. | `FamilyImport.tsx`, `importBundle.ts`, `importStage.ts`, `bookPrompt.ts`, `prompts/family-document/` |
| 🔗 Links to history | Suggests links from family events to public-river events: rare words shared in the same years ("Pozières" → Battle of Pozières), plus shared-experience rules (service 1914–18 → World War I; the 1918–20 flu; the Depression; the Irish famine; the First Fleet; Eureka; the bombing of Darwin). People's own names never count ("William James" ≠ the James Caird). **Link** adds a `part_of` link (votable like any other); **✕** hides it for good (`space.dismissed`). | `familyLinks.ts` |
| ✅ Check the tree | The "needs checking" list: what imports flagged (two versions of a fact, unreadable parts, links worked out rather than stated) plus the app's own checks: died before born, burial before death, events after death, a stated age that doesn't fit the birth year, a parent younger than 12/14 or older than 55/80, a child born before a parent or after a parent died, born before the marriage, marriage under 14, a partner gap over 40, two death dates, own ancestor, probable duplicates, same-name siblings, spellings of a surname or a place, facts with no source, and anyone who may be living or under 18. One-tap fixes, bulk actions and undo, as in the import review. The card counts only things to check, not notes. | `familyChecks.ts`, `importStage.ts` |
| ⚓ Shared lives | Ships, military units, schools, clubs, churches, jobs and places mentioned for more than one person, with any public organisation of the same name. | `familyInsights.ts` |
| 🔎 Find missing births and deaths | Everyone who has died but has no birth or death date, oldest first, in parts of 30 people. Copy one part's instructions into an AI chat with web search: each person is listed with their id, what's missing and what the tree knows (parents, partners, children, dated events) so the right records are found, and the chat is asked for a source for every date. Paste the reply back: findings are grouped by person and accepted or skipped one by one (or "Accept all high-confidence"), through the same rules as a person's Research tab, so an empty date is filled (replacing the river's estimate), an agreeing record becomes a source and a different date becomes a proposal. Living people are never in the instructions (relatives who are living appear only as "a living relative") and notes are left out; living people with no birth date are listed for the family to fill in themselves. | `familyResearch.ts`, `MissingDates.tsx` |
| 🗂 Family records | Everything brought into the river in one list: each import (with the stored copy of its file and the people it added), research findings accepted from AI research, stories, sources, and photos and files, newest first, each with who it's about and Open for files and links. Filter by kind or find a name. A person's Life tab ends with the records about them. Private to the device; read-only sharing with family needs the backend (see [Sharing family records](#sharing-family-records-read-only)). | `familyRecords.ts`, `FamilyRecords.tsx` |
| 📊 Insights | Counts, generations, average lifespan, surnames, places, **on this day**, and each person's **journey** (places in date order). A map of journeys needs place lookup and waits for the backend. | `familyInsights.ts` |
| 🎙 Questions to ask | Interview questions for living relatives, gaps in the tree first. Answers are saved as stories told by that relative, on the person they're about (or in their notes if they have no events yet). | `familyInsights.ts` |

A person's page has tabs:

- **Life:** parents, partners, children, brothers and sisters (tap to move along the tree), notes, events (Show on the river · 🌍 suggest as a world event), shared ships/units/places, stories.
- **In history:** possible links for their events, and **the world in their lifetime**: the big events with their age at the time, landmarks and curated events first, then wars, politics, crises and epidemics, plus events that name a place in their life (a state means the country too).
- **To do:** that person's things to check, with the same one-tap fixes, and what's still missing (birth, parents, sources…), with what kind of record would answer it.
- **Above the tabs:** "imported, not yet checked" with **Mark checked**, an "N to check" badge (opens To do), and why they're kept private or not, with **They have died** / **They're still living** to set it by hand.
- **Find records:** first, **Look up records here** for someone who has died: Trove, Papers Past and WikiTree searched from the page, with results kept as a source, a WikiTree lead or an event on their river (Trove needs the user's own free key, entered under Your keys with a Get a free key button; it stays on the device). Then the links: Trove and FamilySearch searched by name (and birth years); NSW BDM, Ryerson, the AWM, the National Archives, the UNSW AIF Project, DVA rolls, CWGC and FreeBMD open their search page with the name copied. Only the places that fit their life and years show first.
- **Research** (people who have died only): instructions for an AI chat with web search (what we know, what's missing, "only report what you opened, with its address"), then the reply is pasted back and each finding is **accepted or skipped one by one**. A matching date adds the record as a source; a different date becomes a dated proposal by "AI research" with its evidence, settled like any date dispute, never an overwrite; a new fact becomes an event with its sources; a link needs the public event's exact title. Nothing about living relatives is put in the instructions.
- **Ask them** (living people instead of Research): the interview questions, answered by them.

### Importing a family document

Spec and status: [specs/pdf-family-import.md](specs/pdf-family-import.md). Phase 1 runs with no backend: the person's own AI chat does the reading.

- **The prompt** (`prompts/family-document/v1.md`) asks for only what the document says, every fact with its page and a short quote, stated vs inferred with a reason, both versions of a disagreement as a `conflict` issue, unreadable parts as issues, one id per person across every name, unnamed children and friends kept in notes, and a long book in parts of 20–30 pages. **Copy instructions** gives it with `schema.v1.json` appended. Change the wording in that file; a change to the bundle's shape gets new `v2` files so old replies still import. The older GEDCOM prompt stays as a fallback.
- **Reading the reply** (`importBundle.ts`): every ```` ```json ```` block (or a bare JSON file; several files at once) is read, checked with plain-English errors, and the parts merged by id. Names, nicknames and married names go into the person's notes; dates keep how they were written (never gaining a day or month); undated facts go to the profile; notes become stories told by the document's author; photos are listed on the person with their page; inferred links and low-confidence people become issues.
- **Staging and review** (`importStage.ts`, `FamilyImport.tsx`): the import is added to a copy of the space with each newcomer marked `importId` and `checked: false`, living worked out for newcomers only, and an `imports` record (file name, SHA-256 hash, counts). The summary card shows the numbers and issues by type; the review list has filters (type, a name, or a page like "p. 30"), a progress bar, cards with each version's page and quote, and **Use this one** · **Edit** (typed dates like "about 1871") · **Keep both** · **It's right** / **Accept the link** / **Different people** · **Later**. Using one of two death records archives the other (still in the history). Bulk: mark all notes as seen, accept the worked-out links shown. **Undo** steps back one action. **Add to the tree** commits; if the tree changed meanwhile, the import is staged onto it again and each action repeated.
- **After committing:** open document issues stay in `space.importIssues` (statuses open / resolved / dismissed / later) and show with the live checks in ✅ Check the tree and on each person; unchecked people have a dashed mark. Undo there puts the items back and logs "Undid: …". The import log lists each import and the changes since.
- **The file as a family record:** every import adds a source, "Family record: <title>", that every event from it cites, so each fact traces back to the document. On commit the uploaded file itself (the GEDCOM, the chat's reply, or a pasted reply saved as a .txt) is kept in Photos & files, about everyone it added, and its id is kept on the import record (`attachmentIds`). It shows once, as the import, in 🗂 Family records.
- **Re-importing** the same file (same hash) warns first. Joining a second copy into existing people is Phase 3.
- **Testing:** `importBundle.test.ts`, `importStage.test.ts` and `importScore.test.ts` use made-up fixtures in `src/lib/fixtures/`. A real family's answer key holds living people, so it never goes in the repo: `FAMILY_ANSWER_KEY=/path/family-tree.ged npm test` runs `importAnswerKey.test.ts` against it, and `npm run score:family -- key.ged reply.json` scores an AI chat's reply (people, links, dated events, made-up people).

### Importing photos

Spec and status: [specs/gedcom-photos-import.md](specs/gedcom-photos-import.md). The same 📖 Import a document picker takes a zip (a tree or chat reply plus images in any folders), a tree plus several images, or images on their own.

- **Opening the upload** (`uploadFiles.ts`): zips are opened on the device with fflate; files are sorted into the tree/reply text, images (jpg, png, webp, heic), the chat's `photos/photo-list.csv`, and things skipped (`__MACOSX`, `.DS_Store`, thumbnails).
- **Planning** (`photoImport.ts`, `planPhotos`): each photo the tree links is matched to an upload (exact path, file name, then ignoring the extension) and stored once on everyone it names; the caption is the title and the page/note its source line. A link with no image is a **placeholder** (`placeholder: true`, "listed in the tree, no image yet"). Images nothing links to fill a placeholder (by its file name, else by the people and page in the image's name) or are matched by name (`photoMatch.ts`). Only a sure match of someone not living goes on directly; everything else is a `photo` issue with the candidates. The photo list adds people the tree left out and notes disagreements.
- **Matching by name** (`photoMatch.ts`): `firstname_lastname`, a middle name, junk after the name (`john_smithatsuperbowl`), several people (`+`, `and`, `&`), a year to tell two people apart (`_1917`, `_b1917`), every "Also known as" name; one letter off is only a suggestion.
- **Review:** summary tiles (linked by the tree · matched by name · to place · listed, no image yet), cards with the picture and one-tap choices, **Someone else / several people** (search and tick), **Skip**, **Later**, and **Accept all N name matches**; undo works as for everything else. Nothing is stored until the commit; then each image is saved (`storeImageAs`, the same `files` store, original plus thumbnail made in a worker) with "Saving photos: N of M…". HEIC (iPhone) photos keep their original and get a JPEG copy made on the device (heic2any, downloaded only the first time it's needed) wherever the browser can't show HEIC; this applies to every photo added to a space, not just imports.
- **Later:** a placeholder card in Photos & files has **Add the image**; uploading more images on the import screen fills placeholders that fit. Backups leave placeholders' (missing) files out.
- **The prompt:** **Without photos** or **With photos** (`prompts/family-document/photos.v1.md` appended): crop each picture, name it `firstname_lastname_pNNN_n.jpg`, link it from everyone in the caption, add `photos/photo-list.csv`, return one zip. The import screen also explains naming your own photos.
- **Testing:** `photoMatch.test.ts`, `photoImport.test.ts`, `uploadFiles.test.ts` and the GEDCOM media tests use made-up families. `FAMILY_PHOTOS_ZIP=/path/family-tree-with-photos.zip npm test` runs `photoAnswerKey.test.ts` on a real family's zip kept off the repo.

**Suggest as a world event** (🌍) pre-fills "Suggest a world event" from a family event with living people's names replaced by "a family member" and its first source, and says so at the top. It still only opens a GitHub issue the person reviews and posts.

### Photos and files

**What can be attached:** each space has **Photos & files**, its resource hub: portraits, certificates, letters, a whole scanned book.

- Each item has a title, a description, an optional date, and the people and events it's about.
- Tagged items also show in that event's side panel.
- A photo can be a person's picture, shown as a round photo beside their marker on the river.
- While a space is focused, "📎 <space> resources" in the legend opens the hub.

**Where files are kept** (`src/lib/attachments.ts`, pure and tested; `attachmentFiles.ts`, `images.ts`, `useFileUrl.ts`):

- Only the details live in the space and its history. The files live in a separate IndexedDB store (`files`, keyed `<space id>/<attachment id>`), with a 320px JPEG thumbnail made on the device for photos.
- Nothing is uploaded.
- The site asks the browser to keep its storage (`navigator.storage.persist`), so a phone low on space doesn't clear it.
- Removing a file archives it: it's kept in history and in backups.

**Back up:** packs the space and every file into one `.zip` (`space.json` + `files/<id>/<name>`), a complete offline copy. "Import a space from a file" takes the `.zip` or the plain `.json`. A space with no files still exports as `.json`.

### Family lifelines and the focus view

**Event kinds:** a personal event can be a `birth`, `marriage`, `divorce`, `death`, `arrival` or `other` (`PersonalEvent.kind`). Each kind has its own marker colour (`FAMILY_KIND_COLOR` in `src/lib/time.ts`). A divorce or separation is its own kind, so a partner leaving is never shown as a death.

**Lifelines** (`src/lib/lifelines.ts`, pure and tested): each person is a thread from birth to death.

- **Partners:** threads come together at marriage and run side by side. A divorce parts them again, and both threads carry on.
- **Children:** a child's thread branches off between its parents' threads at birth, then settles into its own column. A longer step sideways takes longer (`branchYears`, up to 25 years), so it sweeps out across the river instead of cutting straight across the screen.
- **Columns:** each person takes the free column nearest their parents (older children on the left, younger on the right); someone who married in sits next to their partner, on the side away from the partner's parents. A column is free again once its thread has ended, so the family is only about as wide as the most people alive at once. (With one column per person ever recorded, a 262-person tree was 262 threads wide, with children branching off in long sideways lines.)
- **Colour:** threads are coloured by family name, oldest family first ("née" names count). A family that marries in arrives in its own colour.
- **Open ends:** with no death date and not marked living, a life is drawn for 75 years and fades out.

### Rivers in rivers: one person at a time

A family river opens on one person's river (`src/lib/personRiver.ts`, pure and tested; wired up in App.tsx):

- **Where it starts:** the founder at the top of the tree, someone with no parents recorded and the most descendants (`oldestAncestor`).
- **A person's river:** their life down the middle, locked to their years (`lockYears` in River: travel stops near each end; no Continue or Collapse caps), with their own events on it. The river runs straight (`setRiverStraight` in time.ts) and the window is shorter than a usual period (`TimeWindow.length`, about 1.5 units a year), so a busy decade fills about half a phone screen.
- **Partners** come in on the left: their thread starts at their own birth (a green dot), **dashed** until the wedding, then runs alongside until a divorce or a death parts them. A partner born before this life starts comes in dashed from the start of the river. Their name (with when they were born) is where their thread starts, tappable. A couple with no wedding recorded (a partner known only as a child's other parent) gets a "together by about 1809 (no marriage recorded)" marker where they join. Partners whose threads would overlap take the next column out.
- **Children** each get a green birth dot on the parents' side and branch off to the right as a short, fading side-stream in a column of their own (packed so same-year brothers and sisters sit side by side and no branch runs into the next). The birth dot has no label: the child's tappable name does that job, with "born 1857 · 3 children · 12 descendants" under it ("no children recorded" is left out). Tapping dives into that child's river, which becomes the main stream.
- **Up:** "↑ <parents>" sits at the start of the life; it goes to the parent on the bloodline.
- **The bar under the search bar** is the breadcrumb on a person's river: the way down from the top of the tree (`lineage`), each name tappable, then three ways to show them: **👤 Life** (their own river), **🧬 Family history** and **🌳 Whole family** (everyone descended from them, with their partners, as lifelines: `wholeFamilyRiver`). On a phone the ones not chosen show just their icon.
- **🧬 Family history** (`ancestryRiver`): every known direct ancestor, both sides, up to 12 generations, as streams that flow together into the person, like tributaries into a river. Each ancestor's stream starts at their birth and flows into their child's where that child was born; a couple's wedding sits where their two streams are about to meet. Father's side is on the left, mother's on the right, each ancestor midway between their parents, so the river is as wide as the number of earliest known ancestors. Brothers and sisters of everyone on the line show only lightly (faint short branches, small dim names, still tappable). Tap any name to open that person's own river. Also from a person's page: **🌊 Their river** and **🧬 Family history**.
- **Name tags and their threads:** each name tag has an edge and a dot in its thread's colour, and the dot sits right where the thread ends (a partner's tag to the left of their dashed thread, a child's to the right of their branch). Children's tags that would land side by side at the same height move down a little. A partner's birth dot has no label (their tag gives the year).
- **⟲ on the person bar** goes back to how the family opens: the earliest ancestor's own river, over their whole life. The person shown on the bar (with ⓘ) opens their page.
- **The header** shows the focused river's name between the site name and the date; the legend no longer has that river's own chip (↩ World is the way back).
- **🧬 Family history** starts at the earliest-born ancestor, and the camera follows the line of descent sideways down to the person as you travel (`sidePath`, `slotAlong`).
- **A person's page is a mind map** (`personMap.ts`, `PersonPanel.tsx`): the person in the middle, with bubbles for Born, Died, Family, Life & achievements, Photos, Questions, In history, Find records, To check and "Is this you?". Tapping one opens it below. Born and Died add a date someone knows (with a "Family knowledge" source naming who said so) or suggest a different one, which goes beside the current date as a proposal, never over it. "Is this you?" marks one person per tree as the device's user (`selfId`, on the device only). Questions come in three boxes that fold open: about them and their close family; asked by family members (`asked`, added by hand until a shared tree can bring them); gaps elsewhere in the tree.
- **The scale bar** on a person's river only has **Whole life** (or Whole history / Whole family), **Years** and **Months**: the person's span is always one tap away and there's no "Full river" to get lost in. The Period breadcrumb is hidden there (the person bar replaces it); **↩ World** at the bottom leaves.
- **People with no dates** (often the living, or anyone a family book only names) get a birth year estimated from their own earliest event, else their parents (a generation later, undated brothers and sisters a couple of years apart), else their children, else a partner (`estimateBirths`). They still get a birth dot (with no uncertainty line: the range is only a guess, and a decades-long line looked like a thread of its own): a marker made up for the view only (`virtual` in `PersonRiver`, ids starting `virtual-`), never saved into the tree. Tapping it opens the person's page, where the real date can be added (or found with 🔎 Find missing births and deaths).
- **Search:** picking a family member, or one of their events, opens that person's river instead of flying the full river to a date they may not have.

**Focus view** (`src/lib/laneLayout.ts`, pure and tested): tap a space's chip, or its floating name on the river, and that space becomes the whole river, drawn as lifelines.

- The world river shrinks to a single line on the far left.
- Other spaces shrink to single lines on whichever side they were on. For example, focusing Friends in [World] [Family] [Friends] [Work] gives World · Family | Friends | Work.
- Tap a single line's name to switch to it. "↩ World" (in the legend, or on the world line) goes back to the main river.
- While a space is focused, the legend shows the marker colours, and search picks inside that space keep the focus.
- Drag left or right to pan across the threads (on phones and with a mouse); the pan goes back to the middle when you focus another space or pick something.
- Focusing a space opens the river at the space's own years (a Period from its first to its last date, shown in the breadcrumb), with the camera at the middle of its dates, so a family from 1820 to 2000 fills the screen instead of a sliver of the full river. ↩ World goes back to the full river, unless you've chosen another view since.
- Opening a space travels to its own time (the middle of its dates).

## The next phase

Version 1 never leaves the device. The next phase adds sharing between family members, and optionally making a space public, without giving up that guarantee for anyone who doesn't opt in.

### End-to-end encrypted sync

**The goal:** a space can sync between your devices and the people you invite, while the server only ever stores ciphertext it cannot read.

- **Space key:** each space gets a random symmetric key (AES-256-GCM via WebCrypto). Items and log entries are encrypted on the device before they leave it.
- **What the server holds:** opaque blobs, plus the minimum routing metadata: space id, blob id, size, timestamps and member public keys. The server is a relay and a store, never a reader.
- **Device keys:** each device has a key pair (X25519 for key agreement, Ed25519 for signatures), generated and kept in the browser (a non-extractable CryptoKey in IndexedDB).
  - The space key is shared with each member device by encrypting it to that device's public key.
  - Changes are signed by the device that made them, so you can see who made each change.
- **Sync model:** the space log is already append-only, so sync is a log merge.
  - Each change is an encrypted, signed log entry with a Lamport clock.
  - When two people edit the same item, both versions are kept and the newer one is shown, with the other one in history. Nothing is lost, so this follows the "nothing is deleted" rule.
- **Recovery:** losing every device means losing the space unless you kept an export or set up a recovery key.
  - The recovery key is the space key wrapped with a passphrase-derived key (Argon2id), shown once as words to write down.
  - We never hold a copy, so we can't recover a space for anyone. The UI says this plainly before sync is switched on.
- **What stays local:** GEDCOM files, and anything you haven't chosen to sync. Sync is per space and off by default.

### Sharing family records read-only

**Asked for by the owner (7 Dec 2026):** a family member's imported file (a GEDCOM or an AI chat's reply about a family book), their research and stories become family records in the tree, listed under the family and on each person, and **shared with other family members to read, not change**. The on-device part is built (🗂 Family records). Sharing needs the backend. What it needs, for when that's built:

- **Accounts and the encrypted sync above.** Family members join with an invite link as **Viewers** (read-only). The server stores only ciphertext; record titles, file names and who they're about are encrypted too.
- **What a Viewer sees:** the family records list, the people and events they're about, stories and sources, and Open on files. They can't edit, archive or vote. A **Contributor** can add stories, research findings and photos, which appear in the list as "added by <member>".
- **Who added what:** each record carries the member and device that added it (from the signed log entry), and the list can filter by it.
- **Share just the records or the whole river:** an owner can share the whole family river, or only a "records" view: the records list plus the people they're about, without the private notes and to-do lists.
- **Files:** imported files, photos and scanned books sync as encrypted blobs. Large files (a scanned book can be 100 MB or more) need paid storage: **ask the owner before choosing a storage service or adding any key.** Until then, files stay on the device that added them and other members see "on <member>'s device only".
- **Living people and minors:** before the first share, list the living people included and ask the owner to confirm; minors stay private (name, birth date and place only) even inside the family; a living person can ask to be hidden.
- **Leaving and removal:** the key rotation in Revocation below. A removed member keeps what they already downloaded; the UI says so.
- **Until then:** **Back up** makes one .zip with every record and file, which a relative can open on their own device (restored as their own copy, not a live share).

### River chat and private messages

**Asked for by the owner (18 Dec 2026):** every shared river gets a **river chat** with all its members, and members can talk **privately** with one or more others in the same river, all end-to-end encrypted. Spec: [specs/river-chat.md](specs/river-chat.md).

- Each conversation has its own key, encrypted to the devices of the people in it, so others in the river can't read a private conversation, and neither can the server. It uses the same device keys as the sync above.
- You can only message people you share a river with. A private conversation with someone under 18 must include one of their parents or guardians.
- Messages can be about an event or a person, and show as 💬 on the river.
- Built: the model and the encryption (`src/lib/chat.ts`). The screens and the relay wait for the backend.

### Invite links and roles

**Invites:** an invite is a link that carries a one-time secret in the URL **fragment** (`#…`). Browsers never send the fragment to the server.

- The invitee's device uses the secret to prove the invite and receive the space key, encrypted to the invitee's new device key.
- Invites expire (7 days by default), can be single-use, and name the role they grant.

**Roles:**

| Role | Can see | Can add stories and date proposals | Can add and edit events, people and sources | Can invite, change roles, remove people |
|---|---|---|---|---|
| Viewer | ✔ | | | |
| Contributor | ✔ | ✔ | | |
| Editor | ✔ | ✔ | ✔ | ✔ (not the owner) |
| Owner | ✔ | ✔ | ✔ | ✔ |

**Enforcement:** roles are enforced twice.

- **On the server:** it refuses to relay writes from devices without that role.
- **On every device:** each device verifies the signature and role of every log entry it receives, and drops any it shouldn't accept. A compromised server therefore cannot promote anyone.

### Revocation

- **Removing someone** rotates the space key. A new key is generated and shared with the remaining members only, and everything written afterwards uses the new key.
- **The UI is honest about limits:** a removed person keeps whatever they already had on their device. Revocation stops future access; it cannot take back the past.
- **Revoking an invite** before it's used makes it worthless, because the server forgets the invite id.
- **Losing a device:** revoke it from another device. That is the same key rotation, aimed at a device rather than a person.

### Making a space public: consent rules

A space can be **published**, partly or fully, so its events join the shared river for everyone (for example, a town's or a club's history). Publishing turns private memories into public claims, so the rules are strict:

1. **Living people are hidden unless they approve.**
   - Any person marked `living` (or with no death record and born in the last 100 years) is redacted from anything published. Their name becomes "a family member", and their events, stories and photos are left out.
   - This lasts until that person approves, from their own account, through an invite or a signed approval.
   - Approval is per person and can be withdrawn. Withdrawing re-redacts from then on, and earlier versions are hidden from public view, though they stay in the private log.
2. **Anything about minors is always private.** Events, stories and media involving someone who was under 18 *at the time* — or who is under 18 now — are never published.
   - This holds even if a parent approves, and even if the person later turns 18. They can publish it themselves as an adult, from their own account.
3. **Stories need their teller.** A story is published only if its teller is not living, or has approved.
4. **Sources are checked for personal data** before publishing: addresses, certificate numbers and the like are flagged for review.
5. **Published items become ordinary public data.** They go through a pull request (or the Phase 1 API), with sources, and get trust scores and Explain breakdowns like everything else.
   - Family memories become claims; they don't become facts by default.
   - The private space keeps its own copy. Unpublishing removes the public copy from view, and the history keeps a record that it was public.
6. **Every publish shows a preview** of exactly what others will see, with redactions marked, before anything leaves the device.

### Funding: paid media storage

Text is small. Version 1 stores none of it on a server, and encrypted sync of text costs little. Photos, scans, audio and video are what cost money, so that's what is charged for:

- **Free:** unlimited spaces, events, people, stories and sources, stored on your device. Encrypted text sync for a family-sized space.
- **Paid:** encrypted media storage (scans of certificates, photos, voice recordings of stories), billed per gigabyte per month at a little above cost. Members of a shared space can chip in.
- **Never:** ads, selling data, or training on personal spaces. The server can't read them anyway.
- **Media is end-to-end encrypted** like everything else. Thumbnails are made on the device.
- **What it pays for:** the surplus funds the public timeline's hosting and moderation. Like all funding of this project, it will be disclosed (see `docs/GOVERNANCE.md`).


## Presets

New rivers start from a dropdown (`src/lib/spacePresets.ts`). Family tree, Diary and Friends come first, then My life story, Time capsule, Memorial, Travel log, House or place, Club or organisation, Research notebook, Work and Your own. Picking one shows what it's for, what it includes and how it's drawn; "＋ Add river" makes it.

Each preset is settings, not separate code. It decides:
- **The layout when opened full width:** one line down the middle (diary, life story, time capsule, memorial, travel log) or people as threads (lifelines for a family).
- **How things are added:** quick entries (day + text + photos/files; title optional) or full events (kinds, people, sources).
- **What the drawer shows:** a people section and its name ("Members", "Owners and residents"), sources, GEDCOM import (family only), "open to the public later" (diary, life story).
- **Extras:**
  - **Travel log:** a place on each trip.
  - **Time capsule:** each letter has who it's for and the day it opens. Until then the river shows only "Sealed letter for Mia" and "Sealed until 18 Mar 2040", never its title or words. It's still on the writer's device, so the drawer can open it ("Read it anyway"), and the writer gives the person the backup when the day comes.

All entries are ordinary personal events, so they cluster, link to world events, and back up like everything else.

### Diaries that open later

A diary can say how many years after it was written each entry may open to the public: never (the default), 25, 50, 75 or 100 years (`PersonalSpace.release.years`, up to 500 in a file). Each entry opens on its own date (`opensIn`): an entry written in 2026 with 50 years opens in 2077, so older entries open first. The idea is a diary that becomes history once its writer, and the people in it, have died.

**Today this is only recorded.** A diary is a personal space, so it never leaves the device, and nothing can open by itself. The choice is kept in the diary's history and in every backup so it can be honoured later. Making it real needs, at least:

1. **Somewhere to keep it** (Phase 1 backend): the diary uploaded only with the writer's say-so.
2. **Sealing:** entries stored so nobody, including the site's operators, can read them before their date. For example, each entry encrypted with a key released only on its opening date, or held by an independent archive.
3. **Surviving the writer:** an account, a backup or a named "keeper" that outlasts them, plus a way to change or withdraw the choice while alive.
4. **Other people's privacy:** entries name people who may still be alive when the date comes, or who were minors. Before anything opens, check the people in it (living people and minors stay private by default); the writer may also mark entries "never".
5. **Where it goes:** an opened diary is a primary source, not world data. It would show as its own river and could be cited as a source, never changed by pull request.
