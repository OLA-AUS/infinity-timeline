// Joining a second family tree onto one that's already here ("Join onto this tree").
//
// Families are researched in pieces: Dad's side from Grandad's book, Mum's side from a research
// chat, a cousin's export from Ancestry. Each file repeats the people where the pieces meet
// (Mum, Dad and the children), so importing the second file as it is would put a second copy of
// them in the tree, with Mum's newly found parents hanging off the copy instead of off Mum.
//
//   planJoin   finds who in the new file is already in the tree, and says why for each one
//              (Explain: no hidden weights). Sure matches are joined; likely ones are asked
//              about; everyone else is new.
//   joinItems  applies the plan before the import is staged: joined people keep their place in
//              the tree and gain what the new file knows (parents, partners, children, sources,
//              facts). A date that differs becomes a proposal beside the current one, never an
//              overwrite, and anyone either file says is living stays living.
//
// How people are matched (all of it is shown to the user):
//   names    the same name (+40), or the same first name and surname with middle names that
//            fit ("Ada R J" and "Ada Rose": +30), or the same single name
//            ("Margaret", +30, never joined on its own); other names a person goes by count too. No name agreement means no match, whatever else agrees.
//   numbers  the same reference number (REFN, +100); the same ID in both files (+10, only as
//            support: files often reuse @I1@).
//   dates    births or deaths that agree (+25 if close, +10 if they overlap); far apart rules
//            the pair out. Living in one file but with a death date in the other rules it out.
//   family   each parent, partner, child, brother or sister who is already matched (+30), or who is a likely
//            match on their own (+15, up to 45): a family that agrees together is joined
//            together, so the people where two trees meet (often living, with no dates) are
//            found through each other.
//   no name  someone with no name in either file ("Unknown") is joined only by the same
//            reference number or through two relatives already joined (her husband and a child).
// A pair is joined when it scores 60 or more and nobody else comes within 15 points; it is asked
// about from 45. A name alone (Tom Hale and Tom J Hale, with nothing else in common)
// is never even suggested.
//
// Pure; tested in treeJoin.test.ts (made-up families only).
import type { FuzzyDate } from '../types';
import { formatDate } from './dates';
import type { StagedItems } from './importBundle';
import type { PhotoPlan } from './photoImport';
import { newId, upsert, type DateProposal, type PersonalEvent, type PersonalPerson, type PersonalSpace } from './personal';

export interface JoinPair {
  incomingId: string;
  existingId: string;
  score: number;
  /** Why, in words: what agreed (and anything that counted against). */
  reasons: string[];
}

export interface JoinDifference {
  incomingId: string;
  existingId: string;
  what: 'born' | 'died' | 'name' | 'living';
  existing: string;
  incoming: string;
}

export interface JoinPlan {
  /** Sure: joined unless the user says otherwise. */
  joined: JoinPair[];
  /** Likely: joined only if the user says so. */
  possible: JoinPair[];
  /** New people (incoming ids) once the joined ones are taken out. */
  added: string[];
  /** For the joined pairs: what the two files say differently. */
  differences: JoinDifference[];
}

export const SURE = 60;
export const ASK = 45;
const MARGIN = 15;

// ---- Names ----------------------------------------------------------------------------------

const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z\s'-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

/** The person's name and any other names the file gave them ("Also known as: …" in the profile). */
export function namesOf(p: PersonalPerson): string[] {
  const aka = (p.note ?? '')
    .split('\n')
    .filter((l) => l.startsWith('Also known as: '))
    .flatMap((l) => l.slice('Also known as: '.length).split(','));
  return [...new Set([p.name, ...aka].map(norm).filter((n) => n && n !== 'unknown'))];
}

const tokens = (n: string) => n.split(' ').filter(Boolean);

/** Middle names fit when each one in the shorter list is the same word or its initial. */
function middlesFit(a: string[], b: string[]): boolean {
  const [short, long] = a.length <= b.length ? [a, b] : [b, a];
  return short.every((m, i) => {
    const o = long[i];
    return m === o || (m.length === 1 && o.startsWith(m)) || (o.length === 1 && m.startsWith(o));
  });
}

