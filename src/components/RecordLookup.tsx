// "Look up records here" on a person's Find tab (spec docs/specs/family-research-helpers.md,
// Phase 1). Searches Trove, Papers Past and WikiTree from this browser for someone who has died,
// shows what comes back, and keeps what the user picks as a source or a river event.
//
// The only network code in personal spaces, and only on a tap: a search sends the person's name
// to the archive tapped (recordLookup.ts says exactly what), nothing to us. Keys are the user's
// own, entered here with buttons to the page where each archive gives them out, and stay on this
// device (recordKeys.ts). If the browser can't reach an archive, the same search opens on its site.
import { useState } from 'react';
import type { FuzzyDate } from '../types';
import { newId, type PersonalSpace } from '../lib/personal';
import { formatDate } from '../lib/dates';
import { archivesFor, hitDate, keepHit, lookupQuery, lookupRequest, readHits, siteSearchUrl, type Archive, type ArchiveInfo, type LookupKeys, type RecordHit } from '../lib/recordLookup';
import { loadKeys, saveKeys } from '../lib/recordKeys';

type Update = (fn: (s: PersonalSpace) => PersonalSpace) => void;
type State = { status: 'idle' } | { status: 'busy' } | { status: 'done'; hits: RecordHit[] } | { status: 'error'; message: string };

const now = () => new Date().toISOString();
const open = (url: string) => window.open(url, '_blank', 'noopener');

