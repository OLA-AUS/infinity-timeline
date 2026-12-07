// The "My spaces" drawer: personal timelines (Family, Diary, Friends, Work, your own) that only live
// in this browser. Create a space, add people, events and sources, import a family tree
// (GEDCOM), show or hide each space's lane, and export / import a space as a file.
//
// All editing goes through the pure functions in src/lib/personal.ts, which keep every
// earlier version in the space's history. Nothing here uploads anything.
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import type { FuzzyDate, SourceType } from '../types';
import { formatDate } from '../lib/dates';
import { parseDateText } from '../lib/dateInput';
import { importGedcom } from '../lib/gedcom';
import { issueCounts, reviewIssues } from '../lib/importStage';
import { planPhotos } from '../lib/photoImport';
import { FAMILY_KIND_COLOR } from '../lib/time';
import { attachmentsOf, packSpace, unpackSpace, ZIP_SUFFIX } from '../lib/attachments';
import { readSpaceFiles, restoreSpaceFiles, storeFile } from '../lib/attachmentFiles';
import { PersonAvatar, ResourcesHub } from './ResourcesHub';
import { FamilyTools } from './FamilyTools';
import type { WorldIndex } from '../lib/familyLinks';
import { dayText, entryTitle, isSealed, presetFor, RELEASE_CHOICES, releaseExample, releaseLabel, sealText, SPACE_PRESETS, TOP_PRESETS, type SpacePreset } from '../lib/spacePresets';
import {
  FAMILY_EVENT_KINDS,
  type FamilyEventKind,
  addMany,
  archive,
  createSpace,
  exportFileName,
  exportSpace,
  importSpace,
  newId,
  pid,
  SPACE_KIND_LABEL,
  updateSpace,
  upsert,
  type PersonalSpace,
  type SpaceKind,
} from '../lib/personal';

const now = () => new Date().toISOString();

/** Source types people are likely to have at home, in plain words. */
export const PERSONAL_SOURCE_TYPES: { type: SourceType; label: string }[] = [
  { type: 'primary_document', label: 'Certificate, letter, record or photo' },
  { type: 'book', label: 'Book or written family history' },
  { type: 'journalism', label: 'Newspaper or magazine' },
  { type: 'reference_work', label: 'Family-tree website or index' },
  { type: 'social_post', label: 'Social media post' },
];

interface Props {
  spaces: PersonalSpace[];
  /** Open at a space (and one of its Add forms) rather than the list. */
  start?: { spaceId: string; add?: 'event' | 'person' | 'source' | 'resource' } | null;
  storageError: string | null;
  onAdd: (space: PersonalSpace) => void;
  onUpdate: (id: string, change: (s: PersonalSpace) => PersonalSpace) => void;
  onRemove: (id: string) => void;
  /** Fly to an event on the river (river-wide id). */
  onShowEvent: (eventId: string) => void;
  /** Slide the camera over to a space's lane. */
  onGoToLane: (spaceId: string) => void;
  /** Family tools: the public-river index (null until loaded), asked for when a family river opens. */
  world?: WorldIndex | null;
  onNeedWorld?: () => void;
  /** Open a person's page. */
  onOpenPerson?: (spaceId: string, personId: string) => void;
  /** Fly to a public-river event. */
  onGoToWorld?: (worldId: string) => void;
  onClose: () => void;
}

export function SpacesPanel({ spaces, start, storageError, onAdd, onUpdate, onRemove, onShowEvent, onGoToLane, world = null, onNeedWorld, onOpenPerson, onGoToWorld, onClose }: Props) {
  const [openId, setOpenId] = useState<string | null>(start?.spaceId ?? null);
  useEffect(() => { if (start?.spaceId) setOpenId(start.spaceId); }, [start]);
  const open = spaces.find((s) => s.id === openId);
  return (
    <div className="panel spaces-panel" role="dialog" aria-label="My spaces">
      <button className="close" onClick={onClose} aria-label="Close">✕</button>
      {open ? (
        <SpaceDetail space={open} start={start?.spaceId === open.id ? start.add : undefined} onBack={() => setOpenId(null)} onUpdate={(fn) => onUpdate(open.id, fn)} onRemove={() => { onRemove(open.id); setOpenId(null); }} onShowEvent={onShowEvent} onGoToLane={() => onGoToLane(open.id)} family={{ world, onNeedWorld, onOpenPerson: onOpenPerson && ((pid) => onOpenPerson(open.id, pid)), onGoToWorld }} />
      ) : (
        <SpaceList spaces={spaces} onAdd={onAdd} onOpen={setOpenId} onUpdate={onUpdate} onGoToLane={onGoToLane} />
      )}
      <p className="privacy-note">
        🔒 Stored only in this browser, on this device. Nothing is uploaded — no account, no analytics. Export a
        space to keep a backup or move it to another device.
      </p>
      {storageError && <p className="form-error">{storageError}</p>}
    </div>
  );
}

