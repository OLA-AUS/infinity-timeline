// Keeps this device's choice of world lines (src/lib/riverLines.ts) in localStorage, plus the
// lines shown "for now" after opening a search result on a hidden line (not saved: they go
// when the page is reloaded, or when the person hides them again).
//
// localStorage holds only which lines are showing and their order: no personal data.
import { useCallback, useEffect, useState } from 'react';
import type { Field } from '../types';
import { DEFAULT_LINES, moveLine, normaliseLines, toggleLine, type LinePrefs } from './riverLines';

const KEY = 'infinity-timeline.lines.v1';

function load(): LinePrefs {
  try {
    const raw = window.localStorage.getItem(KEY);
    return normaliseLines(raw ? JSON.parse(raw) : undefined);
  } catch {
    return DEFAULT_LINES; // private browsing, storage blocked or a bad value: every line shows
  }
}

export function useRiverLines() {
  const [prefs, setPrefs] = useState<LinePrefs>(load);
  const [peek, setPeek] = useState<Field[]>([]);
  useEffect(() => {
    try { window.localStorage.setItem(KEY, JSON.stringify(prefs)); } catch { /* not saved: still works this visit */ }
  }, [prefs]);
  return {
    prefs,
    peek,
    toggle: useCallback((f: Field) => { setPrefs((p) => toggleLine(p, f)); setPeek((k) => k.filter((x) => x !== f)); }, []),
    move: useCallback((f: Field, by: -1 | 1) => setPrefs((p) => moveLine(p, f, by)), []),
    reset: useCallback(() => { setPrefs(DEFAULT_LINES); setPeek([]); }, []),
    /** Show a hidden line until it's kept or hidden again. */
    showForNow: useCallback((f: Field) => setPeek((k) => (k.includes(f) ? k : [...k, f])), []),
    /** Keep a line that was shown for now. */
    keep: useCallback((f: Field) => { setPrefs((p) => (p.hidden.includes(f) ? toggleLine(p, f) : p)); setPeek((k) => k.filter((x) => x !== f)); }, []),
    /** Stop showing a line that was shown for now. */
    unpeek: useCallback((f: Field) => setPeek((k) => k.filter((x) => x !== f)), []),
  };
}
