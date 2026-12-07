// A space's photos and files ("Smith family resources"): portraits, scanned letters, a whole
// book, each with a short description and the people and events it's about. Photos of a person
// can become the picture beside their bubble. Everything stays on this device (IndexedDB);
// "Back up" in the space packs it all into one .zip.
import { useMemo, useState } from 'react';
import { attachmentsOf, fileKey, formatSize, KIND_ICON, totalSize } from '../lib/attachments';
import { storeFile, storeImageAs } from '../lib/attachmentFiles';
import { formatDate } from '../lib/dates';
import { parseDateText } from '../lib/dateInput';
import { archive, upsert, type PersonalAttachment, type PersonalSpace } from '../lib/personal';
import { useFileUrl } from '../lib/useFileUrl';
import { DateField } from './SpacesPanel';

const now = () => new Date().toISOString();
type Filter = 'all' | 'photo' | 'document' | 'other';

export function ResourcesHub({ space, onUpdate, about }: {
  space: PersonalSpace;
  onUpdate: (fn: (s: PersonalSpace) => PersonalSpace) => void;
  /** Only this person's or event's photos and files (and new uploads are tagged with them). */
  about?: { personId?: string; eventId?: string };
}) {
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [editing, setEditing] = useState<string | null>(null);
  const [filter, setFilter] = useState<Filter>('all');
  const all = useMemo(() => attachmentsOf(space, about), [space, about]);
  const shown = all.filter((a) => filter === 'all' || a.kind === filter || (filter === 'other' && !['photo', 'document'].includes(a.kind)));

  const upload = async (picked: FileList | null) => {
    const files = [...(picked ?? [])]; // copy now: the picker is cleared straight after
    if (!files.length) return;
    setError(null);
    let last: string | null = null;
    for (const [i, f] of files.entries()) {
      setBusy(`Saving ${i + 1} of ${files.length}: ${f.name}`);
      try {
        const a = await storeFile(space.id, f, { personIds: about?.personId ? [about.personId] : [], eventIds: about?.eventId ? [about.eventId] : [] });
        onUpdate((s) => upsert(s, 'attachment', a, now(), `Added ${a.kind} “${a.title}”`));
        last = a.id;
      } catch (e) {
        setError((e as Error).message);
      }
    }
    setBusy(null);
    if (files.length === 1 && last) setEditing(last); // straight to adding a description
  };

  const counts = { photo: all.filter((a) => a.kind === 'photo').length, document: all.filter((a) => a.kind === 'document').length };
  return (
    <div className="hub">
      <label className={`upload-drop ${busy ? 'busy' : ''}`}>
        <b>{busy ?? '＋ Add photos or files'}</b>
        <small>Portraits, certificates, letters, a scanned book… Kept only on this device.</small>
        <input type="file" multiple hidden disabled={!!busy} onChange={(e) => { void upload(e.target.files); e.target.value = ''; }} />
      </label>
      {error && <p className="form-error">{error}</p>}
      {all.length > 0 && (
        <div className="chip-picks hub-filter" role="group" aria-label="Show">
          {(['all', 'photo', 'document', 'other'] as Filter[]).map((f) => (
            <button key={f} className={`lane-chip ${filter === f ? 'on' : ''}`} onClick={() => setFilter(f)}>
              {f === 'all' ? `All ${all.length}` : f === 'photo' ? `Photos ${counts.photo}` : f === 'document' ? `Documents ${counts.document}` : 'Other'}
            </button>
          ))}
          {!about && <small className="muted">{formatSize(totalSize(space))} on this device</small>}
        </div>
      )}
      {all.length === 0 && !busy && <p className="muted small">Nothing here yet.</p>}
      <ul className="hub-list">
        {shown.map((a) => (
          <li key={a.id}>
            {editing === a.id ? (
              <AttachmentEdit space={space} a={a} onUpdate={onUpdate} onDone={() => setEditing(null)} />
            ) : (
              <AttachmentCard space={space} a={a} onUpdate={onUpdate} onEdit={() => setEditing(a.id)} onRemove={() => {
                if (confirm(`Remove “${a.title}”? It's kept in the space's history, and its file stays in your backups.`)) onUpdate((s) => archive(s, 'attachment', a.id, now()));
              }} />
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

function AttachmentCard({ space, a, onEdit, onRemove, onUpdate }: { space: PersonalSpace; a: PersonalAttachment; onEdit: () => void; onRemove: () => void; onUpdate?: (fn: (s: PersonalSpace) => PersonalSpace) => void }) {
  const thumb = useFileUrl(a.kind === 'photo' && !a.placeholder ? fileKey(space.id, a.id) : undefined);
  const [err, setErr] = useState('');
  // A photo the tree lists with no image yet: add the image here (it keeps its caption and people).
  const addImage = async (file: File | undefined) => {
    if (!file || !onUpdate) return;
    try {
      await storeImageAs(space.id, a.id, file, file.name);
      onUpdate((s) => {
        const cur = (s.attachments ?? []).find((x) => x.id === a.id);
        if (!cur) return s;
        const filled = { ...cur, fileName: file.name, mime: file.type || 'image/jpeg', size: file.size };
        delete filled.placeholder;
        return upsert(s, 'attachment', filled, now(), `Added the image for “${cur.title}”`);
      });
    } catch (e) {
      setErr((e as Error).message);
    }
  };
  if (a.placeholder) {
    const names = a.personIds.map((id) => space.people.find((p) => p.id === id)?.name).filter(Boolean);
    return (
      <div className="hub-card placeholder">
        <span className="hub-thumb" aria-hidden><span>🖼</span></span>
        <div className="hub-body">
          <b>{a.title}</b>
          <small className="muted">Listed in the tree, no image yet{a.source ? ` · ${a.source}` : ''}</small>
          {names.length > 0 && <small className="hub-tags">{names.join(' · ')}</small>}
          <div className="row wrap">
            {onUpdate && <label className="btn">Add the image<input type="file" accept="image/*,.heic" hidden onChange={(e) => { void addImage(e.target.files?.[0]); e.target.value = ''; }} /></label>}
            <button onClick={onEdit}>Edit</button>
            <button onClick={onRemove}>Remove</button>
          </div>
          {err && <small className="form-error">{err}</small>}
        </div>
      </div>
    );
  }
  const [open, setOpen] = useState(false);
  const names = a.personIds.map((id) => space.people.find((p) => p.id === id)?.name).filter(Boolean);
  const events = a.eventIds.map((id) => space.events.find((e) => e.id === id)?.title).filter(Boolean);
  const portraitOf = space.people.filter((p) => p.photoId === a.id && !p.archived).map((p) => p.name);
  return (
    <div className="hub-card">
      <button className="hub-thumb" onClick={() => setOpen(true)} aria-label={`Open ${a.title}`}>
        {thumb ? <img src={thumb} alt="" /> : <span>{KIND_ICON[a.kind]}</span>}
      </button>
      <div className="hub-body">
        <b>{a.title}</b>
        <small className="muted">{[a.date && formatDate(a.date), formatSize(a.size), portraitOf.length ? `photo of ${portraitOf.join(', ')}` : ''].filter(Boolean).join(' · ')}</small>
        {a.description && <p>{a.description}</p>}
        {(names.length > 0 || events.length > 0) && <small className="hub-tags">{[...names, ...events].join(' · ')}</small>}
        <div className="row wrap">
          <button onClick={() => setOpen(true)}>Open</button>
          <button onClick={onEdit}>Edit</button>
          <button onClick={onRemove}>Remove</button>
        </div>
      </div>
      {open && <Viewer space={space} a={a} onClose={() => setOpen(false)} />}
    </div>
  );
}

/** Full-size photo over everything; documents open in a new tab (or save, if the phone can't show them). */
function Viewer({ space, a, onClose }: { space: PersonalSpace; a: PersonalAttachment; onClose: () => void }) {
  const url = useFileUrl(fileKey(space.id, a.id), 'full');
  return (
    <div className="viewer" role="dialog" aria-label={a.title} onClick={onClose}>
      <button className="close" onClick={onClose} aria-label="Close">✕</button>
      {!url ? (
        <p className="muted">Loading… (if this doesn't appear, the file isn't on this device — restore it from a backup)</p>
      ) : a.kind === 'photo' ? (
        <img src={url} alt={a.description ?? a.title} onClick={(e) => e.stopPropagation()} />
      ) : (
        <div className="viewer-doc" onClick={(e) => e.stopPropagation()}>
          <span className="big-icon">{KIND_ICON[a.kind]}</span>
          <b>{a.title}</b>
          {a.description && <p>{a.description}</p>}
          <div className="row wrap">
            <a className="btn primary" href={url} target="_blank" rel="noopener">Open</a>
            <a className="btn" href={url} download={a.fileName}>Save to device</a>
          </div>
        </div>
      )}
      {a.kind === 'photo' && a.description && <p className="viewer-caption" onClick={(e) => e.stopPropagation()}>{a.description}</p>}
    </div>
  );
}

function AttachmentEdit({ space, a, onUpdate, onDone }: { space: PersonalSpace; a: PersonalAttachment; onUpdate: (fn: (s: PersonalSpace) => PersonalSpace) => void; onDone: () => void }) {
  const [title, setTitle] = useState(a.title);
  const [description, setDescription] = useState(a.description ?? '');
  const [when, setWhen] = useState(a.date ? formatDate(a.date) : '');
  const [people, setPeople] = useState<string[]>(a.personIds);
  const [events, setEvents] = useState<string[]>(a.eventIds);
  const [portraits, setPortraits] = useState<string[]>(space.people.filter((p) => p.photoId === a.id).map((p) => p.id));
  const livePeople = space.people.filter((p) => !p.archived);
  const liveEvents = space.events.filter((e) => !e.archived).sort((x, y) => x.date.best - y.date.best);
  const date = when.trim() ? parseDateText(when) : null;
  const toggle = (set: (f: (xs: string[]) => string[]) => void, id: string, on: boolean) => set((xs) => (on ? [...xs, id] : xs.filter((x) => x !== id)));

  const save = () => {
    onUpdate((s) => {
      let next = upsert(s, 'attachment', { ...a, title: title.trim() || a.title, description: description.trim() || undefined, date: date ?? undefined, personIds: people, eventIds: events }, now());
      // Photo beside their bubble: set for ticked people, cleared for anyone unticked.
      for (const p of next.people) {
        const want = portraits.includes(p.id) && people.includes(p.id);
        if (want && p.photoId !== a.id) next = upsert(next, 'person', { ...p, photoId: a.id }, now(), `Set ${p.name}’s photo`);
        if (!want && p.photoId === a.id) next = upsert(next, 'person', { ...p, photoId: undefined }, now(), `Cleared ${p.name}’s photo`);
      }
      return next;
    });
    onDone();
  };

  return (
    <form className="space-form hub-edit" onSubmit={(e) => { e.preventDefault(); save(); }}>
      <label className="field">Title <input value={title} onChange={(e) => setTitle(e.target.value)} /></label>
      <label className="field">Description <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={2} placeholder="e.g. The family history Grandad wrote, mostly before the research" /></label>
      <DateField label="When it was taken or written (optional)" value={when} onChange={setWhen} />
      {livePeople.length > 0 && (
        <fieldset className="field">
          <legend>Who it's about</legend>
          <div className="chip-picks">
            {livePeople.map((p) => (
              <label key={p.id} className="toggle"><input type="checkbox" checked={people.includes(p.id)} onChange={(e) => toggle(setPeople, p.id, e.target.checked)} />{p.name}</label>
            ))}
          </div>
        </fieldset>
      )}
      {a.kind === 'photo' && people.length > 0 && (
        <fieldset className="field">
          <legend>Show as their photo beside their bubble</legend>
          <div className="chip-picks">
            {people.map((id) => livePeople.find((p) => p.id === id)).filter(Boolean).map((p) => (
              <label key={p!.id} className="toggle"><input type="checkbox" checked={portraits.includes(p!.id)} onChange={(e) => toggle(setPortraits, p!.id, e.target.checked)} />{p!.name}</label>
            ))}
          </div>
        </fieldset>
      )}
      {liveEvents.length > 0 && (
        <fieldset className="field">
          <legend>Events it belongs with</legend>
          <div className="chip-picks scroll-picks">
            {liveEvents.map((e) => (
              <label key={e.id} className="toggle"><input type="checkbox" checked={events.includes(e.id)} onChange={(ev) => toggle(setEvents, e.id, ev.target.checked)} /><small>{formatDate(e.date)}</small> {e.title}</label>
            ))}
          </div>
        </fieldset>
      )}
      <div className="row wrap">
        <button type="submit" className="primary">Save</button>
        <button type="button" onClick={onDone}>Cancel</button>
      </div>
    </form>
  );
}

/** A person's round photo (or their initials) for lists. */
export function PersonAvatar({ space, personId, size = 32 }: { space: PersonalSpace; personId: string; size?: number }) {
  const p = space.people.find((x) => x.id === personId);
  const has = p?.photoId && (space.attachments ?? []).some((a) => a.id === p.photoId && !a.archived && a.kind === 'photo');
  const url = useFileUrl(has ? fileKey(space.id, p!.photoId!) : undefined);
  const initials = (p?.name ?? '?').split(/\s+/).map((w) => w[0]).slice(0, 2).join('').toUpperCase();
  return url ? (
    <img className="avatar" src={url} alt="" style={{ width: size, height: size }} />
  ) : (
    <span className="avatar initials" style={{ width: size, height: size, background: space.color }}>{initials}</span>
  );
}
