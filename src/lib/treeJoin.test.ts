// Joining a second tree onto one that's already here. Made-up families only.
import { describe, expect, it } from 'vitest';
import type { StagedItems } from './importBundle';
import { createSpace, type PersonalEvent, type PersonalPerson, type PersonalSpace } from './personal';
import { fd } from './familyTestTree';
import { joinItems, planJoin } from './treeJoin';

const NOW = '2026-12-18T00:00:00.000Z';

// Dad's side, already in the tree: Ken Marsh marries Lena Pike; their children Sam and Tia (living).
// Also a farmer Tom Hale (1880–1950) from a different branch.
function dadSide(): PersonalSpace {
  const s = createSpace('Family', 'family', NOW, [], 'space_join');
  const people: PersonalPerson[] = [
    { id: 'ken', name: 'Ken Marsh', sex: 'M', born: fd(1950), living: true, partnerIds: ['lena'], parentIds: ['gus'], gedcomId: '@I10@' },
    { id: 'lena', name: 'Lena Pike', sex: 'F', born: fd(1952), living: true, partnerIds: ['ken'], gedcomId: '@I11@' },
    { id: 'sam', name: 'Sam Marsh', sex: 'M', living: true, parentIds: ['ken', 'lena'], gedcomId: '@I12@' },
    { id: 'tia', name: 'Tia Marsh', sex: 'F', living: true, parentIds: ['ken', 'lena'], gedcomId: '@I13@' },
    { id: 'gus', name: 'Gus Marsh', sex: 'M', born: fd(1920), died: fd(1990) },
    { id: 'tom', name: 'Tom Hale', sex: 'M', born: fd(1880), died: fd(1950), note: 'Farmer.' },
  ];
  const events: PersonalEvent[] = [
    { id: 'ev_kb', title: 'Birth of Ken Marsh', date: fd(1950), summary: '', peopleIds: ['ken'], sourceIds: [], kind: 'birth' },
    { id: 'ev_lb', title: 'Birth of Lena Pike', date: fd(1952), summary: '', peopleIds: ['lena'], sourceIds: [], kind: 'birth' },
  ];
  return { ...s, people, events };
}

// Mum's side, from a research file: Lena's parents Otto and Rose Pike (Rose's second husband is
// living), plus the same Ken, Sam and Tia, and an unrelated Tom J Hale (1895–1919).
function mumSide(): StagedItems {
  const people: PersonalPerson[] = [
    { id: 'n_otto', name: 'Otto Pike', sex: 'M', born: fd(1925), died: fd(2001), partnerIds: ['n_rose'] },
    { id: 'n_rose', name: 'Rose Hale', sex: 'F', born: fd(1928), died: fd(1990), partnerIds: ['n_otto'] },
    { id: 'n_lena', name: 'Lena Mae Pike', sex: 'F', born: fd(1953), living: true, parentIds: ['n_otto', 'n_rose'], partnerIds: ['n_ken'], gedcomId: '@I11@', note: 'Grew up by the river.' },
    { id: 'n_ken', name: 'Ken Marsh', sex: 'M', living: true, partnerIds: ['n_lena'], gedcomId: '@I10@' },
    { id: 'n_sam', name: 'Sam Marsh', sex: 'M', living: true, parentIds: ['n_ken', 'n_lena'], gedcomId: '@I12@' },
    { id: 'n_tia', name: 'Tia Marsh', sex: 'F', living: true, parentIds: ['n_ken', 'n_lena'], gedcomId: '@I13@' },
    { id: 'n_thale', name: 'Tom J Hale', sex: 'M', born: fd(1895), died: fd(1919) },
    { id: 'n_otto2', name: 'Otto Pike', sex: 'M', born: fd(1960), living: true, parentIds: ['n_otto', 'n_rose'] },
  ];
  const events: PersonalEvent[] = [
    { id: 'n_ev_lb', title: 'Birth of Lena Mae Pike', date: fd(1953), summary: '', place: 'Riverton', peopleIds: ['n_lena'], sourceIds: ['n_src'], kind: 'birth' },
    { id: 'n_ev_marr', title: 'Marriage of Otto Pike and Rose Hale', date: fd(1950), summary: '', peopleIds: ['n_otto', 'n_rose'], sourceIds: ['n_src'], kind: 'marriage' },
    { id: 'n_ev_wed', title: 'Marriage of Ken Marsh and Lena Mae Pike', date: fd(1975), summary: '', peopleIds: ['n_ken', 'n_lena'], sourceIds: ['n_src'], kind: 'marriage' },
  ];
  return {
    people,
    events,
    sources: [{ id: 'n_src', title: 'Pike family research', type: 'reference_work' }],
    stories: [],
    issues: [],
    skipped: [],
    families: 3,
    media: [{ file: 'lena.jpg', personIds: ['n_lena'] }],
  };
}