/** 40 for the same name, 30 for a fitting one, else 0; with the words for the reason. */
function nameScore(a: PersonalPerson, b: PersonalPerson): { score: number; why: string } {
  let best = { score: 0, why: '' };
  for (const x of namesOf(a)) {
    for (const y of namesOf(b)) {
      if (x === y && tokens(x).length > 1) return { score: 40, why: 'Same name' };
      const tx = tokens(x);
      const ty = tokens(y);
      if (tx.length < 2 || ty.length < 2) {
        // One name only ("Margaret", "Gunning"): the same one counts, but can't join on its own (see score).
        if (x === y && best.score < 30) best = { score: 30, why: `Same name (${a.name}), but only one name` };
        continue;
      }
      const sameEnds = tx[0] === ty[0] && tx[tx.length - 1] === ty[ty.length - 1];
      if (sameEnds && middlesFit(tx.slice(1, -1), ty.slice(1, -1)) && best.score < 30) best = { score: 30, why: `Names fit (${a.name} / ${b.name})` };
    }
  }
  return best;
}

// ---- Dates ----------------------------------------------------------------------------------

/** +25 close, +10 overlapping, −20 a few years apart, null when too far apart to be one person. */
function dateScore(a: FuzzyDate | undefined, b: FuzzyDate | undefined): number | null {
  if (!a || !b) return 0;
  if (Math.abs(a.best - b.best) <= 1.5) return 25;
  if (a.earliest - 5 <= b.latest && b.earliest - 5 <= a.latest) return 10;
  if (Math.abs(a.best - b.best) <= 10) return -20;
  return null;
}

const year = (d?: FuzzyDate) => (d ? formatDate(d) : '');

// Dates agree when their ranges share more than an edge (a year runs from one New Year to the next).
const overlaps = (a: FuzzyDate, b: FuzzyDate) => a.earliest < b.latest && b.earliest < a.latest;

// ---- Relatives ------------------------------------------------------------------------------

type Role = 'parent' | 'partner' | 'child' | 'sibling';
type Kin = Record<Role, Map<string, string[]>>;
function kinOf(people: PersonalPerson[]): Kin {
  const kin: Kin = { parent: new Map(), partner: new Map(), child: new Map(), sibling: new Map() };
  const push = (m: Map<string, string[]>, k: string, v: string) => {
    const list = m.get(k) ?? [];
    if (k !== v && !list.includes(v)) m.set(k, [...list, v]);
  };
  for (const p of people) {
    for (const par of p.parentIds ?? []) {
      push(kin.parent, p.id, par);
      push(kin.child, par, p.id);
    }
    for (const q of p.partnerIds ?? []) push(kin.partner, p.id, q);
    // Brothers and sisters: listed as such (a family with no parents named), or sharing a parent.
    for (const q of p.siblingIds ?? []) {
      push(kin.sibling, p.id, q);
      push(kin.sibling, q, p.id);
    }
  }
  for (const kids of kin.child.values()) for (const a of kids) for (const b of kids) push(kin.sibling, a, b);
  return kin;
}
const ROLE_WORD: Record<Role, string> = { parent: 'parent', partner: 'partner', child: 'child', sibling: 'brother or sister' };

// ---- Planning -------------------------------------------------------------------------------

interface Candidate {
  i: PersonalPerson;
  e: PersonalPerson;
  base: number;
  reasons: string[];
}

