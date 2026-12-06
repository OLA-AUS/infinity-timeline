# Demo: from a family history book to a living family river

A shot list for a short screen-recorded video (phone or desktop) showing the family tools on a real family history book. It doubles as an end-to-end test: every step below should work, in this order, on a fresh browser.

**Privacy before recording.** The tree is stored only on the recording device. Before publishing the video:
- Living relatives show as "living · private"; don't open their pages on camera, and blur any names on screen that the family hasn't agreed to show.
- Never show minors.
- Use a tree of people who have died, or ask the family first.
- The book PDF goes only to the AI chat you choose. Mention that in the voice-over.

## 1. The book (10 s)
Show the PDF: pages of family trees, typed notes and old photos. Suggested line: *"My grandad spent years researching our family by hand. This is his book."*

## 2. Make a family river (15 s)
1. Tap **＋ Mine**, pick **Family tree**, name it, then **＋ Add river**.
2. The river's page opens with the family tool cards.

## 3. Book → tree (40 s)
1. Tap **📖 From a family book**, then **Copy instructions**.
2. Tap **Open Claude ↗**, attach the PDF and paste. Speed this part up: show the chat working through the book, then the `family-tree.ged` file it gives back.
3. Back on the site, choose the file in step 3. The note confirms the import ("Imported 214 people, 630 events, 180 stories and 1 source…").
4. Close the drawer and show the river: every person is a lifeline, partners join, children branch off at birth, and the surnames are coloured. Pinch out across the generations.

## 4. Move around the tree (30 s)
1. Tap a bubble, then a person's ◆, to open **their page**.
2. **Life** tab: parents, children and siblings. Tap through two or three generations to show you can walk the tree.
3. Show the stories from the book on their events ("told by" the book's author) and the **Shared with others** list (the same ship, battalion or town).

## 5. Links to history (30 s)
1. **In history** tab: show a suggestion such as *Enlisted → part of World War I* or *Killed in action at Pozières → Battle of Pozières*. Tap **Link**.
2. Tap the public event and the camera flies to it on the world river, with the family event linked to it.
3. Scroll **The world in their lifetime**: the big events, with their age at each one.
4. On the family river's page, open **🔗 Links to history** for the suggestions across the whole tree.

## 6. Check and research (45 s)
1. **✅ Check the tree**: show a real catch, e.g. two records of one person, or a child dated before a parent. Tap the name to open and fix them.
2. On a person, open **To do** (what's missing, and which kind of record would answer it), then **Find records**. Tap **Trove**: the newspaper search opens already searched for them.
3. **Research** tab: **Copy instructions**, paste into Claude, then paste the reply back. Go through the findings:
   - accept a record that backs up a date (it's added as a source);
   - accept a different date (it's added beside yours as a proposal with its evidence, never replacing it);
   - skip one.

   Suggested line: *"Nothing goes in until I accept it, and it never overwrites what grandad found."*

## 7. Richer tree (30 s)
1. **📊 Insights**: generations, surnames, places, **on this day** and each person's journey (for example Kent → Sydney → Parramatta → Goulburn).
2. **🎙 Questions to ask**: type an answer from a relative, and it's saved as their story.
3. On a family event that matters beyond the family (a shipwreck, a school opening, a local disaster), tap **🌍** to show the pre-filled *Suggest a world event*, with living names taken out.

## 8. Close (10 s)
Show the full river with the family lane beside world history. Suggested line: *"Everything stays on this device. Back it up with one tap."* Tap **Back up**.

## Before recording, check
- `npm run check` passes, and the deployed site has the release with the family tools.
- Use a fresh browser profile, so nothing is left over from earlier tests.
- The search list is loaded (open the search panel once), so links and lifetime events appear straight away.
- On a phone: the person page's tabs scroll sideways, and the tool cards sit two to a row.