function SpaceList({ spaces, onAdd, onOpen, onUpdate, onGoToLane }: {
  spaces: PersonalSpace[];
  onAdd: (s: PersonalSpace) => void;
  onOpen: (id: string) => void;
  onUpdate: Props['onUpdate'];
  onGoToLane: (id: string) => void;
}) {
  const [name, setName] = useState('');
  const [kind, setKind] = useState<SpaceKind>('family');
  const [error, setError] = useState<string | null>(null);

  const readFile = async (file: File | undefined) => {
    if (!file) return;
    setError(null);
    try {
      if (/\.zip$/i.test(file.name) || file.type.includes('zip')) {
        // A full backup: the space plus its photos and files.
        const { json, files } = unpackSpace(new Uint8Array(await file.arrayBuffer()));
        const space = importSpace(json, spaces, now());
        onAdd(space);
        await restoreSpaceFiles(space, files);
      } else {
        onAdd(importSpace(await file.text(), spaces, now()));
      }
    } catch (e) {
      setError((e as Error).message);
    }
  };

  return (
    <>
      <div className="kicker">Personal rivers · only on this device</div>
      <h3>My rivers</h3>
      <p className="muted small">Each river is its own lane beside the world river. Its events cluster, expand and link to world history like any other.</p>
      {spaces.length === 0 && <p className="muted">No rivers yet. Pick a kind below and add one.</p>}
      <ul className="space-list">
        {spaces.map((s) => (
          <li key={s.id}>
            <i className="space-dot" style={{ background: s.color }} />
            <button className="space-name" onClick={() => onOpen(s.id)}>
              <b>{s.name}</b>
              <small>{presetFor(s.kind).icon} {SPACE_KIND_LABEL[s.kind]} · {presetFor(s.kind).add === 'entry' ? count(s.events, presetFor(s.kind).item.toLowerCase(), presetFor(s.kind).items.toLowerCase()) : `${count(s.events, 'event')} · ${count(s.people, 'person', 'people')}`}</small>
            </button>
            <label className="toggle" title="Show this space's lane on the river">
              <input type="checkbox" checked={!s.hidden} onChange={(e) => onUpdate(s.id, (sp) => updateSpace(sp, { hidden: !e.target.checked }, now()))} />
              Show
            </label>
            {!s.hidden && <button onClick={() => onGoToLane(s.id)} title="Show this space as the full river">Open river</button>}
          </li>
        ))}
      </ul>

      <form className="space-form" onSubmit={(e) => {
        e.preventDefault();
        const made = createSpace(name || presetFor(kind).label, kind, now(), spaces.map((s) => s.color));
        onAdd(made);
        setName('');
        onOpen(made.id); // straight in, ready to add people, events or entries
      }}>
        <h4>New river</h4>
        <label className="field">
          <span>Kind of river</span>
          <select value={kind} onChange={(e) => setKind(e.target.value as SpaceKind)} aria-label="Kind of river">
            <optgroup label="Most used">
              {SPACE_PRESETS.slice(0, TOP_PRESETS).map((p) => <option key={p.kind} value={p.kind}>{p.icon} {p.label}</option>)}
            </optgroup>
            <optgroup label="More">
              {SPACE_PRESETS.slice(TOP_PRESETS).map((p) => <option key={p.kind} value={p.kind}>{p.icon} {p.label}</option>)}
            </optgroup>
          </select>
        </label>
        <PresetExplain preset={presetFor(kind)} />
        <div className="row">
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder={presetFor(kind).namePlaceholder} aria-label="Name of the river" />
          <button type="submit" className="primary">＋ Add river</button>
        </div>
      </form>

      <div className="space-form">
        <h4>Import a space from a file</h4>
        <p className="muted small">A backup (.zip, with photos and files) or a space file (.json).</p>
        <input type="file" accept=".zip,application/zip,.json,application/json" onChange={(e) => { void readFile(e.target.files?.[0]); e.target.value = ''; }} aria-label="Space backup or file to import" />
        {error && <p className="form-error">{error}</p>}
      </div>
    </>
  );
}

/** What the chosen kind of river is for, what it includes and how it's drawn. */
function PresetExplain({ preset }: { preset: SpacePreset }) {
  return (
    <div className="preset-explain" aria-live="polite">
      <p><span className="preset-icon" aria-hidden>{preset.icon}</span> <b>{preset.label}:</b> {preset.blurb}</p>
      <ul>{preset.includes.map((x) => <li key={x}>{x}</li>)}</ul>
      <p className="muted small">
        {preset.line ? 'Opened full width, it’s one line down the middle with everything on it.' : preset.kind === 'family' ? 'Opened full width, each person is a lifeline.' : `Opened full width, ${preset.people ? preset.people.toLowerCase() : 'people'} are threads alongside each other.`}{' '}
        It stays on this device only. Back it up from its page.
      </p>
    </div>
  );
}

