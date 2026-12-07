// Import a family document, and the review list (spec docs/specs/pdf-family-import.md, Phase 1).
//
//   FamilyImport   copy the prompt → read the document in an AI chat → upload its reply (JSON
//                  bundle, one or more parts) or a GEDCOM file → summary card → review → "Add to
//                  the tree". Before committing, everything happens on a staged copy of the space,
//                  so Cancel leaves the tree untouched; Undo steps back one action at a time.
//                  Committing with issues left is fine: they stay on the people as "to check".
//   ReviewList     the issue list with filters, progress, one-tap actions and bulk actions. Used
//                  here, in "Check the tree" (FamilyTools) and on a person's To do tab.
//   useUndoable    one-step-at-a-time undo for actions on a committed tree.
//   ImportLog      "Imported 7 Dec 2026 from book.json: 262 people; 3 changes since".
//
// Nothing leaves the device: the document goes only to the chat the person chooses.
import { useMemo, useRef, useState } from 'react';
import { parseDateText } from '../lib/dateInput';
import { AI_CHAT_URL, BOOK_PROMPT, FAMILY_DOC_PROMPT } from '../lib/bookPrompt';
import { bundleToItems, readBundleTexts, type StagedItems } from '../lib/importBundle';
import { applyAction, attachRecordFile, dismissAllInfo, fileHash, gedcomItems, issueSummary, recordSource, reviewIssues, sameFileImported, stageImport, type IssueAction, type ReviewIssue, type StageInput } from '../lib/importStage';
import { storeFile } from '../lib/attachmentFiles';
import { newId, type ImportIssue, type IssueRef, type PersonalSpace } from '../lib/personal';

const now = () => new Date().toISOString();
const day = (iso: string) => new Date(iso).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });
type Update = (fn: (s: PersonalSpace) => PersonalSpace) => void;
type Step = (s: PersonalSpace) => PersonalSpace;

/** What was read from the uploaded file(s), before staging. */
interface ReadResult {
  kind: 'bundle' | 'gedcom';
  fileName: string;
  hash: string;
  title?: string;
  items: StagedItems;
  media: number;
  pages?: number;
  parts: number;
  /** About the document, for its family-record source. */
  doc?: { kind?: string; year?: string | number; author?: string };
  /** The uploaded file(s), kept in Photos & files once committed. */
  files: File[];
}

