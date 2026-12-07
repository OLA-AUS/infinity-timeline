// 🗂 Family records: everything brought into a family river (imported files, research, stories,
// sources, photos and files), each with who it's about and a way to open it. The full list is a
// family tool card; a person's page shows the records about them (RecordList with personId).
// Private to this device for now: read-only sharing with family members needs accounts and
// encrypted sync (docs/ROADMAP.md, Phase 1 backend). Logic in src/lib/familyRecords.ts.
import { useMemo, useState } from 'react';
import { fileKey } from '../lib/attachments';
import { familyRecords, RECORD_ICON, RECORD_LABEL, recordsAbout, type FamilyRecord, type RecordKind } from '../lib/familyRecords';
import type { PersonalSpace } from '../lib/personal';
import { useFileUrl } from '../lib/useFileUrl';

const day = (iso: string) => new Date(iso).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });

export function FamilyRecords({ space, onOpenPerson }: { space: PersonalSpace; onOpenPerson?: (id: string) => void }) {
  const records = useMemo(() => familyRecords(space), [space]);
  const [kind, setKind] = useState<RecordKind | 'all'>('all');
  const [find, setFind] = useState('');
  const counts = useMemo(() => {
    const m = new Map<RecordKind, number>();
    for (const r of records) m.set(r.kind, (m.get(r.kind) ?? 0) + 1);
    return m;
  }, [records]);
  const names = useMemo(() => new Map(space.people.map((p) => [p.id, p.name])), [space.people]);
  const q = find.trim().toLowerCase();
  const shown = records.filter((r) => (kind === 'all' || r.kind === kind) && (!q || r.title.toLowerCase().includes(q) || r.detail?.toLowerCase().includes(q) || r.personIds.some((id) => names.get(id)?.toLowerCase().includes(q))));
  return (
    <>
      <p className="muted small">Everything brought into this family river: imported books and tree files, research you accepted, stories, sources, and photos and files, each with who it’s about.</p>
      <p className="records-note small">🔒 Only on this device for now. Sharing these with family members to read (not change) needs accounts, which are planned. Until then, <b>Back up</b> at the top makes one file you can give them.</p>
      {!records.length && <p className="muted small">Nothing yet. Import a family book or tree file, add a story, or add photos and certificates in Photos & files.</p>}
      {records.length > 0 && (
        <>
          <div className="chips" role="group" aria-label="Show">
            <button className={kind === 'all' ? 'on' : ''} onClick={() => setKind('all')}>All {records.length}</button>
            {(Object.keys(RECORD_LABEL) as RecordKind[]).filter((k) => counts.get(k)).map((k) => (
              <button key={k} className={kind === k ? 'on' : ''} onClick={() => setKind(k)}>{RECORD_ICON[k]} {RECORD_LABEL[k]} {counts.get(k)}</button>
            ))}
          </div>
          <input type="search" className="find-person" value={find} onChange={(e) => setFind(e.target.value)} placeholder="Find a record or a name" aria-label="Find a record or a name" />
          <RecordList space={space} records={shown} names={names} onOpenPerson={onOpenPerson} />
        </>
      )}
    </>
  );
}

/** A person's records, for their page. */
export function PersonRecords({ space, personId, onOpenPerson }: { space: PersonalSpace; personId: string; onOpenPerson?: (id: string) => void }) {
  const records = useMemo(() => recordsAbout(familyRecords(space), personId), [space, personId]);
  const names = useMemo(() => new Map(space.people.map((p) => [p.id, p.name])), [space.people]);
  if (!records.length) return null;
  return (
    <section>
      <h4>Family records about them ({records.length})</h4>
      <RecordList space={space} records={records} names={names} self={personId} onOpenPerson={onOpenPerson} />
    </section>
  );
}

function RecordList({ space, records, names, self, onOpenPerson }: { space: PersonalSpace; records: FamilyRecord[]; names: Map<string, string>; self?: string; onOpenPerson?: (id: string) => void }) {
  const [limit, setLimit] = useState(self ? 8 : 30);
  return (
    <>
      <ul className="record-rows">
        {records.slice(0, limit).map((r) => {
          const who = r.personIds.filter((id) => id !== self);
          return (
            <li key={r.id}>
              <span className="record-icon" aria-hidden>{RECORD_ICON[r.kind]}</span>
              <span className="record-body">
                <b>{r.title}</b>
                {(r.detail || r.at) && <small className="excerpt">{[r.at && day(r.at), r.detail].filter(Boolean).join(' · ')}</small>}
                {who.length > 0 && (
                  <small className="excerpt">
                    About {who.slice(0, 4).map((id, i) => <span key={id}>{i ? ', ' : ''}{onOpenPerson ? <button className="linkish" onClick={() => onOpenPerson(id)}>{names.get(id)}</button> : names.get(id)}</span>)}
                    {who.length > 4 && ` and ${who.length - 4} more`}
                  </small>
                )}
              </span>
              <span className="row">
                {r.attachmentId && <OpenFile space={space} attachmentId={r.attachmentId} />}
                {r.url && <a className="btn" href={r.url} target="_blank" rel="noopener noreferrer">Open ↗</a>}
              </span>
            </li>
          );
        })}
      </ul>
      {records.length > limit && <button onClick={() => setLimit((n) => n + 30)}>Show more ({records.length - limit})</button>}
    </>
  );
}

function OpenFile({ space, attachmentId }: { space: PersonalSpace; attachmentId: string }) {
  const a = (space.attachments ?? []).find((x) => x.id === attachmentId);
  const url = useFileUrl(a ? fileKey(space.id, a.id) : undefined, 'full');
  if (!a) return null;
  if (!url) return null; // still loading, or not on this device (e.g. a backup restored without it)
  return <a className="btn" href={url} target="_blank" rel="noopener noreferrer" download={a.kind === 'photo' ? undefined : a.fileName}>Open</a>;
}
