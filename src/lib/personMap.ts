// A person's mind map (the page that opens when you tap a person and ask for details), like an
// event's claim map on the public river: the person in the middle and bubbles around them for
// their birth, death, family, life, photos, questions, records and things to check. Each bubble
// opens its part of the page (PersonPanel.tsx).
//
// Also here, so they can be tested:
//   • addOrSuggestDate: add a birth or death date someone knows, or suggest a different one. A
//     different date never replaces what's there: it becomes a proposal beside it (the same date
//     disputes as the public river), with who suggested it.
//   • setSelf: "This is me". One person per family river can be marked as the person using the
//     device; it stays on the device like everything else, and changes the questions' wording.
//   • askSections: the questions on a person's page, in three groups: about them and their close
//     family; asked by other family members (added by hand until a shared tree can bring them);
//     and gaps elsewhere in the tree (births, deaths, parents).
//   • addAskedQuestion: keep a question someone in the family asked about a person.
import { lifeDates, researchTodo } from './familyChecks';
import { interviewQuestions } from './familyInsights';
import { attachmentsOf } from './attachments';
import { formatDate } from './dates';
import { newId, upsert, type FamilyEventKind, type PersonalSpace } from './personal';
import type { FuzzyDate } from '../types';

const live = <T extends { archived?: boolean }>(xs: T[]) => xs.filter((x) => !x.archived);

export type MapSection = 'born' | 'died' | 'family' | 'life' | 'photos' | 'questions' | 'history' | 'records' | 'todo' | 'me';

export interface MapBubble {
  id: MapSection;
  icon: string;
  label: string;
  /** A short line under the label: a date, a count, "not known". */
  value: string;
  /** Something is missing here (drawn dashed, as an invitation). */
  missing?: boolean;
}

/** The bubbles around a person, in the order they go round the map (clockwise from the top). */
export function personBubbles(space: PersonalSpace, personId: string, thisYear: number): MapBubble[] {
  const people = live(space.people);
  const events = live(space.events);
  const p = people.find((x) => x.id === personId);
  if (!p) return [];
  const { born, died } = lifeDates(p, events);
  const mine = events.filter((e) => e.peopleIds.includes(personId));
  const parents = (p.parentIds ?? []).filter((q) => people.some((x) => x.id === q)).length;
  const kids = people.filter((x) => x.parentIds?.includes(personId)).length;
  const partners = new Set([...(p.partnerIds ?? []), ...mine.filter((e) => e.kind === 'marriage').flatMap((e) => e.peopleIds)].filter((q) => q !== personId)).size;
  const photos = attachmentsOf(space, { personId }).filter((a) => a.kind === 'photo').length;
  const asked = (space.asked ?? []).filter((q) => q.aboutId === personId).length;
  const todo = researchTodo(space, personId, thisYear).length;
  const family = [parents && `${parents} parent${parents > 1 ? 's' : ''}`, partners && `${partners} partner${partners > 1 ? 's' : ''}`, kids && `${kids} child${kids > 1 ? 'ren' : ''}`].filter(Boolean).join(' · ');
  const out: MapBubble[] = [
    { id: 'born', icon: '🎂', label: 'Born', value: born ? formatDate(born) : 'Not known yet: add it', missing: !born },
  ];
  if (!p.living) out.push({ id: 'died', icon: '🕯️', label: 'Died', value: died ? formatDate(died) : 'Not known yet: add it', missing: !died });
  out.push(
    { id: 'family', icon: '👪', label: 'Family', value: family || 'No family linked yet', missing: !family },
    { id: 'life', icon: '⭐', label: 'Life & achievements', value: `${mine.length} event${mine.length === 1 ? '' : 's'}` },
    { id: 'photos', icon: '📷', label: 'Photos', value: photos ? `${photos}` : 'None yet', missing: !photos },
    { id: 'questions', icon: '❓', label: 'Questions', value: asked ? `${asked} asked by family` : p.living ? 'Ask them' : 'About them' },
    { id: 'history', icon: '🌍', label: 'In history', value: 'The world in their lifetime' },
    { id: 'records', icon: '🔎', label: 'Find records', value: p.living ? 'Search the records' : 'Records and research' },
  );
  if (todo) out.push({ id: 'todo', icon: '✅', label: 'To check', value: `${todo}` });
  out.push({ id: 'me', icon: '🙋', label: space.selfId === personId ? 'This is you' : 'Is this you?', value: space.selfId === personId ? 'Marked on this device' : 'Tap to say so' });
  return out;
}

/** Where each bubble sits round the middle, as fractions of the map's size (0–1), evenly spaced clockwise from the top. */
export function bubblePositions(n: number, radius = 0.38): { x: number; y: number }[] {
  return Array.from({ length: n }, (_, i) => {
    const a = -Math.PI / 2 + (2 * Math.PI * i) / Math.max(1, n);
    return { x: 0.5 + radius * Math.cos(a), y: 0.5 + radius * Math.sin(a) };
  });
}

/** "This is me" (or `null` to undo it). One person per family river. */
export function setSelf(space: PersonalSpace, personId: string | null, now: string): PersonalSpace {
  const who = personId ? space.people.find((p) => p.id === personId)?.name : undefined;
  return {
    ...space,
    selfId: personId ?? undefined,
    updatedAt: now,
    log: [...space.log, { at: now, kind: 'space', itemId: space.id, summary: personId ? `Marked ${who ?? 'someone'} as you` : 'No longer marked as you' }],
  };
}

const TITLE: Record<'birth' | 'death', string> = { birth: 'Birth of', death: 'Death of' };