/** Who in `incoming` is already in `existing`, with the reasons for each. */
export function planJoin(existing: PersonalPerson[], incoming: PersonalPerson[]): JoinPlan {
  const ex = existing.filter((p) => !p.archived);
  // Index the tree by surname and by first name, so big trees don't compare everyone with everyone.
  const index = new Map<string, PersonalPerson[]>();
  for (const p of ex) {
    for (const n of namesOf(p)) {
      const t = tokens(n);
      for (const key of [t[0], t[t.length - 1]]) if (key) index.set(key, [...(index.get(key) ?? []), p]);
    }
  }

  const unnamed = ex.filter((p) => !namesOf(p).length);

  // 1. Pairs whose names agree, scored on everything but family.
  const cands: Candidate[] = [];
  for (const i of incoming) {
    const seen = new Set<string>();
    const pool: PersonalPerson[] = namesOf(i).flatMap((n) => {
      const t = tokens(n);
      return [...(index.get(t[0]) ?? []), ...(index.get(t[t.length - 1]) ?? [])];
    });
    // Someone with no name in either file ("Unknown", a second wife) can only be found through family.
    const nameless = !namesOf(i).length;
    if (nameless) pool.push(...unnamed);
    for (const e of pool) {
      if (seen.has(e.id)) continue;
      seen.add(e.id);
      const refn = !!i.refn && i.refn === e.refn;
      const nm = nameless && !namesOf(e).length ? { score: 0, why: 'No name in either file' } : nameScore(i, e);
      if (!nm.score && !refn && !nameless) continue;
      if (nameless && namesOf(e).length) continue;
      const reasons: string[] = [];
      let base = 0;
      if (refn) {
        base += 100;
        reasons.push(`Same reference number (${i.refn})`);
      }
      if (nm.why) {
        base += nm.score;
        reasons.push(nm.why);
      }
      if (i.sex && e.sex && i.sex !== 'X' && e.sex !== 'X') {
        if (i.sex !== e.sex) continue;
        base += 5;
      }
      if (i.gedcomId && i.gedcomId === e.gedcomId) {
        base += 10;
        reasons.push(`Same ID in both files (${i.gedcomId})`);
      }
      const born = dateScore(i.born, e.born);
      const died = dateScore(i.died, e.died);
      if (born === null || died === null) continue; // dates far apart: two different people
      if (born > 0) reasons.push(`Born ${year(e.born)} in both`);
      if (born < 0) reasons.push(`Born ${year(e.born)} here, ${year(i.born)} in the new file`);
      if (died > 0) reasons.push(`Died ${year(e.died)} in both`);
      if (died < 0) reasons.push(`Died ${year(e.died)} here, ${year(i.died)} in the new file`);
      base += born + died;
      if ((i.living && e.died) || (e.living && i.died)) continue; // alive in one, dead in the other
      if (i.living && e.living) reasons.push('Living in both');
      cands.push({ i, e, base, reasons });
    }
  }

  // 2. Family support, then join the best pairs; repeat while new joins add support.
  const ik = kinOf(incoming);
  const ek = kinOf(ex);
  const byI = new Map<string, Candidate[]>();
  for (const c of cands) byI.set(c.i.id, [...(byI.get(c.i.id) ?? []), c]);
  const likely = new Set(cands.filter((c) => c.base >= 20).map((c) => `${c.i.id}|${c.e.id}`));
  const joinedI = new Map<string, string>(); // incoming → existing
  const joinedE = new Map<string, string>(); // existing → incoming
  const nameOf = new Map(ex.map((p) => [p.id, p.name]));

  const score = (c: Candidate) => {
    let total = c.base;
    let provisional = 0;
    let relatives = 0;
    const reasons = [...c.reasons];
    for (const role of ['parent', 'partner', 'child', 'sibling'] as Role[]) {
      const mine = ik[role].get(c.i.id) ?? [];
      const theirs = new Set(ek[role].get(c.e.id) ?? []);
      for (const r of mine) {
        const m = joinedI.get(r);
        if (m && theirs.has(m)) {
          total += 30;
          relatives++;
          reasons.push(`Same ${ROLE_WORD[role]} (${nameOf.get(m)})`);
        } else if (!m) {
          for (const t of theirs) {
            if (likely.has(`${r}|${t}`) && !joinedE.has(t)) {
              provisional += 15;
              break;
            }
          }
        }
      }
    }
    if (provisional) {
      total += Math.min(provisional, 45);
      reasons.push('Their family matches too');
    }
    // No name, or one name only: joined by the same reference number or through two relatives
    // already joined. Otherwise a nameless pair isn't even a question, and a one-name pair is only asked.
    const sameRefn = !!c.i.refn && c.i.refn === c.e.refn;
    if (!sameRefn && relatives < 2) {
      if (!namesOf(c.i).length) total = 0;
      else if (namesOf(c.i).every((n) => tokens(n).length < 2)) total = Math.min(total, ASK);
    }
    return { total, reasons };
  };

  for (let round = 0; round < 12; round++) {
    const scored = cands
      .filter((c) => !joinedI.has(c.i.id) && !joinedE.has(c.e.id))
      .map((c) => ({ c, ...score(c) }))
      .sort((a, b) => b.total - a.total);
    let changed = false;
    for (const s of scored) {
      if (s.total < SURE || joinedI.has(s.c.i.id) || joinedE.has(s.c.e.id)) continue;
      // Nobody else close for either of them, or it's a question, not a join.
      const rival = scored.find((o) => o !== s && o.total > s.total - MARGIN && (o.c.i.id === s.c.i.id || o.c.e.id === s.c.e.id) && !joinedI.has(o.c.i.id) && !joinedE.has(o.c.e.id));
      if (rival) continue;
      joinedI.set(s.c.i.id, s.c.e.id);
      joinedE.set(s.c.e.id, s.c.i.id);
      changed = true;
    }
    if (!changed) break;
  }

  // 3. The plan: joined pairs (re-scored with everything joined), questions, new people.
  const joined: JoinPair[] = [];
  const possible: JoinPair[] = [];
  for (const [iid, eid] of joinedI) {
    const c = byI.get(iid)!.find((x) => x.e.id === eid)!;
    const s = score(c);
    joined.push({ incomingId: iid, existingId: eid, score: s.total, reasons: s.reasons });
  }
  for (const i of incoming) {
    if (joinedI.has(i.id)) continue;
    const best = (byI.get(i.id) ?? [])
      .filter((c) => !joinedE.has(c.e.id))
      .map((c) => ({ c, ...score(c) }))
      .sort((a, b) => b.total - a.total)[0];
    if (best && best.total >= ASK) possible.push({ incomingId: i.id, existingId: best.c.e.id, score: best.total, reasons: best.reasons });
  }
  const added = incoming.filter((p) => !joinedI.has(p.id)).map((p) => p.id);
  const iById = new Map(incoming.map((p) => [p.id, p]));
  const eById = new Map(ex.map((p) => [p.id, p]));
  const differences = joined.flatMap((j) => differencesOf(iById.get(j.incomingId)!, eById.get(j.existingId)!));
  return { joined, possible, added, differences };
}