const count = (xs: { archived?: boolean }[], one: string, many = `${one}s`) => {
  const n = xs.filter((x) => !x.archived).length;
  return `${n} ${n === 1 ? one : many}`;
};

/** Text box for a date, with a live preview of how it will be read. */
export function DateField({ label, value, onChange, required = false }: { label: string; value: string; onChange: (v: string) => void; required?: boolean }) {
  const parsed = value.trim() ? parseDateText(value) : null;
  return (
    <label className="field">
      <span>{label}</span>
      <input value={value} onChange={(e) => onChange(e.target.value)} placeholder="1962 · May 1962 · around 1920 · 1918..1922" required={required} />
      <small className={value.trim() && !parsed ? 'form-error' : 'muted'}>
        {!value.trim() ? (required ? 'Exact or fuzzy — vague dates glow as a span.' : 'Optional.') : parsed ? `Reads as ${formatDate(parsed)}${parsed.latest - parsed.earliest > 1.01 ? ' · glows as a span' : ''}` : 'Can’t read that — try 1962, May 1962, around 1920 or 1918..1922.'}
      </small>
    </label>
  );
}

/** A fold-out section. `open` only sets how it starts, so adding things never snaps it shut. */
function Section({ title, children, open = false, refEl }: { title: string; children: ReactNode; open?: boolean; refEl?: (el: HTMLDetailsElement | null) => void }) {
  const startOpen = useRef(open);
  return (
    <details className="space-section" ref={(el) => { if (el && startOpen.current) { el.open = true; startOpen.current = false; } refEl?.(el); }}>
      <summary>{title}</summary>
      {children}
    </details>
  );
}

type AddWhat = 'event' | 'person' | 'source' | 'resource';

interface FamilyHooks {
  world: WorldIndex | null;
  onNeedWorld?: () => void;
  onOpenPerson?: (personId: string) => void;
  onGoToWorld?: (worldId: string) => void;
}

