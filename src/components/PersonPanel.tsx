// One person in a family river, as a mind map like an event's on the public river: the person in
// the middle, and bubbles round them (born, died, family, life, photos, questions, in history,
// records, to check, "is this you?") that each open their part below (personMap.ts has the
// logic). The parts:
//   Life        their events, family (tap to move to that person), notes, stories, the
//               ships, units, schools and places they share with others in the tree, and the
//               family records about them.
//   In history  public-river events their life touches: suggested links (accept or dismiss) and
//               the big events of their lifetime with their age at the time.
//   To do       things to check (the app's checks and what an import flagged, with one-tap
//               fixes) and what's missing.
//   Find        one-tap searches of record sites (Trove, FamilySearch, war records…).
//   Research    (people who have died) instructions for an AI chat, and a review of its reply:
//               every finding is accepted or skipped one by one; nothing overwrites.
//   Questions   in three boxes that fold open: about them and their close family; asked by
//               other family members; gaps elsewhere in the tree. Answers are kept as stories.
//   Born / Died add a date someone knows, or suggest a different one (a proposal beside it).
// Everything stays on this device; links only leave it when the person taps them.
import { useMemo, useState } from 'react';
import type { FuzzyDate } from '../types';
import { formatDate } from '../lib/dates';
import { lifeDates, researchTodo } from '../lib/familyChecks';
import { lifeContext, nameWords, suggestLinks, type WorldIndex } from '../lib/familyLinks';
import { sharedThings, storyAnchor, THING_LABEL, thingsOf } from '../lib/familyInsights';
import { applyFinding, parseResearchReply, recordSearches, researchPrompt, type ReviewItem } from '../lib/familyResearch';
import { AI_CHAT_URL } from '../lib/bookPrompt';
import { dismiss, newId, pid, upsert, type PersonalEvent, type PersonalSpace } from '../lib/personal';
import { markChecked, setLiving } from '../lib/importStage';
import { livingStatus } from '../lib/familyLiving';
import { ReviewList, useUndoable } from './FamilyImport';
import { PersonRecords } from './FamilyRecords';
import { RecordLookup } from './RecordLookup';
import { PersonAvatar, ResourcesHub } from './ResourcesHub';
import { addAskedQuestion, addOrSuggestDate, askSections, bubblePositions, personBubbles, setSelf, type AskQuestion, type MapSection } from '../lib/personMap';
import { parseDateText } from '../lib/dateInput';

const now = () => new Date().toISOString();
const live = <T extends { archived?: boolean }>(xs: T[]) => xs.filter((x) => !x.archived);

interface Props {
  space: PersonalSpace;
  personId: string;
  /** Public-river events to match against (null while it loads). */
  world: WorldIndex | null;
  onUpdate: (fn: (s: PersonalSpace) => PersonalSpace) => void;
  /** Move to another person in the same tree. */
  onOpenPerson: (personId: string) => void;
  /** Fly to an event on the river (river-wide id). */
  onShowEvent: (eventId: string) => void;
  /** Fly to a public-river event (loading it first if needed). */
  onGoToWorld: (worldId: string) => void;
  /** Open "Suggest a world event", pre-filled from a family event. */
  onSuggestWorld: (ev: PersonalEvent) => void;
  /** Show them on the river: their own life, or their family history (every ancestor flowing into them). */
  onOpenRiver?: (mode: 'life' | 'ancestry') => void;
  onBack: () => void;
  onClose: () => void;
}

