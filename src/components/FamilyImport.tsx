// Import a family document, and the review list (spec docs/specs/pdf-family-import.md, Phase 1).
//
//   FamilyImport   copy the prompt → read the document in an AI chat → upload its reply (JSON
//                  bundle, one or more parts) or a GEDCOM file → [join onto this tree, when some
//                  of its people are already here: treeJoin.ts] → summary card → review → "Add to
//                  the tree". Before committing, everything happens on a staged copy of the space,
//                  so Cancel leaves the tree untouched; Undo steps back one action at a time.
//                  Committing with issues left is fine: they stay on the people as "to check".
//   ReviewList     the issue list with filters, progress, one-tap actions and bulk actions. Used
//                  here, in "Check the tree" (FamilyTools) and on a person's To do tab.
//   useUndoable    one-step-at-a-time undo for actions on a committed tree.
//   ImportLog      "Imported 7 Dec 2026 from book.json: 262 people; 3 changes since".
//
// Nothing leaves the device: the document goes only to the chat the person chooses.
import { useEffect, useMemo, useRef, useState } from 'react';
import { parseDateText } from '../lib/dateInput';
import { AI_CHAT_URL, familyPrompt } from '../lib/bookPrompt';
import { bundleToItems, readBundleTexts, type StagedItems } from '../lib/importBundle';
import { applyAction, attachRecordFile, dismissAllInfo, fileHash, gedcomItems, issueSummary, recordSource, reviewIssues, sameFileImported, stageImport, type IssueAction, type ReviewIssue, type StageInput } from '../lib/importStage';
import { storeFile, storeImageAs } from '../lib/attachmentFiles';
import { fileKey } from '../lib/attachments';
import { livingStatus } from '../lib/familyLiving';
import { planPhotos, readPhotoList, type PhotoPlan } from '../lib/photoImport';
import { expandUpload, type UploadSet } from '../lib/uploadFiles';
import { useFileUrl } from '../lib/useFileUrl';
import { newId, type ImportIssue, type IssueRef, type PersonalPerson, type PersonalSpace } from '../lib/personal';
import { formatDate } from '../lib/dates';
import { joinItems, joinPhotos, planJoin, type JoinPair, type JoinPlan } from '../lib/treeJoin';

const now = () => new Date().toISOString();
const day = (iso: string) => new Date(iso).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });
type Update = (fn: (s: PersonalSpace) => PersonalSpace) => void;
type Step = (s: PersonalSpace) => PersonalSpace;

/** What was read from the upload, before staging. */
interface ReadResult {
  kind: 'bundle' | 'gedcom' | 'photos';
  importId: string;
  fileName: string;
  hash: string;
  title?: string;
  items: StagedItems;
  pages?: number;
  parts: number;
  /** About the document, for its family-record source. */
  doc?: { kind?: string; year?: string | number; author?: string };
  /** The tree or reply file(s), kept in Photos & files once committed (not the images: they become photos). */
  files: File[];
  /** Who each photo shows, and which images it stores (photoImport.ts). */
  photos: PhotoPlan;
  /** The images themselves, by their path in the upload, written to the device only on commit. */
  images: Map<string, Blob>;
  skippedFiles: string[];
}

const EMPTY: StagedItems = { people: [], events: [], sources: [], stories: [], issues: [], skipped: [], families: 0, media: [] };