/** What two records of the same person say differently. */
export function differencesOf(i: PersonalPerson, e: PersonalPerson): JoinDifference[] {
  const out: JoinDifference[] = [];
  const base = { incomingId: i.id, existingId: e.id };
  const disagree = (a?: FuzzyDate, b?: FuzzyDate) => !!a && !!b && !overlaps(a, b);
  if (disagree(i.born, e.born)) out.push({ ...base, what: 'born', existing: year(e.born), incoming: year(i.born) });
  if (disagree(i.died, e.died)) out.push({ ...base, what: 'died', existing: year(e.died), incoming: year(i.died) });
  if (norm(i.name) !== norm(e.name)) out.push({ ...base, what: 'name', existing: e.name, incoming: i.name });
  if (!!i.living !== !!e.living) out.push({ ...base, what: 'living', existing: e.living ? 'living' : 'not living', incoming: i.living ? 'living' : 'not living' });
  return out;
}

// ---- Applying -------------------------------------------------------------------------------

/** The lines of `text` that `have` doesn't already contain (joined back up), or '' if none. */
function newLinesOf(text: string | undefined, have: string): string {
  if (!text?.trim()) return '';
  const known = norm(have);
  return text
    .split('\n')
    .filter((l) => l.trim() && !known.includes(norm(l)))
    .join('\n');
}

