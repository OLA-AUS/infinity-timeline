#!/usr/bin/env node
// Turn checked research bundles (research/bundles/*.json, made with docs/research-prompt.md)
// into data files: sources, events, topics with their claims and evidence, and groups. See
// scripts/lib/research.mjs for what goes where.
//
//   npm run import:research -- research/bundles/a.json research/bundles/b.json
//   npm run import:research -- --dry-run …   (report only; write nothing)
//
// Run it on every bundle that belongs together in one go (links and groups can span bundles).
// Then run npm run flag:links and npm run validate:data, and open a pull request. Every source
// link is checked by the "Check source links" workflow on the pull request.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { convertBundles, repairBundleText } from './lib/research.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const dry = args.includes('--dry-run');
const inputs = args.filter((a) => !a.startsWith('--'));
if (!inputs.length) {
  console.error('Give one or more bundle files, e.g. npm run import:research -- research/bundles/bundle-1.json');
  process.exit(1);
}
// A bundle that isn't clean JSON (citation links pasted in, look-alike characters, a .md file with
// ```json blocks) is repaired and the repairs are listed. Save the repaired copy in research/bundles/.
const bundles = inputs.flatMap((f) => {
  const text = fs.readFileSync(path.resolve(ROOT, f), 'utf8');
  try {
    return [JSON.parse(text)];
  } catch {
    const { bundles: parts, fixes } = repairBundleText(text);
    console.log(`⚠ ${f} wasn't clean JSON; repaired: ${fixes.join(', ') || 'nothing to fix'}.`);
    return parts.map((p) => JSON.parse(p));
  }
});
// The same event recorded twice (e.g. a researched entry and a dataset row): see research/same-events.json.
const sameFile = path.join(ROOT, 'research/same-events.json');
const sameEvents = fs.existsSync(sameFile) ? JSON.parse(fs.readFileSync(sameFile, 'utf8')).pairs ?? [] : [];
const { files, problems } = convertBundles(bundles, { sameEvents });
const counts = {};
let written = 0;
for (const [rel, obj] of files) {
  const kind = rel.split('/')[1];
  counts[kind] = (counts[kind] ?? 0) + 1;
  if (dry) continue;
  const abs = path.join(ROOT, rel);
  fs.mkdirSync(path.dirname(abs), { recursive: true });
  const text = `${JSON.stringify(obj, null, 2)}\n`;
  if (!fs.existsSync(abs) || fs.readFileSync(abs, 'utf8') !== text) {
    fs.writeFileSync(abs, text);
    written++;
  }
}
for (const p of problems) console.log(`⚠ ${p}`);
console.log(`${dry ? 'Would write' : `Wrote ${written} of`} ${files.size} files: ${Object.entries(counts).map(([k, n]) => `${n} ${k}`).join(', ')}.`);