async function readUpload(set: UploadSet, fileName: string, space: PersonalSpace, thisYear: number): Promise<ReadResult> {
  const importId = newId('import');
  const texts = set.texts.map((x) => x.text);
  const hash = await fileHash(new TextEncoder().encode([...texts, ...set.images.map((i) => `${i.path}:${i.size}`)].join('\n')).buffer as ArrayBuffer);
  const isGed = (t: string) => /^\s*0\s+HEAD\b/m.test(t) && /^\s*0\s+@[^@]+@\s+INDI\b/m.test(t);
  let kind: ReadResult['kind'] = 'photos';
  let items = EMPTY;
  let title: string | undefined;
  let pages: number | undefined;
  let parts = 1;
  let doc: ReadResult['doc'];
  if (texts.some(isGed)) {
    const geds = set.texts.filter((x) => isGed(x.text));
    if (geds.length > 1) throw new Error('Choose one family-tree (GEDCOM) file at a time.');
    kind = 'gedcom';
    items = gedcomItems(geds[0].text, thisYear, now(), importId);
  } else if (texts.length) {
    const bundle = readBundleTexts(texts);
    kind = 'bundle';
    items = bundleToItems(bundle, now(), importId);
    title = bundle.document?.title;
    pages = bundle.document?.pages;
    parts = texts.length > 1 ? texts.length : (texts[0].match(/```/g)?.length ?? 0) / 2 || 1;
    doc = { kind: bundle.document?.kind, year: bundle.document?.year, author: bundle.document?.author };
  }
  if (kind === 'photos' && !set.images.length) throw new Error('No family tree, chat reply or photos found in that upload.');
  if (kind !== 'photos' && !items.people.length) throw new Error('No people found in that file.');
  // Living first (the family rule over the whole tree), so no living person is tagged unasked.
  const allPeople = [...space.people.filter((p) => !p.archived), ...items.people];
  const verdicts = livingStatus(allPeople, [...space.events, ...items.events], thisYear);
  const people = allPeople.map((p) => (p.livingSet || p.living ? p : { ...p, living: verdicts.get(p.id)?.living ?? false }));
  const photos = planPhotos({
    media: items.media,
    images: set.images.map((i) => ({ path: i.path, size: i.size, type: i.type })),
    people,
    placeholders: (space.attachments ?? []).filter((a) => a.placeholder && !a.archived),
    photoList: set.photoList ? readPhotoList(set.photoList) : undefined,
    now: now(),
    importId,
    newId,
  });
  const files = set.texts.map((x) => new File([x.text], x.name.split('/').pop() || 'import.txt', { type: 'text/plain' }));
  return { kind, importId, fileName, hash, title, items, pages, parts, doc, files, photos, images: new Map(set.images.map((i) => [i.path, i.blob])), skippedFiles: set.skipped };
}

const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;

/** What's staged: the items, the photos, and the file as a family record every fact cites. */
const stageInput = (r: ReadResult, at: string, sourceId: string): StageInput => ({
  kind: r.kind,
  fileName: r.fileName,
  fileHash: r.hash,
  title: r.title,
  items: r.items,
  photos: r.photos,
  ...(r.kind !== 'photos' ? { record: recordSource({ kind: r.kind as 'bundle' | 'gedcom', fileName: r.fileName, title: r.title, documentKind: r.doc?.kind, year: r.doc?.year, author: r.doc?.author }, at, sourceId) } : {}),
});

/**
 * The staged tree: the chosen people joined onto the ones already here (their new relatives,
 * facts and date proposals), then everyone else staged as new.
 */
function prepare(s: PersonalSpace, r: ReadResult, pairs: Map<string, string>, at: string, sourceId: string, thisYear: number) {
  const j = pairs.size ? joinItems(s, r.items, pairs, r.fileName, at) : null;
  const joined: ReadResult = j ? { ...r, items: j.items, photos: joinPhotos(r.photos, pairs) } : r;
  return { items: joined.items, counts: j?.counts, space: stageImport(j?.space ?? s, stageInput(joined, at, sourceId), r.importId, at, thisYear) };
}

// ---- The importer --------------------------------------------------------------------------------

export function FamilyImport({ space, onUpdate, onOpenPerson }: { space: PersonalSpace; onUpdate: Update; onOpenPerson?: (id: string) => void }) {
  const thisYear = new Date().getFullYear();
  const [copied, setCopied] = useState<string | null>(null);
  const [withPhotos, setWithPhotos] = useState(false);
  const [pasted, setPasted] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState('');
  const [done, setDone] = useState('');
  const [read, setRead] = useState<ReadResult | null>(null);
  const [repeatOk, setRepeatOk] = useState(false);
  // The staged copy: built once from the tree as it was, then one entry per action (for Undo).
  const [stage, setStage] = useState<{ importId: string; at: string; sourceId: string; baseAt: string; space: PersonalSpace; pairs: Map<string, string>; items: StagedItems; joined?: { joined: number; proposals: number } } | null>(null);
  // Join step: who in the file is already in this tree, and which pairs the person chose to join.
  const [join, setJoin] = useState<{ plan: JoinPlan; chosen: Set<string> } | null>(null);
  const [steps, setSteps] = useState<{ label: string; step: Step; after: PersonalSpace }[]>([]);
  const current = steps.length ? steps[steps.length - 1].after : stage?.space;
  const loading = useRef(0);

  // Temporary picture addresses for the review cards (the images aren't stored until commit).
  const previews = useMemo(() => {
    const m = new Map<string, string>();
    if (read) for (const [id, path] of read.photos.files) { const b = read.images.get(path); if (b) m.set(id, URL.createObjectURL(b)); }
    return m;
  }, [read]);
  useEffect(() => () => { for (const u of previews.values()) URL.revokeObjectURL(u); }, [previews]);

  const copy = (format: 'json' | 'ged') => void navigator.clipboard.writeText(familyPrompt(format, withPhotos)).then(() => setCopied(`${format}${withPhotos ? '+photos' : ''}`));

  const begin = (r: ReadResult, pairs = new Map<string, string>()) => {
    const sourceId = newId('src');
    const at = now();
    const p = prepare(space, r, pairs, at, sourceId, thisYear);
    setStage({ importId: r.importId, at, sourceId, baseAt: space.updatedAt, space: p.space, pairs, items: p.items, joined: p.counts });
    setSteps([]);
  };

  const load = async (files: File[], pastedText?: string) => {
    setError('');
    setDone('');
    const ticket = ++loading.current;
    try {
      const big = files.some((f) => /\.zip$/i.test(f.name));
      if (big) setBusy('Opening the zip…');
      const set: UploadSet = pastedText !== undefined ? { texts: [{ name: `ai-reply-${now().slice(0, 10)}.txt`, text: pastedText }], images: [], skipped: [] } : await expandUpload(files);
      if (ticket !== loading.current) return; // cancelled
      setBusy(set.images.length > 20 ? `Matching ${set.images.length} photos…` : '');
      const r = await readUpload(set, pastedText !== undefined ? set.texts[0].name : files.map((f) => f.name).join(', '), space, thisYear);
      if (ticket !== loading.current) return;
      setBusy('');
      setRead(r);
      setRepeatOk(false);
      // Some of these people already in the tree? Ask about joining them first.
      const plan = r.kind !== 'photos' && space.people.some((p) => !p.archived) ? planJoin(space.people, r.items.people) : null;
      if (plan && (plan.joined.length || plan.possible.length)) setJoin({ plan, chosen: new Set(plan.joined.map((j) => j.incomingId)) });
      else if (!sameFileImported(space, r.hash)) begin(r);
    } catch (e) {
      setBusy('');
      setError((e as Error).message);
    }
  };

  const reset = () => { setRead(null); setStage(null); setSteps([]); setPasted(''); setJoin(null); };

  const act = (label: string, step: Step) => {
    if (!current) return;
    setSteps((xs) => [...xs, { label, step, after: step(current) }]);
  };

  const commit = () => {
    if (!stage || !read || !current) return;
    const replay = steps.map((s) => s.step);
    onUpdate((s) => {
      if (s.updatedAt === stage.baseAt) return current;
      // The tree changed while reviewing: join and stage again onto it and repeat each action.
      let next = prepare(s, read, stage.pairs, stage.at, stage.sourceId, thisYear).space;
      for (const step of replay) next = step(next);
      return next;
    });
    const left = reviewIssues(current, thisYear).filter((q) => q.severity !== 'info' && isNew(current, stage.importId, q)).length;
    const pics = read.photos.files.size;
    const added = [
      stage.joined ? `Joined ${plural(stage.joined.joined, 'person', 'people')} already in the tree${stage.joined.proposals ? ` (${plural(stage.joined.proposals, 'different date')} added as ${stage.joined.proposals === 1 ? 'a proposal' : 'proposals'})` : ''}.` : '',
      stage.items.people.length ? `Added ${plural(stage.items.people.length, 'new person', 'new people')}.` : '',
      pics ? `${plural(pics, 'photo')} added.` : '',
      left ? `${plural(left, 'thing')} still to check: they’re in ✅ Check the tree, and on each person.` : '',
    ].filter(Boolean).join(' ');
    setDone(added);
    // Write the images to the device (the same store as Photos & files), then keep the tree or
    // reply file itself as a family record, about everyone it added (🗂 Family records).
    const { importId } = stage;
    const personIds = [...stage.items.people.map((p) => p.id), ...stage.pairs.values()];
    const { files, photos, images } = read;
    void (async () => {
      const failed: string[] = [];
      let n = 0;
      for (const [id, path] of photos.files) {
        const blob = images.get(path);
        if (!blob) continue;
        try {
          await storeImageAs(space.id, id, blob, path);
        } catch {
          failed.push(path.split('/').pop() ?? path);
        }
        if (++n % 5 === 0) setDone(`${added} Saving photos: ${n} of ${photos.files.size}…`);
      }
      try {
        for (const f of files) {
          const a = await storeFile(space.id, f, { personIds });
          onUpdate((s) => attachRecordFile(s, importId, { ...a, description: 'The file this import came from.' }, now()));
        }
        setDone([added, files.length ? 'The file is kept in 🗂 Family records.' : '', failed.length ? `Couldn’t keep ${plural(failed.length, 'photo')} on this device (${failed.slice(0, 3).join(', ')}${failed.length > 3 ? '…' : ''}); the phone may be low on space.` : ''].filter(Boolean).join(' '));
      } catch (e) {
        setDone(`${added} The file itself couldn’t be kept: ${(e as Error).message}`);
      }
    })();
    reset();
  };

  if (read && join && !stage) {
    return (
      <JoinStep
        space={space}
        incoming={read.items.people}
        fileName={read.title || read.fileName}
        previous={sameFileImported(space, read.hash)?.at}
        plan={join.plan}
        chosen={join.chosen}
        onToggle={(id) => setJoin((j) => { if (!j) return j; const c = new Set(j.chosen); if (c.has(id)) c.delete(id); else c.add(id); return { ...j, chosen: c }; })}
        onOpenPerson={onOpenPerson}
        onContinue={() => {
          const pairs = new Map([...join.plan.joined, ...join.plan.possible].filter((j) => join.chosen.has(j.incomingId)).map((j) => [j.incomingId, j.existingId]));
          begin(read, pairs);
        }}
        onAllNew={() => begin(read)}
        onCancel={reset}
      />
    );
  }

  if (read && !stage) {
    const prev = sameFileImported(space, read.hash)!;
    return (
      <div className="import-warn">
        <p>⚠️ You imported this on {day(prev.at)} ({plural(prev.counts.people, 'person', 'people')}). Importing it again would add everyone a second time.</p>
        <p className="muted small">None of its people matched anyone in this tree now, so it can’t be joined onto the people here.</p>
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
    const pc = read.photos.counts;
    const photosOnly = read.kind === 'photos';
    return (
      <div className="import-review">
        <section className="import-summary" aria-label="What was found">
          <p className="small"><b>{read.title || read.fileName}</b>{read.pages ? ` · ${read.pages} pages` : ''}{read.parts > 1 ? ` · ${read.parts} parts joined` : ''}</p>
          {!photosOnly && (
            <div className="stat-tiles">
              <div><b>{newPeople.length}</b><small>{stage.joined ? 'new people' : 'people'}</small></div>
              {stage.joined && <div><b>{stage.joined.joined}</b><small>joined onto people here</small></div>}
              <div><b>{read.items.families}</b><small>families</small></div>
              <div><b>{stage.items.events.length}</b><small>{stage.joined ? 'new events' : 'events'}</small></div>
              <div><b>{stage.items.stories.length}</b><small>stories</small></div>
              <div><b>{read.items.sources.length}</b><small>sources</small></div>
            </div>
          )}
          {(pc.linked + pc.matched + pc.unmatched + pc.listed) > 0 && (
            <div className="stat-tiles photo-tiles">
              <div><b>{pc.linked}</b><small>photos linked by the tree</small></div>
              <div><b>{pc.matched}</b><small>matched by name</small></div>
              <div><b>{pc.unmatched}</b><small>to place</small></div>
              <div><b>{pc.listed}</b><small>listed, no image yet</small></div>
            </div>
          )}
          <p className="small">{summary.length ? summary.map((s) => s.label).join(' · ') : 'Nothing to check.'}{privateCount ? ` · ${plural(privateCount, 'person', 'people')} who may be living (kept private)` : ''}</p>
          {(read.items.skipped.length > 0 || read.skippedFiles.length > 0) && <details><summary className="small">{plural(read.items.skipped.length + read.skippedFiles.length, 'thing')} not imported</summary><ul className="small">{[...read.skippedFiles.map((f) => `${f}: not a family tree, chat reply or photo`), ...read.items.skipped].slice(0, 40).map((x, i) => <li key={i}>{x}</li>)}</ul></details>}
          <p className="muted small">Nothing is {photosOnly ? 'added' : 'in the tree'} yet. Check what you like now, or add it straight away and check later{photosOnly ? '' : ': unchecked people are marked “not yet checked”'}.</p>
          <div className="row wrap">
            <button className="primary" onClick={commit}>{photosOnly ? 'Add the photos' : 'Add to the tree'}</button>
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
          preview={(id) => previews.get(id)}
        />
        <div className="row wrap">
          <button className="primary" onClick={commit}>{photosOnly ? 'Add the photos' : 'Add to the tree'}</button>
          <button onClick={reset}>Cancel</button>
        </div>
      </div>
    );
  }

  const prompt = familyPrompt('json', withPhotos);
  return (
    <>
      {done && <p className="form-note">{done}</p>}
      <p className="muted small">A family history book, a typed-up tree, a certificate, a headstone photo, a letter or notes: an AI chat reads it, and you bring its answer back here to check and add to the tree. The document goes only to the chat you choose; this site never sees it.</p>
      <ol className="steps">
        <li>
          <b>Choose how to handle photos, then copy the instructions.</b> They ask the chat for every person, date, place, story and source, with the page each came from, both versions where the document disagrees with itself, and anything it couldn’t read.
          <div className="photo-choice" role="radiogroup" aria-label="Photos">
            <label><input type="radio" name="photos" checked={!withPhotos} onChange={() => setWithPhotos(false)} /> <b>Without photos</b> <small>Cheaper and faster. Each photo is listed on the people in it, and you can add the pictures later.</small></label>
            <label><input type="radio" name="photos" checked={withPhotos} onChange={() => setWithPhotos(true)} /> <b>With photos</b> <small>The chat also cuts out every picture, names it after the people, and sends one zip. Uses noticeably more of your AI allowance; a long book may take several runs.</small></label>
          </div>
          <div className="row"><button className="primary" onClick={() => copy('json')}>{copied === `json${withPhotos ? '+photos' : ''}` ? '✓ Copied' : 'Copy instructions'}</button></div>
          <details><summary className="small">See them</summary><pre className="prompt-preview">{prompt}</pre></details>
        </li>
        <li>
          <b>Open a new chat, attach the document and paste the instructions.</b> A long book comes back in parts: say “continue” after each one until it’s done.
          <div className="row"><a className="btn" href={AI_CHAT_URL} target="_blank" rel="noopener noreferrer">Open Claude ↗</a></div>
        </li>
        <li>
          <b>Bring the answer back.</b> Choose the saved reply (all its parts at once) or the zip, or paste the reply below. A family-tree file (GEDCOM, .ged) from any family-tree program works too, with its photos picked alongside it or in a zip.
          <input type="file" multiple accept=".json,.txt,.md,.ged,.gedcom,.zip,.csv,image/*,application/json,application/zip,text/plain" aria-label="The chat’s reply, a family-tree file, a zip or photos" onChange={(e) => {
            const files = [...(e.target.files ?? [])];
            e.target.value = '';
            if (files.length) void load(files);
          }} />
          <textarea rows={4} value={pasted} onChange={(e) => setPasted(e.target.value)} placeholder="…or paste the whole reply here, with every ```json part" aria-label="Paste the chat’s reply" />
          {pasted.trim() && <div className="row"><button className="primary" onClick={() => void load([], pasted)}>Read it</button></div>}
          {busy && <p className="small" role="status">{busy} <button className="linkish" onClick={() => { loading.current++; setBusy(''); }}>Cancel</button></p>}
          {error && <p className="form-error" role="alert">{error}</p>}
        </li>
        <li><b>Check and add.</b> You’ll see what was found and a list of things to check. Nothing goes into the tree until you say so. The file is then kept as a family record, and every fact from it points back to it.</li>
      </ol>
      <section className="add-photos">
        <h4>Add photos to the tree</h4>
        <p className="muted small">Pick photos (or a zip of them) at any time. Each goes on the people its file name names, and fills in any photo the tree already lists. Name files like <code>john_smith.jpg</code>, <code>john_james_smith_1952.jpg</code> or <code>john_smith+mary_brown.jpg</code>; a birth year (<code>john_smith_1917</code>) tells two people with one name apart. Anything unclear is asked, and nobody marked living is tagged without you saying so.</p>
        <input type="file" multiple accept="image/*,.heic,.zip,application/zip" aria-label="Photos to add to the tree" onChange={(e) => {
          const files = [...(e.target.files ?? [])];
          e.target.value = '';
          if (files.length) void load(files);
        }} />
      </section>
      <details>
        <summary className="small">Using a chat that can’t give long JSON answers?</summary>
        <p className="muted small">These older instructions ask for a GEDCOM file instead ({withPhotos ? 'with photos, as chosen above' : 'without photos, as chosen above'}). It imports the same way, but without page quotes, both versions of a disagreement, or the chat’s own notes on what to check.</p>
        <button onClick={() => copy('ged')}>{copied === `ged${withPhotos ? '+photos' : ''}` ? '✓ Copied' : 'Copy the GEDCOM instructions'}</button>
      </details>
      <ImportLog space={space} />
    </>
  );
}

/** A stored issue from this import, or a check that involves someone it added. */
// ---- Join onto this tree ---------------------------------------------------------------------------

const lifeSpan = (p?: PersonalPerson) => (p ? [p.born ? formatDate(p.born) : '', p.died ? formatDate(p.died) : p.living ? 'living' : ''].filter(Boolean).join(' – ') : '');

interface JoinStepProps {
  space: PersonalSpace;
  incoming: PersonalPerson[];
  fileName: string;
  /** When this same file was imported before, if it was. */
  previous?: string;
  plan: JoinPlan;
  chosen: Set<string>;
  onToggle: (incomingId: string) => void;
  onOpenPerson?: (id: string) => void;
  onContinue: () => void;
  onAllNew: () => void;
  onCancel: () => void;
}

/** Who in the new file is already in this tree, why, and what's different: choose before anything is staged. */
function JoinStep({ space, incoming, fileName, previous, plan, chosen, onToggle, onOpenPerson, onContinue, onAllNew, onCancel }: JoinStepProps) {
  const [shown, setShown] = useState(20);
  const here = useMemo(() => new Map(space.people.map((p) => [p.id, p])), [space.people]);
  const theirs = useMemo(() => new Map(incoming.map((p) => [p.id, p])), [incoming]);
  const joining = [...plan.joined, ...plan.possible].filter((j) => chosen.has(j.incomingId)).length;
  const row = (j: JoinPair, sure: boolean) => {
    const a = theirs.get(j.incomingId);
    const b = here.get(j.existingId);
    const diffs = plan.differences.filter((d) => d.incomingId === j.incomingId);
    const on = chosen.has(j.incomingId);
    return (
      <li key={j.incomingId} className={`join-row${on ? ' on' : ''}`}>
        <div className="join-names">
          <span>{onOpenPerson ? <button className="linkish" onClick={() => onOpenPerson(j.existingId)}>{b?.name}</button> : b?.name} <small className="muted">{lifeSpan(b)}</small></span>
          <span className="muted small">in the file: {a?.name} <small>{lifeSpan(a)}</small></span>
        </div>
        <p className="small muted">{j.reasons.join(' · ')}</p>
        {diffs.length > 0 && <p className="small">Different: {diffs.map((d) => `${d.what === 'born' ? 'born' : d.what === 'died' ? 'died' : d.what} ${d.existing} here, ${d.incoming} in the file`).join('; ')}{diffs.some((d) => d.what === 'born' || d.what === 'died') ? ' (a different date is added as a proposal, not an overwrite)' : ''}</p>}
        <div className="row">
          {sure
            ? <label className="small"><input type="checkbox" checked={on} onChange={() => onToggle(j.incomingId)} /> Same person: join</label>
            : <>
                <button className={on ? 'primary' : ''} onClick={() => !on && onToggle(j.incomingId)}>Same person</button>
                <button className={on ? '' : 'primary'} onClick={() => on && onToggle(j.incomingId)}>Keep separate</button>
              </>}
        </div>
      </li>
    );
  };
  return (
    <div className="import-review import-join">
      <section className="import-summary" aria-label="Join onto this tree">
        <p className="small"><b>{fileName}</b></p>
        <p>Some people in this file are already in this tree. Joining them keeps one copy of each, and adds what the file knows about them (parents, partners, children, sources) to the people here.</p>
        {previous && <p className="muted small">You imported this file on {day(previous)}. Joining it again adds only what’s new.</p>}
        <div className="stat-tiles">
          <div><b>{plan.joined.length}</b><small>already here</small></div>
          <div><b>{plan.possible.length}</b><small>might be the same</small></div>
          <div><b>{incoming.length - joining}</b><small>new people</small></div>
        </div>
        <p className="muted small">Nothing is joined or added yet. Living people stay private: anyone either tree says is living stays living.</p>
        <div className="row wrap">
          <button className="primary" onClick={onContinue}>{joining ? `Join ${plural(joining, 'person', 'people')} and continue` : 'Continue'}</button>
          <button onClick={onAllNew}>Add everyone as new</button>
          <button onClick={onCancel}>Cancel</button>
        </div>
      </section>
      {plan.possible.length > 0 && (
        <section>
          <h4>Might be the same person</h4>
          <p className="muted small">These look alike, but not enough to join without asking.</p>
          <ul className="join-list">{plan.possible.map((j) => row(j, false))}</ul>
        </section>
      )}
      {plan.joined.length > 0 && (
        <section>
          <h4>Already in this tree</h4>
          <ul className="join-list">{plan.joined.slice(0, shown).map((j) => row(j, true))}</ul>
          {plan.joined.length > shown && <button onClick={() => setShown((n) => n + 20)}>Show {Math.min(20, plan.joined.length - shown)} more of {plan.joined.length - shown}</button>}
        </section>
      )}
    </div>
  );
}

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
  photo: 'Photos',
};
/** Grouped notices ("12 people with no sources") list many people: too many for badges. */
const isGroup = (q: ReviewIssue) => q.personIds.length > 6;

function actionLabel(q: ReviewIssue, a: IssueAction): string {
  const what = q.message.length > 70 ? `${q.message.slice(0, 70)}…` : q.message;
  switch (a.kind) {
    case 'use': return `Used ${q.options?.[a.option]?.label}: ${what}`;
    case 'people': return `Chose who is in a photo: ${what}`;
    case 'edit': return `Edited a date: ${what}`;
    case 'keep-both': return `Kept both: ${what}`;
    case 'later': return `Left for later: ${what}`;
    default: return `Not a problem: ${what}`;
  }
}

function okLabel(q: ReviewIssue): string {
  if (q.type === 'photo') return 'Skip';
  if (q.type === 'missing' && q.attachmentId) return 'Add it later';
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
  /** A picture to show on a photo card before it's stored (an import being reviewed). */
  preview?: (attachmentId: string) => string | undefined;
}

export function ReviewList({ space, thisYear, importId, personId, onAct, onBulk, onOpenPerson, undo, empty, preview }: ReviewListProps) {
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
  const photoGuesses = filtered.filter((x) => x.type === 'photo' && x.status === 'open' && x.suggested !== undefined);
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
            {onBulk && photoGuesses.length > 1 && (
              <button onClick={() => {
                const t = now();
                const ids = new Set(photoGuesses.map((x) => x.id));
                onBulk(`Accepted ${plural(ids.size, 'photo name match', 'photo name matches')}`, (s) => reviewIssues(s, thisYear).filter((x) => ids.has(x.id)).reduce((acc, x) => applyAction(acc, x, { kind: 'use', option: x.suggested! }, t), s));
              }}>Accept all {photoGuesses.length} name matches</button>
            )}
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
        {filtered.slice(0, shown).map((x) => <IssueCard key={x.id} issue={x} space={space} names={names} self={personId} onAct={onAct} onOpenPerson={onOpenPerson} preview={preview} />)}
      </ul>
      {filtered.length > shown && <button onClick={() => setShown((n) => n + 25)}>Show {Math.min(25, filtered.length - shown)} more of {filtered.length - shown}</button>}
    </section>
  );
}