export function RecordLookup({ space, personId, born, died, places, onUpdate }: { space: PersonalSpace; personId: string; born?: FuzzyDate; died?: FuzzyDate; places: string[]; onUpdate: Update }) {
  const p = space.people.find((x) => x.id === personId)!;
  const q = lookupQuery(p, born, died, places);
  const [keys, setKeys] = useState<LookupKeys>(() => loadKeys());
  const [state, setState] = useState<Partial<Record<Archive, State>>>({});
  const [keysOpen, setKeysOpen] = useState(false);
  const [kept, setKept] = useState<Record<string, string>>({});

  if (!q) {
    return (
      <section className="lookup">
        <h4>Look up records here</h4>
        <p className="muted small">{p.living ? 'They’re living, so the app never searches archives for them.' : 'Add their full name (first name and surname) to search archives from here.'}</p>
      </section>
    );
  }

  const search = async (a: ArchiveInfo) => {
    const req = lookupRequest(a.id, q, keys);
    if ('needsKey' in req) {
      setKeysOpen(true);
      return;
    }
    setState((s) => ({ ...s, [a.id]: { status: 'busy' } }));
    try {
      const res = await fetch(req.url, { headers: req.headers });
      if (res.status === 401 || res.status === 403) throw new Error(`${a.name} didn’t accept the key. Check it under Your keys, or get a new one.`);
      if (res.status === 429) throw new Error(`${a.name} says too many searches for now. Try again in a minute.`);
      if (!res.ok) throw new Error(`${a.name} answered with an error (${res.status}).`);
      const hits = readHits(a.id, await res.json());
      setState((s) => ({ ...s, [a.id]: { status: 'done', hits } }));
    } catch (e) {
      // A TypeError here is the browser refusing the cross-site request (or no connection).
      const message = e instanceof TypeError ? `This browser couldn’t reach ${a.name} directly.` : (e as Error).message;
      setState((s) => ({ ...s, [a.id]: { status: 'error', message } }));
    }
  };

  const keep = (hit: RecordHit, as: 'source' | 'event') => {
    const t = now();
    let message = '';
    onUpdate((s) => {
      const r = keepHit(s, personId, hit, as, { now: t, newId });
      message = r.message;
      return r.ok ? r.space : s;
    });
    setKept((k) => ({ ...k, [`${hit.archive}:${hit.id}`]: message || (as === 'event' ? 'Added to their river.' : 'Kept as a source.') }));
  };

  const setKey = (which: keyof LookupKeys, v: string) => {
    const next = { ...keys, [which]: v };
    setKeys(next);
    saveKeys(next);
  };

  return (
    <section className="lookup">
      <h4>Look up records here</h4>
      <p className="muted small">
        Searches for “{q.name}” and shows what comes back. Only their name goes to the archive you tap, from this device; nothing goes to us. Nothing is added until you keep it.
      </p>
      <ul className="lookup-list">
        {archivesFor(places).map((a) => {
          const st = state[a.id] ?? { status: 'idle' };
          const missing = a.key === 'required' && !keys[a.id === 'trove' ? 'trove' : 'digitalnz']?.trim();
          return (
            <li key={a.id} className="lookup-archive">
              <div className="row wrap">
                <button className={missing ? '' : 'primary'} onClick={() => void search(a)} disabled={st.status === 'busy'}>
                  {st.status === 'busy' ? `Searching ${a.name}…` : missing ? `${a.name}: add your free key` : `Search ${a.name}`}
                </button>
                <button className="linkish" onClick={() => open(siteSearchUrl(a.id, q))}>Open on the site ↗</button>
              </div>
              <small className="muted">{a.what}{a.key === 'required' ? ' · needs your own free key' : a.key === 'optional' ? ' · works without a key' : ' · no key needed'}</small>
              {st.status === 'error' && (
                <p className="small lookup-error">
                  {st.message}{' '}
                  <button className="linkish" onClick={() => open(siteSearchUrl(a.id, q))}>Open the same search on {a.name} ↗</button>
                </p>
              )}
              {st.status === 'done' && (
                st.hits.length === 0
                  ? <p className="small muted">Nothing found for “{q.name}”. Try the site itself, where you can change the spelling or the years.</p>
                  : (
                    <ul className="hit-list">
                      {st.hits.map((h) => {
                        const done = kept[`${h.archive}:${h.id}`];
                        return (
                          <li key={h.id} className="hit">
                            <b>{h.title}</b>
                            <small>{[h.where, hitDate(h) ? formatDate(hitDate(h)!) : h.date].filter(Boolean).join(' · ')}</small>
                            {h.snippet && <small className="muted">{h.snippet.slice(0, 220)}{h.snippet.length > 220 ? '…' : ''}</small>}
                            <div className="row wrap">
                              <button className="linkish" onClick={() => open(h.url)}>Read it ↗</button>
                              {done
                                ? <span className="form-note">{done}</span>
                                : (
                                  <>
                                    <button onClick={() => keep(h, 'source')}>{h.archive === 'wikitree' ? 'Keep as a lead' : 'Keep as a source'}</button>
                                    {h.archive !== 'wikitree' && h.date && <button onClick={() => keep(h, 'event')}>Add to their river</button>}
                                  </>
                                )}
                            </div>
                          </li>
                        );
                      })}
                    </ul>
                  )
              )}
            </li>
          );
        })}
      </ul>
      <details className="lookup-keys" open={keysOpen} onToggle={(e) => setKeysOpen((e.target as HTMLDetailsElement).open)}>
        <summary className="small">Your keys {keys.trove ? '· Trove ✓' : ''}{keys.digitalnz ? ' · DigitalNZ ✓' : ''}</summary>
        <p className="muted small">Archives give out free keys for personal research. Yours stay on this device and are sent only to that archive.</p>
        {archivesFor(places).filter((a) => a.key !== 'none').map((a) => {
          const which: keyof LookupKeys = a.id === 'trove' ? 'trove' : 'digitalnz';
          return (
            <div key={a.id} className="lookup-key">
              <label className="small">
                <b>{a.id === 'trove' ? 'Trove key' : 'DigitalNZ key (Papers Past)'}</b>{a.key === 'optional' ? ' (optional)' : ''}
                <input type="password" autoComplete="off" spellCheck={false} value={keys[which] ?? ''} placeholder="Paste your key" onChange={(e) => setKey(which, e.target.value)} />
              </label>
              <ol className="small muted">{a.keyHelp.map((h, i) => <li key={i}>{h}</li>)}</ol>
              <div className="row wrap">
                <button onClick={() => open(a.keyUrl)}>Get a free {a.id === 'trove' ? 'Trove' : 'DigitalNZ'} key ↗</button>
                <button className="linkish" onClick={() => open(a.terms)}>Terms of use ↗</button>
                {keys[which] && <button className="linkish" onClick={() => setKey(which, '')}>Remove key</button>}
              </div>
            </div>
          );
        })}
        <p className="muted small">WikiTree needs no key. <button className="linkish" onClick={() => open('https://www.wikitree.com/wiki/Help:App_Policies')}>Its rules ↗</button></p>
      </details>
    </section>
  );
}