function SpaceDetail({ space, start, onBack, onUpdate, onRemove, onShowEvent, onGoToLane, family }: {
  space: PersonalSpace;
  /** Open straight at one of the Add forms (e.g. from "＋ Add to Family"). */
  start?: AddWhat;
  onBack: () => void;
  onUpdate: (fn: (s: PersonalSpace) => PersonalSpace) => void;
  onRemove: () => void;
  onShowEvent: (eventId: string) => void;
  onGoToLane: () => void;
  family: FamilyHooks;
}) {
  const people = space.people.filter((p) => !p.archived);
  const events = useMemo(() => space.events.filter((e) => !e.archived).sort((a, b) => a.date.best - b.date.best), [space.events]);
  const sources = space.sources.filter((s) => !s.archived);
  const preset = presetFor(space.kind);
  const entryMode = preset.add === 'entry';
  const [message, setMessage] = useState<string | null>(null);
  const [findPerson, setFindPerson] = useState('');
  const shownPeople = findPerson.trim() ? people.filter((p) => p.name.toLowerCase().includes(findPerson.trim().toLowerCase())) : people;
  // The quick "＋ Event / ＋ Person / ＋ Source" buttons open that section and scroll to its form.
  const sections = useRef<Partial<Record<AddWhat, HTMLDetailsElement | null>>>({});
  const showAdd = (what: AddWhat) => {
    const el = sections.current[what];
    if (!el) return;
    el.open = true;
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setTimeout(() => el.querySelector<HTMLInputElement>('input, textarea')?.focus({ preventScroll: true }), 350);
  };
  useEffect(() => { if (start) showAdd(start); }, [start]); // eslint-disable-line react-hooks/exhaustive-deps
  const familyTools = space.kind === 'family' && !!family.onOpenPerson;
  // "2 to check" badges on people (family rivers only).
  const toCheck = useMemo(() => (space.kind === 'family' ? issueCounts(reviewIssues(space, new Date().getFullYear())) : new Map<string, number>()), [space]);
  useEffect(() => { if (familyTools) family.onNeedWorld?.(); }, [familyTools]); // eslint-disable-line react-hooks/exhaustive-deps

  // Back up: one .zip with the space and every photo and file (a complete offline copy), or the
  // plain .json file when there are no files.
  const download = async () => {
    const save = (blob: Blob, name: string) => {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = name;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    };
    if (!(space.attachments ?? []).length) {
      save(new Blob([exportSpace(space, now())], { type: 'application/json' }), exportFileName(space));
      return;
    }
    setMessage('Packing photos and files…');
    try {
      const { zip, missing } = packSpace(space, await readSpaceFiles(space), now());
      save(new Blob([zip as Uint8Array<ArrayBuffer>], { type: 'application/zip' }), exportFileName(space).replace(/\.json$/, '').replace(/\.infinity-space$/, '') + ZIP_SUFFIX);
      setMessage(missing.length ? `Backed up. Not on this device, so not included: ${missing.join(', ')}.` : 'Backed up, with every photo and file.');
    } catch (e) {
      setMessage(`Couldn’t make the backup: ${(e as Error).message}`);
    }
  };
  // A person's photo, straight from their row (or the Add person form).
  const setPhoto = async (personId: string, file: File | undefined) => {
    if (!file) return;
    try {
      const a = await storeFile(space.id, file, { personIds: [personId] });
      onUpdate((s) => {
        const next = upsert(s, 'attachment', a, now(), `Added photo “${a.title}”`);
        const p = next.people.find((x) => x.id === personId);
        return p ? upsert(next, 'person', { ...p, photoId: a.id }, now(), `Set ${p.name}’s photo`) : next;
      });
    } catch (e) {
      setMessage((e as Error).message);
    }
  };

  const gedcom = async (file: File | undefined) => {
    if (!file) return;
    try {
      const r = importGedcom(await file.text(), new Date().getFullYear(), now());
      // Photos the file lists, kept as "no image yet" (add the images in Photos & files).
      const listed = planPhotos({ media: r.media, images: [], people: r.people, now: now(), newId }).attachments;
      onUpdate((s) => addMany(s, { person: r.people, event: r.events, source: r.sources, story: r.stories, attachment: listed }, now(), `Imported ${file.name}: ${r.people.length} people, ${r.events.length} events, ${r.stories.length} stories, ${r.sources.length} source(s)`));
      const living = r.people.filter((p) => p.living).length;
      const n = (k: number, one: string, many: string) => `${k} ${k === 1 ? one : many}`;
      setMessage(`Imported ${n(r.people.length, 'person', 'people')}, ${n(r.events.length, 'event', 'events')}, ${n(r.stories.length, 'story', 'stories')} and ${n(r.sources.length, 'source', 'sources')}.${living ? ` ${living} may be living — they stay private.` : ''}${r.skipped.length ? ` Skipped ${r.skipped.length}: ${r.skipped.slice(0, 3).join(' ')}${r.skipped.length > 3 ? ' …' : ''}` : ''}`);
    } catch (e) {
      setMessage((e as Error).message);
    }
  };

  const del = () => {
    const ok = window.confirm(`Permanently delete “${space.name}” from this device? This can’t be undone. Export it first if you want a copy.`);
    if (ok) onRemove();
  };

  return (
    <>
      <button className="back" onClick={onBack}>← All spaces</button>
      <div className="kicker"><i className="space-dot" style={{ background: space.color }} /> {presetFor(space.kind).icon} {SPACE_KIND_LABEL[space.kind]} · only on this device</div>
      <h3>{space.name}</h3>
      <div className="row wrap">
        <label className="toggle"><input type="checkbox" checked={!space.hidden} onChange={(e) => onUpdate((s) => updateSpace(s, { hidden: !e.target.checked }, now()))} /> Show lane</label>
        {!space.hidden && <button onClick={onGoToLane}>Open river</button>}
        <button onClick={() => void download()} title="One file with everything, photos included">Back up</button>
      </div>
      <div className="quick-add" role="group" aria-label="Add to this space">
        <button className="primary" onClick={() => showAdd('event')}>＋ {preset.item}</button>
        {preset.people && !entryMode && <button className="primary" onClick={() => showAdd('person')}>＋ Person</button>}
        <button className="primary" onClick={() => showAdd('resource')}>＋ Photo / file</button>
        {preset.people && entryMode && <button onClick={() => showAdd('person')}>＋ Person</button>}
        {preset.sources && <button onClick={() => showAdd('source')}>＋ Source</button>}
      </div>
      {message && <p className="form-note">{message}</p>}

      {familyTools && (
        <FamilyTools
          space={space}
          world={family.world}
          onUpdate={onUpdate}
          onOpenPerson={family.onOpenPerson!}
          onShowEvent={onShowEvent}
          onGoToWorld={(id) => family.onGoToWorld?.(id)}
        />
      )}

      {entryMode && (
        <Section title={`${preset.items} (${events.length})`} open refEl={(el) => { sections.current.event = el; }}>
          <AddEntry space={space} preset={preset} onUpdate={onUpdate} onMessage={setMessage} onAdded={(id) => !space.hidden && onShowEvent(pid(space.id, id))} />
          <ul className="item-list diary-list">
            {[...events].reverse().map((e) => isSealed(e) ? (
              <li key={e.id}>
                <span><small>{formatDate(e.date)} · 🔒 sealed until {formatDate(e.opensOn!)}</small> <b>{e.title}</b>{e.forName && <small className="excerpt">For {e.forName}</small>}
                  <details className="read-anyway"><summary>Read it anyway</summary><p className="small">{e.summary}</p></details></span>
              </li>
            ) : (
              <li key={e.id}>
                <span><small>{formatDate(e.date)}{e.place ? ` · 📍 ${e.place}` : ''}{preset.release ? ` · ${sealText(e.date, space.release?.years)}` : ''}{e.forName ? ` · for ${e.forName}` : ''}</small>{' '}
                  {/* An untitled entry's title is just its first words, so show the words once. */}
                  {!e.summary.startsWith(e.title.replace(/…$/, '')) && <b>{e.title}</b>}
                  {e.summary && e.summary !== e.title && <small className="excerpt">{e.summary.length > 140 ? `${e.summary.slice(0, 140)}…` : e.summary}</small>}</span>
                {!space.hidden && <button onClick={() => onShowEvent(pid(space.id, e.id))}>Show</button>}
              </li>
            ))}
          </ul>
        </Section>
      )}
      {preset.release && (
        <Section title={`Open to the public later: ${space.release?.years ? `after ${space.release.years} years` : 'never'}`}>
          <Release space={space} onUpdate={onUpdate} />
        </Section>
      )}

      {!entryMode && <Section title={`${preset.items} (${events.length})`} open refEl={(el) => { sections.current.event = el; }}>
        <AddEvent space={space} onUpdate={onUpdate} onAdded={(id) => !space.hidden && onShowEvent(pid(space.id, id))} />
        <ul className="item-list">
          {events.map((e) => (
            <li key={e.id}>
              <span><small>{formatDate(e.date)}</small> {e.title}</span>
              {!space.hidden && <button onClick={() => onShowEvent(pid(space.id, e.id))}>Show</button>}
            </li>
          ))}
        </ul>
      </Section>}

      {preset.people && <Section title={`${preset.people} (${people.length})`} open={space.kind === 'family' && people.length === 0} refEl={(el) => { sections.current.person = el; }}>
        <AddPerson people={space.people.filter((p) => !p.archived)} onAdd={(p, photo) => { onUpdate((s) => upsert(s, 'person', p, now())); if (photo) void setPhoto(p.id, photo); }} />
        {people.length > 12 && <input type="search" className="find-person" value={findPerson} onChange={(e) => setFindPerson(e.target.value)} placeholder={`Find someone among ${people.length}…`} aria-label="Find a person" />}
        <ul className="item-list">
          {shownPeople.map((p) => (
            <li key={p.id} className={p.checked === false ? 'unchecked' : undefined}>
              <PersonAvatar space={space} personId={p.id} />
              <span>{family.onOpenPerson ? <button className="linkish person-link" onClick={() => family.onOpenPerson!(p.id)}>{p.name}</button> : p.name} {p.born && <small>b. {formatDate(p.born)}</small>} {p.died && <small>d. {formatDate(p.died)}</small>} {p.living && <small className="living">living · private</small>}
                {(toCheck.get(p.id) ?? 0) > 0 && <small className="badge" title="Open them to see what to check">{toCheck.get(p.id)} to check</small>}
                {p.checked === false && <small className="unchecked-note">not yet checked</small>}</span>
              <label className="btn" title={`Choose ${p.name}’s photo`}>📷<input type="file" accept="image/*" hidden onChange={(e) => { void setPhoto(p.id, e.target.files?.[0]); e.target.value = ''; }} /></label>
              <button onClick={() => onUpdate((s) => archive(s, 'person', p.id, now()))} aria-label={`Remove ${p.name}`}>Remove</button>
            </li>
          ))}
        </ul>
      </Section>}

      <Section title={`Photos & files (${attachmentsOf(space).length})`} refEl={(el) => { sections.current.resource = el; }}>
        <ResourcesHub space={space} onUpdate={onUpdate} />
      </Section>

      {preset.sources && <Section title={`Sources (${sources.length})`} refEl={(el) => { sections.current.source = el; }}>
        <AddSource people={people} onAdd={(src) => onUpdate((s) => upsert(s, 'source', src, now()))} />
        <ul className="item-list">
          {sources.map((s) => (
            <li key={s.id}>
              <span>{s.title} <small>{PERSONAL_SOURCE_TYPES.find((t) => t.type === s.type)?.label ?? s.type}{s.year ? ` · ${s.year}` : ''}</small></span>
            </li>
          ))}
        </ul>
      </Section>}

      {preset.gedcom && !familyTools && <Section title="Import a family tree (GEDCOM)">
        <p className="muted small">A .ged file from Ancestry, FamilySearch, MyHeritage, Gramps and others. Births, marriages and deaths become events; everyone becomes a person. It stays on this device.</p>
        <input type="file" accept=".ged,.gedcom,text/plain" onChange={(e) => { void gedcom(e.target.files?.[0]); e.target.value = ''; }} aria-label="GEDCOM file to import" />
      </Section>}

      <Section title={`History (${space.log.length} changes)`}>
        <p className="muted small">Every change is kept, with the version before it. Removing something archives it.</p>
        <ol className="history">
          {[...space.log].reverse().slice(0, 30).map((l, i) => (
            <li key={i}><small>{new Date(l.at).toLocaleString()}</small> {l.summary}</li>
          ))}
        </ol>
      </Section>

      <button className="danger" onClick={del}>Delete this space from this device…</button>
    </>
  );
}

