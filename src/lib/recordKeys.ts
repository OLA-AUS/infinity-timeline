// The user's own archive keys for "Look up records here" (recordLookup.ts): kept in this browser
// only (localStorage), sent only to the archive each one belongs to, never to us and never in a
// backup or export. When the backend exists, the app's own keys move there (spec Phase 2) and
// these become optional.
import type { LookupKeys } from './recordLookup';

const KEY = 'everriver.recordKeys';

export function loadKeys(): LookupKeys {
  try {
    const raw = localStorage.getItem(KEY);
    const v = raw ? (JSON.parse(raw) as LookupKeys) : {};
    return { ...(typeof v.trove === 'string' ? { trove: v.trove } : {}), ...(typeof v.digitalnz === 'string' ? { digitalnz: v.digitalnz } : {}) };
  } catch {
    return {};
  }
}

export function saveKeys(keys: LookupKeys): boolean {
  try {
    const clean: LookupKeys = {};
    if (keys.trove?.trim()) clean.trove = keys.trove.trim();
    if (keys.digitalnz?.trim()) clean.digitalnz = keys.digitalnz.trim();
    if (Object.keys(clean).length) localStorage.setItem(KEY, JSON.stringify(clean));
    else localStorage.removeItem(KEY);
    return true;
  } catch {
    return false; // storage blocked (private browsing): the key works for this visit only
  }
}
