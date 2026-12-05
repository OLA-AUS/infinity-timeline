// The search bar at the top of the screen, under the scale bar.
//
// Closed, it's a single bordered bar ("Search events, people, claims…") so the river gets
// as much room as possible. Tapping it opens a panel downwards, sized to the room left above
// a phone's keyboard (so nothing hides behind it) and scrolled to the top:
//   • before you type — "what's hot": the busiest debates, contested claims and disputed
//     dates (src/lib/trending.ts), plus a one-line reminder of how to get around
//   • once you type   — results as you type (src/lib/search.ts), with field filters. Results on
//     a line the person has hidden (src/lib/riverLines.ts) are still listed, tagged as such;
//     opening one shows its line for now (App.tsx).
//   • "River lines": a button that opens the sheet for choosing lines (LinesSheet.tsx)
// Picking anything flies the river there (App.tsx does the flying) and closes the panel.
// Keyboard: "/" opens it, ↑/↓ move through results, Enter picks the one you moved to, Esc closes.
// Enter (or the keyboard's Search key, or the 🔍) without moving through the list just puts the
// keyboard away and keeps every result in view, so a phone shows the whole list.
import { useEffect, useMemo, useRef, useState } from 'react';
import type { Dataset, Field } from '../types';
import { FIELDS } from '../types';
import { FIELD_COLOR, fieldLabel } from '../lib/time';
import { search, type SearchResult } from '../lib/search';
import { trending } from '../lib/trending';
import { formatYear } from '../lib/dates';
import { mergeResults, searchBulk, type SearchRow } from '../lib/bulk';
import { PERSONAL_PREFIX } from '../lib/personal';
import { groupRiver, matchingGroups, MAX_ON_RIVER, MIN_FOR_RIVER, riverResults, type ResultsRiver } from '../lib/resultsRiver';

interface Props {
  data: Dataset;
  mobile: boolean;
  onPick: (r: SearchResult) => void;
  /** Open an event's claim map (used by the "what's hot" lists). */
  onOpenEvent: (eventId: string) => void;
  /** Open a claim inside its event's map. */
  onOpenClaim: (claimId: string, eventId: string) => void;
  /** A short "how to get around" line, shown in the panel instead of taking space on the river. */
  help: string;
  /** Called the first time the panel opens (e.g. to fetch the full search list). */
  onOpenPanel?: () => void;
  /** Every item of the bulk import (loaded or not), searched after the loaded data. */
  bulkRows?: SearchRow[] | null;
  /** "Contribute" buttons before you type: suggest a world event, add to your own rivers, or list a business. */
  onContribute?: (what: 'world' | 'mine' | 'business') => void;
  /** "Show all N on their own river": every result, oldest first (src/lib/resultsRiver.ts). */
  onShowRiver?: (river: ResultsRiver) => void;
  /** World lines hidden from the river (their results are still listed, tagged). */
  offRiver?: Set<Field>;
  /** Open the River lines sheet, with a note such as "5 of 6 lines showing". */
  onOpenLines?: () => void;
  linesNote?: string;
}

const KIND_ICON: Record<SearchResult['kind'], string> = { event: '●', entity: '◆', claim: '❝' };