function AddEvent({ space, onUpdate, onAdded }: { space: PersonalSpace; onUpdate: (fn: (s: PersonalSpace) => PersonalSpace) => void; onAdded: (id: string) => void }) {
  const [title, setTitle] = useState('');
  const [when, setWhen] = useState('');
  const [summary, setSummary] = useState('');
  const [who, setWho] = useState<string[]>([]);
  const [newPerson, setNewPerson] = useState('');
  const [kind, setKind] = useState<FamilyEventKind>('other');
  const people = space.people.filter((p) => !p.archived);
  const date = parseDateText(when);

  const submit = () => {
    if (!title.trim() || !date) return;
    const id = newId('event');
    const added = newPerson.trim() ? { id: newId('person'), name: newPerson.trim() } : null;
    onUpdate((s) => {
      let next = added ? upsert(s, 'person', added, now()) : s;
      next = upsert(next, 'event', { id, title: title.trim(), date, summary: summary.trim(), peopleIds: [...who, ...(added ? [added.id] : [])], sourceIds: [], ...(kind !== 'other' ? { kind } : {}) }, now());
      return next;
    });
    setTitle(''); setWhen(''); setSummary(''); setWho([]); setNewPerson(''); setKind('other');
    onAdded(id);
  };

  return (
    <form className="space-form" onSubmit={(e) => { e.preventDefault(); submit(); }}>
      <h4>Add an event</h4>
      <label className="field"><span>What happened</span><input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Grandad enlists" required /></label>
      <DateField label="When" value={when} onChange={setWhen} required />
      <fieldset className="field">
        <legend>Kind</legend>
        <div className="chip-picks">
          {FAMILY_EVENT_KINDS.map((k) => (
            <label key={k} className="toggle"><input type="radio" name="ev-kind" checked={kind === k} onChange={() => setKind(k)} />
              {k !== 'other' && <span className="space-dot" style={{ background: FAMILY_KIND_COLOR[k] }} />} {KIND_LABEL[k]}
            </label>
          ))}
        </div>
        {(kind === 'marriage' || kind === 'divorce') && <small className="muted">Tick both partners below, so their lifelines {kind === 'marriage' ? 'join' : 'part'}.</small>}
      </fieldset>
      <fieldset className="field">
        <legend>Who was there</legend>
        <div className="chip-picks">
          {people.map((p) => (
            <label key={p.id} className="toggle"><input type="checkbox" checked={who.includes(p.id)} onChange={(e) => setWho((w) => (e.target.checked ? [...w, p.id] : w.filter((x) => x !== p.id)))} />{p.name}</label>
          ))}
        </div>
        <input value={newPerson} onChange={(e) => setNewPerson(e.target.value)} placeholder="Someone new (name)" aria-label="New person" />
      </fieldset>
      <label className="field"><span>Notes</span><textarea value={summary} onChange={(e) => setSummary(e.target.value)} rows={2} /></label>
      <button type="submit" className="primary" disabled={!title.trim() || !date}>Add event</button>
    </form>
  );
}