const pairsOf = (plan: ReturnType<typeof planJoin>) => new Map(plan.joined.map((j) => [j.incomingId, j.existingId]));

describe('planJoin: who is already in the tree', () => {
  it('joins the people where the trees meet, through each other, with reasons', () => {
    const plan = planJoin(dadSide().people, mumSide().people);
    expect(pairsOf(plan)).toEqual(
      new Map([
        ['n_lena', 'lena'],
        ['n_ken', 'ken'],
        ['n_sam', 'sam'],
        ['n_tia', 'tia'],
      ]),
    );
    const lena = plan.joined.find((j) => j.incomingId === 'n_lena')!;
    expect(lena.reasons.join(' · ')).toMatch(/Names fit/);
    expect(lena.reasons.join(' · ')).toMatch(/Same partner \(Ken Marsh\)/);
    expect(plan.joined.find((j) => j.incomingId === 'n_sam')!.reasons.join(' · ')).toMatch(/Same parent/);
  });

  it('never matches on a name alone (Tom J Hale is not the farmer)', () => {
    const plan = planJoin(dadSide().people, mumSide().people);
    expect(plan.joined.some((j) => j.incomingId === 'n_thale')).toBe(false);
    expect(plan.possible.some((j) => j.incomingId === 'n_thale')).toBe(false);
    expect(plan.added).toContain('n_thale');
  });

  it('keeps people with the same name apart when their dates or family differ', () => {
    const plan = planJoin(dadSide().people, mumSide().people);
    expect(plan.added).toEqual(expect.arrayContaining(['n_otto', 'n_rose', 'n_otto2']));
  });

  it('lists what the two files say differently', () => {
    const plan = planJoin(dadSide().people, mumSide().people);
    expect(plan.differences).toEqual(expect.arrayContaining([expect.objectContaining({ existingId: 'lena', what: 'name', incoming: 'Lena Mae Pike' })]));
  });

  it('a living person never joins someone with a death on record', () => {
    const existing: PersonalPerson[] = [{ id: 'a', name: 'Joy Hill', sex: 'F', born: fd(1940), died: fd(2010) }];
    const incoming: PersonalPerson[] = [{ id: 'b', name: 'Joy Hill', sex: 'F', born: fd(1940), living: true }];
    expect(planJoin(existing, incoming).joined).toEqual([]);
  });

  it('a reference number match is enough on its own', () => {
    const existing: PersonalPerson[] = [{ id: 'a', name: 'Joy Hill', refn: 'HILL-7' }];
    const incoming: PersonalPerson[] = [{ id: 'b', name: 'Joy Hill-Barker', refn: 'HILL-7' }];
    expect(pairsOf(planJoin(existing, incoming))).toEqual(new Map([['b', 'a']]));
  });

  it('asks rather than joins when two people in the tree fit equally', () => {
    const existing: PersonalPerson[] = [
      { id: 'a', name: 'Ned Cole', sex: 'M', born: fd(1900) },
      { id: 'b', name: 'Ned Cole', sex: 'M', born: fd(1900) },
    ];
    const incoming: PersonalPerson[] = [{ id: 'n', name: 'Ned Cole', sex: 'M', born: fd(1900) }];
    const plan = planJoin(existing, incoming);
    expect(plan.joined).toEqual([]);
    expect(plan.possible.map((p) => p.incomingId)).toEqual(['n']);
  });
});

