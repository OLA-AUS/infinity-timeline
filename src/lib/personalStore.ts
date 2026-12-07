// Where personal spaces are kept: IndexedDB, inside this browser, on this device only.
//
// One database. The "spaces" store has one record per space (the whole space, history included).
// The "files" store keeps photos and files (with a small thumbnail for photos), keyed by
// "<space id>/<attachment id>", so the space records stay small.
// There is deliberately no network code here or anywhere near it: no sync, no accounts, no
// analytics. If IndexedDB isn't available (some private-browsing modes), spaces live in
// memory for this visit and the app says so — they are never sent anywhere instead.
import type { PersonalSpace } from './personal';

const DB_NAME = 'infinity-timeline-personal';
const DB_VERSION = 2;
const STORE = 'spaces';
const FILES = 'files';

export interface StoredFile {
  key: string; // "<space id>/<attachment id>"
  spaceId: string;
  blob: Blob;
  thumb?: Blob; // for photos: a small JPEG for bubbles and grids
  view?: Blob; // for photos this browser can't show (HEIC): a JPEG copy to view; `blob` stays the original
}

let dbPromise: Promise<IDBDatabase> | null = null;

function openDb(): Promise<IDBDatabase> {
  if (!dbPromise) {
    dbPromise = new Promise((resolve, reject) => {
      if (typeof indexedDB === 'undefined') return reject(new Error('This browser has no IndexedDB.'));
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = () => {
        if (!req.result.objectStoreNames.contains(STORE)) req.result.createObjectStore(STORE, { keyPath: 'id' });
        if (!req.result.objectStoreNames.contains(FILES)) req.result.createObjectStore(FILES, { keyPath: 'key' }).createIndex('spaceId', 'spaceId');
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error ?? new Error('Could not open local storage.'));
      req.onblocked = () => reject(new Error('Local storage is busy in another tab.'));
    });
    dbPromise.catch(() => { dbPromise = null; }); // allow a retry later
  }
  return dbPromise;
}

/** Run one request in a transaction and wait for the transaction to finish. */
async function run<T>(mode: IDBTransactionMode, fn: (store: IDBObjectStore) => IDBRequest<T>, storeName = STORE): Promise<T> {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, mode);
    const req = fn(tx.objectStore(storeName));
    tx.oncomplete = () => resolve(req.result);
    tx.onerror = () => reject(tx.error ?? req.error ?? new Error('Local storage failed.'));
    tx.onabort = () => reject(tx.error ?? new Error('Local storage was interrupted.'));
  });
}

/** Every space on this device, oldest first (so lanes keep their order). */
export async function loadSpaces(): Promise<PersonalSpace[]> {
  const all = await run<PersonalSpace[]>('readonly', (s) => s.getAll() as IDBRequest<PersonalSpace[]>);
  return all.sort((a, b) => a.createdAt.localeCompare(b.createdAt));
}

/** Save (add or replace) one space. */
export async function saveSpace(space: PersonalSpace): Promise<void> {
  await run('readwrite', (s) => s.put(space));
}

/** Wipe one space, and its photos and files, from this device. The caller asks first and offers an export. */
export async function deleteSpace(id: string): Promise<void> {
  await run('readwrite', (s) => s.delete(id));
  for (const key of await run<IDBValidKey[]>('readonly', (s) => s.index('spaceId').getAllKeys(id), FILES)) {
    await run('readwrite', (s) => s.delete(key), FILES);
  }
}

// ---- Photos and files -----------------------------------------------------------------------

export async function putFile(file: StoredFile): Promise<void> {
  await run('readwrite', (s) => s.put(file), FILES);
  for (const fn of storedListeners) fn(file.key);
}

// Pictures already on screen that were waiting for their file (an import adds the photos to the
// tree first and saves the images just after) hear when it arrives.
const storedListeners = new Set<(key: string) => void>();
export function onFileStored(fn: (key: string) => void): () => void {
  storedListeners.add(fn);
  return () => storedListeners.delete(fn);
}

export async function getFile(key: string): Promise<StoredFile | undefined> {
  return run<StoredFile | undefined>('readonly', (s) => s.get(key) as IDBRequest<StoredFile | undefined>, FILES);
}

/**
 * Ask the browser to keep this site's storage even when the device runs low on space (otherwise
 * it may clear it). Phones may say no; the files still save, and an export is the backup.
 */
export async function askToKeepStorage(): Promise<boolean> {
  try {
    return (await navigator.storage?.persist?.()) ?? false;
  } catch {
    return false;
  }
}

/** How much room is used and left, if the browser says. */
export async function storageEstimate(): Promise<{ usage: number; quota: number } | null> {
  try {
    const e = await navigator.storage?.estimate?.();
    return e?.usage !== undefined && e.quota !== undefined ? { usage: e.usage, quota: e.quota } : null;
  } catch {
    return null;
  }
}
