// 🔎 Find missing births and deaths: a family tool for the whole tree at once.
//
// Lists everyone who has died but has no birth or death date, splits them into parts of
// MISSING_BATCH people, and gives one prompt per part to copy into an AI chat that can search the
// web. Its reply is pasted back and read per person; each finding is accepted or skipped, with
// "Accept all high-confidence" for the ones that name a source. Accepting goes through
// applyFinding, so nothing is overwritten: an empty date is filled (replacing the river's
// estimate), an agreeing record becomes a source, a different date becomes a proposal.
// Living people are never in the prompt; the ones with no birth date are listed for the family to
// fill in themselves. Pure logic: missingDates / missingDatesPrompt / parseMissingReply in
// src/lib/familyResearch.ts.
import { useMemo, useState } from 'react';
import { AI_CHAT_URL } from '../lib/bookPrompt';
import { applyFinding, MISSING_BATCH, missingDates, missingDatesPrompt, parseMissingReply, type ReviewItem } from '../lib/familyResearch';
import { newId, type PersonalSpace } from '../lib/personal';

const now = () => new Date().toISOString();
const noWorld = () => null;

interface Props {
  space: PersonalSpace;
  onUpdate: (fn: (s: PersonalSpace) => PersonalSpace) => void;
  onOpenPerson: (personId: string) => void;
}

type Done = Record<string, { msg: string; ok: boolean }>;

/** How many people the tool would research, for the card's note. */
export function missingCount(space: PersonalSpace, thisYear: number): number {
  return missingDates(space, thisYear).research.length;
}

