#!/usr/bin/env node
// Check business listings against the outside world (docs/BUSINESSES.md):
//
//   npm run check:businesses                  every listing
//   npm run check:businesses -- --changed origin/main   only listings changed since a branch
//
// For each listing:
//   • its proof code is live: in https://<domain>/.well-known/everriver.txt, or a DNS TXT record
//     "everriver-verify=<code>" on the domain
//   • Australian ABNs and ACNs: the Australian Business Register says it's active and gives a
//     matching name. This needs a free ABR web-services GUID in ABR_GUID
//     (https://abr.business.gov.au/Tools/WebServices); without one it says to check by hand.
//   • other countries: prints the register page for the reviewer to open
//
// CI runs it on changed listings. Anything it can't reach is a warning to check by hand, not a
// failure; a code that's missing or a register that says "cancelled" fails.
import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { resolveTxt } from 'node:dns/promises';
import { fileURLToPath } from 'node:url';
import { cleanNumber, proofDnsValue, proofFileUrl, registryFor } from './lib/businessRules.mjs';
import { nameMatches, parseAbrJson } from './lib/businessCheck.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIR = path.join(ROOT, 'data', 'businesses');
const inCI = !!process.env.GITHUB_ACTIONS;
const GUID = process.env.ABR_GUID;

const arg = process.argv.indexOf('--changed');
let files = fs.existsSync(DIR) ? fs.readdirSync(DIR).filter((f) => f.endsWith('.json')).map((f) => path.join('data/businesses', f)) : [];
if (arg > -1) {
  const base = process.argv[arg + 1] || 'origin/main';
  const changed = execSync(`git diff --name-only --diff-filter=AM ${base}...HEAD -- data/businesses`, { cwd: ROOT, encoding: 'utf8' }).split('\n').filter(Boolean);
  files = files.filter((f) => changed.includes(f));
}

let failed = 0;
const fail = (file, msg) => { failed++; console.log(inCI ? `::error file=${file}::${msg}` : `✗ ${file}: ${msg}`); };
const warn = (file, msg) => console.log(inCI ? `::warning file=${file}::${msg}` : `⚠ ${file}: ${msg}`);
const ok = (file, msg) => console.log(`✓ ${file}: ${msg}`);

async function fetchText(url) {
  const r = await fetch(url, { redirect: 'follow', signal: AbortSignal.timeout(15000), headers: { 'user-agent': 'EverRiver business check (+https://github.com/OLA-AUS/infinity-timeline)' } });
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  return r.text();
}

for (const file of files) {
  const b = JSON.parse(fs.readFileSync(path.join(ROOT, file), 'utf8'));
  // 1. Proof of the website.
  try {
    if (b.verification.method === 'file') {
      const text = await fetchText(proofFileUrl(b.domain));
      if (text.includes(b.verification.code)) ok(file, `proof code found at ${proofFileUrl(b.domain)}`);
      else fail(file, `${proofFileUrl(b.domain)} doesn't contain the code ${b.verification.code}`);
    } else {
      const records = (await resolveTxt(b.domain)).map((r) => r.join(''));
      if (records.includes(proofDnsValue(b.verification.code))) ok(file, `DNS TXT record found on ${b.domain}`);
      else fail(file, `no DNS TXT record "${proofDnsValue(b.verification.code)}" on ${b.domain}`);
    }
  } catch (e) {
    warn(file, `couldn't check the proof code on ${b.domain} (${e.message}): check it by hand`);
  }
  // 2. The register.
  const reg = registryFor(b.country, b.registry.type);
  const number = cleanNumber(b.registry.number);
  if (b.country === 'AU' && (b.registry.type === 'ABN' || b.registry.type === 'ACN')) {
    if (!GUID) {
      warn(file, `no ABR_GUID set: open ${reg.lookup(number)} and confirm "${b.registry.name}" is active`);
      continue;
    }
    try {
      const kind = b.registry.type === 'ABN' ? 'AbnDetails' : 'AcnDetails';
      const param = b.registry.type === 'ABN' ? 'abn' : 'acn';
      const res = parseAbrJson(await fetchText(`https://abr.business.gov.au/json/${kind}.aspx?${param}=${number}&guid=${GUID}`));
      if (res.message) fail(file, `the register says: ${res.message}`);
      else if (res.status !== 'Active') fail(file, `the register shows this ${b.registry.type} as "${res.status}", not active`);
      else if (!nameMatches(b.registry.name, res.names)) fail(file, `the register's names (${res.names.join('; ')}) don't match "${b.registry.name}"`);
      else ok(file, `${b.registry.type} ${number} is active as ${res.names[0]}`);
    } catch (e) {
      warn(file, `couldn't reach the Australian Business Register (${e.message}): open ${reg.lookup(number)} by hand`);
    }
  } else if (reg) {
    warn(file, `open ${reg.lookup(number)} and confirm "${b.registry.name}" is registered and active`);
  }
}
console.log(files.length ? `${files.length} listing${files.length === 1 ? '' : 's'} checked${failed ? `, ${failed} problem${failed === 1 ? '' : 's'}` : ''}.` : 'No business listings to check.');
process.exit(failed ? 1 : 0);
