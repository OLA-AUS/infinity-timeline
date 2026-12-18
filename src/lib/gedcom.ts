// Import a family tree from a GEDCOM file (.ged — what Ancestry, FamilySearch, MyHeritage,
// Gramps and most family-tree programs export) into a personal space.
//
// What comes across (as much as the file holds, so each person's mind map is full):
//   • every person (INDI) → a person, with birth and death dates
//   • every dated life event → an event for that person: births, baptisms, deaths, burials,
//     arrivals and emigrations, and also census, probate, wills, naturalisation, education,
//     jobs (OCCU), homes (RESI), religion, titles and any custom EVEN / FACT with a TYPE
//     (e.g. "Convicted", "Ticket of leave"). Each keeps its place, age, cause and source pages.
//   • marriages, engagements and divorces (FAM) → events for both partners
//   • notes → stories: a note under an event becomes a story on that event, and a person's own
//     note becomes a story on their birth (or first dated) event, so it shows in the mind map
//   • facts with no date (a job, a place, other names, sex, photos mentioned, source pages)
//     → the person's profile note, so nothing in the file is dropped
//   • source records (SOUR) → sources; a citation under an event backs that event
// Dates use GEDCOM's own words (ABT, BEF, AFT, BET … AND, EST, CAL), which src/lib/dateInput.ts
// already understands, so "ABT 1920" glows as a span like any uncertain date.
//
// Living people: decided by the family rule in familyLiving.ts (no death or burial recorded, and
// born within 90 years, or estimated so from a parent born 1912 or later, or from a partner).
// A file that says someone is living (`_LIVING Y`, or a note that starts "Living") is believed
// unless it also records their death: a researcher who wrote "Living" knows more than our rule.
// A reference number (REFN) is kept on the person, so a later tree can be joined onto this one.
// Everything stays on this device either way, but the flag matters later: living people stay
// hidden in any public space unless they approve.
//
// Families: children get their parents (`parentIds`), partners get each other (`partnerIds`,
// even with no dated marriage), and children of a family with no parents named get each other
// as brothers and sisters (`siblingIds`).
//
// GEDCOM is a simple line format: "<level> [@ID@] <TAG> [value]". Level 0 starts a record;
// deeper levels belong to the line above them.
import type { FuzzyDate } from '../types';
import { parseDateText } from './dateInput';
import { livingStatus } from './familyLiving';
import { newId, type PersonalEvent, type PersonalPerson, type PersonalSource, type PersonalStory } from './personal';


interface Line {
  level: number;
  xref?: string;
  tag: string;
  value: string;
  children: Line[];
}

/** Parse GEDCOM text into a tree of records. CONC / CONT continuation lines are joined. */
export function parseGedcomTree(text: string): Line[] {
  const roots: Line[] = [];
  const stack: Line[] = [];
  for (const raw of text.replace(/^﻿/, '').split(/\r\n|\r|\n/)) {
    const m = /^\s*(\d+)\s+(?:(@[^@]+@)\s+)?(\S+)(?:\s(.*))?$/.exec(raw);
    if (!m) continue;
    const line: Line = { level: +m[1], xref: m[2], tag: m[3].toUpperCase(), value: (m[4] ?? '').trim(), children: [] };
    while (stack.length && stack[stack.length - 1].level >= line.level) stack.pop();
    const parent = stack[stack.length - 1];
    if (line.tag === 'CONC' && parent) { parent.value += line.value; continue; }
    if (line.tag === 'CONT' && parent) { parent.value += `\n${line.value}`; continue; }
    if (parent) parent.children.push(line);
    else roots.push(line);
    stack.push(line);
  }
  return roots;
}

const child = (l: Line, tag: string) => l.children.find((c) => c.tag === tag);
const children = (l: Line, tag: string) => l.children.filter((c) => c.tag === tag);

