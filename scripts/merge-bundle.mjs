#!/usr/bin/env node
// Merge a revised research bundle with the earlier version, so nothing checked before is lost
// (see mergeBundleVersions in scripts/lib/research.mjs). Repairs either file if it isn't clean
// JSON. Then import the merged file with npm run import:research.
//
//   npm run merge:bundle -- research/bundles/old.json research/bundles/new.json research/bundles/out.json
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { mergeBundleVersions, repairBundleText } from './lib/research.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const [olderFile, newerFile, outFile] = process.argv.slice(2);
if (!outFile) {
  console.error('Give the earlier bundle, the revised bundle and where to write the merge.');
  process.exit(1);
}
const read = (f) => {
  const text = fs.readFileSync(path.resolve(ROOT, f), 'utf8');
  try {
    return JSON.parse(text);
  } catch {
    return JSON.parse(repairBundleText(text).bundles[0]);
  }
};
const { bundle, notes } = mergeBundleVersions(read(olderFile), read(newerFile));
fs.writeFileSync(path.resolve(ROOT, outFile), `${JSON.stringify(bundle, null, 1)}\n`);
for (const n of notes) console.log(`• ${n}`);
console.log(`Wrote ${outFile}: ${bundle.events.length} events, ${bundle.sources.length} sources, ${(bundle.claims ?? []).length} claims.`);
