#!/usr/bin/env node
// Checks that every source link in data/sources/ still opens: a broken link (404, 410, no such
// site) fails; a site that blocks automatic checks (401, 403, 429…), times out or has an expired
// or bad certificate is only a warning, because the page may well be there and a person can
// still open it. Researched sources must exist before they go on the site.
//
//   npm run check:sources                         every source with a url
//   npm run check:sources -- --changed origin/main only sources changed since that commit
//
// Runs on pull requests that touch data/sources/ (.github/workflows/ci.yml).
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIR = path.join(ROOT, 'data/sources');
const i = process.argv.indexOf('--changed');
let files = fs.existsSync(DIR) ? fs.readdirSync(DIR).filter((f) => f.endsWith('.json')).map((f) => path.join('data/sources', f)) : [];
if (i > 0) {
  const changed = execFileSync('git', ['diff', '--name-only', process.argv[i + 1], '--', 'data/sources'], { cwd: ROOT, encoding: 'utf8' }).split('\n').filter((f) => f.endsWith('.json'));
  files = files.filter((f) => changed.includes(f));
}
const inCI = !!process.env.GITHUB_ACTIONS;
const BLOCKED = new Set([401, 403, 405, 406, 418, 429, 451, 503, 999]);
// Network trouble that doesn't show the page is missing: slow sites and certificate problems.
const UNSURE = /^(TimeoutError|AbortError|ETIMEDOUT|ECONNRESET|EAI_AGAIN|UND_ERR_CONNECT_TIMEOUT|UND_ERR_SOCKET|CERT_|UNABLE_TO_VERIFY|DEPTH_ZERO|SELF_SIGNED|ERR_TLS)/;
// Links a person has confirmed by hand when the site won't answer the check (research/link-checks.json).
const HAND = (() => {
  const f = path.join(ROOT, 'research/link-checks.json');
  return fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')).links ?? {} : {};
})();

async function check(url) {
  const opts = { redirect: 'follow', signal: AbortSignal.timeout(25000), headers: { 'User-Agent': 'InfinityTimeline-source-check/1.0 (+https://github.com/OLA-AUS/infinity-timeline)', Accept: 'text/html,application/pdf,*/*' } };
  try {
    let r = await fetch(url, { ...opts, method: 'HEAD' });
    if (r.status === 405 || r.status === 403 || r.status === 400) r = await fetch(url, { ...opts, method: 'GET' });
    return r.status;
  } catch (e) {
    return e.cause?.code ?? e.name ?? 'error';
  }
}

let broken = 0;
let warned = 0;
for (const rel of files) {
  const s = JSON.parse(fs.readFileSync(path.join(ROOT, rel), 'utf8'));
  if (!s.url) continue;
  const status = await check(s.url);
  if (typeof status === 'number' && status < 400) {
    console.log(`✓ ${s.id} (${status})`);
  } else if (HAND[s.url]) {
    warned++;
    const msg = `${s.url} answered ${status}, but was checked by hand: ${HAND[s.url]}`;
    console.log(inCI ? `::warning file=${rel}::${msg}` : `⚠ ${s.id}: ${msg}`);
  } else if ((typeof status === 'number' && BLOCKED.has(status)) || UNSURE.test(String(status))) {
    warned++;
    const msg = typeof status === 'number'
      ? `${s.url} answered ${status}: the site may block automatic checks. Open it by hand to confirm it exists.`
      : `${s.url} couldn't be checked (${status}): the site was slow or its certificate is out of date. Open it by hand to confirm it exists.`;
    console.log(inCI ? `::warning file=${rel}::${msg}` : `⚠ ${s.id}: ${msg}`);
  } else {
    broken++;
    const msg = `${s.url} is broken (${status}). Fix the link, or remove the source and what rests on it.`;
    console.log(inCI ? `::error file=${rel}::${msg}` : `✗ ${s.id}: ${msg}`);
  }
}
console.log(`${files.length} source files checked: ${broken} broken, ${warned} to check by hand.`);
process.exit(broken ? 1 : 0);