/** A diary entry: a day (today unless changed), the words, and any photos or files with it. */
function AddEntry({ space, preset, onUpdate, onAdded, onMessage }: { space: PersonalSpace; preset: SpacePreset; onUpdate: (fn: (s: PersonalSpace) => PersonalSpace) => void; onAdded: (id: string) => void; onMessage: (m: string | null) => void }) {
  const [when, setWhen] = useState(() => dayText(new Date()));
  const [title, setTitle] = useState('');
  const [text, setText] = useState('');
  const [files, setFiles] = useState<File[]>([]);
  const [saving, setSaving] = useState(false);
  const [place, setPlace] = useState('');
  const [forName, setForName] = useState('');
  const [opens, setOpens] = useState('');
  const date = parseDateText(when, 'documented');
  const opensOn = preset.sealed ? parseDateText(opens, 'documented') : null;
  const ok = !!text.trim() && !!date && !saving && (!preset.sealed || !!opensOn);

  const submit = async () => {
    if (!ok || !date) return;
    const id = newId('event');
    const entry = {
      id, title: preset.sealed ? (title.trim() || (forName.trim() ? `Letter for ${forName.trim()}` : 'Sealed letter')) : entryTitle(text, title), date, summary: text.trim(), peopleIds: [], sourceIds: [],
      ...(place.trim() ? { place: place.trim() } : {}),
      ...(forName.trim() ? { forName: forName.trim() } : {}),
      ...(opensOn ? { opensOn } : {}),
    };
    onUpdate((s) => upsert(s, 'event', entry, now(), `Wrote “${entry.title}”`));
    setSaving(true);
    const failed: string[] = [];
    for (const file of files) {
      try {
        const a = await storeFile(space.id, file, { eventIds: [id] });
        onUpdate((s) => upsert(s, 'attachment', { ...a, ...(a.date ? {} : { date }) }, now(), `Added “${a.title}” to “${entry.title}”`));
      } catch (e) {
        failed.push((e as Error).message);
      }
    }
    setSaving(false);
    onMessage(failed.length ? failed.join(' ') : null);
    setTitle(''); setText(''); setFiles([]); setWhen(dayText(new Date())); setPlace(''); setForName(''); setOpens('');
    onAdded(id);
  };

  return (
    <form className="space-form diary-form" onSubmit={(e) => { e.preventDefault(); void submit(); }}>
      <h4>New {preset.item.toLowerCase()}</h4>
      <DateField label={preset.sealed ? 'Written on' : preset.place ? 'When (a day, a month, or “May 2019..June 2019”)' : 'Day'} value={when} onChange={setWhen} required />
      {preset.sealed && (
        <>
          <label className="field"><span>For</span><input value={forName} onChange={(e) => setForName(e.target.value)} placeholder="Mia" /></label>
          <DateField label="Opens on" value={opens} onChange={setOpens} required />
          <small className="muted">Until then the river shows only that it’s sealed. It’s still on this device, so give them the backup when the day comes.</small>
        </>
      )}
      {preset.place && <label className="field"><span>Place</span><input value={place} onChange={(e) => setPlace(e.target.value)} placeholder="Kyoto, Japan" /></label>}
      <label className="field"><span>Title (optional)</span><input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Left blank, the first few words are used" /></label>
      <label className="field"><span>{preset.item}</span><textarea value={text} onChange={(e) => setText(e.target.value)} rows={7} placeholder={preset.prompt ?? ''} required /></label>
      <label className="field"><span>Photos and files (optional)</span><input type="file" multiple onChange={(e) => setFiles(Array.from(e.target.files ?? []))} /></label>
      {files.length > 0 && <small className="muted">{files.length} file{files.length === 1 ? '' : 's'} will be kept with this entry.</small>}
      <button type="submit" className="primary" disabled={!ok}>{saving ? 'Saving files…' : `Save ${preset.item.toLowerCase()}`}</button>
    </form>
  );
}

