# Spec: "Import a family document" — turn any family record or history book into a family tree, with a review list

**Written:** 7 Dec 2026, after a full manual run on a family history book (147 scanned pages) produced a GEDCOM file and notes. That run is the model for this tool, and its output is the test answer key. Copied from the project doc `claude/pdf-family-import-spec.md`; the status of each part is kept here.

## Status (Dec 2026)

✅ done · 🟡 partly · ⬜ not yet

| Part | Status | Where |
|---|---|---|
| **Phase 0** answer key as a test fixture | 🟡 The real family's answer key holds living people and this repo is public, so it is **not committed**. `src/lib/importAnswerKey.test.ts` runs against a local copy when `FAMILY_ANSWER_KEY=/path/to/family-tree.ged` is set (skipped otherwise). Made-up fixtures (`src/lib/fixtures/sample-family.ged.txt`, `sample-bundle.json`) test the same code in CI. | `src/lib/fixtures/` |
| **Phase 0** scorer (people by name + birth year, parent/partner links, dated events, made-up people) | ✅ | `src/lib/importScore.ts`, `npm run score:family -- key.ged import.json` |
| **Phase 1** "Copy prompt" with the extraction prompt + bundle JSON schema | ✅ Versioned files; a long book comes back in parts that are joined on upload. The older GEDCOM prompt is kept as a fallback. | `prompts/family-document/v1.md`, `schema.v1.json`, `src/lib/bookPrompt.ts` |
| **Phase 1** upload a bundle (JSON, one or more parts, or a pasted reply) or GEDCOM → checks → review → commit | ✅ Staged on a copy of the space; Cancel leaves the tree untouched. | `src/lib/importBundle.ts`, `importStage.ts`, `src/components/FamilyImport.tsx` |
| **Phase 1** acceptance: the answer key gives 262 people, 71 families, the date conflicts, the living count | ✅ 262 / 71; two death dates, two "aged 82" mismatches and the other checks raised; 86 living, matching the key's count (two people differ: one set living by hand in the key, one estimated from a partner by rule). | `importAnswerKey.test.ts` (local only) |
| §1 commit now, fix later: "imported — not yet checked", badges, "Needs checking" list | ✅ Dashed "not yet checked" mark and "N to check" badges in the people list and on a person's page; ✅ Check the tree is the needs-checking list (document issues + the app's checks). | `SpacesPanel.tsx`, `PersonPanel.tsx`, `FamilyTools.tsx` |
| §1 re-import detection | ✅ by file hash, with a warning; when people in the file are already in the tree, the join step below runs instead. | `importStage.ts` `sameFileImported` |
| Phase 3 join onto this tree | ✅ (Dec 2026) A GEDCOM or bundle whose people are partly in the tree already (Mum's side joined onto Dad's, an updated research file, the same file again) gets a **Join onto this tree** step before the summary: who is already here (with the reasons), who might be (Same person · Keep separate), new people and differences. Joined people keep their place and gain the file's relatives, sources, notes and other names; a different birth or death date becomes a proposal, never an overwrite; living in either file means living. Joining the same file again adds nobody twice, and joining an updated file adds only what's new: new sources (a source with the same title is reused), new note and story lines, and a more exact date as a suggestion beside the one here. See §6a. | `treeJoin.ts`, `FamilyImport.tsx` `JoinStep` |
| §5 checks | ✅ all listed, with plain wording; "event after death" excludes burial and probate. | `src/lib/familyChecks.ts` |
| §6 living rule | ✅ incl. the 1912 parent rule (estimates pass down generations), partners, and a by-hand override on each person. ⬜ warning before public/marketing use (nothing is shared yet). | `src/lib/familyLiving.ts` |
| §7 review screen | 🟡 summary, filters (type, name, page), progress, one-tap actions (Use this one · Edit · Keep both · Not a problem · Later), bulk ("mark all notes as seen", "accept these worked-out links"), Undo, import log, works on a phone ✅. Page snippets with highlighted words ⬜ (needs page images: Phase 2); branch filter ⬜; dashed outline on the river itself ⬜ (the people list has it). | `FamilyImport.tsx` |
| The uploaded file as a family record | ✅ kept in Photos & files on commit, cited by every imported fact, listed in 🗂 Family records. Read-only sharing with family members ⬜ (backend: [PERSONAL_SPACES.md](../PERSONAL_SPACES.md#sharing-family-records-read-only)). | `familyRecords.ts`, `FamilyRecords.tsx` |
| §3 media → Photos & files | 🟡 listed on the person's profile with their page; cropping into Photos & files ⬜ (Phase 3). | |
| Phase 2 built-in reading | ⬜ The owner decided on 7 Dec 2026 to stay with bring-your-own-AI (the user's own chat writes a file they upload). Revisit only if the owner asks; it needs an API key or hosting. | |
| Phase 3 extras | 🟡 joining onto an existing tree ✅ (above); the rest ⬜ (links to public events and record searches already exist in the family tools) | |

---

## 1. What the user should experience

1. In a family river, tap **Import → Family document**. Choose a file: a PDF book, photos of pages, a certificate, a headstone photo, a GEDCOM, a spreadsheet, typed notes or a letter.
2. The app says what it found ("147 pages, scanned book, about 250 people likely") and how it will read it, then runs in the background with a progress bar ("Reading pages 41–60…"). The user can leave and come back.
3. When it finishes, the user sees a **summary card**: people, families, events, photos found, and **issues to check**, grouped by type with counts.
4. **Review screen**: the new people appear in the tree straight away, marked "imported — not yet checked". The issue list sits beside it. Each issue shows the fact, both versions if they disagree, the **page it came from (with the picture of that part of the page)**, and one-tap fixes.
5. The user can **commit now and fix later**. Unresolved issues stay as small badges on people ("2 to check") and in a "Needs checking" panel, which anyone with write access can work through.
6. Re-importing the same document, or a second document about the same family, **merges**: matches existing people, adds only what's new and raises conflicts as issues. Nothing is overwritten silently.

### 6a. How joining matches people (`src/lib/treeJoin.ts`)

Every match shows its reasons; there are no hidden weights.

| What agrees | Points |
|---|---|
| The same reference number (GEDCOM `REFN`) | +100 |
| The same name | +40 |
| First name and surname the same, middle names that fit ("Ada R J" / "Ada Rose"), or another name they go by | +30 |
| The same single name ("Margaret") | +30, never joined on this alone |
| The same sex | +5 (different sex rules the pair out) |
| The same ID in both files (`@I253@`) | +10, support only: files reuse IDs |
| Births or deaths within about a year | +25 each; overlapping +10; a few years apart −20; far apart rules the pair out |
| Living in one file, a death in the other | rules the pair out |
| Each parent, partner, child, brother or sister already joined | +30 |
| Their family is likely to match too | up to +45 |

Joined from 60 when nobody else comes within 15 points; asked about from 45. No name agreement means no match, so a farmer called Tom Hale and a miner called Tom J Hale, with nothing else in common, stay two people. Someone with no name ("Unknown") joins only by reference number or through two relatives already joined; someone with one name only can be asked about but joins only that way too. Families meet through living people with no dates, so matches are made in rounds: each join adds support to that person's relatives.

The marketing demo is this flow: upload the book, watch the tree grow page by page, open the issue list, fix a date, move through the river.

## 2. Feasibility

The hard part is reading the documents, and current Claude models can read scanned pages, handwriting, tables and tree diagrams from images when they're asked for structured output. The manual run took one chat about a day of work. Automated, it's a background job of minutes, plus the user's review time.

What it needs:
- **An AI model call.** This can't be done well on the device alone. Two options (do both, in this order):
  - **Phase 1 — no backend:** the app gives the user a ready-made prompt and a JSON schema, the user runs it in a Claude chat with their PDF, and uploads the result (JSON bundle or GEDCOM). The app does all the checking and review.
  - **Phase 2 — built in:** a small serverless function (or the future backend) holds the Anthropic API key and calls the Claude API with the pages. An optional "use my own API key" setting lets power users run it from the device. **Ask the owner before adding the key, hosting or any paid service.**
- **Deterministic checks in the app** (no AI) for dates, ages, duplicates, privacy and structure, so issues are reliable and explainable.
- **A staging area** so nothing reaches the real tree until the user commits.

Cost and time depend on the model and page count. Measure them in Phase 2 and show an estimate before each run.

## 3. The import bundle (the one format everything becomes)

Every input type (book, certificate, GEDCOM, CSV, AI chat output) is converted to one JSON **Import Bundle**. GEDCOM stays supported for export and interchange, but it can't carry page images, confidence or issues, so the bundle is the working format. The full schema is `prompts/family-document/schema.v1.json`.

```jsonc
{
  "bundle_version": "1.0",
  "document": { "title": "", "author": "", "year": "", "kind": "book|certificate|headstone|letter|newspaper|gedcom|spreadsheet|notes|photo",
                "pages": 147, "page_numbering": "pdf|printed", "file_hash": "" },
  "people": [{ "id": "P1", "names": [{ "given": "", "surname": "", "type": "birth|married|aka|religious|misspelling", "source_refs": ["R1"] }],
               "nicknames": [], "sex": "M|F|U", "living": "yes|no|unknown", "notes": [{ "text": "", "kind": "story|summary|quote", "source_refs": [] }], "confidence": 0.0 }],
  "relationships": [{ "id": "L1", "type": "parent-child|partner|sibling", "a": "P1", "b": "P2", "pedigree": "birth|adopted|step|foster|unknown",
                      "basis": "stated|inferred", "reason": "only if inferred", "source_refs": [] }],
  "events": [{ "id": "E1", "type": "birth|baptism|marriage|divorce|death|burial|residence|occupation|arrival|emigration|education|military|religious-vows|land|award|other",
               "label": "", "people": [{ "id": "P1", "role": "principal|spouse|witness|informant|godparent" }],
               "date": { "text_as_written": "14th June 1855", "value": "1855-06-14", "qualifier": "exact|about|before|after|between", "end": null },
               "place": { "text_as_written": "", "normalised": "" }, "value": "", "age": "", "cause": "", "notes": "", "basis": "stated|inferred", "source_refs": ["R1"] }],
  "sources": [{ "id": "S1", "title": "", "kind": "certificate|register|newspaper|book|oral|photo|other", "citation": "", "url": "" }],
  "source_refs": [{ "id": "R1", "source": "S0", "page": 14, "region": [0, 0, 1, 1], "quote": "≤ 25 words" }],
  "media": [{ "id": "M1", "page": 17, "region": [0, 0, 1, 1], "caption": "", "people": ["P1"], "kind": "photo|document|map|tree" }],
  "issues": [{ "id": "Q1", "type": "conflict|unreadable|inferred|missing|possible-duplicate|privacy|out-of-range", "severity": "check|warning|info",
               "people": ["P1"], "events": ["E1"], "message": "", "options": [{ "label": "1855", "source_refs": ["R2"] }], "suggested": 0, "source_refs": [] }]
}
```

Rules the bundle must follow:
- **Every fact points to where it came from** (`source_refs` with page and, when possible, a region on the page image).
- **Stated vs inferred** on every relationship and event. Inferred items carry a reason.
- **Keep both versions** when sources disagree, and raise a `conflict` issue. Never pick silently. The importer may *suggest* one.
- **Dates as written plus normalised.** Never invent a day or month.
- **Quotes stay short.** Summarise long passages.

## 4. The pipeline (Phase 2 — built in; Phase 1 is the same from step 5)

1. **Intake.** Hash the file (to detect re-imports). Split it into pages. For PDFs, use the text layer if it's good; otherwise render page images at about 150–200 dpi.
2. **Classify.** One cheap call on a sample of pages: document kind; whether it has a table of contents, family-tree diagrams, tables or handwriting; and a page map. Show this to the user ("Found 8 tree pages: 72, 78, 107…").
3. **Read in chunks** of about 10–25 pages (fewer for dense tables or tree pages), sending a **running people register** so ids are reused instead of creating duplicates; ask for a **partial bundle** for those pages only. Tree and chart pages get their own prompt. Store each chunk's result; a failed chunk is retried alone; the job is resumable.
4. **Consolidate**: merge duplicate people, link spouses and children across chunks, compare narrative, trees and tables. Raise `conflict`, `possible-duplicate` and `inferred` issues.
5. **Validate in the app** (deterministic, section 5). This adds issues; it never changes data.
6. **Match to the existing tree** (if the river already has people): high-confidence matches link; anything uncertain becomes a `possible-duplicate` issue with a side-by-side view.
7. **Stage and review** (section 7), then **commit**.
8. **Crop media** into the Photos & files hub, attached to the people named in the caption.

**Prompts:** kept in the repo as versioned files (`prompts/family-document/`), with the schema.

## 5. Checks the app runs (no AI, explainable)

Each check produces an issue with a plain-English message and links to the people and pages involved.
- Death before birth; burial before death; event after death (except burial and probate).
- Mother younger than 12 or older than 55 at a birth; father younger than 14 or older than 80.
- Married younger than 14; partner age gap over 40 years (info only).
- Stated age at an event doesn't match the birth year (more than 2 years off).
- Child born before the parents' marriage, or more than 10 months after a parent's death (info only, with neutral wording).
- Two siblings with the same name (info only — common when an earlier child died).
- The same person's name spelled differently (info only — merge suggestion).
- A person is their own ancestor; a parent born after their child.
- No source on a fact; facts marked inferred; unreadable parts.
- **Privacy:** anyone who could be living (section 6) or under 18. Under-18s keep only name, birth date and place.
- **Places:** the same place written different ways (suggest one).

## 6. Living / private rules (as the owner chose on 6 Dec 2026)

- Not living if a death or burial is recorded.
- Not living if born more than 90 years ago.
- Not living if there are no dates at all — **except** when a parent was born in 1912 or later, estimating birth as the parent's birth + 25 years (spouses use their partner's estimate). This keeps recent generations private.
- Any person can be overridden by hand ("I know this person is alive").
- Living people stay private on the device by default. Before anything is shared or used publicly, show a warning listing the living people included.

## 7. The review screen (it must be easy)

- **Summary first:** big numbers (people, families, events, photos) and issues by type.
- **Issue list** with filters (type, branch, person, page) and a progress bar ("18 of 52 checked").
- **Each issue card:** a one-line plain message; the people involved; **the page snippet** with the words highlighted; one-tap actions: **Use this one** · **Edit** (accepts "about", "before", "between") · **Keep both** · **Not a problem** · **Later**.
- **Tree view during review:** imported people show a dashed outline until checked; people with open issues show a badge.
- **Bulk actions:** "Accept all inferred links in a branch", "Mark all info-level items as seen".
- **Undo** for every action, plus an import log ("Imported 7 Dec 2026 from book.pdf — 262 people; 3 edits since").
- **Plain words throughout:** "Two pages give different dates", not "conflict detected".
- Works on a phone: the issue card and the page snippet stack vertically.

## 8. Handling different kinds of input

| Input | How it's read | Typical issues |
|---|---|---|
| GEDCOM | Existing parser → staged items (no AI) | duplicates with the existing tree, odd dates |
| CSV / spreadsheet | Column-mapping screen → bundle | missing relationships |
| Single certificate | One AI call with a certificate template | matching to existing people |
| Headstone photo | AI call: names, dates, relationships | worn text → unreadable |
| Newspaper notice | AI call: notices and obituaries | many people with partial names |
| Letter / handwritten notes | AI call with a "handwriting" flag; lower confidence | unreadable words |
| Family history book | Full pipeline | all of the above |
| Photo with a caption | AI call: who's in it; attach as media | names only |

Same output every time: a bundle → checks → review → commit. Only the reading prompt changes.

## 9. Lessons from the manual run (built into the prompt)

- Scanned books often have **no text layer** and **no printed page numbers**: cite PDF page numbers and say so.
- **Some pages are upside down or sideways.** Detect orientation and rotate before reading.
- **OCR alone wasn't good enough** for tables, handwriting and charts; reading the page image itself was needed.
- **Nicknames and religious names** need alias handling.
- **The same person turns up under different names on different pages.**
- **The book contradicts itself** in about 30 places. Expect many conflicts and make resolving them quick.
- **Unnamed people** ("seven children") are counted in a note, not created as blank people.
- **Friends and neighbours** stay in stories, not the tree, unless a relationship is stated.
- **Long memoir chapters** become stories attached to people and families, with the page number.

## 10. Phases and acceptance tests

**Phase 0 — test set.** The answer key as a test fixture (kept local: see Status); a scorer.

**Phase 1 — bring-your-own-AI import (no backend).** "Copy prompt" with the prompt and schema; upload a bundle or GEDCOM → checks → review → commit. Test: the answer key gives 262 people and 71 families, the date conflicts raised by the checks, and the living count matching section 6.

**Phase 2 — built-in reading.** Serverless function or own-key mode; chunked reading with the people register; tree-page prompt; consolidation; resumable job with progress. Target at least 90% of answer-key people and at least 85% of links found, and every conflict in the family's conflicts list raised.

**Phase 3 — extras.** Photo cropping into Photos & files; merge into an existing tree; links from family events to public events; record look-ups suggested as "check this record" links (automatic look-up needs the backend).

## 11. Privacy and safety

- Pages sent for AI reading leave the device. Say so before the run, and say which service is used.
- Don't keep page images on a server after the job finishes.
- Living people and minors stay private by default. Warn before any public or marketing use.
- Sensitive history is recorded neutrally, as the document tells it, with no graphic detail.
- Real family trees used as answer keys stay out of this public repo.
