# Spec: GEDCOM + photos import, and photo matching by file name

Written 7 Dec 2026. Builds on [pdf-family-import.md](pdf-family-import.md) (the family document importer) and the existing GEDCOM import. Everything happens on the device: no upload, no server, no paid service.

The test set is a real family's zip: a tree of 262 people, 72 photos cropped from their family book, 194 links between people and photos, and a `photos/photo-list.csv` naming every file, page, caption and person. It holds living people, so it **never goes in this repo**. `src/lib/photoAnswerKey.test.ts` reads it from `FAMILY_PHOTOS_ZIP` and skips without it. The unit tests use made-up families.

Status: ✅ done · 🟡 partly · ⬜ not yet.

## Where it lives

| Part | File |
| --- | --- |
| GEDCOM media links (`OBJE`), the one parser | `src/lib/gedcom.ts` (`media` on the result) |
| Opening a zip / sorting picked files | `src/lib/uploadFiles.ts` (fflate) |
| Name matching | `src/lib/photoMatch.ts` |
| Turning links, uploads and placeholders into photos and issues | `src/lib/photoImport.ts` (`planPhotos`, `readPhotoList`) |
| Staging, issue actions, undo | `src/lib/importStage.ts` (kind `photos`, action `people`) |
| Upload, summary, review cards, storing on commit | `src/components/FamilyImport.tsx` |
| Placeholders and "Add the image" | `src/components/ResourcesHub.tsx` |
| The photo add-on to the AI prompt | `prompts/family-document/photos.v1.md`, `src/lib/bookPrompt.ts` (`familyPrompt`) |
| Storage (the existing photo store) | `src/lib/attachmentFiles.ts` (`storeImageAs`), `src/lib/images.ts` (thumbnails in a worker where possible; `photoCopies`: HEIC → JPEG) |

## 1. What can be uploaded

On **📖 Import a document** (family rivers), one file picker takes any of:

1. ✅ **A zip** with one `.ged` (or a `.txt`/`.json` chat reply) and any number of images, in any folders.
2. ✅ **A GEDCOM plus several images** picked together.
3. ✅ **Images only**, added to the tree already in the river (matched by name, section 4).
4. ✅ **Later uploads**: more images at any time from the same screen; each fills a placeholder if one fits.

- ✅ jpg, jpeg, png, webp, heic accepted; `__MACOSX`, `.DS_Store`, `Thumbs.db` and `._` files ignored; anything else is listed under "not imported".
- ✅ **HEIC** (iPhone photos): the original is kept as it is. Where the browser can't show HEIC (everything but Safari), a full-size JPEG copy and a thumbnail are made on the device with [heic2any](https://github.com/alexcorvi/heic2any) (free, MIT; it bundles libheif, LGPL-3.0). It's its own 1.3 MB download, fetched only the first time someone adds a HEIC photo. A HEIC photo can't be previewed on the review cards before it's saved (an icon shows instead). Backups keep the original; the copies are made again on restore.

## 2. Photos linked by a GEDCOM