describe('joinItems: applying the join', () => {
  const run = () => {
    const space = dadSide();
    const items = mumSide();
    const plan = planJoin(space.people, items.people);
    return { before: space, ...joinItems(space, items, pairsOf(plan), 'pike.ged', NOW) };
  };

  it('attaches the new parents to the Lena already here, and adds only the new people', () => {
    const { space, items, counts } = run();
    expect(items.people.map((p) => p.id).sort()).toEqual(['n_otto', 'n_otto2', 'n_rose', 'n_thale']);
    const lena = space.people.find((p) => p.id === 'lena')!;
    expect(lena.parentIds).toEqual(['n_otto', 'n_rose']);
    expect(lena.partnerIds).toEqual(['ken']);
    expect(lena.note).toMatch(/Also known as: Lena Mae Pike/);
    expect(lena.note).toMatch(/From pike.ged:\nGrew up by the river\./);
    expect(counts.joined).toBe(4);
    // Nobody new points at a copy that was never added.
    const ids = new Set([...space.people.map((p) => p.id), ...items.people.map((p) => p.id)]);
    for (const p of items.people) for (const r of [...(p.parentIds ?? []), ...(p.partnerIds ?? [])]) expect(ids.has(r)).toBe(true);
  });

  it('a different birth date becomes a proposal beside the one here, never an overwrite', () => {
    const { space, counts } = run();
    expect(space.people.find((p) => p.id === 'lena')!.born!.best).toBe(fd(1952).best);
    expect(space.events.find((e) => e.id === 'ev_lb')!.date.best).toBe(fd(1952).best);
    const prop = space.proposals.find((p) => p.eventId === 'ev_lb')!;
    expect(prop.claimantName).toBe('pike.ged');
    expect(prop.date.best).toBe(fd(1953).best);
    expect(prop.note).toBe('Riverton');
    expect(counts.proposals).toBe(1);
  });

  it('re-points events, stories and photos at the people here', () => {
    const { items } = run();
    expect(items.events.find((e) => e.id === 'n_ev_wed')!.peopleIds).toEqual(['ken', 'lena']);
    expect(items.events.some((e) => e.id === 'n_ev_lb')).toBe(false);
    expect(items.media[0].personIds).toEqual(['lena']);
  });

  it('stays living when either file says living', () => {
    const space = dadSide();
    space.people = space.people.map((p) => (p.id === 'tia' ? { ...p, living: false } : p));
    const items = mumSide();
    const { space: out } = joinItems(space, items, pairsOf(planJoin(space.people, items.people)), 'pike.ged', NOW);
    expect(out.people.find((p) => p.id === 'tia')!.living).toBe(true);
  });

  it('joining the same file again adds nobody twice', () => {
    const first = run();
    // Stage what was left (as the import would), then join the same file again.
    const staged: PersonalSpace = { ...first.space, people: [...first.space.people, ...first.items.people], events: [...first.space.events, ...first.items.events] };
    const again = mumSide();
    const plan = planJoin(staged.people, again.people);
    const second = joinItems(staged, again, pairsOf(plan), 'pike.ged', NOW);
    expect(plan.joined.length).toBe(again.people.length);
    expect(second.items.people).toEqual([]);
    expect(second.items.events).toEqual([]);
    expect(second.space.proposals.length).toBe(first.space.proposals.length);
  });
});

describe('people with no name', () => {
  const husband: PersonalPerson = { id: 'h', name: 'Bert Cole', sex: 'M', born: fd(1930), partnerIds: ['w'] };
  const wife: PersonalPerson = { id: 'w', name: 'Unknown', sex: 'F', living: true, partnerIds: ['h'] };
  const kid: PersonalPerson = { id: 'k', name: 'Ivy Cole', sex: 'F', born: fd(1960), parentIds: ['h', 'w'] };
  const inc = (p: PersonalPerson) => ({ ...p, id: `n_${p.id}`, partnerIds: p.partnerIds?.map((x) => `n_${x}`), parentIds: p.parentIds?.map((x) => `n_${x}`) });

  it('are joined through two relatives already joined', () => {
    const plan = planJoin([husband, wife, kid], [husband, wife, kid].map(inc));
    expect(pairsOf(plan).get('n_w')).toBe('w');
  });

  it('are not joined through one relative alone', () => {
    const other: PersonalPerson = { id: 'w2', name: 'Unknown', sex: 'F', living: true, partnerIds: ['h'] };
    const plan = planJoin([{ ...husband, partnerIds: ['w', 'w2'] }, wife, other], [husband, wife].map(inc));
    expect(plan.joined.some((j) => j.incomingId === 'n_w')).toBe(false);
    expect(plan.added).toContain('n_w');
  });

  it('are joined by the same reference number', () => {
    const plan = planJoin([{ ...wife, refn: 'COLE-3', partnerIds: [] }], [{ ...inc(wife), refn: 'COLE-3', partnerIds: [] }]);
    expect(pairsOf(plan).get('n_w')).toBe('w');
  });
});