function IssueCard({ issue: q, space, names, self, onAct, onOpenPerson, preview }: { issue: ReviewIssue; space: PersonalSpace; names: Map<string, string>; self?: string; onAct: ReviewListProps['onAct']; onOpenPerson?: (id: string) => void; preview?: ReviewListProps['preview'] }) {
  const [editing, setEditing] = useState(false);
  const [picking, setPicking] = useState(false);
  const photo = q.attachmentId ? (space.attachments ?? []).find((a) => a.id === q.attachmentId) : undefined;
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
    <li className={`issue ${q.severity}${q.status === 'later' ? ' later' : ''}${photo ? ' with-photo' : ''}`}>
      {photo && !photo.placeholder && <PhotoThumb space={space} attachmentId={photo.id} preview={preview?.(photo.id)} alt={photo.fileName} />}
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
            {q.type === 'photo' ? o.label : <>Use {o.label}</>}{o.refs?.[0] ? <small> {refText(o.refs[0])}</small> : null}
          </button>
        ))}
        {q.type === 'photo' && <button onClick={() => setPicking((v) => !v)}>{opts.length ? 'Someone else / several people' : 'Choose who is in it'}</button>}
        {canEdit && <button onClick={() => setEditing((v) => !v)}>Edit</button>}
        {opts.length > 1 && <button onClick={() => onAct(q, { kind: 'keep-both' })} title="Keep the first date, with the others in a note">Keep both</button>}
        <button onClick={() => onAct(q, { kind: 'not-a-problem' })}>{okLabel(q)}</button>
        {!q.live && q.status !== 'later' && <button onClick={() => onAct(q, { kind: 'later' })}>Later</button>}
      </div>
      {picking && <PeoplePicker space={space} initial={photo?.personIds ?? []} onDone={(ids) => { setPicking(false); if (ids.length) onAct(q, { kind: 'people', personIds: ids }); }} />}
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

