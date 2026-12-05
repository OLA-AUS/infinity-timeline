// Business rivers: verified businesses, charities and not-for-profits that list themselves
// (data/businesses/<id>.json). See docs/BUSINESSES.md.
//
//   • On the main river a business is only its founding date, on the business line.
//   • Its founding mind map has five bubbles: founding story, what it does, reviews (links to
//     verified review sites only, free for everyone), still operating?, and credentials.
//   • Tapping through opens its own river: the events the business itself chose to add. That
//     river is run by the business: its own story, not the sourced public record. Fines, court
//     cases and scandals stay on the main river, where the business can't hide them.
//   • Links on its founding event and events, and its events' mind maps, show while its yearly
//     subscription runs. Charities and not-for-profits get them free. Everyone shares the same
//     limits: paying never makes a business bigger or higher on the river.
//
// Until there's a backend, a listing is a GitHub issue a maintainer checks (registry number,
// proof the business controls its website) before adding the file by pull request, like
// "Suggest a world event". Pure, tested in business.test.ts. The shared rules (registers, check
// digits, review sites, limits) are in scripts/lib/businessRules.mjs so the validator uses them too.
import type { Business, BusinessKind, BusinessLink, FuzzyDate, TimelineEvent } from '../types';
import { REPO, idFrom } from './suggest';
import { parseDateText } from './dateInput';
import { riverResults, type ResultsRiver } from './resultsRiver';
import {
  cleanNumber,
  COUNTRIES,
  domainOf,
  LIMITS,
  linksActive,
  proofDnsName,
  proofDnsValue,
  proofFileUrl,
  registryFor,
  REGISTRIES,
  reviewSite,
  REVIEW_SITES,
} from '../../scripts/lib/businessRules.mjs';

export { COUNTRIES, domainOf, LIMITS, linksActive, proofDnsName, proofDnsValue, proofFileUrl, registryFor, REGISTRIES, reviewSite, REVIEW_SITES };

/** What the yearly subscription costs, and where to pay once a payment link is set up. */
export const SUB_PRICE = 'A$10 a year';
/** A Stripe (or similar) payment link. Empty until one is set up: the site then says payments open soon. */
export const SUB_URL = '';

/** Said wherever a business's own river or map is shown, so nobody mistakes it for the public record. */
export const SELF_TOLD =
  'This river is run by the business itself: its own story, told by its owners or staff. It is not the sourced public record. Fines, court cases and other public events about it stay on the main river.';

/** Today as "YYYY-MM-DD" (the form subscriptions and checks are dated in). */
export const todayIso = (d = new Date()) => d.toISOString().slice(0, 10);

export const KIND_LABEL: Record<BusinessKind, string> = { business: 'Business', not_for_profit: 'Not-for-profit', charity: 'Charity' };

/** "51824753556" → "51 824 753 556" (ABN), "000000019" → "000 000 019" (ACN); others as given. */
export function formatRegistryNumber(type: string, n: string): string {
  const s = cleanNumber(n);
  if (type === 'ABN' && s.length === 11) return `${s.slice(0, 2)} ${s.slice(2, 5)} ${s.slice(5, 8)} ${s.slice(8)}`;
  if ((type === 'ACN' || type === 'BN') && s.length === 9) return `${s.slice(0, 3)} ${s.slice(3, 6)} ${s.slice(6)}`;
  if (type === 'EIN' && s.length === 9) return `${s.slice(0, 2)}-${s.slice(2)}`;
  return s;
}

/** "ABN 51 824 753 556 · owns acme.com.au · checked 5 Dec 2026" — what the ✓ Verified badge stands for. */
export function verifiedLine(b: Business): string {
  if (b.demo) return 'Demo listing: a made-up business with a placeholder registry number, to show how this works.';
  return `${b.registry.type} ${formatRegistryNumber(b.registry.type, b.registry.number)} (${b.registry.name}) · controls ${b.domain} · checked ${b.verification.checkedAt}`;
}

