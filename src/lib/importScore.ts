// Phase 0 of the family document importer (spec section 10): score an import against an answer
// key. The answer key is a GEDCOM file made by hand (for Grandad's book, family/family-tree.ged in
// the Project: 262 people, 71 families). The import being scored is a bundle or a GEDCOM.
//
// Reported, as shares of the answer key:
//   people   found by name (any spelling the key lists) and birth year (within 2 years)
//   links    parent–child and partner links found between matched people
//   events   dated events of matched people found with an overlapping date
// plus the number of people in the import that match no one in the key ("false people").
//
// Pure; tested in importScore.test.ts. The real answer key is private and is never committed.
import type { FuzzyDate } from '../types';
import { parseDateText } from './dateInput';
import { nameKey } from './familyChecks';
import { parseGedcomTree } from './gedcom';
import type { StagedItems } from './importBundle';

interface KeyPerson { xref: string; names: string[]; born?: FuzzyDate; parents: string[]; partners: string[]; events: { kind: string; date: FuzzyDate }[] }

const KIND: Record<string, string> = { BIRT: 'birth', CHR: 'baptism', BAPM: 'baptism', DEAT: 'death', BURI: 'burial', IMMI: 'arrival', MARR: 'marriage', DIV: 'divorce' };
const EVENT_TAGS = new Set(['BIRT', 'CHR', 'BAPM', 'DEAT', 'BURI', 'IMMI', 'EMIG', 'OCCU', 'RESI', 'EVEN', 'EDUC', 'RETI', 'ADOP', 'CENS', 'NATU', 'PROB', 'WILL', 'GRAD', 'ORDN']);
const clean = (n: string) => nameKey(n.replace(/\//g, ' '));

export function readAnswerKey(text: string): KeyPerson[] {
  const roots = parseGedcomTree(text);
  const people = new Map<string, KeyPerson>();
  const date = (l: { children: { tag: string; value: string }[] }) => {
    const raw = l.children.find((c) => c.tag === 'DATE')?.value;
    return raw ? parseDateText(raw.replace(/\bAND\b/i, 'and')) : null;
  };
  for (const r of roots.filter((x) => x.tag === 'INDI' && x.xref)) {
    const names = r.children.filter((c) => c.tag === 'NAME').map((c) => clean(c.value)).filter(Boolean);
    const events: KeyPerson['events'] = [];
    let born: FuzzyDate | undefined;
    for (const c of r.children) {
      if (!EVENT_TAGS.has(c.tag)) continue;
      const d = date(c);
      if (!d) continue;
      events.push({ kind: KIND[c.tag] ?? 'other', date: d });
      if (c.tag === 'BIRT' && !born) born = d;
    }
    if (!born) born = events.find((e) => e.kind === 'baptism')?.date;
    people.set(r.xref!, { xref: r.xref!, names: [...new Set(names)], born, parents: [], partners: [], events });
  }
  for (const f of roots.filter((x) => x.tag === 'FAM')) {
    const partners = f.children.filter((c) => c.tag === 'HUSB' || c.tag === 'WIFE').map((c) => c.value).filter((x) => people.has(x));
    for (const c of f.children.filter((c) => c.tag === 'CHIL')) people.get(c.value)?.parents.push(...partners);
    for (const p of partners) people.get(p)!.partners.push(...partners.filter((x) => x !== p));
    for (const c of f.children) {
      const kind = KIND[c.tag];
      const d = kind ? date(c) : null;
      if (d) for (const p of partners) people.get(p)!.events.push({ kind, date: d });
    }
  }
  return [...people.values()];
}

export interface ImportScore {
  key: { people: number; links: number; events: number };
  found: { people: number; links: number; events: number };
  share: { people: number; links: number; events: number };
  falsePeople: number;
  /** Answer-key names not found (for local debugging only; never commit the output). */
  missing: string[];
}

const BAPTISM = /^(Baptism|Christening) of /;
const BURIAL = /^(Burial|Cremation) of /;

export function scoreImport(answerKey: string, items: StagedItems): ImportScore {
  const key = readAnswerKey(answerKey);
  const cand = items.people;
  const candNames = new Map(cand.map((p) => {
    const aka = /Also known as: (.*)/.exec(p.note ?? '')?.[1]?.split(',').map((x) => clean(x.replace(/\(.*?\)/g, ''))) ?? [];
    return [p.id, new Set([clean(p.name), ...aka].filter(Boolean))];
  }));
  const candBorn = new Map(cand.map((p) => [p.id, p.born?.best ?? items.events.find((e) => e.peopleIds.includes(p.id) && (e.kind === 'birth' || BAPTISM.test(e.title)))?.date.best]));

  // Score every plausible pair, then match one-to-one, best first.
  const pairs: { k: KeyPerson; c: string; score: number }[] = [];
  for (const k of key) {
    for (const c of cand) {
      const names = candNames.get(c.id)!;
      const exact = k.names.some((n) => names.has(n));
      if (!exact) continue;
      const kb = k.born?.best;
      const cb = candBorn.get(c.id);
      if (kb !== undefined && cb !== undefined && Math.abs(kb - cb) > 2) continue;
      pairs.push({ k, c: c.id, score: 2 + (kb !== undefined && cb !== undefined ? 2 : 0) + (clean(c.name) === k.names[0] ? 1 : 0) });
    }
  }
  pairs.sort((a, b) => b.score - a.score);
  const kToC = new Map<string, string>();
  const used = new Set<string>();
  for (const p of pairs) {
    if (kToC.has(p.k.xref) || used.has(p.c)) continue;
    kToC.set(p.k.xref, p.c);
    used.add(p.c);
  }

  // Links.
  const byId = new Map(cand.map((p) => [p.id, p]));
  let keyLinks = 0;
  let foundLinks = 0;
  for (const k of key) {
    for (const par of k.parents) {
      keyLinks++;
      const c = byId.get(kToC.get(k.xref) ?? '');
      const cp = kToC.get(par);
      if (c && cp && (c.parentIds ?? []).includes(cp)) foundLinks++;
    }
    for (const q of k.partners) {
      if (q < k.xref) continue; // each pair once
      keyLinks++;
      const a = byId.get(kToC.get(k.xref) ?? '');
      const b = kToC.get(q);
      if (a && b && (a.partnerIds ?? []).includes(b)) foundLinks++;
    }
  }

  // Events.
  const candKind = (title: string, kind: string) => (BAPTISM.test(title) ? 'baptism' : BURIAL.test(title) ? 'burial' : kind);
  let keyEvents = 0;
  let foundEvents = 0;
  for (const k of key) {
    const c = kToC.get(k.xref);
    if (!c) continue;
    const mine = items.events.filter((e) => e.peopleIds.includes(c));
    for (const ke of k.events) {
      keyEvents++;
      if (mine.some((e) => candKind(e.title, e.kind ?? 'other') === ke.kind && e.date.earliest <= ke.date.latest && ke.date.earliest <= e.date.latest)) foundEvents++;
    }
  }
  const share = (a: number, b: number) => (b ? Math.round((a / b) * 1000) / 10 : 100);
  return {
    key: { people: key.length, links: keyLinks, events: keyEvents },
    found: { people: kToC.size, links: foundLinks, events: foundEvents },
    share: { people: share(kToC.size, key.length), links: share(foundLinks, keyLinks), events: share(foundEvents, keyEvents) },
    falsePeople: cand.length - used.size,
    missing: key.filter((k) => !kToC.has(k.xref)).map((k) => k.names[0] ?? k.xref),
  };
}
