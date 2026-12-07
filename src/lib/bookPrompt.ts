// The instructions for reading a family document (a book, certificate, headstone photo, letter or
// notes) in an AI chat (e.g. Claude) and bringing the result back. Two versions:
//   FAMILY_DOC_PROMPT   prompts/family-document/v1.md + schema.v1.json: the chat replies with JSON
//                       bundles (one per part of a long book), read by importBundle.ts. Preferred:
//                       it keeps page refs, stated vs inferred, both versions of a conflict, and
//                       issues to check (spec docs/specs/pdf-family-import.md, Phase 1).
//   BOOK_PROMPT         the older GEDCOM version, kept for chats that can't produce long JSON. In
//                       step with the project doc claude/family-history-extraction-prompt.md.
// The app never sends the document anywhere itself.
import promptV1 from '../../prompts/family-document/v1.md?raw';
import schemaV1 from '../../prompts/family-document/schema.v1.json?raw';
import photosV1 from '../../prompts/family-document/photos.v1.md?raw';

/** The prompt file without its maintainers' header (everything up to the first line "---"). */
export function promptBody(file: string): string {
  const i = file.search(/^---\s*$/m);
  return (i >= 0 ? file.slice(i).replace(/^---\s*\n/, '') : file).trim();
}

export const FAMILY_DOC_PROMPT_VERSION = 1;
export const FAMILY_DOC_PROMPT = `${promptBody(promptV1)}\n\n\`\`\`json\n${schemaV1.trim()}\n\`\`\`\n`;

/** The add-on for "With photos": crop every picture, name it after the people, send one zip. */
export const PHOTOS_ADDON = promptBody(photosV1);

/** The prompt to copy: JSON (preferred) or GEDCOM, with or without the photo add-on. */
export function familyPrompt(format: 'json' | 'ged', withPhotos: boolean): string {
  const base = format === 'json' ? FAMILY_DOC_PROMPT : BOOK_PROMPT;
  return withPhotos ? `${base.trimEnd()}\n\n${PHOTOS_ADDON}\n` : base;
}