/** The founding event on the main river's business line. */
export function foundingEvent(b: Business): TimelineEvent {
  return {
    id: `biz_${b.id}`,
    title: `${b.name} founded`,
    summary: b.map.what,
    field: 'business',
    date: b.founded,
    topicIds: [],
    ...(b.place ? { place: b.place } : {}),
    provenance: { importedFrom: 'business' },
    business: { id: b.id, founding: true },
  };
}

/** An event from a business's own listing, as a river event (only ever shown on its own river). */
export function ownEvent(b: Business, e: Business['events'][number]): TimelineEvent {
  return {
    id: `biz_${e.id}`,
    title: e.title,
    summary: e.summary,
    field: 'business',
    date: e.date,
    topicIds: [],
    provenance: { importedFrom: 'business' },
    business: { id: b.id, founding: false },
  };
}

/** What the main river shows of every business: its founding date and nothing else. */
export const mainRiverEvents = (businesses: Business[]) => businesses.map(foundingEvent);

/** A business's own river: its founding and the events it chose to add, oldest first. */
export function ownRiver(b: Business): ResultsRiver {
  const events = [foundingEvent(b), ...b.events.slice(0, LIMITS.events).map((e) => ownEvent(b, e))];
  const results = events.map((e) => ({ kind: 'event' as const, id: e.id, title: e.title, detail: '', field: e.field, date: e.date, score: 1 }));
  return { ...riverResults(results, ''), label: `${b.name} · run by the business`, events, business: b.id };
}

/** One bubble on a business's founding mind map. */
export interface FoundingBubble {
  key: 'story' | 'what' | 'reviews' | 'status' | 'credentials';
  title: string;
  text: string;
  links: BusinessLink[];
}

/** The five bubbles off a business's founding mind map, in order round the map. */
export function foundingBubbles(b: Business): FoundingBubble[] {
  const status =
    b.status.state === 'operating'
      ? `Still operating (checked ${b.status.checkedAt}).`
      : b.status.state === 'closed'
        ? `No longer operating${b.status.closed ? ` (closed ${Math.floor(b.status.closed.best)})` : ''}.`
        : `Not known whether it's still operating (last checked ${b.status.checkedAt}).`;
  const reviews = b.map.reviews.filter((r) => reviewSite(r.url)).slice(0, LIMITS.reviews);
  return [
    { key: 'story', title: 'Founding story', text: b.map.story, links: [] },
    { key: 'what', title: 'What they do', text: b.map.what, links: [] },
    {
      key: 'reviews',
      title: 'Reviews',
      text: reviews.length ? 'Links to verified review sites only. The business can choose which sites, not what the reviews say.' : 'No review sites linked yet.',
      links: reviews.map((r) => ({ label: r.label || reviewSite(r.url)!, url: r.url })),
    },
    { key: 'status', title: b.status.state === 'closed' ? 'Closed' : 'Still operating?', text: status, links: [] },
    {
      key: 'credentials',
      title: 'Credentials',
      text: 'Its government registration, plus any licences, memberships or awards it lists, each linked to the official register.',
      links: [
        ...(b.demo ? [] : [{ label: `${b.registry.type} ${formatRegistryNumber(b.registry.type, b.registry.number)}`, url: registryFor(b.country, b.registry.type)?.lookup(cleanNumber(b.registry.number)) ?? '' }]),
        ...(b.charityRegister ? [{ label: 'Charity register', url: b.charityRegister }] : []),
        ...b.map.credentials.slice(0, LIMITS.credentials),
      ].filter((l) => l.url),
    },
  ];
}

/** A random proof code for the business to put on its website or in its DNS. */
export function newVerificationCode(rand: (n: number) => Uint8Array = (n) => crypto.getRandomValues(new Uint8Array(n))): string {
  return Array.from(rand(8), (x) => x.toString(16).padStart(2, '0')).join('');
}