export interface JoinResult {
  /** The tree with the joined people updated (their new facts, relatives and proposals). */
  space: PersonalSpace;
  /** What's left to stage as new: new people, and events, stories and sources, all re-pointed. */
  items: StagedItems;
  counts: { joined: number; added: number; proposals: number; eventsMerged: number };
}

const union = (a: string[] | undefined, b: string[] | undefined, self: string) => {
  const out = [...new Set([...(a ?? []), ...(b ?? [])])].filter((x) => x !== self);
  return out.length ? out : undefined;
};

/**
 * Apply the user's choice of pairs (incoming id → existing id) before staging. `label` names the
 * new file in notes and proposals ("mums-side.ged").
 */
export function joinItems(space: PersonalSpace, items: StagedItems, pairs: Map<string, string>, label: string, now: string): JoinResult {
  const map = (id: string) => pairs.get(id) ?? id;
  const mapAll = (ids?: string[]) => (ids ? [...new Set(ids.map(map))] : ids);
  const incomingById = new Map(items.people.map((p) => [p.id, p]));

  // New people, with their relatives re-pointed at the joined ones.
  const people = items.people
    .filter((p) => !pairs.has(p.id))
    .map((p) => ({ ...p, parentIds: mapAll(p.parentIds), partnerIds: mapAll(p.partnerIds), siblingIds: mapAll(p.siblingIds) }));

  // Events: re-pointed; a birth or death of a joined person, or any event the tree already has
  // for the same people at the same time, isn't added twice (its sources go onto the one here).
  const live = space.events.filter((e) => !e.archived);
  const sameKey = (e: PersonalEvent) => `${e.kind ?? 'other'}|${[...e.peopleIds].sort().join(',')}`;
  const byKey = new Map<string, PersonalEvent[]>();
  for (const e of live) byKey.set(sameKey(e), [...(byKey.get(sameKey(e)) ?? []), e]);
  const eventMap = new Map<string, string>(); // incoming event id → existing event id
  const events: PersonalEvent[] = [];
  // Sources the tree already has (same title, and the same address when both give one) are reused,
  // so joining an updated file doesn't add every source again.
  const srcKey = (t: string) => norm(t);
  const known = new Map(space.sources.filter((x) => !x.archived).map((x) => [srcKey(x.title), x]));
  const srcMap = new Map<string, string>();
  for (const src of items.sources) {
    const here = known.get(srcKey(src.title));
    if (here && (!here.url || !src.url || here.url === src.url)) srcMap.set(src.id, here.id);
  }
  const mapSrc = (ids: string[]) => [...new Set(ids.map((id) => srcMap.get(id) ?? id))];
  let next = space;
  let proposals = 0;
  let eventsMerged = 0;
  const vitalLater: { ev: PersonalEvent; personId: string; which: 'birth' | 'death' }[] = [];
  // A more exact date for an event the tree has (1 Dec 1810 for "1810"): suggested beside it, not
  // swapped in, so the person sees where it came from. Returns 1 if a proposal was added.
  const proposeExact = (here: PersonalEvent, inc: PersonalEvent): number => {
    const span = (d: FuzzyDate) => d.latest - d.earliest;
    const inside = inc.date.earliest >= here.date.earliest && inc.date.latest <= here.date.latest;
    if (!inside || span(inc.date) >= span(here.date) * 0.9) return 0;
    if (next.proposals.some((p) => !p.archived && p.eventId === here.id && p.date.earliest === inc.date.earliest && p.date.latest === inc.date.latest)) return 0;
    const proposal: DateProposal = {
      id: newId('prop'),
      eventId: here.id,
      claimantId: '',
      claimantName: label,
      date: inc.date,
      note: `A more exact date${[inc.place, inc.summary].filter(Boolean).length ? `: ${[inc.place, inc.summary].filter(Boolean).join(' · ')}` : ''}`,
      evidence: [],
      agree: { up: 0, down: 0 },
    };
    next = upsert(next, 'proposal', proposal, now, `${label} gives ${formatDate(inc.date)} for “${here.title}”`);
    return 1;
  };
  for (const e0 of items.events) {
    const e = { ...e0, peopleIds: mapAll(e0.peopleIds)!, sourceIds: mapSrc(e0.sourceIds) };
    const touchesJoined = e0.peopleIds.some((id) => pairs.has(id));
    if (touchesJoined) {
      const same = (byKey.get(sameKey(e)) ?? []).find((x) => overlaps(x.date, e.date) && (x.kind !== 'other' && !!x.kind ? true : x.title === e.title));
      if (same) {
        const merged = { ...same, sourceIds: [...new Set([...same.sourceIds, ...e.sourceIds])] };
        next = upsert(next, 'event', merged, now);
        eventMap.set(e0.id, same.id);
        eventsMerged++;
        proposals += proposeExact(merged, e);
        continue;
      }
      const solo = e0.peopleIds.length === 1 && pairs.has(e0.peopleIds[0]) && (e.kind === 'birth' || e.kind === 'death');
      if (solo) {
        vitalLater.push({ ev: e, personId: e.peopleIds[0], which: e.kind as 'birth' | 'death' });
        continue;
      }
    }
    events.push(e);
  }

  // Joined people: keep their place; add what the new file knows. Dates: fill a gap, or propose.
  for (const [iid, eid] of pairs) {
    const inc = incomingById.get(iid);
    const ex = next.people.find((p) => p.id === eid);
    if (!inc || !ex) continue;
    // Only the note's lines the tree doesn't have yet (an updated file adds to its notes).
    const newLines = newLinesOf(inc.note, ex.note ?? '');
    const noteFromFile = newLines ? `From ${label}:\n${newLines}` : undefined;
    const otherName = norm(inc.name) !== norm(ex.name) && !namesOf(ex).includes(norm(inc.name)) ? `Also known as: ${inc.name}` : undefined;
    const updated: PersonalPerson = {
      ...ex,
      ...(ex.sex ? {} : inc.sex ? { sex: inc.sex } : {}),
      ...(ex.refn || !inc.refn ? {} : { refn: inc.refn }),
      ...(ex.photoId || !inc.photoId ? {} : { photoId: inc.photoId }),
      parentIds: union(ex.parentIds, mapAll(inc.parentIds), eid),
      partnerIds: union(ex.partnerIds, mapAll(inc.partnerIds), eid),
      siblingIds: union(ex.siblingIds, mapAll(inc.siblingIds), eid),
      // Privacy first: living in either file means living, unless a death is on record.
      living: !ex.died && !inc.died ? !!(ex.living || inc.living) : !!ex.living && !inc.died,
      note: [ex.note, otherName, noteFromFile].filter(Boolean).join('\n') || undefined,
    };
    for (const k of ['parentIds', 'partnerIds', 'siblingIds'] as const) if (!updated[k]) delete updated[k];
    next = upsert(next, 'person', updated, now, `Joined ${inc.name} from ${label}`);
  }

  // Back-links: a joined person's new partners and children point back at them.
  for (const p of people) {
    for (const q of p.partnerIds ?? []) {
      const joined = next.people.find((x) => x.id === q && !pairs.has(x.id) && [...pairs.values()].includes(x.id));
      if (joined && !(joined.partnerIds ?? []).includes(p.id)) next = upsert(next, 'person', { ...joined, partnerIds: [...(joined.partnerIds ?? []), p.id] }, now);
    }
  }

  // Births and deaths of joined people: fill the gap with the new file's event, else agree
  // (its sources go onto the one here) or propose its date beside the current one.
  for (const { ev, personId, which } of vitalLater) {
    const person = next.people.find((p) => p.id === personId)!;
    const current = which === 'birth' ? person.born : person.died;
    const here = next.events.find((e) => !e.archived && e.kind === which && e.peopleIds[0] === personId);
    if (!current && !here) {
      events.push(ev);
      next = upsert(next, 'person', { ...person, [which === 'birth' ? 'born' : 'died']: ev.date, ...(which === 'death' ? { living: false } : {}) }, now);
      continue;
    }
    const date = here?.date ?? current!;
    if (overlaps(date, ev.date)) {
      if (here) {
        const merged = { ...here, sourceIds: [...new Set([...here.sourceIds, ...ev.sourceIds])] };
        next = upsert(next, 'event', merged, now);
        proposals += proposeExact(merged, ev);
      }
      eventMap.set(ev.id, here?.id ?? ev.id);
      if (!here) events.push(ev);
      eventsMerged++;
      continue;
    }
    // Already proposed (joining the same file again, or another file said the same): nothing new.
    if (here && next.proposals.some((p) => !p.archived && p.eventId === here.id && p.date.earliest === ev.date.earliest && p.date.latest === ev.date.latest)) {
      eventMap.set(ev.id, here.id);
      continue;
    }
    let target = here;
    if (!target) {
      target = { id: newId('event'), title: `${which === 'birth' ? 'Birth' : 'Death'} of ${person.name}`, date: current!, summary: '', peopleIds: [personId], sourceIds: [], kind: which };
      next = upsert(next, 'event', target, now);
    }
    const proposal: DateProposal = {
      id: newId('prop'),
      eventId: target.id,
      claimantId: '',
      claimantName: label,
      date: ev.date,
      note: [ev.place, ev.summary].filter(Boolean).join(' · ') || undefined,
      evidence: [],
      agree: { up: 0, down: 0 },
    };
    next = upsert(next, 'proposal', proposal, now, `${label} gives ${formatDate(ev.date)} for “${target.title}”`);
    eventMap.set(ev.id, target.id);
    proposals++;
  }

  // Stories: on an event already in the tree, only what that event's stories don't say yet.
  const told = new Map<string, string>();
  for (const st of next.stories) if (!st.archived) told.set(st.eventId, `${told.get(st.eventId) ?? ''}\n${st.text}`);
  const stories = items.stories.flatMap((st) => {
    const eventId = eventMap.get(st.eventId) ?? st.eventId;
    const text = newLinesOf(st.text, told.get(eventId) ?? '');
    if (!text) return [];
    told.set(eventId, `${told.get(eventId) ?? ''}\n${text}`);
    return [{ ...st, eventId, text }];
  });
  const sources = items.sources.filter((x) => !srcMap.has(x.id));
  const media = items.media.map((m) => ({ ...m, personIds: [...new Set(m.personIds.map(map))] }));
  const issues = items.issues.map((q) => ({ ...q, personIds: [...new Set(q.personIds.map(map))], ...(q.options ? { options: q.options.map((o) => (o.personIds ? { ...o, personIds: [...new Set(o.personIds.map(map))] } : o)) } : {}) }));
  return {
    space: next,
    items: { ...items, people, events, stories, sources, media, issues },
    counts: { joined: pairs.size, added: people.length, proposals, eventsMerged },
  };
}

/** The photo plan (made before joining) with its people re-pointed at the ones already here. */
export function joinPhotos(plan: PhotoPlan, pairs: Map<string, string>): PhotoPlan {
  if (!pairs.size) return plan;
  const map = (ids: string[]) => [...new Set(ids.map((id) => pairs.get(id) ?? id))];
  const att = (a: PhotoPlan['attachments'][number]) => ({ ...a, personIds: map(a.personIds) });
  return {
    ...plan,
    attachments: plan.attachments.map(att),
    fills: plan.fills.map(att),
    issues: plan.issues.map((q) => ({
      ...q,
      personIds: map(q.personIds),
      ...(q.options ? { options: q.options.map((o) => (o.personIds ? { ...o, personIds: map(o.personIds) } : o)) } : {}),
    })),
  };
}