/**
 * The diary's "open to the public later" choice. Only recorded for now: a diary never leaves the
 * device, so this is a wish kept with it and its backups, honoured once the site can hold sealed
 * diaries (docs/PERSONAL_SPACES.md, "Diaries that open later").
 */
function Release({ space, onUpdate }: { space: PersonalSpace; onUpdate: (fn: (s: PersonalSpace) => PersonalSpace) => void }) {
  const years = space.release?.years ?? 0;
  return (
    <div className="space-form">
      <p className="muted small">Choose whether entries may become public long after you wrote them, for example once you and the people in them have died. Each entry opens on its own date, so older entries open first.</p>
      <div className="chip-picks" role="radiogroup" aria-label="Open to the public">
        {RELEASE_CHOICES.map((y) => (
          <label key={y} className="toggle"><input type="radio" name={`release-${space.id}`} checked={years === y} onChange={() => onUpdate((s) => updateSpace(s, { release: { years: y } }, now()))} />{y ? `${y} years` : 'Never'}</label>
        ))}
      </div>
      <p className="small"><b>{releaseLabel(years)}.</b> {releaseExample(years)}</p>
      <p className="form-note small">For now this is only recorded. The diary still never leaves this device, so nothing can open by itself yet. The choice is saved in the diary and in every backup, ready for when the site can keep sealed diaries safely. Keep a backup somewhere your family can find it.</p>
    </div>
  );
}

