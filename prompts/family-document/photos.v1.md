<!--
  Photo add-on, version 1 (spec docs/specs/gedcom-photos-import.md section 5). Added to the end of
  the family document prompt (JSON) or the GEDCOM prompt when the person picks "With photos".
  Everything above the line "---" is for maintainers and isn't copied.
-->
---
## With photos: crop every picture and send one zip

Also cut out every photo and document image in the document (portraits, groups, buildings, certificates, letters, maps) as its own picture, and give me everything as **one zip file**.

1. **Crop** each picture from its page, straight and the right way up, without the caption or page margins. Use JPEG at a size you can still read (about 1500 pixels on the long side is plenty).
2. **Name each file** after the first person in its caption, then the page and its number on that page: `firstname_lastname_pNNN_n.jpg`, for example `margaret_smith_p017_1.jpg`. For a small group add the second person with a plus: `margaret_smith+james_brown_p017_1.jpg`. For a building, place or document with no person, use a short description: `old_church_p013_1.jpg`. Lower case, no spaces.
3. **Link each picture** from every person its caption names:
   - in the JSON, give its `media` entry a `"file": "photos/<name>"` and list everyone in `people`;
   - in a family-tree file (GEDCOM), under each person: `1 OBJE`, `2 FILE photos/<name>`, `3 FORM jpg`, `3 TITL <caption> (PDF p. N)`. A couple's wedding photo can go under their `FAM` instead.
4. **Make a list** `photos/photo-list.csv` with one line per picture and these columns: `file,page,caption,person ids,person names` (person ids as in the JSON or GEDCOM, separated by `;`).
5. **The zip** holds the JSON reply (or `family-tree.ged`) at the top, and the `photos/` folder with every picture and `photo-list.csv`.

This uses noticeably more of your AI allowance than reading the text alone, and a long book may need several runs: do the pictures in the same page ranges as the rest, and tell me which pages' pictures are done.

**Check before sending:** every `file` or `FILE` you name is in the zip with exactly that name; every picture in the zip is in `photo-list.csv`; every person in the list exists in the people you sent.
