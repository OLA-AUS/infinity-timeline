// The rules for business listings (data/businesses/), in one place for both the site and the
// scripts: which government registers prove a business exists (with their check digits), which
// review sites count as verified, the limits every business shares, and when paid links are on.
//
// The site imports this file too (src/lib/business.ts), so a number the form accepts is a number
// the validator accepts. Tested in src/lib/business.test.ts.

/**
 * Government registers, by country. `check` tests a number's format and check digit (it can't
 * tell whether the number is really issued: scripts/check-businesses.mjs and the reviewer do that).
 * `lookup` is the public page a reviewer opens to confirm the name and that it's active.
 */
export const REGISTRIES = [
  { country: 'AU', type: 'ABN', label: 'Australian Business Number (ABN)', digits: 11, check: isAbn, lookup: (n) => `https://abr.business.gov.au/ABN/View?abn=${n}` },
  { country: 'AU', type: 'ACN', label: 'Australian Company Number (ACN)', digits: 9, check: isAcn, lookup: (n) => `https://abr.business.gov.au/Search/ResultsActive?SearchText=${n}` },
  { country: 'NZ', type: 'NZBN', label: 'New Zealand Business Number (NZBN)', digits: 13, check: isNzbn, lookup: (n) => `https://www.nzbn.govt.nz/mynzbn/nzbndetails/${n}/` },
  { country: 'GB', type: 'CRN', label: 'Companies House number', digits: 8, check: isUkCompanyNumber, lookup: (n) => `https://find-and-update.company-information.service.gov.uk/company/${n}` },
  { country: 'CA', type: 'BN', label: 'Canada Business Number (BN)', digits: 9, check: isCanadaBn, lookup: () => 'https://beta.canadasbusinessregistries.ca/search' },
  { country: 'US', type: 'EIN', label: 'Employer Identification Number (EIN)', digits: 9, check: isEin, lookup: () => 'https://apps.irs.gov/app/eos/' },
];

/** The countries listed so far. Anywhere else is checked by hand against that country's register. */
export const COUNTRIES = [
  { code: 'AU', name: 'Australia' },
  { code: 'NZ', name: 'New Zealand' },
  { code: 'GB', name: 'United Kingdom' },
  { code: 'CA', name: 'Canada' },
  { code: 'US', name: 'United States' },
];

/** Spaces and dashes out: "51 824 753 556" → "51824753556". Letters are upper-cased. */
export const cleanNumber = (n) => String(n ?? '').replace(/[\s-]/g, '').toUpperCase();

/** ABN: 11 digits; take 1 from the first, weight them 10,1,3,5,…,19; the total divides by 89. */
export function isAbn(n) {
  const s = cleanNumber(n);
  if (!/^\d{11}$/.test(s)) return false;
  const w = [10, 1, 3, 5, 7, 9, 11, 13, 15, 17, 19];
  const d = s.split('').map(Number);
  d[0] -= 1;
  return d.reduce((t, x, i) => t + x * w[i], 0) % 89 === 0;
}

/** ACN: 9 digits; the first 8 weighted 8…1; the last is (10 − total mod 10) mod 10. */
export function isAcn(n) {
  const s = cleanNumber(n);
  if (!/^\d{9}$/.test(s)) return false;
  const d = s.split('').map(Number);
  const total = d.slice(0, 8).reduce((t, x, i) => t + x * (8 - i), 0);
  return (10 - (total % 10)) % 10 === d[8];
}

/** NZBN: a 13-digit GS1 number starting 94, with the usual GS1 check digit. */
export function isNzbn(n) {
  const s = cleanNumber(n);
  if (!/^94\d{11}$/.test(s)) return false;
  const d = s.split('').map(Number);
  const total = d.slice(0, 12).reduce((t, x, i) => t + x * (i % 2 ? 3 : 1), 0);
  return (10 - (total % 10)) % 10 === d[12];
}

/** Companies House: 8 digits, or 2 letters (SC, NI, OC…) and 6 digits. No check digit. */
export function isUkCompanyNumber(n) {
  return /^(\d{8}|[A-Z]{2}\d{6})$/.test(cleanNumber(n));
}