/**
 * Add a birth or death date someone knows, or suggest a different one. With no date yet, it's
 * added (with a "Family knowledge" source naming who said so); a date that agrees with the one
 * there adds nothing; a different date becomes a proposal beside the current one, never over it.
 */
export function addOrSuggestDate(space: PersonalSpace, personId: string, which: 'birth' | 'death', date: FuzzyDate, by: string, now: string, place?: string): { space: PersonalSpace; message: string } {
  const p = space.people.find((x) => x.id === personId);
  if (!p) return { space, message: 'That person isn’t in the tree.' };
  const kind: FamilyEventKind = which;
  const existing = live(space.events).find((e) => e.kind === kind && e.peopleIds[0] === personId);
  const current = existing?.date ?? (which === 'birth' ? p.born : p.died);
  if (current) {
    const agrees = date.earliest <= current.latest && current.earliest <= date.latest;
    if (agrees) return { space, message: `That agrees with the date already there (${formatDate(current)}).` };
    if (!existing) {
      // A date with no event yet (kept on the person): add the event for it first, so the suggestion has somewhere to go.
      const ev = { id: newId('event'), title: `${TITLE[which]} ${p.name}`, date: current, summary: '', peopleIds: [personId], sourceIds: [], kind };
      space = upsert(space, 'event', ev, now);
      return addOrSuggestDate(space, personId, which, date, by, now, place);
    }
    const proposal = { id: newId('prop'), eventId: existing.id, claimantId: '', claimantName: by, date, note: place, evidence: [], agree: { up: 0, down: 0 } };
    return {
      space: { ...space, proposals: [...space.proposals, proposal], updatedAt: now, log: [...space.log, { at: now, kind: 'proposal' as const, itemId: proposal.id, summary: `${by} suggested ${formatDate(date)} for “${existing.title}”` }] },
      message: `Suggested ${formatDate(date)} beside the current date (${formatDate(current)}). Add a source to back it up; the current date stays until the evidence settles it.`,
    };
  }
  const source = { id: newId('source'), title: `Family knowledge: ${by}`, type: 'primary_document' as const, note: `Told by ${by}, ${now.slice(0, 10)}` };
  const ev = { id: newId('event'), title: `${TITLE[which]} ${p.name}`, date, summary: '', peopleIds: [personId], sourceIds: [source.id], kind, ...(place ? { place } : {}) };
  let next = upsert(space, 'source', source, now);
  next = upsert(next, 'event', ev, now, `Added “${ev.title}”`);
  next = upsert(next, 'person', { ...next.people.find((x) => x.id === personId)!, [which === 'birth' ? 'born' : 'died']: date, ...(which === 'death' ? { living: false } : {}) }, now);
  return { space: next, message: `Added: ${which === 'birth' ? 'born' : 'died'} ${formatDate(date)}.` };
}

export interface AskQuestion {
  id: string;
  text: string;
  /** Who the answer is about (where it's kept). */
  aboutId?: string;
  /** For questions family members asked: who asked. */
  by?: string;
}

/**
 * The questions on a person's page, in three groups:
 *  - personal: about them and their close family (parents, grandparents, partners, children,
 *    brothers and sisters), then the general life questions if they're living;
 *  - asked: questions family members asked about them (kept by hand for now);
 *  - tree: gaps elsewhere in the tree (births, deaths, parents).
 */
export function askSections(space: PersonalSpace, personId: string, thisYear: number): { personal: AskQuestion[]; asked: AskQuestion[]; tree: AskQuestion[] } {
  const people = live(space.people);
  const p = people.find((x) => x.id === personId);
  if (!p) return { personal: [], asked: [], tree: [] };
  const parentsOf = (id: string) => people.find((x) => x.id === id)?.parentIds ?? [];
  const close = new Set<string>([personId, ...parentsOf(personId), ...parentsOf(personId).flatMap(parentsOf), ...(p.partnerIds ?? []), ...people.filter((x) => x.parentIds?.includes(personId)).map((x) => x.id)]);
  for (const x of people) if (x.id !== personId && x.parentIds?.some((q) => parentsOf(personId).includes(q))) close.add(x.id);
  const all = interviewQuestions(space, thisYear, 1000);
  const gaps = all.filter((q) => q.aboutId);
  const general = all.filter((q) => !q.aboutId);
  const first = p.name.split(/\s+/)[0];
  const own = p.living ? general.map((q) => ({ ...q, aboutId: personId })) : [
    { id: `q:about:${personId}:life`, text: `What do you remember, or were you told, about ${first}?`, aboutId: personId },
    { id: `q:about:${personId}:work`, text: `What did ${first} do for work, and where did ${first} live?`, aboutId: personId },
  ];
  return {
    personal: [...gaps.filter((q) => close.has(q.aboutId!)), ...own],
    asked: (space.asked ?? []).filter((q) => q.aboutId === personId).map((q) => ({ id: q.id, text: q.text, aboutId: personId, by: q.by })),
    tree: gaps.filter((q) => !close.has(q.aboutId!)),
  };
}

/** Keep a question someone in the family asked about a person. */
export function addAskedQuestion(space: PersonalSpace, aboutId: string, text: string, by: string, now: string): PersonalSpace {
  const q = { id: newId('ask'), aboutId, text: text.trim(), by: by.trim() || 'Someone in the family', at: now };
  return { ...space, asked: [...(space.asked ?? []), q], updatedAt: now, log: [...space.log, { at: now, kind: 'space', itemId: q.id, summary: `${q.by} asked: ${q.text}` }] };
}