export interface ListingInput {
  name: string;
  kind: BusinessKind;
  country: string;
  registryType: string;
  registryNumber: string;
  registryName: string; // the name the register shows
  website: string;
  founded: string; // typed date
  place: string;
  story: string;
  what: string;
  credentials: BusinessLink[];
  reviews: string[];
  charityRegister?: string;
  proofMethod: 'file' | 'dns';
  code: string;
  notes?: string;
}

export interface Listing {
  errors: string[];
  business: Omit<Business, 'events'> & { $schema: string; events: [] };
  file: string;
  issueUrl: string;
}

const isHttps = (u: string) => /^https:\/\/\S+$/i.test(u.trim());

/**
 * "List your business": the listing file and a link that opens a GitHub issue with it filled in.
 * Nothing personal goes in it (the issue is public): the business proves it's real with its
 * registry number and a code on its own website, not with anyone's name or email.
 */
export function buildListing(input: ListingInput, today = todayIso()): Listing {
  const errors: string[] = [];
  const name = input.name.trim();
  const reg = registryFor(input.country, input.registryType);
  const number = cleanNumber(input.registryNumber);
  const domain = domainOf(input.website);
  if (!name) errors.push('Give the business its name.');
  if (!COUNTRIES.some((c) => c.code === input.country)) errors.push('Choose the country it is registered in.');
  if (!reg) errors.push('Choose the register it is on.');
  else if (!reg.check(number)) errors.push(`That isn't a valid ${reg.label}. Check the digits.`);
  if (!input.registryName.trim()) errors.push('Give the name exactly as the register shows it.');
  if (!domain) errors.push('Give the business website (the code goes there to prove it is yours).');
  const date = parseDateText(input.founded, 'community', []);
  if (!input.founded.trim()) errors.push('Say when it was founded.');
  else if (!date) errors.push(`Couldn't read the date “${input.founded.trim()}”. Try “March 2009” or “2009”.`);
  if (!input.story.trim()) errors.push('Tell its founding story in a few sentences.');
  if (!input.what.trim()) errors.push('Say what it is and does.');
  if (input.story.length > LIMITS.story) errors.push(`Keep the founding story under ${LIMITS.story} characters.`);
  if (input.what.length > LIMITS.what) errors.push(`Keep "what it does" under ${LIMITS.what} characters.`);
  const reviews = input.reviews.map((r) => r.trim()).filter(Boolean);
  for (const r of reviews) if (!reviewSite(r)) errors.push(`${r} isn't on a verified review site (${REVIEW_SITES.map((s) => s.name).join(', ')}).`);
  if (reviews.length > LIMITS.reviews) errors.push(`At most ${LIMITS.reviews} review links.`);
  const credentials = input.credentials.filter((c) => c.label.trim() || c.url.trim());
  for (const c of credentials) if (!c.label.trim() || !isHttps(c.url)) errors.push(`Each credential needs a name and an https:// link to the register or awarding body (${c.label || c.url}).`);
  if (credentials.length > LIMITS.credentials) errors.push(`At most ${LIMITS.credentials} credentials.`);
  if (input.kind === 'charity' && input.charityRegister && !isHttps(input.charityRegister)) errors.push('The charity register link should start with https://.');

  const id = idFrom(name);
  const business = {
    $schema: '../schema/business.schema.json',
    id,
    name,
    kind: input.kind,
    country: input.country,
    registry: { type: input.registryType, number, name: input.registryName.trim(), checkedAt: '' },
    ...(input.kind === 'charity' && input.charityRegister?.trim() ? { charityRegister: input.charityRegister.trim() } : {}),
    domain,
    verification: { method: input.proofMethod, code: input.code, checkedAt: '' },
    founded: (date ?? { earliest: 0, latest: 0, best: 0, precision: 'year', method: 'community', sources: [] }) as FuzzyDate,
    ...(input.place.trim() ? { place: input.place.trim() } : {}),
    status: { state: 'operating' as const, checkedAt: today },
    map: {
      story: input.story.trim(),
      what: input.what.trim(),
      credentials: credentials.map((c) => ({ label: c.label.trim(), url: c.url.trim() })),
      reviews: reviews.map((url) => ({ label: reviewSite(url) ?? 'Reviews', url })),
    },
    ...(input.kind !== 'business' ? { plan: { free: true } } : {}),
    website: domain ? `https://${domain}` : '',
    events: [] as [],
    submittedAt: today,
  };
  const file = `data/businesses/${id}.json`;
  const proof =
    input.proofMethod === 'file'
      ? `A file at ${proofFileUrl(domain)} containing \`${input.code}\``
      : `A DNS TXT record on \`${proofDnsName(domain)}\` with the value \`${proofDnsValue(input.code)}\``;
  const body = [
    `**Business listing:** ${name} (${KIND_LABEL[input.kind]}, ${input.country})`,
    '',
    `**Register:** ${reg?.label ?? input.registryType} ${number} — “${input.registryName.trim()}”${reg ? `\nCheck: ${reg.lookup(number)}` : ''}`,
    `**Proof of website:** ${proof}`,
    ...(input.notes?.trim() ? ['', `**Notes for the reviewer:** ${input.notes.trim()}`] : []),
    '',
    'Reviewer: confirm the register shows this name as active, the proof code is live on the domain, and the review links are on verified review sites (`npm run check:businesses`). Then add the file by pull request with `registry.checkedAt` and `verification.checkedAt` filled in.',
    '',
    `\`${file}\``,
    '```json',
    JSON.stringify(business, null, 2),
    '```',
    '',
    '_Made with “List your business” on the site. Please don’t add personal phone numbers or emails here: this issue is public._',
  ].join('\n');
  const q = new URLSearchParams({ title: `Business listing: ${name || '(unnamed)'}`, body, labels: 'business-listing' });
  return { errors, business, file, issueUrl: `https://github.com/${REPO}/issues/new?${q.toString()}` };
}

