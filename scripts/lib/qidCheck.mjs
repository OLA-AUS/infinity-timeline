// Does a Wikidata item look like the event that names it? Researched events carry the Q-id of
// the Wikidata item they cover (provenance.qid); the tile builder then hides that item's own
// event, so a wrong Q-id would hide an unrelated event. This compares the event's title with
// the item's English label and aliases: at least one shared word (ignoring short and common
// words) counts as a match. Pure, tested in qidCheck.test.mjs; scripts/check-qids.mjs fetches.

const COMMON = new Set(['the', 'and', 'for', 'from', 'with', 'into', 'its', 'first', 'launch', 'launches', 'launched', 'opens', 'released', 'adopts', 'goes', 'sale', 'reports', 'new']);

/** The words worth comparing: lower case, letters and digits, 3+ characters, not common. */
export function keyWords(text) {
  return new Set(
    String(text)
      .toLowerCase()
      .normalize('NFKD')
      .replace(/[̀-ͯ]/g, '')
      .split(/[^a-z0-9]+/)
      .filter((w) => w.length >= 3 && !COMMON.has(w)),
  );
}

/** True if the event title shares a word with the item's label or any alias. */
export function qidMatches(title, label, aliases = []) {
  const want = keyWords(title);
  return [label, ...aliases].some((name) => [...keyWords(name)].some((w) => want.has(w)));
}