const KIND_LABEL: Record<FamilyEventKind, string> = { birth: 'Birth', marriage: 'Marriage', divorce: 'Divorce / separation', death: 'Death', arrival: 'Arrival', other: 'Other' };

function AddPerson({ people, onAdd }: { people: { id: string; name: string }[]; onAdd: (p: { id: string; name: string; born?: FuzzyDate; died?: FuzzyDate; living?: boolean; parentIds?: string[] }, photo?: File) => void }) {
  const [photo, setPhotoFile] = useState<File | undefined>();
  const [name, setName] = useState('');
  const [parents, setParents] = useState<string[]>([]);
  const [born, setBorn] = useState('');
  const [died, setDied] = useState('');
  const [living, setLiving] = useState(false);
  const b = born.trim() ? parseDateText(born) : undefined;
  const d = died.trim() ? parseDateText(died) : undefined;
  const ok = !!name.trim() && b !== null && d !== null;
  return (
    <form className="space-form" onSubmit={(e) => {
      e.preventDefault();
      if (!ok) return;
      onAdd({ id: newId('person'), name: name.trim(), ...(b ? { born: b } : {}), ...(d ? { died: d } : {}), living: living && !d, ...(parents.length ? { parentIds: parents } : {}) }, photo);
      setName(''); setBorn(''); setDied(''); setLiving(false); setParents([]); setPhotoFile(undefined);
      (e.target as HTMLFormElement).reset();
    }}>
      <h4>Add a person</h4>
      <label className="field"><span>Name</span><input value={name} onChange={(e) => setName(e.target.value)} placeholder="Uncle Ray" required /></label>
      <DateField label="Born" value={born} onChange={setBorn} />
      <DateField label="Died" value={died} onChange={setDied} />
      <label className="toggle"><input type="checkbox" checked={living} onChange={(e) => setLiving(e.target.checked)} disabled={!!d} /> Still living (always kept private)</label>
      <label className="field"><span>Photo (optional, shown beside their bubble)</span><input type="file" accept="image/*" onChange={(e) => setPhotoFile(e.target.files?.[0])} /></label>
      {people.length > 0 && (
        <fieldset className="field">
          <legend>Parents (their lifeline branches off these)</legend>
          <div className="chip-picks">
            {people.map((p) => (
              <label key={p.id} className="toggle"><input type="checkbox" checked={parents.includes(p.id)} disabled={!parents.includes(p.id) && parents.length >= 2} onChange={(e) => setParents((w) => (e.target.checked ? [...w, p.id] : w.filter((x) => x !== p.id)))} />{p.name}</label>
            ))}
          </div>
        </fieldset>
      )}
      <button type="submit" className="primary" disabled={!ok}>Add person</button>
    </form>
  );
}

export function AddSource({ people, onAdd, compact = false }: { people: { id: string; name: string }[]; onAdd: (s: { id: string; title: string; type: SourceType; year?: number; authorId?: string; note?: string }) => void; compact?: boolean }) {
  const [title, setTitle] = useState('');
  const [type, setType] = useState<SourceType>('primary_document');
  const [year, setYear] = useState('');
  const [author, setAuthor] = useState('');
  const [note, setNote] = useState('');
  const y = Number(year);
  return (
    <form className="space-form" onSubmit={(e) => {
      e.preventDefault();
      if (!title.trim()) return;
      onAdd({ id: newId('src'), title: title.trim(), type, ...(year && Number.isFinite(y) ? { year: y } : {}), ...(author ? { authorId: author } : {}), ...(note.trim() ? { note: note.trim() } : {}) });
      setTitle(''); setYear(''); setAuthor(''); setNote('');
    }}>
      {!compact && <h4>Add a source</h4>}
      <label className="field"><span>Source</span><input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Marriage certificate" required /></label>
      <div className="row">
        <select value={type} onChange={(e) => setType(e.target.value as SourceType)} aria-label="Kind of source">
          {PERSONAL_SOURCE_TYPES.map((t) => <option key={t.type} value={t.type}>{t.label}</option>)}
        </select>
        <input value={year} onChange={(e) => setYear(e.target.value.replace(/[^\d-]/g, ''))} placeholder="Year" aria-label="Year of the source" inputMode="numeric" style={{ width: 80 }} />
      </div>
      {!compact && (
        <>
          <select value={author} onChange={(e) => setAuthor(e.target.value)} aria-label="Written or kept by">
            <option value="">Written or kept by… (optional)</option>
            {people.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
          </select>
          <label className="field"><span>Notes</span><input value={note} onChange={(e) => setNote(e.target.value)} placeholder="Where it is kept, what it says" /></label>
        </>
      )}
      <button type="submit" className="primary" disabled={!title.trim()}>Add source</button>
    </form>
  );
}