export function SearchBar({ data, mobile, onPick, onOpenEvent, onOpenClaim, help, onOpenPanel, bulkRows, onContribute, onShowRiver, offRiver, onOpenLines, linesNote }: Props) {
  const [query, setQuery] = useState('');
  const [fields, setFields] = useState<Field[]>([]); // empty = all fields
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const dock = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  // Fit the panel between the search bar and the bottom of what's visible: with a phone's
  // keyboard up, that's the top of the keyboard (the visual viewport), not the bottom of the page.
  const [panelBox, setPanelBox] = useState<{ top: number; max: number } | null>(null);
  useEffect(() => {
    if (!open) return;
    const fit = () => {
      const top = dock.current?.getBoundingClientRect().bottom ?? 0;
      const vv = window.visualViewport;
      const bottom = vv ? vv.offsetTop + vv.height : window.innerHeight;
      setPanelBox({ top: Math.round(top + 8), max: Math.max(160, Math.floor(bottom - top - 16)) });
    };
    fit();
    window.visualViewport?.addEventListener('resize', fit);
    window.visualViewport?.addEventListener('scroll', fit);
    window.addEventListener('resize', fit);
    return () => {
      window.visualViewport?.removeEventListener('resize', fit);
      window.visualViewport?.removeEventListener('scroll', fit);
      window.removeEventListener('resize', fit);
    };
  }, [open]);
  // Every match (up to MAX_ON_RIVER), so they can all go on a river of their own; the list shows the top 20.
  const loadedResults = useMemo(() => search(data, query, { fields, limit: MAX_ON_RIVER }), [data, query, fields]);
  // Only re-searched when you type or change filters, not when the river moves.
  const bulkResults = useMemo(() => (bulkRows && query.trim() ? searchBulk(bulkRows, query, { fields, limit: MAX_ON_RIVER }) : []), [bulkRows, query, fields]);
  const results = useMemo(() => mergeResults(loadedResults, bulkResults), [loadedResults, bulkResults]);
  // Curated sets (data/groups/) whose title matches: offered first, each as its own river.
  // Biggest first; only the top few unless asked, so the ordinary results stay in view.
  const groups = useMemo(() => (query.trim() ? matchingGroups(data.groups, query).sort((a, b) => b.eventIds.length - a.eventIds.length) : []), [data.groups, query]);
  const [allGroups, setAllGroups] = useState(false);
  useEffect(() => setAllGroups(false), [query]);
  const asRiver = useMemo(
    () => (query.trim() ? riverResults(mergeResults(loadedResults, bulkResults, MAX_ON_RIVER), query.trim(), fields.length ? fields : undefined) : null),
    [loadedResults, bulkResults, query, fields],
  );
  useEffect(() => { if (open) onOpenPanel?.(); }, [open, onOpenPanel]);
  // Only worked out while the panel is open, so it costs nothing the rest of the time.
  const hot = useMemo(() => (open ? trending(data) : null), [open, data]);
  useEffect(() => {
    setActive(0);
    panel.current?.scrollTo({ top: 0 }); // new results start from the top, "Show all on their own river" first
  }, [query, fields]);

  const close = () => {
    setOpen(false);
    input.current?.blur();
  };

  // "/" opens search from anywhere (unless you're already typing); a tap outside closes it.
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      const typing = t && (t.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(t.tagName));
      if (e.key === '/' && !typing) {
        e.preventDefault();
        setOpen(true);
        input.current?.focus();
      }
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, []);
  useEffect(() => {
    if (!open) return;
    const outside = (e: PointerEvent) => {
      if (dock.current && e.target instanceof Node && !dock.current.contains(e.target)) setOpen(false);
    };
    window.addEventListener('pointerdown', outside, true);
    return () => window.removeEventListener('pointerdown', outside, true);
  }, [open]);

  const toggleField = (f: Field) => setFields((fs) => (fs.includes(f) ? fs.filter((x) => x !== f) : [...fs, f]));
  const pick = (r: SearchResult) => {
    onPick(r);
    close();
  };
  // Set once ↑/↓ moves through the results: only then does Enter pick one.
  const moved = useRef(false);
  useEffect(() => { moved.current = false; }, [query, fields]);
  /** Put the keyboard away and show every result (top of the list first). */
  const showAll = () => {
    setOpen(true);
    input.current?.blur();
    panel.current?.scrollTo({ top: 0 });
  };
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); moved.current = true; setActive((a) => Math.min(a + 1, results.length - 1)); }
    if (e.key === 'ArrowUp') { e.preventDefault(); moved.current = true; setActive((a) => Math.max(a - 1, 0)); }
    if (e.key === 'Enter') {
      e.preventDefault();
      if (moved.current && results[active]) pick(results[active]);
      else showAll();
    }
    if (e.key === 'Escape') close();
  };

  const typing = query.trim().length > 0;

  return (
    <div ref={dock} className={`search-dock ${open ? 'open' : ''} ${mobile ? 'mobile' : ''}`} role="search">
      {open && (
        <div className="search-panel" ref={panel} style={panelBox ? { maxHeight: panelBox.max, ...(mobile ? { top: panelBox.top } : {}) } : undefined}>
          {/* Field filters apply to typed searches. */}
          {typing && (
            <div className="search-fields" role="group" aria-label="Only show these fields">
              {FIELDS.map((f) => (
                <button
                  key={f}
                  className={fields.includes(f) ? 'on' : ''}
                  aria-pressed={fields.includes(f)}
                  onMouseDown={(e) => e.preventDefault() /* keep focus in the box */}
                  onClick={() => toggleField(f)}
                >
                  <i style={{ background: FIELD_COLOR[f] }} />{fieldLabel(f)}
                </button>
              ))}
            </div>
          )}

          {typing ? (
            <ul className="search-results" id="search-results" role="listbox">
              {onShowRiver && (allGroups ? groups : groups.slice(0, 3)).map((g) => (
                <li key={g.id} className="as-river-row" role="presentation"><button className="as-river group" onClick={() => { onShowRiver(groupRiver(data, g)); close(); }}>
                  🌊 {g.title} <small>{g.eventIds.length.toLocaleString()} event{g.eventIds.length === 1 ? '' : 's'} · a researched set, oldest first</small>
                </button></li>
              ))}
              {onShowRiver && !allGroups && groups.length > 3 && (
                <li className="as-river-row" role="presentation"><button className="linkish more-sets" onClick={() => setAllGroups(true)}>Show {groups.length - 3} more sets ({groups.slice(3, 6).map((g) => g.title.replace(/^City expulsions in present-day /, '')).join(', ')}{groups.length > 6 ? '…' : ''})</button></li>
              )}
              {onShowRiver && asRiver && asRiver.results.length >= MIN_FOR_RIVER && (
                <li className="as-river-row" role="presentation"><button className="as-river" onClick={() => { onShowRiver(asRiver); close(); }}>
                🌊 Show all {asRiver.results.length.toLocaleString()} on their own river <small>oldest first · {formatYear(asRiver.results[0].date.best)} → {formatYear(asRiver.results[asRiver.results.length - 1].date.best)}</small>
                </button></li>
              )}
              {results.length === 0 && <li className="none">No matches{fields.length ? ' in these fields' : ''}.</li>}
              {results.map((r, i) => (
                <li key={`${r.kind}-${r.id}`} id={`sr-${i}`} role="option" aria-selected={i === active}>
                  <button className={i === active ? 'active' : ''} onMouseDown={(e) => e.preventDefault()} onClick={() => pick(r)} onMouseEnter={() => setActive(i)}>
                    <span className="kind" style={{ color: FIELD_COLOR[r.field] }} aria-hidden>{KIND_ICON[r.kind]}</span>
                    <span className="text">
                      <b>{r.title}</b>
                      <small>{r.detail}</small>
                      {offRiver?.has(r.field) && !r.id.startsWith(PERSONAL_PREFIX) && <small className="hidden-line">On the hidden {fieldLabel(r.field)} line · opening it shows the line for now</small>}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            hot && (
              <div className="hot">
                {onContribute && (
                  <div className="contribute">
                    <button onClick={() => { setOpen(false); onContribute('mine'); }}>＋ Add to my rivers <small>family, friends, work · private</small></button>
                    <button onClick={() => { setOpen(false); onContribute('world'); }}>＋ Suggest a world event <small>needs a source · reviewed</small></button>
                    <button onClick={() => { setOpen(false); onContribute('business'); }}>＋ List your business <small>verified · your own river</small></button>
                  </div>
                )}
                {onOpenLines && (
                  <button className="lines-btn" onClick={() => { setOpen(false); onOpenLines(); }}>☰ River lines <small>{linesNote ?? 'choose lines and their order'}</small></button>
                )}
                {/* Labelled by what it really is: busiest by votes, not "trending this week". */}
                <HotList title="Hot debates" note="most votes" items={hot.hotDebates.map((d) => ({
                  key: d.eventId,
                  text: d.title,
                  detail: `${d.debates} debate${d.debates === 1 ? '' : 's'} · ${d.votes.toLocaleString()} votes`,
                  onClick: () => { onOpenEvent(d.eventId); close(); },
                }))} />
                <HotList title="Contested claims" note="evidence is split" items={hot.contested.map((c) => ({
                  key: c.claimId,
                  text: c.text,
                  detail: `${c.votes.toLocaleString()} votes`,
                  onClick: () => { onOpenClaim(c.claimId, c.eventId); close(); },
                }))} />
                <HotList title="Disputed dates" items={hot.disputedDates.map((d) => ({
                  key: d.eventId,
                  text: d.title,
                  detail: 'date disputed',
                  onClick: () => { onOpenEvent(d.eventId); close(); },
                }))} />
                <p className="help">{help}</p>
              </div>
            )
          )}
        </div>
      )}

      <div className="search-row">
        <button
          className="search-icon"
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => (query.trim() ? showAll() : (setOpen(true), input.current?.focus()))}
          aria-label={query.trim() ? 'Show all results' : 'Search'}
        >🔍</button>
        <input
          ref={input}
          type="search"
          enterKeyHint="search"
          value={query}
          placeholder="Search events, people, claims…"
          aria-label="Search events, people and claims"
          aria-expanded={open}
          aria-controls="search-results"
          aria-activedescendant={open && typing && results[active] ? `sr-${active}` : undefined}
          role="combobox"
          onChange={(e) => { setQuery(e.target.value); setOpen(true); }}
          onFocus={() => setOpen(true)}
          onKeyDown={onKey}
        />
        {open && <button className="search-close" onClick={close} aria-label="Close search">✕</button>}
      </div>
    </div>
  );
}

function HotList({ title, note, items }: { title: string; note?: string; items: { key: string; text: string; detail: string; onClick: () => void }[] }) {
  if (!items.length) return null;
  return (
    <section>
      <h4>{title}{note && <small> · {note}</small>}</h4>
      <ul className="hot-list">
        {items.map((it) => (
          <li key={it.key}>
            <button onMouseDown={(e) => e.preventDefault()} onClick={it.onClick}>
              <b>{it.text}</b>
              <small>{it.detail}</small>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
