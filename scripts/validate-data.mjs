#!/usr/bin/env node
// Validate every JSON file in data/. Run before opening a pull request:
//
//   npm run validate:data
//
// CI runs this on every pull request. On GitHub, problems show up as red notes
// right on the changed lines of the pull request.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { checkBusiness, checkEntity, checkEvent, checkGroup, checkLandmarks, checkReferences, checkSource, checkTopic } from './lib/validate.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DATA = path.join(ROOT, 'data');
const inCI = !!process.env.GITHUB_ACTIONS;

/** Every .json file under a folder (recursively). */
function walk(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) => {
    const p = path.join(dir, d.name);
    return d.isDirectory() ? walk(p) : d.name.endsWith('.json') ? [p] : [];
  });
}

const KINDS = [
  { kind: 'event', dir: 'events', check: checkEvent },
  { kind: 'entity', dir: 'entities', check: checkEntity },
  { kind: 'source', dir: 'sources', check: checkSource },
  { kind: 'topic', dir: 'topics', check: checkTopic },
  { kind: 'group', dir: 'groups', check: checkGroup },
  // Verified businesses that list themselves — see docs/BUSINESSES.md.
  { kind: 'business', dir: 'businesses', check: checkBusiness },
  // The big all-history import (npm run import:all) lives in data/bulk/ — see docs/IMPORTING.md.
  { kind: 'event', dir: 'bulk/events', check: checkEvent },
  { kind: 'entity', dir: 'bulk/entities', check: checkEntity },
];

const problems = [];
const files = [];
for (const { kind, dir, check } of KINDS) {
  for (const abs of walk(path.join(DATA, dir))) {
    const rel = path.relative(ROOT, abs).split(path.sep).join('/');
    let data;
    try {
      data = JSON.parse(fs.readFileSync(abs, 'utf8'));
    } catch (e) {
      problems.push({ path: rel, message: `not valid JSON: ${e.message}` });
      continue;
    }
    files.push({ path: rel, kind, data });
    for (const message of check(data, path.basename(abs, '.json'))) problems.push({ path: rel, message });
  }
}
problems.push(...checkReferences(files));

// The landmark list (data/landmarks.json): every Q-id must be an event we have.
const LANDMARKS = path.join(DATA, 'landmarks.json');
if (fs.existsSync(LANDMARKS)) {
  const knownQids = new Set(files.filter((f) => f.kind === 'event' && f.data.provenance?.qid).map((f) => f.data.provenance.qid));
  try {
    for (const message of checkLandmarks(JSON.parse(fs.readFileSync(LANDMARKS, 'utf8')), knownQids)) problems.push({ path: 'data/landmarks.json', message });
  } catch (e) {
    problems.push({ path: 'data/landmarks.json', message: `not valid JSON: ${e.message}` });
  }
}

for (const p of problems) {
  if (inCI) console.log(`::error file=${p.path}::${p.message}`);
  console.log(`✗ ${p.path}: ${p.message}`);
}
const counts = ['event', 'entity', 'source', 'topic', 'group', 'business'].map((kind) => `${files.filter((f) => f.kind === kind).length} ${kind === 'business' ? 'businesses' : `${kind}${kind === 'entity' ? ' files' : 's'}`}`).join(', ');
if (problems.length) {
  console.log(`\n${problems.length} problem(s) in data/ (${counts}).`);
  process.exit(1);
}
console.log(`✓ data/ is valid (${counts}).`);
