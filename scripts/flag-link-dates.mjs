#!/usr/bin/env node
// Marks "caused" / "led to" links whose dates run backwards with a "review" note, across every
// event file in data/ (and clears notes that no longer apply). The same check the importer runs
// on new imports (scripts/lib/linkCheck.mjs). It only annotates: links are never dropped or
// flipped, and provenance.manualEdits isn't set, because this is what the importer would write.
// Files a person has edited (manualEdits: true) are left alone.
//
//   npm run flag:links            write the notes
//   npm run flag:links -- --list  just list the links, change nothing
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { flagLinkDates } from './lib/linkCheck.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const LIST = process.argv.includes('--list');

const files = [];
const walk = (d) => {
  for (const f of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, f.name);
    if (f.isDirectory()) walk(p);
    else if (f.name.endsWith('.json')) files.push(p);
  }
};
for (const dir of ['data/events', 'data/bulk/events']) if (fs.existsSync(path.join(ROOT, dir))) walk(path.join(ROOT, dir));

const byId = new Map();
const fileOf = new Map();
const before = new Map();
for (const f of files) {
  const text = fs.readFileSync(f, 'utf8');
  const ev = JSON.parse(text);
  if (!ev.id || !ev.date) continue;
  byId.set(ev.id, ev);
  fileOf.set(ev.id, f);
  before.set(ev.id, text);
}
// Hand-edited files: checked (as link targets) but never rewritten.
const handEdited = new Set([...byId.values()].filter((ev) => ev.provenance?.manualEdits).map((ev) => ev.id));
const snapshot = new Map([...handEdited].map((id) => [id, JSON.stringify(byId.get(id).links ?? [])]));
const { flagged } = flagLinkDates(byId);

let written = 0;
for (const [id, ev] of byId) {
  for (const l of ev.links ?? []) if (l.review && LIST) console.log(`${path.relative(ROOT, fileOf.get(id))}\n  → ${l.type} ${l.to} · source ${(l.sources ?? []).join(', ') || 'none'}\n  ${l.review}\n`);
  if (LIST || handEdited.has(id)) continue;
  const text = `${JSON.stringify(ev, null, 2)}\n`;
  if (text !== before.get(id)) {
    fs.writeFileSync(fileOf.get(id), text);
    written++;
  }
}
for (const id of handEdited) if (JSON.stringify(byId.get(id).links ?? []) !== snapshot.get(id)) console.log(`⚠ ${path.relative(ROOT, fileOf.get(id))} is hand-edited (manualEdits) and has a link to review: left for a person.`);
console.log(`${flagged} links need review${LIST ? '' : ` · ${written} files updated`}.`);