describe('one name only, and brothers and sisters', () => {
  it('joins a one-name wife through her husband and child, and only asks without them', () => {
    const tree: PersonalPerson[] = [
      { id: 'j', name: 'Jack Keel', sex: 'M', born: fd(1877), partnerIds: ['m'] },
      { id: 'm', name: 'Margaret', sex: 'F', partnerIds: ['j'] },
      { id: 'k', name: 'Pat Keel', sex: 'F', parentIds: ['j', 'm'] },
      { id: 'm2', name: 'Margaret', sex: 'F' },
    ];
    const file = tree.slice(0, 3).map((p) => ({ ...p, id: `n_${p.id}`, partnerIds: p.partnerIds?.map((x) => `n_${x}`), parentIds: p.parentIds?.map((x) => `n_${x}`) }));
    expect(pairsOf(planJoin(tree, file)).get('n_m')).toBe('m');
    const alone = planJoin([tree[3]], [{ id: 'x', name: 'Margaret', sex: 'F' }]);
    expect(alone.joined).toEqual([]);
  });

  it('counts a brother or sister already joined', () => {
    const tree: PersonalPerson[] = [
      { id: 'a', name: 'Eliza Reed', sex: 'F', born: fd(1870), died: fd(1920), siblingIds: ['b'] },
      { id: 'b', name: 'Bridget Reed', sex: 'F', siblingIds: ['a'] },
    ];
    const file = tree.map((p) => ({ ...p, id: `n_${p.id}`, siblingIds: p.siblingIds?.map((x) => `n_${x}`) }));
    const plan = planJoin(tree, file);
    expect(pairsOf(plan).get('n_b')).toBe('b');
    expect(plan.joined.find((j) => j.incomingId === 'n_b')!.reasons.join(' · ')).toMatch(/Same brother or sister \(Eliza Reed\)/);
  });
});

describe('joining an updated file', () => {
  const tree = (): PersonalSpace => ({
    ...createSpace('Family', 'family', NOW, [], 'space_upd'),
    people: [{ id: 'g', name: 'Gus Hale', sex: 'M', born: fd(1771), note: 'A farmer.' }],
    events: [{ id: 'e_addr', title: 'Civic: Gus Hale', date: fd(1810), summary: '', peopleIds: ['g'], sourceIds: ['s1'], kind: 'other' }],
    sources: [{ id: 's1', title: 'Compiled tree', type: 'reference_work' }],
    stories: [{ id: 'st1', eventId: 'e_addr', text: 'Signed the address.', toldBy: 'x', recordedAt: NOW }],
  });
  const updated = (): StagedItems => ({
    people: [{ id: 'n_g', name: 'Gus Hale', sex: 'M', born: fd(1771), note: 'A farmer.\nSigned as "Gus Hayle".' }],
    events: [{ id: 'n_e', title: 'Civic: Gus Hale', date: fd(1810.917, 1810.92, 'day'), summary: '', place: 'Windsor', peopleIds: ['n_g'], sourceIds: ['n_s1', 'n_s2'], kind: 'other' }],
    sources: [{ id: 'n_s1', title: 'Compiled tree', type: 'reference_work' }, { id: 'n_s2', title: 'Gazette list', type: 'primary_document' }],
    stories: [{ id: 'n_st', eventId: 'n_e', text: 'Signed the address.\nOne of 94 names.', toldBy: 'x', recordedAt: NOW }],
    issues: [], skipped: [], families: 0, media: [],
  });

  it('adds only what is new: sources, note lines and story lines', () => {
    const items = updated();
    const r = joinItems(tree(), items, pairsOf(planJoin(tree().people, items.people)), 'v2.ged', NOW);
    expect(r.items.sources.map((x) => x.title)).toEqual(['Gazette list']);
    expect(r.space.events[0].sourceIds).toEqual(['s1', 'n_s2']);
    expect(r.space.people[0].note).toBe('A farmer.\nFrom v2.ged:\nSigned as "Gus Hayle".');
    expect(r.items.stories.map((x) => x.text)).toEqual(['One of 94 names.']);
  });

  it('suggests a more exact date beside the one here, once', () => {
    const items = updated();
    const r = joinItems(tree(), items, pairsOf(planJoin(tree().people, items.people)), 'v2.ged', NOW);
    expect(r.space.events[0].date.best).toBe(fd(1810).best);
    expect(r.space.proposals).toHaveLength(1);
    expect(r.space.proposals[0].note).toMatch(/A more exact date: Windsor/);
    // As the import would: the new sources and stories are staged into the tree.
    const staged: PersonalSpace = { ...r.space, sources: [...r.space.sources, ...r.items.sources], stories: [...r.space.stories, ...r.items.stories] };
    const again = joinItems(staged, updated(), pairsOf(planJoin(staged.people, updated().people)), 'v2.ged', NOW);
    expect(again.items.sources).toEqual([]);
    expect(again.space.proposals).toHaveLength(1);
    expect(again.space.people[0].note).toBe(r.space.people[0].note);
    expect(again.items.stories).toEqual([]);
  });
});