export function MissingDates({ space, onUpdate, onOpenPerson }: Props) {
  const thisYear = new Date().getFullYear();
  const { research, living } = useMemo(() => missingDates(space, thisYear), [space, thisYear]);
  const parts = useMemo(() => {
    const out: (typeof research)[] = [];
    for (let i = 0; i < research.length; i += MISSING_BATCH) out.push(research.slice(i, i + MISSING_BATCH));
    return out;
  }, [research]);
  const [part, setPart] = useState(0);
  const at = Math.min(part, Math.max(0, parts.length - 1));
  const prompt = useMemo(() => (parts.length ? missingDatesPrompt(space, parts[at], { index: at + 1, total: parts.length }, thisYear) : ''), [space, parts, at, thisYear]);
  const [copied, setCopied] = useState<number | null>(null);
  const [reply, setReply] = useState('');
  const [groups, setGroups] = useState<ReturnType<typeof parseMissingReply> | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState<Done>({});

  const births = research.filter((m) => m.needs.includes('birth')).length;
  const deaths = research.filter((m) => m.needs.includes('death')).length;

  const accept = (personId: string, item: ReviewItem) => {
    // Worked out on the space as shown, for the message; applied to the latest copy.
    const r = applyFinding(space, personId, item, { now: now(), newId, resolveWorld: noWorld });
    if (r.ok) onUpdate((s) => applyFinding(s, personId, item, { now: now(), newId, resolveWorld: noWorld }).space);
    setDone((d) => ({ ...d, [item.id]: { msg: r.message, ok: r.ok } }));
  };
  const sure = (groups ?? []).flatMap((g) => g.items.filter((it) => !it.problem && !done[it.id] && 'confidence' in it.finding && /^high$/i.test(it.finding.confidence ?? '')).map((it) => ({ personId: g.personId, it })));
  const acceptSure = () => {
    const msgs: Done = {};
    let next = space;
    for (const { personId, it } of sure) {
      const r = applyFinding(next, personId, it, { now: now(), newId, resolveWorld: noWorld });
      msgs[it.id] = { msg: r.message, ok: r.ok };
      if (r.ok) next = r.space;
    }
    onUpdate((s) => sure.reduce((acc, { personId, it }) => applyFinding(acc, personId, it, { now: now(), newId, resolveWorld: noWorld }).space, s));
    setDone((d) => ({ ...d, ...msgs }));
  };

  return (
    <>
      {!research.length ? (
        <p className="muted small">Everyone in the tree who has died has a birth and a death date.</p>
      ) : (
        <>
          <p className="small">
            {research.length} {research.length === 1 ? 'person has' : 'people have'} a missing date: {births} without a birth, {deaths} without a death. Until one is found, the river shows an estimate from their family.
          </p>
          <ol className="steps">
            <li>
              <b>Copy the research instructions{parts.length > 1 ? `, one part at a time` : ''}.</b> They list each person with what the tree knows about them, so the right records are found, and ask for a source for every date.
              {parts.length > 1 && (
                <div className="row" role="group" aria-label="Parts">
                  {parts.map((p, i) => (
                    <button key={i} className={i === at ? 'primary' : ''} onClick={() => setPart(i)} aria-pressed={i === at}>
                      Part {i + 1} <small>({p.length})</small>{copied === i ? ' ✓' : ''}
                    </button>
                  ))}
                </div>
              )}
              <div className="row"><button className="primary" onClick={() => { void navigator.clipboard.writeText(prompt).then(() => setCopied(at)); }}>{copied === at ? '✓ Copied' : parts.length > 1 ? `Copy part ${at + 1}` : 'Copy instructions'}</button></div>
              <details><summary className="small">See them</summary><pre className="prompt-preview">{prompt}</pre></details>
            </li>
            <li>
              <b>Paste them into an AI chat that can search the web</b>, such as Claude. Only what’s in the instructions is shared: no notes, and nothing about living relatives except that they exist.
              <div className="row"><a className="btn" href={AI_CHAT_URL} target="_blank" rel="noopener noreferrer">Open Claude ↗</a></div>
            </li>
            <li>
              <b>Paste its whole reply here</b> and check each finding. Nothing is added until you accept it, and a date that differs from one you have is added beside it as a proposal, never over it.
              <textarea rows={5} value={reply} onChange={(e) => setReply(e.target.value)} placeholder="Paste the reply, including the ```json part" aria-label="AI reply" />
              <div className="row"><button className="primary" disabled={!reply.trim()} onClick={() => { try { setGroups(parseMissingReply(reply, space)); setError(null); setDone({}); } catch (e) { setError((e as Error).message); setGroups(null); } }}>Read the findings</button></div>
              {error && <p className="form-error">{error}</p>}
            </li>
          </ol>
        </>
      )}

      {groups && (
        <section>
          <h4>Findings for {groups.length} {groups.length === 1 ? 'person' : 'people'}</h4>
          {!groups.length && <p className="muted small">No findings in that reply for anyone in the tree.</p>}
          {sure.length > 0 && <div className="row"><button onClick={acceptSure}>Accept all {sure.length} high-confidence</button></div>}
          {groups.map((g) => (
            <div key={g.personId} className="finding-group">
              <button className="linkish" onClick={() => onOpenPerson(g.personId)}><b>{g.name}</b></button>
              <ul className="review-list">
                {g.items.map((it) => (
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
                        <button className="primary" disabled={!!it.problem} onClick={() => accept(g.personId, it)}>Accept</button>
                        <button onClick={() => setDone((d) => ({ ...d, [it.id]: { msg: 'Skipped.', ok: true } }))}>Skip</button>
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <p className="muted small">Open each source before accepting: AI can mix up people with the same name, so check the parents, spouse or place match.</p>
        </section>
      )}

      {living.length > 0 && (
        <section>
          <h4>Living, with no birth date ({living.length})</h4>
          <p className="muted small">These stay private and are never put in the instructions. Add their birth date on their page; until then the river shows an estimate.</p>
          <ul className="plain-list">
            {living.map((m) => <li key={m.id}><button className="linkish" onClick={() => onOpenPerson(m.id)}>{m.name}</button></li>)}
          </ul>
        </section>
      )}
    </>
  );
}