/** Canada BN: 9 digits passing the Luhn check. */
export function isCanadaBn(n) {
  const s = cleanNumber(n);
  if (!/^\d{9}$/.test(s)) return false;
  const total = s.split('').map(Number).reduce((t, x, i) => {
    if (i % 2 === 0) return t + x;
    const y = x * 2;
    return t + (y > 9 ? y - 9 : y);
  }, 0);
  return total % 10 === 0;
}

/** US EIN: 9 digits (written 12-3456789). No check digit; the first two can't be 00. */
export function isEin(n) {
  const s = cleanNumber(n);
  return /^\d{9}$/.test(s) && !s.startsWith('00');
}

/** The register for a country and type, if it's one we know. */
export const registryFor = (country, type) => REGISTRIES.find((r) => r.country === country && r.type === type);

/**
 * Review sites whose links count as verified reviews. Only links to these go in a business's
 * Reviews bubble, so a business can't point "reviews" at its own testimonials page.
 */
export const REVIEW_SITES = [
  { name: 'Google reviews', hosts: ['google.com', 'google.com.au', 'g.page', 'maps.app.goo.gl', 'goo.gl'] },
  { name: 'Trustpilot', hosts: ['trustpilot.com'] },
  { name: 'ProductReview.com.au', hosts: ['productreview.com.au'] },
  { name: 'Yelp', hosts: ['yelp.com', 'yelp.com.au', 'yelp.co.uk', 'yelp.ca'] },
  { name: 'Tripadvisor', hosts: ['tripadvisor.com', 'tripadvisor.com.au', 'tripadvisor.co.uk', 'tripadvisor.ca', 'tripadvisor.co.nz'] },
  { name: 'Feefo', hosts: ['feefo.com'] },
  { name: 'Reviews.io', hosts: ['reviews.io'] },
  { name: 'Better Business Bureau', hosts: ['bbb.org'] },
];

/** Which review site a link is on (null if it isn't one we count). Subdomains count: au.trustpilot.com. */
export function reviewSite(url) {
  let host;
  try {
    const u = new URL(url);
    if (u.protocol !== 'https:') return null;
    host = u.hostname.toLowerCase().replace(/^www\./, '');
  } catch {
    return null;
  }
  const site = REVIEW_SITES.find((s) => s.hosts.some((h) => host === h || host.endsWith(`.${h}`)));
  if (!site) return null;
  // On Google, only Maps and business-profile links are reviews (not search results or Docs).
  if (site.name === 'Google reviews' && /^google\.com/.test(host) && !/^\/maps/.test(new URL(url).pathname) && !host.startsWith('maps.') && !host.startsWith('business.')) return null;
  return site.name;
}

/** The same limits for every business, paid or not. */
export const LIMITS = {
  events: 30, // events in its own river
  ideas: 5, // bubbles on an event's mind map
  credentials: 10,
  reviews: 10,
  story: 800, // characters
  what: 800,
  summary: 500,
};

/** "2027-12-05" → whether that date is today or later. */
const notBefore = (until, today) => typeof until === 'string' && until >= today;

/**
 * Whether a business's links show: charities and not-for-profits always (free), anyone else
 * while their yearly subscription runs. `today` is "YYYY-MM-DD".
 */
export function linksActive(b, today) {
  if (b.plan?.free && (b.kind === 'charity' || b.kind === 'not_for_profit')) return true;
  return notBefore(b.plan?.linksUntil, today);
}

/** Where a business puts its proof that it controls its website. */
export const proofFileUrl = (domain) => `https://${domain}/.well-known/everriver.txt`;
export const proofDnsName = (domain) => domain;
export const proofDnsValue = (code) => `everriver-verify=${code}`;

/** "https://www.acme.com.au/about" or "acme.com.au" → "acme.com.au". */
export function domainOf(text) {
  const t = String(text ?? '').trim().toLowerCase();
  if (!t) return '';
  try {
    return new URL(/^[a-z]+:\/\//.test(t) ? t : `https://${t}`).hostname.replace(/^www\./, '');
  } catch {
    return '';
  }
}