- ✅ Inline `1 OBJE` and `@M1@ OBJE` records, GEDCOM 5.5.1 and 7.0 (`TITL` under `OBJE` or `FILE`, `_PAGE`, `NOTE`).
- ✅ `FILE` matched to an upload: exact path, then file name ignoring case, folders and `\` vs `/`, then ignoring the extension.
- ✅ One image named by several people is **one photo**, stored once, shown on each of them.
- ✅ `OBJE` under a `FAM` goes on both partners.
- ✅ `TITL` is the caption; `_PAGE` and `NOTE` are kept as its source line.
- ✅ An `OBJE` with no image becomes a **"listed in the tree, no image yet"** placeholder on everyone it names (counted on the summary). An image uploaded later fills it: by its `FILE` name first, otherwise by the people its file name names plus the page (`p062`). When several placeholders fit equally, it fills one and adds a note to check.
- ✅ A `FILE` that wasn't in the upload: when some images were uploaded, an issue ("named in the tree but wasn't in the upload — add it now or later"); when none were, it's simply a placeholder (a tree on its own would otherwise give one card per photo). Nothing is dropped.
- ✅ The photo list (`photos/photo-list.csv`), when present, double-checks the tree: people it names that the tree didn't link are added, and a disagreement becomes a note.

## 3. Summary and review

- ✅ Summary tiles: **photos linked by the tree**, **matched by name**, **to place**, **listed, no image yet**.
- ✅ Photo issue cards with a thumbnail and one tap: the best guess ("Mary Brown, b. 1901 (child of …)"), every candidate when a name fits several people, **Someone else / several people** (search and tick any number), **Skip**, **Later**.
- ✅ Bulk: **Accept all N name matches** (likely matches only; one-letter-off guesses are never bulk-accepted).
- ✅ Nothing is stored until **Add to the tree** / **Add the photos**; undo works on photo choices.
- ✅ The import record keeps the photo counts, shown in 🗂 Family records.

## 4. Matching by file name

- ✅ Normalise: drop the extension, split on `_ - .`, spaces and camel case, strip accents, drop runs of digits and markers (`copy`, `final`, `img`, `dsc`, `(1)`).
- ✅ Name forms: given + surname, given + middle + surname, every "Also known as" name (married, maiden, other spellings, nicknames).
- ✅ Longest name prefix, word by word, with the last word allowed to run into junk (`john_smithatsuperbowl`).
- ✅ Several people: `+`, `and`, `&`.
- ✅ A four-digit year (`1917`, `b1917`) settles a tie: birth within ±2 first, then alive that year.
- ✅ Scoring: exact full name = sure; given + surname when the person has a middle name = likely; surname only or several people = ask.
- ✅ Never attached to a **living** person without a tap; only "sure" matches of people who aren't living go on directly.
- ✅ One letter off (`jon_smith`) is a suggestion only.
- ✅ Tests: the owner's examples plus made-up duplicates (`photoMatch.test.ts`); the real family's duplicate names in the private test.

## 5. The AI prompt options

- ✅ **Without photos** (cheaper, faster): the chat lists each photo with its caption and page and no file; the app keeps them as placeholders.
- ✅ **With photos**: the chat also crops each picture, names it `firstname_lastname_pNNN_n.jpg` (`+second_person` for small groups), links it from everyone in the caption (JSON `file`, or `1 OBJE / 2 FILE photos/<name> / 3 TITL …`), adds `photos/photo-list.csv`, and returns one zip. A note warns it uses more of the person's AI allowance and may take several runs.
- ✅ Both end with the same checklist (plus "every file named is in the zip" for the photo version).
- ✅ **"I'll add photos myself"**: a section on the import screen explains the file-name pattern; any images uploaded there are matched.

## 6. Storage and privacy

- ✅ Each image stored once in the existing photo store (`files`), original plus a 320px thumbnail (and, for HEIC, a JPEG copy to view: `view` on the stored file).
- ✅ Caption, page and the import it came from kept on the photo.
- ✅ Photos of living people follow their record's privacy (kept on the device like everything else; never auto-attached).
- 🟡 Large zips: opened off the page (fflate's async unzip), a "Reading…" message with **Cancel**, thumbnails made in a background worker, and "Saving photos: N of M…" while they're stored. No percentage bar while the zip is read.

## 7. Acceptance tests (on the real zip, locally)

1. ✅ The zip into a fresh river: 262 people, 72 photos stored once each, every person in the photo list on their photo (194 links), 0 issues. Checked in the browser too: 72 photos in Photos & files with thumbnails, the zip kept as a family record.
2. ✅ The tree on its own: 72 placeholders carrying all 194 links, none dropped. Uploading the photos afterwards fills all 72, each keeping its people.
3. ✅ `john_smith01`, `john_james_smith`, `john_smithatsuperbowl`, `john_smith+mary_brown` on a made-up tree: all match; the last goes on both.
4. ✅ A name two people share asks which; adding the birth year goes straight to the right one (made-up tree in the unit tests, the real tree in the private test).
5. ✅ A `FILE` missing from the zip shows an issue; nothing crashes.