export function PersonPanel({ space, personId, world, onUpdate, onOpenPerson, onShowEvent, onGoToWorld, onSuggestWorld, onOpenRiver, onBack, onClose }: Props) {
  const p = space.people.find((x) => x.id === personId);
  const [section, setSection] = useState<MapSection | null>(null);
  if (!p) return null;
  const thisYear = new Date().getFullYear();
  const people = live(space.people);
  const events = live(space.events);
  const mine = events.filter((e) => e.peopleIds.includes(p.id)).sort((a, b) => a.date.best - b.date.best);
  const { born, died } = lifeDates(p, events);
  const why = livingStatus(people, events, thisYear).get(p.id)?.reason;
  const bubbles = personBubbles(space, p.id, thisYear);
  const pos = bubblePositions(bubbles.length);
  const me = space.selfId ? people.find((x) => x.id === space.selfId) : undefined;
  const open = (id: MapSection) => {
    if (id === 'me') {
      onUpdate((s) => setSelf(s, s.selfId === p.id ? null : p.id, now()));
      return;
    }
    setSection(section === id ? null : id);
    // Bring the opened part into view below the map.
    setTimeout(() => document.getElementById('person-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50);
  };
  return (
    <div className="panel person-panel" role="dialog" aria-label={p.name}>
      <button className="close" onClick={onClose} aria-label="Close">✕</button>
      <button className="back" onClick={onBack}>← {space.name}</button>
      {/* The mind map: the person in the middle, everything about them round them. */}
      <div className="person-map" role="group" aria-label={`About ${p.name}`}>
        <svg className="person-map-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
          {pos.map((q, i) => <line key={i} x1="50" y1="50" x2={q.x * 100} y2={q.y * 100} className={section === bubbles[i].id ? 'on' : ''} />)}
        </svg>
        <div className="person-map-centre">
          <PersonAvatar space={space} personId={p.id} size={56} />
          <b>{p.name}</b>
          <small>{born ? `b. ${formatDate(born)}` : 'birth unknown'}{died ? ` · d. ${formatDate(died)}` : ''}</small>
          {p.living && <small className="living">living · private</small>}
          {space.selfId === p.id && <small className="you">you</small>}
        </div>
        {bubbles.map((b, i) => (
          <button key={b.id} className={`map-bubble${b.missing ? ' missing' : ''}${section === b.id ? ' on' : ''}`} style={{ left: `${pos[i].x * 100}%`, top: `${pos[i].y * 100}%` }} onClick={() => open(b.id)} aria-pressed={section === b.id}>
            <span aria-hidden>{b.icon}</span>
            <b>{b.label}</b>
            <small>{b.value}</small>
          </button>
        ))}
      </div>
      <p className="person-flags">
        {p.checked === false && <span className="unchecked-note">imported, not yet checked <button className="linkish" onClick={() => onUpdate((s) => markChecked(s, [p.id], now()))}>Mark checked</button></span>}
      </p>
      {onOpenRiver && (
        <div className="row person-rivers">
          <button onClick={() => onOpenRiver('life')} title="Their own life, partners and children">🌊 Their river</button>
          {(p.parentIds ?? []).some((q) => people.some((x) => x.id === q)) && <button onClick={() => onOpenRiver('ancestry')} title="Every known ancestor, both sides, flowing into them">🧬 Family history</button>}
        </div>
      )}
      <details className="living-set small">
        <summary>{p.living ? 'Kept private as possibly living' : 'Shown as no longer living'}{p.livingSet ? ' (set by hand)' : ''}</summary>
        {!p.livingSet && why && <p className="muted">{why}</p>}
        <div className="row">
          {p.living
            ? <button onClick={() => onUpdate((s) => setLiving(s, p.id, false, now()))}>They have died</button>
            : <button onClick={() => onUpdate((s) => setLiving(s, p.id, true, now()))}>They’re still living</button>}
        </div>
      </details>
      <div id="person-section">
        {!section && <p className="muted small">Tap a bubble to open it.</p>}
        {section && <h4 className="section-head">{bubbles.find((b) => b.id === section)?.icon} {bubbles.find((b) => b.id === section)?.label} <button className="linkish" onClick={() => setSection(null)}>close</button></h4>}
        {(section === 'born' || section === 'died') && <DateSection space={space} personId={p.id} which={section === 'born' ? 'birth' : 'death'} current={section === 'born' ? born : died} me={me?.name} onUpdate={onUpdate} />}
        {(section === 'family' || section === 'life') && <LifeTab space={space} personId={p.id} mine={mine} onOpenPerson={onOpenPerson} onShowEvent={onShowEvent} onSuggestWorld={onSuggestWorld} />}
        {section === 'photos' && <ResourcesHub space={space} onUpdate={onUpdate} about={{ personId: p.id }} />}
        {section === 'history' && <HistoryTab space={space} personId={p.id} mine={mine} born={born} died={died} world={world} thisYear={thisYear} onUpdate={onUpdate} onGoToWorld={onGoToWorld} />}
        {section === 'todo' && <TodoTab space={space} personId={p.id} thisYear={thisYear} onUpdate={onUpdate} onOpenPerson={onOpenPerson} onFind={() => setSection('records')} />}
        {section === 'records' && (
          <>
            <FindTab space={space} personId={p.id} born={born} died={died} places={mine.map((e) => e.place).filter((x): x is string => !!x)} onUpdate={onUpdate} />
            {!p.living && <ResearchTab space={space} personId={p.id} thisYear={thisYear} world={world} onUpdate={onUpdate} />}
          </>
        )}
        {section === 'questions' && <AskTab space={space} personId={p.id} people={people} me={me?.name} onUpdate={onUpdate} />}
      </div>
    </div>
  );
}

// ---- Born / Died: add a date someone knows, or suggest a different one ------------------------

function DateSection({ space, personId, which, current, me, onUpdate }: { space: PersonalSpace; personId: string; which: 'birth' | 'death'; current?: FuzzyDate; me?: string; onUpdate: Props['onUpdate'] }) {
  const [text, setText] = useState('');
  const [place, setPlace] = useState('');
  const [by, setBy] = useState(me ?? '');
  const [msg, setMsg] = useState<string | null>(null);
  const date = text.trim() ? parseDateText(text, 'documented') : null;
  const ev = live(space.events).find((e) => e.kind === which && e.peopleIds[0] === personId);
  const proposals = ev ? live(space.proposals).filter((x) => x.eventId === ev.id) : [];
  const save = () => {
    if (!date) return;
    let message = '';
    onUpdate((s) => {
      const r = addOrSuggestDate(s, personId, which, date, by.trim() || 'Me', now(), place.trim() || undefined);
      message = r.message;
      return r.space;
    });
    setTimeout(() => setMsg(message || 'Saved.'), 0);
    setText('');
  };
  return (
    <section className="date-section">
      <p>{current ? <>On record: <b>{formatDate(current)}</b>{ev?.place ? ` · 📍 ${ev.place}` : ''}</> : <span className="muted">No {which} date yet.</span>}</p>
      {proposals.length > 0 && (
        <ul className="small">{proposals.map((x) => <li key={x.id}>Suggested: <b>{formatDate(x.date)}</b> by {x.claimantName ?? 'someone in the tree'}{x.note ? ` (${x.note})` : ''}</li>)}</ul>
      )}
      <label className="small">{current ? 'Know a different date? Suggest it (it goes beside this one, not over it)' : `Add the ${which} date`}
        <input value={text} onChange={(e) => setText(e.target.value)} placeholder="e.g. 12 March 1838, or about 1840" />
      </label>
      {text.trim() && <small className={date ? 'muted' : 'form-error'}>{date ? `Reads as ${formatDate(date)}` : 'Couldn’t read that date.'}</small>}
      <label className="small">Place (optional)<input value={place} onChange={(e) => setPlace(e.target.value)} placeholder="Town, region, country" /></label>
      <label className="small">Who says so<input value={by} onChange={(e) => setBy(e.target.value)} placeholder="Your name, or who told you" /></label>
      <div className="row"><button className="primary" disabled={!date} onClick={save}>{current ? 'Suggest this date' : 'Add date'}</button></div>
      {msg && <small className="form-note">{msg}</small>}
    </section>
  );
}

// ---- Life ------------------------------------------------------------------------------------

function LifeTab({ space, personId, mine, onOpenPerson, onShowEvent, onSuggestWorld }: {
  space: PersonalSpace; personId: string; mine: PersonalEvent[];
  onOpenPerson: (id: string) => void; onShowEvent: (id: string) => void; onSuggestWorld: (ev: PersonalEvent) => void;
}) {
  const people = live(space.people);
  const p = people.find((x) => x.id === personId)!;
  const byId = new Map(people.map((x) => [x.id, x]));
  const parents = (p.parentIds ?? []).map((id) => byId.get(id)).filter((x) => !!x);
  const partners = [...new Set(mine.filter((e) => e.kind === 'marriage' || e.kind === 'divorce').flatMap((e) => e.peopleIds).filter((id) => id !== p.id))].map((id) => byId.get(id)).filter((x) => !!x);
  const children = people.filter((x) => x.parentIds?.includes(p.id)).sort((a, b) => (a.born?.best ?? 9e9) - (b.born?.best ?? 9e9));
  const siblings = parents.length ? people.filter((x) => x.id !== p.id && x.parentIds?.some((id) => p.parentIds?.includes(id))) : [];
  const stories = live(space.stories).filter((s) => mine.some((e) => e.id === s.eventId));
  const shared = useMemo(() => thingsOf(sharedThings(space), personId).filter((t) => t.personIds.length > 1), [space, personId]);
  const Who = ({ list, label }: { list: typeof people; label: string }) => list.length ? (
    <p className="kin"><b>{label}:</b> {list.map((x, i) => <span key={x.id}>{i ? ', ' : ''}<button className="linkish" onClick={() => onOpenPerson(x.id)}>{x.name}</button>{x.born ? <small> {Math.floor(x.born.best)}</small> : null}</span>)}</p>
  ) : null;
  return (
    <>
      <section className="kin-block">
        <Who list={parents} label="Parents" />
        <Who list={partners} label={partners.length > 1 ? 'Partners' : 'Partner'} />
        <Who list={children} label="Children" />
        <Who list={siblings} label="Brothers and sisters" />
        {!parents.length && !partners.length && !children.length && <p className="muted small">No family links yet. Add parents from the person form, or tick both partners on a marriage.</p>}
      </section>
      {p.note && <section><h4>Notes</h4><p className="small pre">{p.note}</p></section>}
      <section>
        <h4>Their life ({mine.length})</h4>
        <ul className="item-list life-list">
          {mine.map((e) => (
            <li key={e.id}>
              <span><small>{formatDate(e.date)}{e.place ? ` · 📍 ${e.place}` : ''}</small> {e.title}{e.summary && <small className="excerpt">{e.summary}</small>}</span>
              <span className="row">
                {!space.hidden && <button onClick={() => onShowEvent(pid(space.id, e.id))} title="Show on the river">Show</button>}
                {e.kind !== 'birth' && e.kind !== 'death' && e.kind !== 'marriage' && e.kind !== 'divorce' && <button onClick={() => onSuggestWorld(e)} title="Suggest this as an event on the public river">🌍</button>}
              </span>
            </li>
          ))}
        </ul>
        {!mine.length && <p className="muted small">No events yet.</p>}
      </section>
      {shared.length > 0 && (
        <section>
          <h4>Shared with others in the tree</h4>
          <ul className="shared-list">
            {shared.map((t) => (
              <li key={t.key}><span className="chip">{THING_LABEL[t.kind]}</span> <b>{t.label}</b>: also {t.personIds.filter((id) => id !== personId).map((id, i) => <span key={id}>{i ? ', ' : ''}<button className="linkish" onClick={() => onOpenPerson(id)}>{byId.get(id)?.name}</button></span>)}</li>
            ))}
          </ul>
        </section>
      )}
      {stories.length > 0 && (
        <section>
          <h4>Stories</h4>
          {stories.map((s) => <blockquote key={s.id} className="story small">{s.text}<footer>— {s.toldBy}</footer></blockquote>)}
        </section>
      )}
      <PersonRecords space={space} personId={personId} onOpenPerson={onOpenPerson} />
    </>
  );
}

// ---- In history ------------------------------------------------------------------------------

function HistoryTab({ space, personId, mine, born, died, world, thisYear, onUpdate, onGoToWorld }: {
  space: PersonalSpace; personId: string; mine: PersonalEvent[]; born?: FuzzyDate; died?: FuzzyDate; world: WorldIndex | null; thisYear: number;
  onUpdate: Props['onUpdate']; onGoToWorld: (id: string) => void;
}) {
  const p = space.people.find((x) => x.id === personId)!;
  const linksNow = live(space.links).filter((l) => l.toWorld && mine.some((e) => e.id === l.from));
  const suggestions = useMemo(() => {
    if (!world) return [];
    const dismissed = new Set(space.dismissed ?? []);
    const linked = new Set(linksNow.map((l) => `link:${l.from}>${l.to}`));
    const stories = live(space.stories);
    const ignore = nameWords(live(space.people));
    return mine.flatMap((e) => suggestLinks({ id: e.id, title: e.title, summary: e.summary, place: e.place, date: e.date, stories: stories.filter((s) => s.eventId === e.id).map((s) => s.text) }, world, { dismissed, linked, limit: 3, ignore }));
  }, [world, space, mine]); // eslint-disable-line react-hooks/exhaustive-deps
  const context = useMemo(() => (world ? lifeContext({ born, died, living: p.living }, mine.map((e) => e.place).filter((x): x is string => !!x), world, thisYear) : []), [world, born, died, p.living, mine, thisYear]);
  if (!world) return <p className="muted">Loading the public river’s events…</p>;
  const title = (id: string) => mine.find((e) => e.id === id)?.title ?? '';
  return (
    <>
      <section>
        <h4>Possible links to the public river</h4>
        <p className="muted small">Found by matching words in their events and stories against public events of the same time. Accept the ones that are right; they show as links on both rivers.</p>
        {suggestions.length === 0 && <p className="muted small">Nothing to suggest right now.</p>}
        <ul className="suggest-list">
          {suggestions.map((s) => (
            <li key={s.key}>
              <span><b>{title(s.eventId)}</b> <small>{s.type.replace('_', ' ')}</small> <button className="linkish" onClick={() => onGoToWorld(s.worldId)}>{s.worldTitle}</button><small className="excerpt">{s.why}</small></span>
              <span className="row">
                <button className="primary" onClick={() => onUpdate((sp) => upsert(sp, 'link', { id: newId('link'), from: s.eventId, to: s.worldId, toWorld: true, type: s.type, sourceIds: [], note: s.why, wellSourced: { up: 0, down: 0 }, agree: { up: 0, down: 0 } }, now(), `Linked “${title(s.eventId)}” to ${s.worldTitle}`))}>Link</button>
                <button onClick={() => onUpdate((sp) => dismiss(sp, s.key, now(), `Not linked: “${title(s.eventId)}” and ${s.worldTitle}`))} aria-label="Not this one">✕</button>
              </span>
            </li>
          ))}
        </ul>
        {linksNow.length > 0 && <p className="small">Linked: {linksNow.map((l, i) => <span key={l.id}>{i ? ' · ' : ''}<button className="linkish" onClick={() => onGoToWorld(l.to)}>{world.byId.get(l.to)?.title ?? l.to}</button></span>)}</p>}
      </section>
      <section>
        <h4>The world in {p.name.split(/\s+/)[0]}’s lifetime</h4>
        {!born && <p className="muted small">Add a birth date to see what was happening in the world during their life.</p>}
        <ol className="context-list">
          {context.map((c) => (
            <li key={c.worldId}><small>{Math.floor(c.year)} · {c.label}</small> <button className="linkish" onClick={() => onGoToWorld(c.worldId)}>{c.title}</button>{c.local && <span className="chip">near them</span>}</li>
          ))}
        </ol>
      </section>
    </>
  );
}

// ---- To do -----------------------------------------------------------------------------------

function TodoTab({ space, personId, thisYear, onUpdate, onOpenPerson, onFind }: { space: PersonalSpace; personId: string; thisYear: number; onUpdate: Props['onUpdate']; onOpenPerson: (id: string) => void; onFind: () => void }) {
  const todo = useMemo(() => researchTodo(space, personId, thisYear), [space, personId, thisYear]);
  const undoable = useUndoable(space, onUpdate);
  return (
    <>
      <section>
        <h4>Worth a look</h4>
        {undoable.note && <p className="form-error">{undoable.note}</p>}
        <ReviewList space={space} thisYear={thisYear} personId={personId} onAct={undoable.onAct} onOpenPerson={onOpenPerson} undo={undoable.undo} empty="Nothing looks wrong. ✓" />
      </section>
      <section>
        <h4>Still to find ({todo.length})</h4>
        {!todo.length && <p className="muted small">The basics are all there. ✓</p>}
        <ul className="todo-list">
          {todo.map((t) => <li key={t.id}>☐ {t.text}{t.hint && <small className="excerpt">Look for {t.hint}.</small>}</li>)}
        </ul>
        {todo.length > 0 && <button className="primary" onClick={onFind}>Find records →</button>}
      </section>
    </>
  );
}

// ---- Find records ----------------------------------------------------------------------------

function FindTab({ space, personId, born, died, places, onUpdate }: { space: PersonalSpace; personId: string; born?: FuzzyDate; died?: FuzzyDate; places: string[]; onUpdate: Props['onUpdate'] }) {
  const p = space.people.find((x) => x.id === personId)!;
  const [copied, setCopied] = useState<string | null>(null);
  const all = recordSearches(p, born, died, places);
  const [more, setMore] = useState(false);
  const shown = more ? all : all.filter((r) => r.relevant);
  const open = async (url: string, copyName?: boolean, id?: string) => {
    if (copyName) {
      try { await navigator.clipboard.writeText(p.name); setCopied(id ?? null); } catch { /* clipboard blocked: the link still opens */ }
    }
    window.open(url, '_blank', 'noopener');
  };
  return (
    <section>
      <RecordLookup space={space} personId={personId} born={born} died={died} places={places} onUpdate={onUpdate} />
      <h4>More places to look</h4>
      <p className="muted small">Each opens the site in a new tab. Where the site can’t take a search in its link, the name is copied so you can paste it into its search box. {p.living && 'They’re living, so most records about them will be closed.'}</p>
      <ul className="record-list">
        {shown.map((r) => (
          <li key={r.id}>
            <button onClick={() => void open(r.url, r.copyName, r.id)}>
              <b>{r.label}</b><small>{r.what}</small>
              <small className="muted">{r.copyName ? (copied === r.id ? '✓ Name copied: paste it into the search' : 'Opens the search page and copies the name') : `Searches for “${p.name}”`}</small>
            </button>
          </li>
        ))}
      </ul>
      {!more && all.length > shown.length && <button className="linkish" onClick={() => setMore(true)}>Show {all.length - shown.length} more places</button>}
      <p className="muted small">Found something? Add it as a source on the event from the river, or use the Research tab to have an AI chat look for you.</p>
    </section>
  );
}

// ---- Research (AI) ---------------------------------------------------------------------------

function ResearchTab({ space, personId, thisYear, world, onUpdate }: { space: PersonalSpace; personId: string; thisYear: number; world: WorldIndex | null; onUpdate: Props['onUpdate'] }) {
  const prompt = useMemo(() => researchPrompt(space, personId, thisYear), [space, personId, thisYear]);
  const [copied, setCopied] = useState(false);
  const [reply, setReply] = useState('');
  const [items, setItems] = useState<ReviewItem[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState<Record<string, { msg: string; ok: boolean }>>({});
  if (!prompt) return <p className="muted">Research is only offered for people who have died.</p>;
  const resolveWorld = (title: string) => {
    if (!world) return null;
    const t = title.trim().toLowerCase();
    const it = world.events.find((x) => x.title.toLowerCase() === t && x.major) ?? world.events.find((x) => x.title.toLowerCase() === t);
    return it ? { id: it.id, title: it.title } : null;
  };
  const accept = (item: ReviewItem) => {
    // Worked out on the space as shown, for the message; applied to the latest copy.
    const r = applyFinding(space, personId, item, { now: now(), newId, resolveWorld });
    if (r.ok) onUpdate((s) => applyFinding(s, personId, item, { now: now(), newId, resolveWorld }).space);
    setDone((d) => ({ ...d, [item.id]: { msg: r.message, ok: r.ok } }));
  };
  return (
    <>
      <ol className="steps">
        <li>
          <b>Copy the research instructions.</b> They say what you already know about them and what’s missing, and ask for sources for everything.
          <div className="row"><button className="primary" onClick={() => { void navigator.clipboard.writeText(prompt).then(() => setCopied(true)); }}>{copied ? '✓ Copied' : 'Copy instructions'}</button></div>
          <details><summary className="small">See them</summary><pre className="prompt-preview">{prompt}</pre></details>
        </li>
        <li>
          <b>Paste them into an AI chat that can search the web</b>, such as Claude. Only what’s in the instructions is shared, and nothing about living relatives.
          <div className="row"><a className="btn" href={AI_CHAT_URL} target="_blank" rel="noopener noreferrer">Open Claude ↗</a></div>
        </li>
        <li>
          <b>Paste its whole reply here</b> and check each finding. Nothing is added until you accept it, and a different date never replaces yours: it’s added beside it with its evidence, to be settled like any date dispute.
          <textarea rows={5} value={reply} onChange={(e) => setReply(e.target.value)} placeholder="Paste the reply, including the ```json part" aria-label="AI reply" />
          <div className="row"><button className="primary" disabled={!reply.trim()} onClick={() => { try { setItems(parseResearchReply(reply)); setError(null); setDone({}); } catch (e) { setError((e as Error).message); setItems(null); } }}>Read the findings</button></div>
          {error && <p className="form-error">{error}</p>}
        </li>
      </ol>
      {items && (
        <section>
          <h4>Findings ({items.length})</h4>
          {!items.length && <p className="muted small">No findings in that reply.</p>}
          <ul className="review-list">
            {items.map((it) => (
              <li key={it.id}>
                <div>
                  <b>{it.summary}</b>
                  {'confidence' in it.finding && it.finding.confidence && <span className="chip">{it.finding.confidence}</span>}
                  {it.finding.kind !== 'world_link' && it.finding.note && <small className="excerpt">{it.finding.note}</small>}
                  {(it.finding.sources ?? []).map((s, i) => <small key={i} className="excerpt">📄 {s.url ? <a href={s.url} target="_blank" rel="noopener noreferrer">{s.title}</a> : s.title}{s.quote ? `: “${s.quote}”` : ''}</small>)}
                  {it.problem && <small className="form-error">{it.problem}</small>}
                </div>
                {done[it.id] && <small className={done[it.id].ok ? 'form-note' : 'form-error'}>{done[it.id].msg}</small>}
                {done[it.id]?.ok ? null : (
                  <span className="row">
                    <button className="primary" disabled={!!it.problem} onClick={() => accept(it)}>Accept</button>
                    <button onClick={() => setDone((d) => ({ ...d, [it.id]: { msg: 'Skipped.', ok: true } }))}>Skip</button>
                  </span>
                )}
              </li>
            ))}
          </ul>
          <p className="muted small">Open each source before accepting: AI can mix up people with the same name.</p>
        </section>
      )}
    </>
  );
}

// ---- Ask (living relatives) ------------------------------------------------------------------

function AskTab({ space, personId, people, me, onUpdate }: { space: PersonalSpace; personId: string; people: PersonalSpace['people']; me?: string; onUpdate: Props['onUpdate'] }) {
  const p = people.find((x) => x.id === personId)!;
  const first = p.name.split(/\s+/)[0];
  const { personal, asked, tree } = useMemo(() => askSections(space, personId, new Date().getFullYear()), [space, personId]);
  // Who answers: the person themselves if living; otherwise whoever is using the device.
  const teller = p.living ? p.name : (me ?? 'Me');
  const [newQ, setNewQ] = useState('');
  const [askedBy, setAskedBy] = useState(me ?? '');
  const List = ({ qs }: { qs: AskQuestion[] }) => (
    <ul className="ask-list">{qs.map((q) => <Question key={q.id} space={space} q={q} teller={teller} fallbackAbout={personId} onUpdate={onUpdate} />)}</ul>
  );
  return (
    <section className="ask-boxes">
      <p className="muted small">Type or paste an answer and it’s kept as a story, told by {teller === 'Me' ? 'you' : teller}, on the person it’s about.</p>
      <details className="ask-box" open>
        <summary>About {first} and their family <span className="count">{personal.length}</span></summary>
        {personal.length ? <List qs={personal} /> : <p className="muted small">Nothing missing about {first}’s close family.</p>}
      </details>
      <details className="ask-box">
        <summary>Asked by family members <span className="count">{asked.length}</span></summary>
        {asked.length ? <List qs={asked.map((q) => ({ ...q, text: q.by ? `${q.text} (asked by ${q.by})` : q.text }))} /> : <p className="muted small">When the tree can be shared, questions other family members ask about {first} will show here. For now, add one someone asked you.</p>}
        <div className="ask-add">
          <input value={newQ} onChange={(e) => setNewQ(e.target.value)} placeholder={`A question about ${first}`} aria-label={`A question about ${first}`} />
          <input value={askedBy} onChange={(e) => setAskedBy(e.target.value)} placeholder="Asked by" aria-label="Asked by" />
          <button disabled={!newQ.trim()} onClick={() => { onUpdate((s) => addAskedQuestion(s, personId, newQ, askedBy, now())); setNewQ(''); }}>Add question</button>
        </div>
      </details>
      <details className="ask-box">
        <summary>Gaps elsewhere in the tree <span className="count">{tree.length}</span></summary>
        {tree.length ? <List qs={tree} /> : <p className="muted small">No gaps found.</p>}
      </details>
    </section>
  );
}

export function Question({ space, q, teller, fallbackAbout, onUpdate }: { space: PersonalSpace; q: { id: string; text: string; aboutId?: string }; teller: string; fallbackAbout?: string; onUpdate: Props['onUpdate'] }) {
  const [text, setText] = useState('');
  const [saved, setSaved] = useState<string | null>(null);
  const about = space.people.find((x) => x.id === (q.aboutId ?? fallbackAbout));
  const anchor = about ? storyAnchor(space, about) : undefined;
  const save = () => {
    const answer = text.trim();
    if (!answer || !about) return;
    if (anchor) {
      onUpdate((s) => upsert(s, 'story', { id: newId('story'), eventId: anchor.id, text: `${q.text}\n${answer}`, toldBy: teller, recordedAt: now() }, now(), `Saved ${teller}’s answer`));
      setSaved(`Saved as a story on “${anchor.title}”.`);
    } else {
      // No events for them yet: keep it in their notes.
      onUpdate((s) => {
        const p = s.people.find((x) => x.id === about.id);
        return p ? upsert(s, 'person', { ...p, note: [p.note, `${q.text} ${teller}: ${answer}`].filter(Boolean).join('\n') }, now(), `Saved ${teller}’s answer`) : s;
      });
      setSaved(`Saved in ${about.name}’s notes.`);
    }
  };
  return (
    <li>
      <b>{q.text}</b>
      {saved ? <small className="form-note">✓ {saved}</small> : (
        <>
          <textarea rows={2} value={text} onChange={(e) => setText(e.target.value)} placeholder="Their answer" aria-label={q.text} />
          {!about && text.trim() && <small className="muted">Choose who’s answering from the list (someone in the tree) so the answer has somewhere to live.</small>}
          <button disabled={!text.trim() || !about} onClick={save}>Save answer</button>
        </>
      )}
    </li>
  );
}