export interface ClaimReportInput {
  businessId: string;
  businessName: string;
  role: string; // "owner", "director", "staff"…
  what: string; // what's wrong with the current listing
  code: string; // a new proof code: whoever can put it on the business's website wins
}

/**
 * "This business is mine": someone else has listed (or is holding) a business. The real business
 * proves itself the same way, with a new code on its own website, so no personal details are
 * needed; the listing is frozen while a maintainer checks.
 */
export function buildClaimReport(input: ClaimReportInput, domain: string): { errors: string[]; issueUrl: string } {
  const errors: string[] = [];
  if (!input.role.trim()) errors.push('Say how you are connected to the business (owner, director, staff…).');
  if (!input.what.trim()) errors.push('Say what is wrong with the current listing.');
  const body = [
    `**Ownership report:** \`${input.businessId}\` (${input.businessName})`,
    '',
    `**Reporter's role:** ${input.role.trim()}`,
    '',
    input.what.trim(),
    '',
    `**Proof:** the reporter will put \`${input.code}\` at ${domain ? proofFileUrl(domain) : 'the business’s real website'} (or as a DNS TXT record \`${proofDnsValue(input.code)}\`). If the listing’s domain isn’t theirs, they give the real one in a comment.`,
    '',
    'Reviewer: freeze the listing (no edits merged) until this is settled. Whoever proves control of the business’s registered website and matches the register keeps it.',
    '',
    '_Made with “This business is mine” on the site. Please don’t add personal phone numbers or emails here: this issue is public._',
  ].join('\n');
  const q = new URLSearchParams({ title: `Ownership report: ${input.businessName}`, body, labels: 'business-dispute' });
  return { errors, issueUrl: `https://github.com/${REPO}/issues/new?${q.toString()}` };
}
