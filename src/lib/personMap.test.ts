import { describe, expect, it } from 'vitest';
import { fd, testTree } from './familyTestTree';
import { addAskedQuestion, addOrSuggestDate, askSections, bubblePositions, personBubbles, setSelf } from './personMap';

const NOW = '2026-12-09T00:00:00.000Z';

describe('a person’s mind map', () => {
  it('has a bubble for each part, with missing things flagged', () => {
    const s = testTree();
    const kid = personBubbles(s, 'kid', 2026);
    expect(kid.map((b) => b.id)).toEqual(expect.arrayContaining(['born', 'died', 'family', 'life', 'photos', 'questions', 'history', 'records', 'me']));
    expect(kid.find((b) => b.id === 'died')?.missing).toBe(true); // Kid has no death date
    // A living person has no "Died" bubble.
    expect(personBubbles(s, 'ann', 2026).some((b) => b.id === 'died')).toBe(false);
    expect(bubblePositions(4)[0]).toEqual({ x: 0.5, y: 0.5 - 0.38 }); // the first is at the top
  });

  it('marks and unmarks "this is me"', () => {
    let s = setSelf(testTree(), 'ann', NOW);
    expect(s.selfId).toBe('ann');
    expect(personBubbles(s, 'ann', 2026).find((b) => b.id === 'me')?.label).toBe('This is you');
    s = setSelf(s, null, NOW);
    expect(s.selfId).toBeUndefined();
  });

  it('adds a date that is missing, and suggests (never overwrites) one that differs', () => {
    const s = testTree();
    const added = addOrSuggestDate(s, 'kid', 'death', fd(1899), 'Aunt Example', NOW, 'Goulburn');
    expect(added.space.people.find((p) => p.id === 'kid')?.died?.earliest).toBe(1899);
    expect(added.space.events.some((e) => e.kind === 'death' && e.peopleIds[0] === 'kid' && e.place === 'Goulburn')).toBe(true);
    expect(added.space.sources.some((x) => x.title === 'Family knowledge: Aunt Example')).toBe(true);
    // William has a birth event (1800): a different date is a suggestion beside it.
    const sug = addOrSuggestDate(s, 'william', 'birth', fd(1795), 'Me', NOW);
    expect(sug.space.events.find((e) => e.id === 'e_wb')?.date.earliest).toBe(1800);
    expect(sug.space.proposals[sug.space.proposals.length - 1]?.claimantName).toBe('Me');
    // The same year agrees and changes nothing.
    expect(addOrSuggestDate(s, 'william', 'birth', fd(1800), 'Me', NOW).space).toBe(s);
  });

  it('splits questions into close family, asked by family, and the rest of the tree', () => {
    const s = addAskedQuestion(testTree(), 'john', 'Did John ever go back to England?', 'Cousin Sam', NOW);
    const q = askSections(s, 'john', 2026);
    expect(q.asked).toEqual([expect.objectContaining({ text: 'Did John ever go back to England?', by: 'Cousin Sam' })]);
    // Kid (John's grandchild via Tom) isn't close family, so Kid's missing death is a tree gap.
    expect(q.tree.some((x) => x.aboutId === 'kid')).toBe(true);
    expect(q.personal.some((x) => x.aboutId === 'kid')).toBe(false);
    // Questions about John himself come first in his own box.
    expect(q.personal.some((x) => x.aboutId === 'john')).toBe(true);
  });
});