/** "John /Smith/" → "John Smith". */
const cleanName = (n: string) => n.replace(/\//g, ' ').replace(/\s+/g, ' ').trim() || 'Unknown';

export interface GedcomResult {
  people: PersonalPerson[];
  events: PersonalEvent[];
  sources: PersonalSource[];
  /** Notes from the file, as stories on the events they belong to. */
  stories: PersonalStory[];
  /** Plain-English notes about anything skipped (e.g. an unreadable date). */
  skipped: string[];
  /**
   * Photos and documents the file links (OBJE, inline or as records, under people and families),
   * one per image: an image linked from several people is one entry naming them all. Turned into
   * photos (or "listed, no image yet" placeholders) by photoImport.ts.
   */
  media: GedcomMedia[];
}

export interface GedcomMedia {
  /** The FILE path as written (may be missing: a photo listed by title only). */
  file?: string;
  title?: string;
  /** Where it came from in a source book (_PAGE), if given. */
  page?: string;
  note?: string;
  /** Local ids of everyone it's linked from (both partners for a family's OBJE). */
  personIds: string[];
}

type Kind = PersonalEvent['kind'];

/** Life events that happen to one person: the river title is "<verb> <name>". */
const INDI_EVENTS: Record<string, { kind: Kind; verb: string; label: string }> = {
  BIRT: { kind: 'birth', verb: 'Birth of', label: 'Born' },
  CHR: { kind: 'other', verb: 'Christening of', label: 'Christened' },
  BAPM: { kind: 'other', verb: 'Baptism of', label: 'Baptised' },
  BLES: { kind: 'other', verb: 'Blessing of', label: 'Blessed' },
  CONF: { kind: 'other', verb: 'Confirmation of', label: 'Confirmed' },
  BARM: { kind: 'other', verb: 'Bar mitzvah of', label: 'Bar mitzvah' },
  BASM: { kind: 'other', verb: 'Bat mitzvah of', label: 'Bat mitzvah' },
  ADOP: { kind: 'other', verb: 'Adoption of', label: 'Adopted' },
  GRAD: { kind: 'other', verb: 'Graduation of', label: 'Graduated' },
  ORDN: { kind: 'other', verb: 'Ordination of', label: 'Ordained' },
  CENS: { kind: 'other', verb: 'Census record of', label: 'Census' },
  IMMI: { kind: 'arrival', verb: 'Arrival of', label: 'Arrived' },
  EMIG: { kind: 'other', verb: 'Emigration of', label: 'Emigrated' },
  NATU: { kind: 'other', verb: 'Naturalisation of', label: 'Naturalised' },
  RETI: { kind: 'other', verb: 'Retirement of', label: 'Retired' },
  WILL: { kind: 'other', verb: 'Will of', label: 'Will' },
  DEAT: { kind: 'death', verb: 'Death of', label: 'Died' },
  BURI: { kind: 'other', verb: 'Burial of', label: 'Buried' },
  CREM: { kind: 'other', verb: 'Cremation of', label: 'Cremated' },
  PROB: { kind: 'other', verb: 'Probate of', label: 'Probate' },
};
/** Facts with a value (a job, a home…). Dated ones go on the river; the rest go in the profile. */
const INDI_FACTS: Record<string, string> = {
  OCCU: 'Occupation',
  RESI: 'Lived',
  EDUC: 'Education',
  RELI: 'Religion',
  TITL: 'Title',
  NATI: 'Nationality',
  DSCR: 'Description',
  PROP: 'Property',
  EVEN: 'Event',
  FACT: 'Fact',
};
const FAM_EVENTS: Record<string, { kind: Kind; verb: string; label: string }> = {
  ENGA: { kind: 'other', verb: 'Engagement of', label: 'Engaged' },
  MARB: { kind: 'other', verb: 'Marriage banns of', label: 'Banns' },
  MARL: { kind: 'other', verb: 'Marriage licence of', label: 'Marriage licence' },
  MARC: { kind: 'other', verb: 'Marriage contract of', label: 'Marriage contract' },
  MARR: { kind: 'marriage', verb: 'Marriage of', label: 'Married' },
  MARS: { kind: 'other', verb: 'Marriage settlement of', label: 'Marriage settlement' },
  DIVF: { kind: 'other', verb: 'Divorce filed by', label: 'Divorce filed' },
  DIV: { kind: 'divorce', verb: 'Divorce of', label: 'Divorced' },
  ANUL: { kind: 'divorce', verb: 'Annulment of', label: 'Annulled' },
  EVEN: { kind: 'other', verb: 'Event:', label: 'Event' },
};
const SEX: Record<string, string> = { M: 'Male', F: 'Female' };

/** A value that is only GEDCOM's "yes, this happened" marker, not real text. */
const realValue = (v: string | undefined) => (v && v.toUpperCase() !== 'Y' && !v.startsWith('@') ? v : '');

/**
 * Turn GEDCOM text into people, events, stories and sources for a space (with fresh local ids).
 * `thisYear` decides who counts as living. Nothing is fetched: photos the file links come back
 * in `media` (paths and captions), and the images themselves are matched by photoImport.ts.
 */
export function importGedcom(text: string, thisYear: number, now = `${thisYear}-01-01T00:00:00.000Z`): GedcomResult {
  const roots = parseGedcomTree(text);
  if (!roots.some((r) => r.tag === 'HEAD') && !roots.some((r) => r.tag === 'INDI')) throw new Error('That doesn’t look like a GEDCOM file (no HEAD or INDI records).');
  const skipped: string[] = [];

  // Shared note records (0 @N1@ NOTE …), which people and events can point at.
  const noteByXref = new Map(roots.filter((r) => r.tag === 'NOTE' && r.xref).map((r) => [r.xref!, r.value]));
  const notesOf = (l: Line) =>
    children(l, 'NOTE')
      .map((n) => (n.value.startsWith('@') ? noteByXref.get(n.value) ?? '' : n.value).trim())
      .filter(Boolean);

  // Sources first, so events can point at them.
  const sources: PersonalSource[] = [];
  const sourceByXref = new Map<string, PersonalSource>();
  for (const r of roots.filter((x) => x.tag === 'SOUR' && x.xref)) {
    const year = Number(/\b(\d{4})\b/.exec(child(r, 'PUBL')?.value ?? child(r, 'DATA')?.value ?? '')?.[1]);
    const auth = child(r, 'AUTH')?.value;
    const source: PersonalSource = {
      id: newId('src'),
      title: child(r, 'TITL')?.value || child(r, 'ABBR')?.value || r.value || 'Untitled source',
      type: 'primary_document',
      ...(Number.isFinite(year) && year > 0 ? { year } : {}),
      note: [auth && `Author: ${auth}`, child(r, 'PUBL')?.value, ...notesOf(r), child(r, 'TEXT')?.value].filter(Boolean).join(' · ') || undefined,
      gedcomId: r.xref,
    };
    sources.push(source);
    sourceByXref.set(r.xref!, source);
  }
  const authorByXref = new Map(roots.filter((r) => r.tag === 'SOUR' && r.xref).map((r) => [r.xref!, child(r, 'AUTH')?.value ?? '']));
  /** Who a story is "told by": the author of the first cited source, else of the file's first source. */
  const defaultTeller = [...authorByXref.values()].find(Boolean) || 'Family tree file';
  const tellerOf = (l: Line) => children(l, 'SOUR').map((s) => authorByXref.get(s.value)).find(Boolean) || defaultTeller;

  // Photos and documents: OBJE lines under people and families, inline or pointing at records.
  const objeRecords = new Map(roots.filter((r) => r.tag === 'OBJE' && r.xref).map((r) => [r.xref!, r]));
  const mediaByKey = new Map<string, GedcomMedia>();
  const addMedia = (o: Line, personIds: string[]) => {
    const rec = o.value?.startsWith('@') ? objeRecords.get(o.value) : undefined;
    const src = rec ?? o;
    const fileLine = child(src, 'FILE');
    const file = fileLine?.value?.trim() || undefined;
    const title = child(src, 'TITL')?.value || (fileLine ? child(fileLine, 'TITL')?.value : undefined) || undefined;
    if (!file && !title) return;
    const page = child(o, '_PAGE')?.value || child(src, '_PAGE')?.value || undefined;
    const note = notesOf(src).join(' ') || undefined;
    // One image, one entry: by file name, else by record, else by the caption itself.
    const key = file ? `f:${file.replace(/\\/g, '/').split('/').pop()!.toLowerCase()}` : rec?.xref ? `x:${rec.xref}` : `t:${title!.toLowerCase().replace(/\s+/g, ' ').trim()}`;
    const have = mediaByKey.get(key);
    if (have) {
      have.personIds = [...new Set([...have.personIds, ...personIds])];
      have.title ??= title;
      have.page ??= page;
    } else mediaByKey.set(key, { ...(file ? { file } : {}), ...(title ? { title } : {}), ...(page ? { page } : {}), ...(note ? { note } : {}), personIds: [...personIds] });
  };

  const citations = (l: Line) => children(l, 'SOUR').map((s) => sourceByXref.get(s.value)?.id).filter((x): x is string => !!x);
  /** "Source: Family history, p. 14." for each citation that gives a page. */
  const pagesOf = (l: Line) =>
    children(l, 'SOUR')
      .map((s) => {
        const page = child(s, 'PAGE')?.value;
        const title = sourceByXref.get(s.value)?.title;
        return page ? `${title ? `${title}, ` : ''}${page}` : '';
      })
      .filter(Boolean);

  /** The date under an event line, or null (with a note) if it can't be read. */
  const dateOf = (l: Line, what: string): FuzzyDate | null => {
    const raw = child(l, 'DATE')?.value;
    if (!raw) return null;
    const d = parseDateText(raw.replace(/\bAND\b/i, 'and'), undefined, citations(l));
    if (!d) skipped.push(`${what}: couldn’t read the date “${raw}”.`);
    return d;
  };
  const place = (l: Line) => child(l, 'PLAC')?.value || child(l, 'ADDR')?.value || undefined;
  /** Place, age, cause, agency and source pages, as one short line. */
  const detailsOf = (l: Line, extra: string[] = []) =>
    [
      ...extra.map((x) => (/[.!?]$/.test(x) ? x : `${x}.`)),
      place(l) && `At ${place(l)}.`,
      child(l, 'AGE')?.value && `Aged ${child(l, 'AGE')!.value}.`,
      child(l, 'CAUS')?.value && `Cause: ${child(l, 'CAUS')!.value}.`,
      child(l, 'AGNC')?.value && `By: ${child(l, 'AGNC')!.value}.`,
      ...pagesOf(l).map((p) => `Source: ${p}.`),
    ]
      .filter(Boolean)
      .join(' ');

  const people: PersonalPerson[] = [];
  const events: PersonalEvent[] = [];
  const stories: PersonalStory[] = [];
  const personByXref = new Map<string, PersonalPerson>();
  const recordedDeath = new Set<string>(); // a DEAT/BURI line, dated or not ("1 DEAT Y")
  const markedLiving = new Set<string>(); // the file says so: "1 _LIVING Y" or "1 NOTE Living"
  const profileOf = new Map<string, string[]>(); // person id → profile lines
  const addProfile = (id: string, line: string) => profileOf.set(id, [...(profileOf.get(id) ?? []), line]);
  const story = (eventId: string, text: string, l: Line) =>
    stories.push({ id: newId('story'), eventId, text, toldBy: tellerOf(l), recordedAt: now });

  /** One event line → an event (if dated) plus stories from its notes; otherwise a profile line. */
  const addEvent = (l: Line, title: string, kind: Kind, peopleIds: string[], profileLine: string, gedcomId?: string, extra: string[] = []) => {
    const date = dateOf(l, title);
    const notes = notesOf(l);
    if (!date) {
      const bits = [profileLine, place(l) && `at ${place(l)}`, child(l, 'DATE')?.value && `(${child(l, 'DATE')!.value})`, ...pagesOf(l).map((p) => `[${p}]`)].filter(Boolean).join(' ');
      for (const id of peopleIds) {
        addProfile(id, bits);
        for (const n of notes) addProfile(id, n);
      }
      return null;
    }
    const ev: PersonalEvent = {
      id: newId('event'),
      title,
      date,
      summary: detailsOf(l, extra),
      ...(place(l) ? { place: place(l) } : {}),
      peopleIds,
      sourceIds: date.sources,
      kind,
      ...(gedcomId ? { gedcomId } : {}),
    };
    events.push(ev);
    for (const n of notes) story(ev.id, n, l);
    return ev;
  };

  for (const r of roots.filter((x) => x.tag === 'INDI' && x.xref)) {
    const names = children(r, 'NAME');
    const name = cleanName(names[0]?.value ?? '');
    const person: PersonalPerson = { id: newId('person'), name, gedcomId: r.xref };
    const refn = child(r, 'REFN')?.value?.trim();
    if (refn) person.refn = refn;
    if (child(r, '_LIVING')?.value?.trim().toUpperCase() === 'Y' || notesOf(r).some((n) => /^living\b/i.test(n))) markedLiving.add(person.id);
    const first: PersonalEvent[] = [];

    // Other names, nicknames and sex go to the profile.
    const others = [
      ...names.slice(1).map((n) => cleanName(n.value)),
      ...names.flatMap((n) => [...children(n, 'NICK'), ...children(n, 'ALIA')].map((x) => x.value)),
      ...children(r, 'ALIA').map((x) => realValue(x.value)),
    ].filter((x) => x && x !== name);
    if (others.length) addProfile(person.id, `Also known as: ${[...new Set(others)].join(', ')}`);
    const sexCode = child(r, 'SEX')?.value?.toUpperCase() ?? '';
    const sex = SEX[sexCode];
    if (sex) person.sex = sexCode as 'M' | 'F'; // a field now, so not repeated in the notes

    for (const l of r.children) {
      const vital = INDI_EVENTS[l.tag];
      const fact = INDI_FACTS[l.tag];
      if (vital) {
        const ev = addEvent(l, `${vital.verb} ${name}`, vital.kind, [person.id], vital.label, r.xref, [realValue(l.value)].filter(Boolean));
        if (ev) {
          if (l.tag === 'BIRT' && !person.born) person.born = ev.date;
          if (l.tag === 'DEAT' && !person.died) person.died = ev.date;
          first.push(ev);
        } else if (!child(l, 'DATE')) {
          skipped.push(`${vital.verb} ${name}: no date, so it isn’t on the river (kept in their profile).`);
        }
      } else if (fact) {
        const type = child(l, 'TYPE')?.value;
        const value = realValue(l.value);
        const label = type || fact;
        const title =
          l.tag === 'OCCU' && value ? `${name} works as ${value}`
          : l.tag === 'RESI' ? `${name} lives at ${value || place(l) || 'a new home'}`
          : l.tag === 'EVEN' || l.tag === 'FACT' ? `${label}: ${name}`
          : `${label} of ${name}${value ? `: ${value}` : ''}`;
        const extra = (l.tag === 'EVEN' || l.tag === 'FACT') && value ? [value] : [];
        const ev = addEvent(l, title, 'other', [person.id], `${label}${value ? `: ${value}` : ''}`, r.xref, extra);
        if (ev) first.push(ev);
      }
    }

    // Source pages cited on the person, and photos or documents the file mentions.
    const pages = pagesOf(r);
    if (pages.length) addProfile(person.id, `Sources: ${pages.join('; ')}`);
    for (const o of children(r, 'OBJE')) addMedia(o, [person.id]);

    // The person's own notes: in their profile, and as stories on their birth (or first) event.
    const notes = notesOf(r);
    const anchor = first.find((e) => e.kind === 'birth') ?? [...first].sort((a, b) => a.date.best - b.date.best)[0];
    if (anchor) for (const n of notes) story(anchor.id, n, r);
    person.note = [...(profileOf.get(person.id) ?? []), ...notes].join('\n') || undefined;
    profileOf.delete(person.id);

    if (child(r, 'DEAT') || child(r, 'BURI') || child(r, 'CREM')) recordedDeath.add(person.id);
    people.push(person);
    personByXref.set(r.xref!, person);
  }

  for (const r of roots.filter((x) => x.tag === 'FAM')) {
    const partners = ['HUSB', 'WIFE'].flatMap((t) => children(r, t)).map((c) => personByXref.get(c.value ?? '')).filter((p): p is PersonalPerson => !!p);
    // Children of this family get its partners as their parents, so their lifelines branch off.
    for (const c of children(r, 'CHIL')) {
      const kid = personByXref.get(c.value ?? '');
      if (kid && partners.length) kid.parentIds = [...new Set([...(kid.parentIds ?? []), ...partners.map((p) => p.id)])];
    }
    if (!partners.length) {
      // Brothers and sisters whose parents aren't named.
      const kids = children(r, 'CHIL').map((c) => personByXref.get(c.value ?? '')).filter((p): p is PersonalPerson => !!p);
      for (const k of kids) {
        const others = kids.filter((x) => x !== k).map((x) => x.id);
        if (others.length) k.siblingIds = [...new Set([...(k.siblingIds ?? []), ...others])];
      }
      continue;
    }
    if (partners.length > 1) {
      for (const p of partners) p.partnerIds = [...new Set([...(p.partnerIds ?? []), ...partners.filter((x) => x !== p).map((x) => x.id)])];
    }
    const names = partners.map((p) => p.name).join(' and ');
    const ids = partners.map((p) => p.id);
    for (const o of children(r, 'OBJE')) addMedia(o, ids);
    const famEvents: PersonalEvent[] = [];
    for (const l of r.children) {
      const info = FAM_EVENTS[l.tag];
      if (!info) continue;
      const type = child(l, 'TYPE')?.value;
      const title = l.tag === 'EVEN' ? `${type || realValue(l.value) || 'Event'}: ${names}` : `${info.verb} ${names}`;
      const partnerLine = (p: PersonalPerson) => `${info.label}${partners.length > 1 ? ` (with ${partners.filter((x) => x !== p).map((x) => x.name).join(', ')})` : ''}`;
      const date = child(l, 'DATE');
      if (!date) {
        // Undated: one profile line per partner, naming the other.
        for (const p of partners) {
          const bits = [partnerLine(p), place(l) && `at ${place(l)}`, ...pagesOf(l).map((x) => `[${x}]`)].filter(Boolean).join(' ');
          p.note = [p.note, bits, ...notesOf(l)].filter(Boolean).join('\n');
        }
        skipped.push(`${info.verb} ${names}: no date, so it isn’t on the river (kept in their profiles).`);
        continue;
      }
      const ev = addEvent(l, title, info.kind, ids, info.label, r.xref);
      if (ev) famEvents.push(ev);
    }
    // Notes on the family itself: stories on the marriage (or first family event), else in profiles.
    const famNotes = notesOf(r);
    const anchor = famEvents.find((e) => e.kind === 'marriage') ?? famEvents[0];
    for (const n of famNotes) {
      if (anchor) story(anchor.id, n, r);
      else for (const p of partners) p.note = [p.note, n].filter(Boolean).join('\n');
    }
  }
  const verdicts = livingStatus(people, events, thisYear);
  for (const p of people) p.living = !recordedDeath.has(p.id) && (markedLiving.has(p.id) || (verdicts.get(p.id)?.living ?? false));
  return { people, events, sources, stories, skipped, media: [...mediaByKey.values()] };
}
