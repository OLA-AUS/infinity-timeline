// The family tools, shown at the top of a family river's page as a row of cards. Each card says
// what it found ("12 possible links", "3 to check") and opens its tool in place:
//   📖 From a family book   turn a PDF family history into a tree (AI chat → GEDCOM → import)
//   🔗 Links to history     suggested links from family events to the public river
//   ✅ Check the tree       things that look wrong, and what's missing
//   ⚓ Shared lives         ships, units, schools, jobs and places several people share
//   📊 Insights             numbers, on this day, journeys
//   🎙 Questions to ask     interview prompts for living relatives, answers kept as stories
// All of it works on this device from the pure functions in src/lib/family*.ts.
import { useMemo, useState } from 'react';
import { formatDate } from '../lib/dates';
import { checkTree } from '../lib/familyChecks';
import { matchEntities, nameWords, suggestLinks, type LinkSuggestion, type WorldIndex } from '../lib/familyLinks';
import { interviewQuestions, journeys, onThisDay, sharedThings, THING_LABEL, treeStats } from '../lib/familyInsights';
import { AI_CHAT_URL, BOOK_PROMPT } from '../lib/bookPrompt';
import { dismiss, newId, pid, upsert, type PersonalSpace } from '../lib/personal';
import { Question } from './PersonPanel';

const now = () => new Date().toISOString();
const live = <T extends { archived?: boolean }>(xs: T[]) => xs.filter((x) => !x.archived);
type Tool = 'book' | 'links' | 'check' | 'shared' | 'insights' | 'ask';

interface Props {
  space: PersonalSpace;
  world: WorldIndex | null;
  onUpdate: (fn: (s: PersonalSpace) => PersonalSpace) => void;
  onOpenPerson: (personId: string) => void;
  onShowEvent: (eventId: string) => void;
  onGoToWorld: (worldId: string) => void;
  /** Import a GEDCOM file into this space (the same as the import section). */
  onGedcom: (file: File) => void;
}

/** Every suggested link in the space, best first. */
export function allSuggestions(space: PersonalSpace, world: WorldIndex): LinkSuggestion[] {
  const dismissed = new Set(space.dismissed ?? []);
  const linked = new Set(live(space.links).filter((l) => l.toWorld).map((l) => `link:${l.from}>${l.to}`));
  const stories = live(space.stories);
  const ignore = nameWords(live(space.people));
  return live(space.events)
    .flatMap((e) => suggestLinks({ id: e.id, title: e.title, summary: e.summary, place: e.place, date: e.date, stories: stories.filter((s) => s.eventId === e.id).map((s) => s.text) }, world, { dismissed, linked, limit: 2, ignore }))
    .sort((a, b) => b.score - a.score);
}

