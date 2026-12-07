// Score a family document import against an answer key (spec Phase 0).
//   npm run score:family -- <answer-key.ged> <import.json | import.ged> [--missing]
// The import can be a bundle (JSON, or a pasted AI reply with ```json blocks) or a GEDCOM file.
// Prints shares of people, links and dated events found, and the number of made-up people.
// Answer keys hold real families: keep them out of the repo (*.ged is git-ignored).
import { readFileSync } from 'node:fs';
import { bundleToItems, readBundleText } from '../src/lib/importBundle';
import { gedcomItems } from '../src/lib/importStage';
import { scoreImport } from '../src/lib/importScore';

const [keyPath, importPath, ...flags] = process.argv.slice(2).filter((a) => a !== '--');
if (!keyPath || !importPath) {
  console.error('Usage: npm run score:family -- <answer-key.ged> <import.json|import.ged> [--missing]');
  process.exit(1);
}
const now = new Date().toISOString();
const text = readFileSync(importPath, 'utf8');
const items = /^\s*0\s+HEAD/m.test(text) ? gedcomItems(text, new Date().getFullYear(), now) : bundleToItems(readBundleText(text), now);
const s = scoreImport(readFileSync(keyPath, 'utf8'), items);
console.log(`People: ${s.found.people}/${s.key.people} (${s.share.people}%)`);
console.log(`Links:  ${s.found.links}/${s.key.links} (${s.share.links}%)`);
console.log(`Events: ${s.found.events}/${s.key.events} (${s.share.events}%)`);
console.log(`People in the import who aren't in the key: ${s.falsePeople}`);
if (flags.includes('--missing') && s.missing.length) console.log(`Not found: ${s.missing.join(', ')}`);
