// Family records: everything brought into a family river, in one list, with who each is about.
//   imported files   each import (a book read by an AI chat, a GEDCOM file), with the stored copy
//                    of the file and the people it added
//   research         findings accepted from AI research (their sources, and different dates
//                    proposed for an event)
//   stories          memories told by relatives
//   sources          certificates, registers, letters and other sources in the tree
//   photos & files   everything else in Photos & files
// Shown as the "Family records" card and on each person's page. Today it's private to this
// device; read-only sharing with family members needs accounts and encrypted sync (backend).
//
// Pure; tested in familyRecords.test.ts.
import { AI_CLAIMANT } from './familyResearch';
import type { PersonalSpace } from './personal';

export type RecordKind = 'import' | 'research' | 'story' | 'source' | 'file';

export interface FamilyRecord {
  id: string;
  kind: RecordKind;
  title: string;
  detail?: string;
  /** When it was added (ISO), if known. */
  at?: string;
  personIds: string[];
  /** A file kept on this device, to open. */
  attachmentId?: string;
  url?: string;
}

export const RECORD_LABEL: Record<RecordKind, string> = { import: 'Imported files', research: 'Research', story: 'Stories', source: 'Sources', file: 'Photos & files' };
export const RECORD_ICON: Record<RecordKind, string> = { import: '📖', research: '🔍', story: '💬', source: '📜', file: '📎' };

const live = <T extends { archived?: boolean }>(xs: T[] | undefined) => (xs ?? []).filter((x) => !x.archived);
const AI_NOTE = `Found by ${AI_CLAIMANT}`;
const clip = (s: string, n: number) => (s.length > n ? `${s.slice(0, n - 1).trimEnd()}…` : s);
const kb = (bytes: number) => (bytes >= 1024 * 1024 ? `${(bytes / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`);

/** Every record in the space, newest first (records with no date after those with one). */
export function familyRecords(space: PersonalSpace): FamilyRecord[] {
  const people = new Set(live(space.people).map((p) => p.id));
  const events = live(space.events);
  const eventPeople = new Map(events.map((e) => [e.id, e.peopleIds]));
  // Who each source is about: the people of every event, link and date proposal citing it.
  const about = new Map<string, Set<string>>();
  const cite = (sourceId: string, ids: string[] | undefined) => {
    const s = about.get(sourceId) ?? new Set<string>();
    for (const id of ids ?? []) s.add(id);
    about.set(sourceId, s);
  };
  for (const e of events) for (const s of e.sourceIds) cite(s, e.peopleIds);
  for (const l of live(space.links)) for (const s of l.sourceIds) cite(s, eventPeople.get(l.from));
  for (const pr of live(space.proposals)) for (const ev of pr.evidence) cite(ev.sourceId, eventPeople.get(pr.eventId));
  const whoOf = (ids: Iterable<string>) => [...new Set(ids)].filter((id) => people.has(id));

  const imports = space.imports ?? [];
  const importFiles = new Set(imports.flatMap((r) => r.attachmentIds ?? []));
  const importSources = new Set(imports.map((r) => r.sourceId).filter(Boolean));
  // The document's own source record (a bundle's S0, a GEDCOM's book source) is the import itself.
  const importTitles = new Set(imports.map((r) => r.title?.toLowerCase()).filter(Boolean));
  const out: FamilyRecord[] = [];

  for (const r of imports) {
    out.push({
      id: `import:${r.id}`,
      kind: 'import',
      title: r.title || r.fileName,
      detail: [
        r.kind === 'gedcom' ? 'Family-tree file' : r.kind === 'photos' ? 'Photos' : 'Read by an AI chat',
        r.counts.people ? `${r.counts.people} people, ${r.counts.families} families, ${r.counts.events} events` : '',
        r.photos && r.photos.linked + r.photos.matched ? `${r.photos.linked + r.photos.matched} photos` : '',
        r.title && r.title !== r.fileName ? r.fileName : '',
      ].filter(Boolean).join(' · '),
      at: r.at,
      personIds: whoOf(live(space.people).filter((p) => p.importId === r.id).map((p) => p.id)),
      ...(r.attachmentIds?.[0] ? { attachmentId: r.attachmentIds[0] } : {}),
    });
  }

  for (const s of live(space.sources)) {
    if (importSources.has(s.id) || importTitles.has(s.title.toLowerCase())) continue;
    const research = (s.note ?? '').includes(AI_NOTE);
    out.push({
      id: `source:${s.id}`,
      kind: research ? 'research' : 'source',
      title: s.title,
      detail: [s.year, s.note && clip(s.note.replace(` · ${AI_NOTE}`, '').replace(AI_NOTE, ''), 120)].filter(Boolean).join(' · ') || undefined,
      personIds: whoOf([...(about.get(s.id) ?? []), ...(s.authorId ? [s.authorId] : [])]),
      ...(s.url ? { url: s.url } : {}),
    });
  }

  for (const pr of live(space.proposals)) {
    if (pr.claimantName !== AI_CLAIMANT) continue;
    const ev = events.find((e) => e.id === pr.eventId);
    if (!ev) continue;
    out.push({ id: `proposal:${pr.id}`, kind: 'research', title: `A different date for “${ev.title}”`, detail: pr.note, personIds: whoOf(ev.peopleIds) });
  }

  for (const st of live(space.stories)) {
    out.push({
      id: `story:${st.id}`,
      kind: 'story',
      title: clip(st.text.replace(/\s+/g, ' '), 90),
      detail: `Told by ${st.toldBy}`,
      at: st.recordedAt,
      personIds: whoOf([...(eventPeople.get(st.eventId) ?? []), ...(st.toldById ? [st.toldById] : [])]),
    });
  }

  for (const a of live(space.attachments)) {
    if (importFiles.has(a.id)) continue;
    out.push({
      id: `file:${a.id}`,
      kind: 'file',
      title: a.title,
      detail: [a.description && clip(a.description, 100), a.placeholder ? 'listed in the tree, no image yet' : `${a.fileName} · ${kb(a.size)}`].filter(Boolean).join(' · '),
      at: a.addedAt,
      personIds: whoOf([...a.personIds, ...a.eventIds.flatMap((id) => eventPeople.get(id) ?? [])]),
      ...(a.placeholder ? {} : { attachmentId: a.id }),
    });
  }

  return out.sort((a, b) => (b.at ?? '').localeCompare(a.at ?? ''));
}

/** The records about one person. */
export const recordsAbout = (records: FamilyRecord[], personId: string) => records.filter((r) => r.personIds.includes(personId));