/** A photo on an issue card: the picture being imported, or the stored one. */
function PhotoThumb({ space, attachmentId, preview, alt }: { space: PersonalSpace; attachmentId: string; preview?: string; alt: string }) {
  const stored = useFileUrl(preview ? undefined : fileKey(space.id, attachmentId));
  const src = preview ?? stored;
  // A HEIC photo can't be previewed before it's saved in most browsers (it's converted on saving).
  const [broken, setBroken] = useState(false);
  return src && !broken ? <a className="issue-photo" href={src} target="_blank" rel="noopener noreferrer"><img src={src} alt={alt} loading="lazy" onError={() => setBroken(true)} /></a> : <span className="issue-photo none" aria-hidden>🖼</span>;
}

/** Choose one or several people from the whole tree (for "who is in this photo?"). */
function PeoplePicker({ space, initial, onDone }: { space: PersonalSpace; initial: string[]; onDone: (ids: string[]) => void }) {
  const [find, setFind] = useState('');
  const [chosen, setChosen] = useState<string[]>(initial);
  const people = useMemo(() => space.people.filter((p) => !p.archived).sort((a, b) => a.name.localeCompare(b.name)), [space.people]);
  const q = find.trim().toLowerCase();
  const shown = (q ? people.filter((p) => p.name.toLowerCase().includes(q)) : people).slice(0, 40);
  const toggle = (id: string) => setChosen((xs) => (xs.includes(id) ? xs.filter((x) => x !== id) : [...xs, id]));
  return (
    <div className="people-picker">
      <input type="search" autoFocus value={find} onChange={(e) => setFind(e.target.value)} placeholder="Find someone in the tree" aria-label="Find someone in the tree" />
      <ul>
        {shown.map((p) => (
          <li key={p.id}><label className="toggle"><input type="checkbox" checked={chosen.includes(p.id)} onChange={() => toggle(p.id)} /> {p.name}{p.born ? <small> b. {Math.floor(p.born.best)}</small> : null}{p.living ? <small className="living"> · living</small> : null}</label></li>
        ))}
      </ul>
      <div className="row">
        <button className="primary" onClick={() => onDone(chosen)} disabled={!chosen.length}>{chosen.length > 1 ? `These ${chosen.length} people` : 'This person'}</button>
        <button onClick={() => onDone([])}>Cancel</button>
      </div>
    </div>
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