export const BOOK_PROMPT = `I've attached my grandad's family history, a PDF with narrative chapters and many family trees. Please extract **everything** in it into organised, sourced records, and build a family-tree file I can import into my EverRiver "My rivers" family tree. Treat this as careful archival work: accuracy matters more than speed.

## Ground rules
1. **Only what the PDF says.** Never invent or "fill in" a name, date, place or relationship. If something is implied but not stated (e.g. a child shown in a tree but never named in the text), record it as *inferred*, say what you inferred it from, and keep it apart from stated facts.
2. **Cite every fact** with its page number (and the tree or chapter title), e.g. \`[p. 14, "The Smith Line" tree]\`. If the text and a tree disagree, record **both** versions with their pages; don't pick one silently.
3. **Read the family trees as images.** Look at each tree page visually, not just its text layer, because lines and boxes carry the relationships. Note who is joined to whom by marriage lines and descent lines. If a tree is hard to read, say which part, rather than guessing.
4. **Keep my grandad's words.** Short quotes are fine where the wording matters (a family story, a nickname, an inscription). Otherwise summarise.
5. **Living people (test version):** record every birth date and fact the PDF gives, for everyone, including people who may still be alive. Mark anyone who could be living (no death recorded and born less than 100 years ago, or no dates at all) as **living: yes**; EverRiver keeps living people private on my device. For anyone who may still be under 18, record only their name, birth date and place in the tree.
6. **Sensitive history** (convictions, transportation, illegitimacy, asylums, early deaths): record it plainly and neutrally as the PDF tells it, with the page. For any death, record only what the PDF gives as the date, place and recorded cause. Leave out graphic detail.
7. **Work in passes and save as you go.** The PDF is long. Do it in page ranges (about 20–30 pages at a time). After each pass, update the files below and tell me which pages are done. Before stopping for any reason, update \`family/00-progress.md\` so a fresh chat can carry on.

## What to save (as files or sections in this chat, under \`family/\`)
- \`family/00-progress.md\`: pages done, pages left, open questions for me, and the next step.
- \`family/01-people.md\`: one entry per person, alphabetical by surname. Fields:
  - full name, other spellings and nicknames, a stable id (\`I1\`, \`I2\`, …), sex if stated;
  - birth, baptism, marriage(s), death and burial (date, place, page);
  - parents, partners and children (by id);
  - occupation(s), residences, arrival in Australia (ship, date, port);
  - convict details if any (trial place and date, crime and sentence as stated, ship, ticket of leave, pardon);
  - a few lines of their story;
  - \`living: yes/no\`; facts marked *stated* or *inferred*; page refs.
- \`family/02-branches.md\`: the main line and every branch that splits off it. For each branch: the founding couple, where it splits from the main line, the surnames it carries, where it settled, and the people in it (by id). Include a simple text tree for each branch.
- \`family/03-timeline.md\`: every dated event in date order, one line each, with people (by id), place and page.
- \`family/04-places.md\`: every place mentioned (UK/Irish origins, ports, Australian towns and properties), with who lived or was born there and when.
- \`family/05-sources.md\`: every record my grandad cites or quotes (certificates, convict indents, shipping lists, parish registers, newspapers, letters, photos), with page refs and which facts each backs up. Also list sources he mentions that could be looked up today (e.g. NSW BDM, State Archives, Trove). Don't look anything up unless I ask.
- \`family/06-stories.md\`: the family stories and anecdotes, each with a title, the people involved (by id), the page and a short summary.
- \`family/07-conflicts-and-gaps.md\`: disagreements between pages, unreadable tree sections, people with no dates, and inferred links, so I can check them.
- \`family/08-photos-and-documents.md\`: a list of photos, certificates and documents shown in the PDF (page, caption, who's in it), so I can add them to the river's Photos & files later.

## The family-tree file (GEDCOM)
When all pages are done, make **one GEDCOM 5.5.1 file** (\`family-tree.ged\`) from the people doc, and give it to me as a downloadable file. EverRiver turns everything below into the person's events, stories and profile, so put in as much as the PDF gives:
- **People:** \`INDI\` with \`NAME\` (\`Given /Surname/\`), plus a second \`NAME\` for other spellings, \`2 NICK\` for nicknames, and \`SEX\`.
- **Life events,** each with \`DATE\`, \`PLAC\`, and \`AGE\` / \`CAUS\` where given: \`BIRT\`, \`CHR\`, \`BAPM\`, \`CONF\`, \`ADOP\`, \`EDUC\`, \`GRAD\`, \`CENS\`, \`IMMI\` (arrival, e.g. a convict or emigrant ship), \`EMIG\`, \`NATU\`, \`RETI\`, \`WILL\`, \`DEAT\`, \`BURI\`, \`CREM\`, \`PROB\`.
- **Jobs and homes:** \`OCCU\` (value = the job) and \`RESI\` (with \`PLAC\`). Give a \`DATE\` when the PDF dates them, so they go on the river.
- **Anything else** (trial, conviction, sentence, ticket of leave, pardon, land grant, military service, a move, an accident): use \`1 EVEN <what happened>\` with \`2 TYPE <short label>\`, e.g. \`2 TYPE Convicted\`, \`2 TYPE Ticket of leave\`, \`2 TYPE Land grant\`, plus \`DATE\` and \`PLAC\`.
- **Stories:** put a story about a particular event as a \`NOTE\` under that event, so it becomes a story bubble on it. Put a person's general story in a person-level \`1 NOTE\`, which shows on their birth event. Put a couple's story in the \`FAM\`'s \`NOTE\`.
- **Families:** \`FAM\` with \`HUSB\`, \`WIFE\`, \`CHIL\`, and \`ENGA\`, \`MARB\`, \`MARR\`, \`DIV\` or \`ANUL\` (with \`DATE\`, \`PLAC\`).
- **Photos and documents shown in the PDF:** \`1 OBJE\` with \`2 TITL <caption> (PDF p. N)\`, so they're listed on the person.
- **Sources:** a source record \`@S0@\` with \`1 TITL\` (the PDF's title), \`1 AUTH\` (my grandad's name) and \`1 PUBL\` (year). Cite it under every event and person, with the page: \`2 SOUR @S0@\` / \`3 PAGE p. 14\`. Add extra \`SOUR\` records for certificates, registers or newspapers Grandad quotes.
- **Dates** in GEDCOM style: \`12 MAR 1838\`, \`MAR 1838\`, \`1838\`, \`ABT 1838\`, \`BEF 1840\`, \`AFT 1850\`, \`BET 1835 AND 1840\`. Never make up a day or month. Undated facts are fine; they go into the person's profile instead of on the river.
- Include inferred people and links only if the people doc marks them *inferred*, and say so in their \`NOTE\`.

Check the file before giving it to me: every \`FAM\` points to people that exist, nobody is their own ancestor, every \`INDI\` has a \`NAME\`, and the counts (people, families, sources) match the people doc. Tell me the counts and anything you left out.

## When you finish
Give me a short summary:
- how many people, families and branches there are;
- the earliest ancestor and the earliest arrival in Australia;
- the open questions in \`07-conflicts-and-gaps.md\` that only the family can answer.

Start with pages 1–25. First list the chapters and every family tree in the PDF (with page numbers) in \`family/00-progress.md\`, so we can plan the passes.
`;

/** Where to paste it. */
export const AI_CHAT_URL = 'https://claude.ai/new';