export function FamilyTools({ space, world, onUpdate, onOpenPerson, onShowEvent, onGoToWorld, onGedcom }: Props) {
  const [tool, setTool] = useState<Tool | null>(null);
  const thisYear = new Date().getFullYear();
  const people = live(space.people);
  const checks = useMemo(() => checkTree(space, thisYear), [space, thisYear]);
  const shared = useMemo(() => sharedThings(space).filter((t) => t.personIds.length > 1), [space]);
  const suggestions = useMemo(() => (world ? allSuggestions(space, world) : null), [space, world]);
  const today = useMemo(() => onThisDay(space, new Date()), [space]);
  const name = (id: string) => people.find((p) => p.id === id)?.name ?? '';
  const Person = ({ id }: { id: string }) => <button className="linkish" onClick={() => onOpenPerson(id)}>{name(id)}</button>;

  const cards: { id: Tool; icon: string; title: string; note: string }[] = [
    { id: 'book', icon: '📖', title: 'From a family book', note: 'Turn a PDF into a tree' },
    { id: 'links', icon: '🔗', title: 'Links to history', note: suggestions === null ? 'Finding…' : suggestions.length ? `${suggestions.length} possible` : 'None new' },
    { id: 'check', icon: '✅', title: 'Check the tree', note: checks.length ? `${checks.length} to look at` : 'All good' },
    { id: 'shared', icon: '⚓', title: 'Shared lives', note: shared.length ? `${shared.length} found` : 'None yet' },
    { id: 'insights', icon: '📊', title: 'Insights', note: today.length ? `${today.length} on this day` : `${people.length} people` },
    { id: 'ask', icon: '🎙', title: 'Questions to ask', note: 'For living relatives' },
  ];

  if (!tool) {
    return (
      <div className="family-tools" role="group" aria-label="Family tools">
        {cards.map((c) => (
          <button key={c.id} className={`tool-card${c.id === 'check' && checks.some((x) => x.level === 'problem') ? ' warn' : ''}`} onClick={() => setTool(c.id)}>
            <span className="tool-icon" aria-hidden>{c.icon}</span>
            <b>{c.title}</b>
            <small>{c.note}</small>
          </button>
        ))}
      </div>
    );
  }

  const title = cards.find((c) => c.id === tool)!;
  return (
    <div className="family-tool">
      <button className="back" onClick={() => setTool(null)}>← Family tools</button>
      <h4>{title.icon} {title.title}</h4>

      {tool === 'book' && <BookImport onGedcom={onGedcom} />}

      {tool === 'links' && (
        <>
          <p className="muted small">Family events whose words, places, stories or dates match public-river events. Tap a public event to see it; Link adds it to both rivers, ✕ hides the suggestion.</p>
          {suggestions === null && <p className="muted">Loading the public river’s events…</p>}
          {suggestions?.length === 0 && <p className="muted small">Nothing new to suggest. Add places and stories to events to find more.</p>}
          <ul className="suggest-list">
            {(suggestions ?? []).slice(0, 60).map((s) => {
              const ev = space.events.find((e) => e.id === s.eventId)!;
              return (
                <li key={s.key}>
                  <span>
                    <small>{formatDate(ev.date)}</small> <button className="linkish" onClick={() => onShowEvent(pid(space.id, ev.id))}>{ev.title}</button>
                    <small> {s.type.replace('_', ' ')} </small><button className="linkish world" onClick={() => onGoToWorld(s.worldId)}>{s.worldTitle}</button>
                    <small className="excerpt">{s.why}</small>
                  </span>
                  <span className="row">
                    <button className="primary" onClick={() => onUpdate((sp) => upsert(sp, 'link', { id: newId('link'), from: s.eventId, to: s.worldId, toWorld: true, type: s.type, sourceIds: [], note: s.why, wellSourced: { up: 0, down: 0 }, agree: { up: 0, down: 0 } }, now(), `Linked “${ev.title}” to ${s.worldTitle}`))}>Link</button>
                    <button onClick={() => onUpdate((sp) => dismiss(sp, s.key, now(), `Not linked: “${ev.title}” and ${s.worldTitle}`))} aria-label="Not this one">✕</button>
                  </span>
                </li>
              );
            })}
          </ul>
        </>
      )}

      {tool === 'check' && (
        <>
          <p className="muted small">Dates that can’t all be right, people who might be the same person, and anyone who may still be living. Tap a name to fix it; “It’s right” hides a check for good.</p>
          {!checks.length && <p>Nothing looks wrong. ✓</p>}
          <ul className="check-list">
            {checks.map((c) => (
              <li key={c.id} className={c.level}>
                <span>{c.level === 'problem' ? '⚠️' : '🔎'} {c.text}<br />{c.personIds.map((id, i) => <span key={id}>{i ? ' · ' : ''}<Person id={id} /></span>)}</span>
                <button onClick={() => onUpdate((s) => dismiss(s, c.id, now(), `Checked: ${c.text}`))}>It’s right</button>
              </li>
            ))}
          </ul>
          <p className="muted small">Each person’s page has a To do tab with what’s still missing for them.</p>
        </>
      )}

      {tool === 'shared' && (
        <>
          <p className="muted small">Ships, military units, schools, churches, jobs and places that appear for more than one person, read from events, notes and stories.</p>
          {!shared.length && <p className="muted small">Nothing shared yet. Mentions like “the ship Asia”, “10th Battalion” or “St Mary’s School” are picked up.</p>}
          <ul className="shared-list">
            {shared.map((t) => {
              const pub = world && t.kind !== 'place' && t.kind !== 'job' ? matchEntities(t.label, world) : [];
              return (
                <li key={t.key}>
                  <span className="chip">{THING_LABEL[t.kind]}</span> <b>{t.label}</b> · {t.personIds.length} people<br />
                  {t.personIds.map((id, i) => <span key={id}>{i ? ', ' : ''}<Person id={id} /></span>)}
                  {pub.map((e) => <small key={e.id} className="excerpt">On the public river: <button className="linkish world" onClick={() => onGoToWorld(e.id)}>{e.title}</button></small>)}
                </li>
              );
            })}
          </ul>
        </>
      )}

      {tool === 'insights' && <Insights space={space} today={today} onOpenPerson={onOpenPerson} onShowEvent={onShowEvent} />}

      {tool === 'ask' && <AskTool space={space} onUpdate={onUpdate} />}
    </div>
  );
}

