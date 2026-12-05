// Keeps this device's choice of world lines (src/lib/riverLines.ts) in localStorage, plus the
// lines shown "for now" after opening a search result on a hidden line (not saved: they go
// when the page is reloaded, or when the person hides them again).
//
// localStorage holds only which lines are showing and their order: no personal data.
import { useCallback, useEffect, useState } from 'react';
import type { Field } from '../types';
import { defaultLinesFor, moveLine, normaliseLines, toggleLine, type LinePrefs } from './riverLines';

const KEY = 'infinity-timeline.lines.v1';

function load(max: number): LinePrefs {
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? normaliseLines(JSON.parse(raw)) : defaultLinesFor(max);
  } catch {
    return defaultLinesFor(max); // private browsing, storage blocked or a bad value: the standard lines
  }
}

export function useRiverLines(max = Infinity) {
  const [prefs, setPrefs] = useState<LinePrefs>(() => load(max));
  const [peek, setPeek] = useState<Field[]>([]);
  useEffect(() => {
    try { window.localStorage.setItem(KEY, JSON.stringify(prefs)); } catch { /* not saved: still works this visit */ }
  }, [prefs]);
  return {
    prefs,
    peek,
    toggle: useCallback((f: Field) => { setPrefs((p) => toggleLine(p, f, max)); setPeek((k) => k.filter((x) => x !== f)); }, [max]),
    move: useCallback((f: Field, by: -1 | 1) => setPrefs((p) => moveLine(p, f, by)), []),
    reset: useCallback(() => { setPrefs(defaultLinesFor(max)); setPeek([]); }, [max]),
    /** Show a hidden line until it's kept or hidden again. */
    showForNow: useCallback((f: Field) => setPeek((k) => (k.includes(f) ? k : [...k, f])), []),
    /** Keep a line that was shown for now. False if the limit is reached (it stays shown for now). */
    keep: useCallback((f: Field) => {
      if (!prefs.hidden.includes(f)) { setPeek((k) => k.filter((x) => x !== f)); return true; }
      const next = toggleLine(prefs, f, max);
      if (next === prefs) return false;
      setPrefs(next);
      setPeek((k) => k.filter((x) => x !== f));
      return true;
    }, [prefs, max]),
    /** Stop showing a line that was shown for now. */
    unpeek: useCallback((f: Field) => setPeek((k) => k.filter((x) => x !== f)), []),
  };
}