async function readUpload(texts: string[], fileName: string, thisYear: number, files: File[]): Promise<ReadResult> {
  const hash = await fileHash(new TextEncoder().encode(texts.join('\n')).buffer as ArrayBuffer);
  const isGed = (t: string) => /^\s*0\s+HEAD\b/m.test(t) && /^\s*0\s+@[^@]+@\s+INDI\b/m.test(t);
  if (texts.some(isGed)) {
    if (texts.length > 1) throw new Error('Choose one family-tree (GEDCOM) file at a time.');
    return { kind: 'gedcom', fileName, hash, items: gedcomItems(texts[0], thisYear, now()), media: 0, parts: 1, files };
  }
  const bundle = readBundleTexts(texts);
  const parts = texts.length > 1 ? texts.length : (texts[0].match(/```/g)?.length ?? 0) / 2 || 1;
  return { kind: 'bundle', fileName, hash, title: bundle.document?.title, items: bundleToItems(bundle, now()), media: bundle.media?.length ?? 0, pages: bundle.document?.pages, parts, doc: { kind: bundle.document?.kind, year: bundle.document?.year, author: bundle.document?.author }, files };
}

const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;

/** What's staged: the items, plus the file as a family record every fact cites. */
const stageInput = (r: ReadResult, at: string, sourceId: string): StageInput => ({
  kind: r.kind,
  fileName: r.fileName,
  fileHash: r.hash,
  title: r.title,
  items: r.items,
  record: recordSource({ kind: r.kind, fileName: r.fileName, title: r.title, documentKind: r.doc?.kind, year: r.doc?.year, author: r.doc?.author }, at, sourceId),
});

// ---- The importer --------------------------------------------------------------------------------

export function FamilyImport({ space, onUpdate, onOpenPerson }: { space: PersonalSpace; onUpdate: Update; onOpenPerson?: (id: string) => void }) {
  const thisYear = new Date().getFullYear();
  const [copied, setCopied] = useState<'json' | 'ged' | null>(null);
  const [pasted, setPasted] = useState('');
  const [error, setError] = useState('');
  const [done, setDone] = useState('');
  const [read, setRead] = useState<ReadResult | null>(null);
  const [repeatOk, setRepeatOk] = useState(false);
  // The staged copy: built once from the tree as it was, then one entry per action (for Undo).
  const [stage, setStage] = useState<{ importId: string; at: string; sourceId: string; baseAt: string; space: PersonalSpace } | null>(null);
  const [steps, setSteps] = useState<{ label: string; step: Step; after: PersonalSpace }[]>([]);
  const current = steps.length ? steps[steps.length - 1].after : stage?.space;

  const copy = (which: 'json' | 'ged') => void navigator.clipboard.writeText(which === 'json' ? FAMILY_DOC_PROMPT : BOOK_PROMPT).then(() => setCopied(which));

  const begin = (r: ReadResult) => {
    const importId = newId('import');
    const sourceId = newId('src');
    const at = now();
    setStage({ importId, at, sourceId, baseAt: space.updatedAt, space: stageImport(space, stageInput(r, at, sourceId), importId, at, thisYear) });
    setSteps([]);
  };

  const load = async (texts: string[], fileName: string, files: File[]) => {
    setError('');
    setDone('');
    try {
      const r = await readUpload(texts, fileName, thisYear, files);
      if (!r.items.people.length) throw new Error('No people found in that file.');
      setRead(r);
      setRepeatOk(false);
      if (!sameFileImported(space, r.hash)) begin(r);
    } catch (e) {
      setError((e as Error).message);
    }
  };

  const reset = () => { setRead(null); setStage(null); setSteps([]); setPasted(''); };

  const act = (label: string, step: Step) => {
    if (!current) return;
    setSteps((xs) => [...xs, { label, step, after: step(current) }]);
  };

  const commit = () => {
    if (!stage || !read || !current) return;
    const replay = steps.map((s) => s.step);
    onUpdate((s) => {
      if (s.updatedAt === stage.baseAt) return current;
      // The tree changed while reviewing: stage again onto it and repeat each action.
      let next = stageImport(s, stageInput(read, stage.at, stage.sourceId), stage.importId, stage.at, thisYear);
      for (const step of replay) next = step(next);
      return next;
    });
    const left = reviewIssues(current, thisYear).filter((q) => q.severity !== 'info' && isNew(current, stage.importId, q)).length;
    const added = `Added ${plural(read.items.people.length, 'person', 'people')} to the tree.${left ? ` ${plural(left, 'thing')} still to check: they’re in ✅ Check the tree, and on each person.` : ''}`;
    setDone(added);
    // Keep the file itself as a family record, about everyone it added (🗂 Family records).
    const { importId } = stage;
    const personIds = read.items.people.map((p) => p.id);
    const files = read.files;
    void (async () => {
      try {
        for (const f of files) {
          const a = await storeFile(space.id, f, { personIds });
          onUpdate((s) => attachRecordFile(s, importId, { ...a, description: 'The file this import came from.' }, now()));
        }
        setDone(`${added} The file is kept in 🗂 Family records.`);
      } catch (e) {
        setDone(`${added} The file itself couldn’t be kept: ${(e as Error).message}`);
      }
    })();
    reset();
  };

  if (read && !stage) {
    const prev = sameFileImported(space, read.hash)!;
    return (
      <div className="import-warn">
        <p>⚠️ You imported this file on {day(prev.at)} ({plural(prev.counts.people, 'person', 'people')}). Importing it again would add everyone a second time.</p>
        <p className="muted small">Joining a second copy into the people already here is planned. For now, import a file once, or start a new family river for it.</p>
        <div className="row">
          <button onClick={reset}>Don’t import</button>
          <button onClick={() => { setRepeatOk(true); begin(read); }} disabled={repeatOk}>Import it again anyway</button>
        </div>
      </div>
    );
  }

  if (read && stage && current) {
    const issues = reviewIssues(current, thisYear).filter((q) => isNew(current, stage.importId, q));
    const newPeople = current.people.filter((p) => p.importId === stage.importId);
    const privateCount = newPeople.filter((p) => p.living).length;
    const summary = issueSummary(issues);
    return (
      <div className="import-review">
        <section className="import-summary" aria-label="What was found">
          <p className="small"><b>{read.title || read.fileName}</b>{read.pages ? ` · ${read.pages} pages` : ''}{read.parts > 1 ? ` · ${read.parts} parts joined` : ''}</p>
          <div className="stat-tiles">
            <div><b>{newPeople.length}</b><small>people</small></div>
            <div><b>{read.items.families}</b><small>families</small></div>
            <div><b>{read.items.events.length}</b><small>events</small></div>
            <div><b>{read.items.stories.length}</b><small>stories</small></div>
            <div><b>{read.items.sources.length}</b><small>sources</small></div>
            <div><b>{read.media}</b><small>photos listed</small></div>
          </div>
          <p className="small">{summary.length ? summary.map((s) => s.label).join(' · ') : 'Nothing to check.'}{privateCount ? ` · ${plural(privateCount, 'person', 'people')} who may be living (kept private)` : ''}</p>
          {read.items.skipped.length > 0 && <details><summary className="small">{plural(read.items.skipped.length, 'thing')} not imported</summary><ul className="small">{read.items.skipped.slice(0, 40).map((x, i) => <li key={i}>{x}</li>)}</ul></details>}
          <p className="muted small">Nothing is in the tree yet. Check what you like now, or add it straight away and check later: unchecked people are marked “not yet checked”.</p>
          <div className="row wrap">
            <button className="primary" onClick={commit}>Add to the tree</button>
            <button onClick={reset}>Cancel</button>
          </div>
        </section>
        <ReviewList
          space={current}
          thisYear={thisYear}
          importId={stage.importId}
          onAct={(q, a) => { const t = now(); act(actionLabel(q, a), (s) => applyAction(s, q, a, t)); }}
          onBulk={(label, step) => act(label, step)}
          undo={steps.length ? { label: steps[steps.length - 1].label, run: () => setSteps((xs) => xs.slice(0, -1)) } : undefined}
        />
        <div className="row wrap">
          <button className="primary" onClick={commit}>Add to the tree</button>
          <button onClick={reset}>Cancel</button>
        </div>
      </div>
    );
  }

  return (
    <>
      {done && <p className="form-note">{done}</p>}
      <p className="muted small">A family history book, a typed-up tree, a certificate, a headstone photo, a letter or notes: an AI chat reads it, and you bring its answer back here to check and add to the tree. The document goes only to the chat you choose; this site never sees it.</p>
      <ol className="steps">
        <li>
          <b>Copy the instructions.</b> They ask the chat for every person, date, place, story and source, with the page each came from, both versions where the document disagrees with itself, and anything it couldn’t read.
          <div className="row"><button className="primary" onClick={() => copy('json')}>{copied === 'json' ? '✓ Copied' : 'Copy instructions'}</button></div>
          <details><summary className="small">See them</summary><pre className="prompt-preview">{FAMILY_DOC_PROMPT}</pre></details>
        </li>
        <li>
          <b>Open a new chat, attach the document and paste the instructions.</b> A long book comes back in parts: say “continue” after each one until it’s done.
          <div className="row"><a className="btn" href={AI_CHAT_URL} target="_blank" rel="noopener noreferrer">Open Claude ↗</a></div>
        </li>
        <li>
          <b>Bring the answer back.</b> Choose the saved reply (all its parts at once), or paste it below. A family-tree file (GEDCOM, .ged) from any family-tree program works too.
          <input type="file" multiple accept=".json,.txt,.md,.ged,.gedcom,application/json,text/plain" aria-label="The chat’s reply, or a family-tree file" onChange={(e) => {
            const files = [...(e.target.files ?? [])];
            e.target.value = '';
            if (files.length) void Promise.all(files.map((f) => f.text())).then((texts) => load(texts, files.map((f) => f.name).join(', '), files));
          }} />
          <textarea rows={4} value={pasted} onChange={(e) => setPasted(e.target.value)} placeholder="…or paste the whole reply here, with every ```json part" aria-label="Paste the chat’s reply" />
          {pasted.trim() && <div className="row"><button className="primary" onClick={() => { const name = `ai-reply-${now().slice(0, 10)}.txt`; void load([pasted], name, [new File([pasted], name, { type: 'text/plain' })]); }}>Read it</button></div>}
          {error && <p className="form-error" role="alert">{error}</p>}
        </li>
        <li><b>Check and add.</b> You’ll see what was found and a list of things to check. Nothing goes into the tree until you say so. The file is then kept as a family record, and every fact from it points back to it.</li>
      </ol>
      <details>
        <summary className="small">Using a chat that can’t give long JSON answers?</summary>
        <p className="muted small">These older instructions ask for a GEDCOM file instead. It imports the same way, but without page quotes, both versions of a disagreement, or the chat’s own notes on what to check.</p>
        <button onClick={() => copy('ged')}>{copied === 'ged' ? '✓ Copied' : 'Copy the GEDCOM instructions'}</button>
      </details>
      <ImportLog space={space} />
    </>
  );
}

/** A stored issue from this import, or a check that involves someone it added. */
function isNew(space: PersonalSpace, importId: string, q: ReviewIssue): boolean {
  if (!q.live) return q.importId === importId;
  const added = new Set(space.people.filter((p) => p.importId === importId).map((p) => p.id));
  return q.personIds.some((id) => added.has(id));
}

// ---- The review list -----------------------------------------------------------------------------

const ICON: Record<ReviewIssue['severity'], string> = { warning: '⚠️', check: '🔎', info: 'ℹ️' };
const TYPE_LABEL: Record<ImportIssue['type'], string> = {
  conflict: 'Two versions',
  unreadable: 'Unreadable',
  inferred: 'Worked out',
  missing: 'Missing',
  'possible-duplicate': 'Same person?',
  privacy: 'Privacy',
  'out-of-range': 'Dates',
};
/** Grouped notices ("12 people with no sources") list many people: too many for badges. */
const isGroup = (q: ReviewIssue) => q.personIds.length > 6;

function actionLabel(q: ReviewIssue, a: IssueAction): string {
  const what = q.message.length > 70 ? `${q.message.slice(0, 70)}…` : q.message;
  switch (a.kind) {
    case 'use': return `Used ${q.options?.[a.option]?.label}: ${what}`;
    case 'edit': return `Edited a date: ${what}`;
    case 'keep-both': return `Kept both: ${what}`;
    case 'later': return `Left for later: ${what}`;
    default: return `Not a problem: ${what}`;
  }
}

function okLabel(q: ReviewIssue): string {
  if (q.type === 'inferred') return 'Accept the link';
  if (q.type === 'possible-duplicate') return 'Different people';
  if (q.type === 'privacy' || q.type === 'missing' || q.severity === 'info') return 'Seen';
  return 'It’s right';
}

const refText = (r: IssueRef) => [r.page !== undefined ? `p. ${r.page}` : '', r.quote ? `“${r.quote}”` : ''].filter(Boolean).join(': ');

export interface ReviewListProps {
  space: PersonalSpace;
  thisYear: number;
  /** Only this import's issues (and checks on the people it added). */
  importId?: string;
  /** Only this person's issues, in a compact list without progress or bulk actions. */
  personId?: string;
  onAct: (issue: ReviewIssue, action: IssueAction) => void;
  onBulk?: (label: string, step: Step) => void;
  onOpenPerson?: (id: string) => void;
  undo?: { label: string; run: () => void };
  /** Shown when there's nothing to check. */
  empty?: string;
}

export function ReviewList({ space, thisYear, importId, personId, onAct, onBulk, onOpenPerson, undo, empty }: ReviewListProps) {
  const [type, setType] = useState<ImportIssue['type'] | 'all'>('all');
  const [find, setFind] = useState('');
  const [showInfo, setShowInfo] = useState(!!personId);
  const [shown, setShown] = useState(25);
  const all = useMemo(() => {
    const xs = reviewIssues(space, thisYear);
    if (personId) return xs.filter((q) => q.personIds.includes(personId) && !isGroup(q));
    return importId ? xs.filter((q) => isNew(space, importId, q)) : xs;
  }, [space, thisYear, importId, personId]);
  const names = useMemo(() => new Map(space.people.map((p) => [p.id, p.name])), [space.people]);

  // Progress: how many of the most there have been are now checked.
  const most = useRef(0);
  const counted = all.filter((q) => !q.live || !isGroup(q)).length;
  most.current = Math.max(most.current, counted);
  const checked = most.current - counted;

  const q = find.trim().toLowerCase();
  const pageQuery = /^p(?:age|\.)?\s*(\d+)$/.exec(q)?.[1];
  const filtered = all.filter((x) => {
    if (type !== 'all' && x.type !== type) return false;
    if (!showInfo && x.severity === 'info' && type === 'all') return false;
    if (!q) return true;
    const refs = [...(x.refs ?? []), ...(x.options ?? []).flatMap((o) => o.refs ?? [])];
    if (pageQuery) return refs.some((r) => String(r.page) === pageQuery);
    return x.message.toLowerCase().includes(q) || x.personIds.some((id) => names.get(id)?.toLowerCase().includes(q));
  });
  const info = all.filter((x) => x.severity === 'info' && x.status === 'open');
  const inferredShown = filtered.filter((x) => x.type === 'inferred' && x.status === 'open');
  const types = issueSummary(all);

  if (!all.length) return <p className="small">{empty ?? 'Nothing to check. ✓'}</p>;

  return (
    <section className="review" aria-label="Things to check">
      {!personId && (
        <>
          <div className="progress" role="progressbar" aria-valuemin={0} aria-valuemax={most.current} aria-valuenow={checked} aria-label="Checked so far">
            <i style={{ width: `${most.current ? (100 * checked) / most.current : 0}%` }} />
          </div>
          <p className="small muted">{checked} of {most.current} checked{all.some((x) => x.status === 'later') ? ` · ${all.filter((x) => x.status === 'later').length} left for later` : ''}</p>
          <div className="chips" role="group" aria-label="Show">
            <button className={type === 'all' ? 'on' : ''} onClick={() => setType('all')}>All</button>
            {types.map((t) => <button key={t.type} className={type === t.type ? 'on' : ''} onClick={() => { setType(t.type); setShown(25); }}>{TYPE_LABEL[t.type]} {t.count}</button>)}
          </div>
          <div className="row wrap review-tools">
            <input type="search" value={find} onChange={(e) => { setFind(e.target.value); setShown(25); }} placeholder="Find a name or a page (p. 30)" aria-label="Find a name or a page" />
            <label className="toggle small"><input type="checkbox" checked={showInfo} onChange={(e) => setShowInfo(e.target.checked)} /> Show notes ({info.length})</label>
          </div>
          <div className="row wrap">
            {undo && <button onClick={undo.run} title={undo.label}>↶ Undo</button>}
            {onBulk && info.length > 0 && <button onClick={() => { const t = now(); onBulk(`Marked ${plural(info.length, 'note')} as seen`, (s) => dismissAllInfo(s, reviewIssues(s, thisYear), t)); }}>Mark all {plural(info.length, 'note')} as seen</button>}
            {onBulk && inferredShown.length > 1 && (
              <button onClick={() => {
                const t = now();
                const ids = new Set(inferredShown.map((x) => x.id));
                onBulk(`Accepted ${plural(ids.size, 'worked-out link')}`, (s) => reviewIssues(s, thisYear).filter((x) => ids.has(x.id)).reduce((acc, x) => applyAction(acc, x, { kind: 'not-a-problem' }, t), s));
              }}>Accept these {inferredShown.length} worked-out links</button>
            )}
          </div>
        </>
      )}
      {personId && undo && <div className="row"><button onClick={undo.run} title={undo.label}>↶ Undo</button></div>}
      {!filtered.length && <p className="muted small">Nothing matches.</p>}
      <ul className="issue-list">
        {filtered.slice(0, shown).map((x) => <IssueCard key={x.id} issue={x} names={names} self={personId} onAct={onAct} onOpenPerson={onOpenPerson} />)}
      </ul>
      {filtered.length > shown && <button onClick={() => setShown((n) => n + 25)}>Show {Math.min(25, filtered.length - shown)} more of {filtered.length - shown}</button>}
    </section>
  );
}

function IssueCard({ issue: q, names, self, onAct, onOpenPerson }: { issue: ReviewIssue; names: Map<string, string>; self?: string; onAct: ReviewListProps['onAct']; onOpenPerson?: (id: string) => void }) {
  const [editing, setEditing] = useState(false);
  const [text, setText] = useState('');
  const [bad, setBad] = useState(false);
  const opts = q.options ?? [];
  const refs = q.refs ?? [];
  const people = q.personIds.filter((id) => id !== self);
  const canEdit = !!q.eventIds[0] && (q.type === 'conflict' || q.type === 'out-of-range' || q.type === 'unreadable');
  const save = () => {
    const date = parseDateText(text, 'documented');
    if (!date) { setBad(true); return; }
    onAct(q, { kind: 'edit', eventId: q.eventIds[0], date });
    setEditing(false);
  };
  return (
    <li className={`issue ${q.severity}${q.status === 'later' ? ' later' : ''}`}>
      <p className="issue-msg"><span aria-hidden>{ICON[q.severity]}</span> {q.message}{q.status === 'later' && <small className="chip">later</small>}</p>
      {people.length > 0 && (
        <p className="issue-people small">
          {people.slice(0, 8).map((id, i) => <span key={id}>{i ? ' · ' : ''}{onOpenPerson ? <button className="linkish" onClick={() => onOpenPerson(id)}>{names.get(id) ?? '?'}</button> : names.get(id)}</span>)}
          {people.length > 8 && <span className="muted"> and {people.length - 8} more</span>}
        </p>
      )}
      {refs.length > 0 && <p className="issue-refs small">{refs.map(refText).filter(Boolean).join(' · ')}</p>}
      <div className="issue-actions">
        {opts.map((o, i) => (
          <button key={i} className={q.suggested === i ? 'primary' : ''} onClick={() => onAct(q, { kind: 'use', option: i })}>
            Use {o.label}{o.refs?.[0] ? <small> {refText(o.refs[0])}</small> : null}
          </button>
        ))}
        {canEdit && <button onClick={() => setEditing((v) => !v)}>Edit</button>}
        {opts.length > 1 && <button onClick={() => onAct(q, { kind: 'keep-both' })} title="Keep the first date, with the others in a note">Keep both</button>}
        <button onClick={() => onAct(q, { kind: 'not-a-problem' })}>{okLabel(q)}</button>
        {!q.live && q.status !== 'later' && <button onClick={() => onAct(q, { kind: 'later' })}>Later</button>}
      </div>
      {editing && (
        <div className="row issue-edit">
          <input autoFocus value={text} onChange={(e) => { setText(e.target.value); setBad(false); }} onKeyDown={(e) => e.key === 'Enter' && save()} placeholder="e.g. 1871 · about 1871 · between 1870 and 1872" aria-label="The right date" />
          <button className="primary" onClick={save}>Save</button>
          {bad && <small className="form-error">That date isn’t clear. Try “1871”, “May 1871” or “about 1871”.</small>}
        </div>
      )}
    </li>
  );
}

// ---- Undo for a committed tree --------------------------------------------------------------------

/**
 * Act on the live tree with one-step undo. Undo puts back the items as they were before the last
 * action (if nothing else has changed since) and adds "Undid: …" to the history, so the record of
 * what happened is kept.
 */
export function useUndoable(space: PersonalSpace, onUpdate: Update) {
  const [stack, setStack] = useState<{ label: string; before: PersonalSpace; afterAt: string }[]>([]);
  const [note, setNote] = useState('');
  const act = (label: string, step: Step) => {
    const after = step(space);
    if (after === space) return;
    setStack((xs) => [...xs.slice(-19), { label, before: space, afterAt: after.updatedAt }]);
    setNote('');
    onUpdate((s) => (s.updatedAt === space.updatedAt ? after : step(s)));
  };
  const top = stack[stack.length - 1];
  const undo = top ? {
    label: top.label,
    run: () => {
      if (space.updatedAt !== top.afterAt) { setNote('Can’t undo: the tree has changed since.'); setStack([]); return; }
      const t = now();
      setStack((xs) => xs.slice(0, -1));
      onUpdate((s) => (s.updatedAt === top.afterAt ? { ...top.before, updatedAt: t, log: [...s.log, { at: t, kind: 'space', itemId: s.id, summary: `Undid: ${top.label}` }] } : s));
    },
  } : undefined;
  const onAct = (q: ReviewIssue, a: IssueAction) => { const t = now(); act(actionLabel(q, a), (s) => applyAction(s, q, a, t)); };
  return { act, onAct, undo, note };
}

// ---- Import log ------------------------------------------------------------------------------------

export function ImportLog({ space }: { space: PersonalSpace }) {
  const imports = space.imports ?? [];
  if (!imports.length) return null;
  return (
    <section className="import-log">
      <h4>Imported so far</h4>
      <ul className="small">
        {[...imports].reverse().map((r) => {
          const since = space.log.filter((l) => l.at > r.at).length;
          return <li key={r.id}>{day(r.at)} from <b>{r.title || r.fileName}</b>: {plural(r.counts.people, 'person', 'people')}, {plural(r.counts.families, 'family', 'families')}, {plural(r.counts.events, 'event')}{since ? `; ${plural(since, 'change')} since` : ''}</li>;
        })}
      </ul>
    </section>
  );
}