function BookImport({ onGedcom }: { onGedcom: (file: File) => void }) {
  const [copied, setCopied] = useState(false);
  return (
    <>
      <p className="muted small">A family history book, a typed-up tree or a pile of notes as a PDF: an AI chat reads it and writes a family-tree file (GEDCOM) that you import here. The book goes only to the chat you choose; this site never sees it.</p>
      <ol className="steps">
        <li>
          <b>Copy the instructions.</b> They tell the chat how to find every person, date, place, story and source, and to keep living people private.
          <div className="row"><button className="primary" onClick={() => { void navigator.clipboard.writeText(BOOK_PROMPT).then(() => setCopied(true)); }}>{copied ? '✓ Copied' : 'Copy instructions'}</button></div>
          <details><summary className="small">See them</summary><pre className="prompt-preview">{BOOK_PROMPT}</pre></details>
        </li>
        <li>
          <b>Open a new chat, attach the PDF and paste the instructions.</b> A long book can take a few replies: say “continue” until it gives you the file.
          <div className="row"><a className="btn" href={AI_CHAT_URL} target="_blank" rel="noopener noreferrer">Open Claude ↗</a></div>
        </li>
        <li>
          <b>Download the <code>family-tree.ged</code> file it makes</b>, then choose it here. Everyone becomes a person, every dated fact an event, and every note a story, each with the page it came from.
          <input type="file" accept=".ged,.gedcom,text/plain" onChange={(e) => { const f = e.target.files?.[0]; if (f) onGedcom(f); e.target.value = ''; }} aria-label="Family tree file (GEDCOM) to import" />
        </li>
        <li><b>Then use the other tools</b>: check the tree for mistakes, link it to history, and open anyone to research them.</li>
      </ol>
    </>
  );
}

function Insights({ space, today, onOpenPerson, onShowEvent }: { space: PersonalSpace; today: ReturnType<typeof onThisDay>; onOpenPerson: (id: string) => void; onShowEvent: (id: string) => void }) {
  const s = useMemo(() => treeStats(space), [space]);
  const trips = useMemo(() => journeys(space).slice(0, 12), [space]);
  const name = (id: string) => space.people.find((p) => p.id === id)?.name ?? '';
  return (
    <>
      <div className="stat-tiles">
        <div><b>{s.people}</b><small>people</small></div>
        <div><b>{s.generations}</b><small>generations</small></div>
        <div><b>{s.events}</b><small>events</small></div>
        <div><b>{s.sources}</b><small>sources</small></div>
        {s.averageLifespan !== undefined && <div><b>{s.averageLifespan}</b><small>average lifespan</small></div>}
        {s.earliest && <div><b>{s.earliest.year}</b><small>earliest birth</small></div>}
      </div>
      {s.earliest && <p className="small">Earliest: <button className="linkish" onClick={() => onOpenPerson(s.earliest!.personId)}>{s.earliest.name}</button>, born {s.earliest.year}. {s.living ? `${s.living} living (kept private).` : ''}</p>}
      <section>
        <h4>On this day</h4>
        {!today.length && <p className="muted small">Nothing in the tree on today’s date. Events with an exact day show here on their anniversary.</p>}
        <ul className="item-list">
          {today.map((e) => <li key={e.id}><span><small>{formatDate(e.date)} · {new Date().getFullYear() - Math.floor(e.date.best)} years ago</small> {e.title}</span>{!space.hidden && <button onClick={() => onShowEvent(pid(space.id, e.id))}>Show</button>}</li>)}
        </ul>
      </section>
      {s.surnames.length > 0 && <section><h4>Surnames</h4><p className="small">{s.surnames.map((x) => `${x.name} (${x.count})`).join(' · ')}</p></section>}
      {s.places.length > 0 && <section><h4>Places</h4><p className="small">{s.places.map((x) => `${x.name} (${x.count})`).join(' · ')}</p></section>}
      <section>
        <h4>Journeys</h4>
        <p className="muted small">Where each person’s events took place, in order. (A map of these is planned.)</p>
        <ul className="journey-list">
          {trips.map((j) => <li key={j.personId}><button className="linkish" onClick={() => onOpenPerson(j.personId)}>{name(j.personId)}</button>: {j.stops.map((st) => `${st.place} (${st.year})`).join(' → ')}</li>)}
        </ul>
        {!trips.length && <p className="muted small">Add places to events to see journeys.</p>}
      </section>
    </>
  );
}

function AskTool({ space, onUpdate }: { space: PersonalSpace; onUpdate: Props['onUpdate'] }) {
  const living = live(space.people).filter((p) => p.living);
  const [teller, setTeller] = useState(living[0]?.name ?? '');
  const questions = useMemo(() => interviewQuestions(space, new Date().getFullYear(), 16), [space]);
  return (
    <>
      <p className="muted small">Questions for a relative, starting with gaps in the tree. Each answer is kept as a story told by them, on the person it’s about. Read them aloud and type, or paste from a voice recording’s transcript.</p>
      <label className="field"><span>Who’s answering</span>
        <input list="ask-tellers" value={teller} onChange={(e) => setTeller(e.target.value)} placeholder="e.g. Nan" />
        <datalist id="ask-tellers">{living.map((p) => <option key={p.id} value={p.name} />)}</datalist>
      </label>
      <ul className="ask-list">
        {questions.map((q) => <Question key={q.id} space={space} q={q} teller={teller.trim() || 'A relative'} fallbackAbout={living.find((p) => p.name === teller.trim())?.id} onUpdate={onUpdate} />)}
      </ul>
    </>
  );
}
