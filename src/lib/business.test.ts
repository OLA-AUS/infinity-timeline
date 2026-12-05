import { describe, expect, it } from 'vitest';
import type { Business } from '../types';
import { DEMO_BUSINESS } from '../data/seed';
import {
  buildClaimReport,
  buildListing,
  domainOf,
  foundingBubbles,
  foundingEvent,
  formatRegistryNumber,
  linksActive,
  mainRiverEvents,
  newVerificationCode,
  ownRiver,
  reviewSite,
  type ListingInput,
} from './business';
import { isAbn, isAcn, isCanadaBn, isEin, isNzbn, isUkCompanyNumber } from '../../scripts/lib/businessRules.mjs';
import { nameMatches, parseAbrJson } from '../../scripts/lib/businessCheck.mjs';
import { checkBusiness } from '../../scripts/lib/validate.mjs';
import { resultsDataset } from './resultsRiver';
import { seed } from '../data/seed';

describe('registry numbers', () => {
  it('checks ABN and ACN check digits', () => {
    expect(isAbn('51 824 753 556')).toBe(true); // the ATO's published example
    expect(isAbn('51 824 753 557')).toBe(false);
    expect(isAbn('5182475355')).toBe(false);
    expect(isAcn('000 000 019')).toBe(true); // ASIC's published examples
    expect(isAcn('010 499 966')).toBe(true);
    expect(isAcn('010 499 967')).toBe(false);
  });
  it('checks other countries', () => {
    expect(isNzbn('9429041535660')).toBe(true); // GS1 check digit worked by hand: 120 → 0
    expect(isNzbn('9429041535669')).toBe(false);
    expect(isUkCompanyNumber('SC123456')).toBe(true);
    expect(isUkCompanyNumber('1234567')).toBe(false);
    expect(isCanadaBn('046454286')).toBe(true);
    expect(isCanadaBn('046454287')).toBe(false);
    expect(isEin('12-3456789')).toBe(true);
    expect(isEin('00-3456789')).toBe(false);
  });
  it('formats numbers the way registers show them', () => {
    expect(formatRegistryNumber('ABN', '51824753556')).toBe('51 824 753 556');
    expect(formatRegistryNumber('ACN', '000000019')).toBe('000 000 019');
  });
});

describe('review sites', () => {
  it('only counts verified review sites', () => {
    expect(reviewSite('https://www.trustpilot.com/review/acme.com.au')).toBe('Trustpilot');
    expect(reviewSite('https://au.trustpilot.com/review/acme.com.au')).toBe('Trustpilot');
    expect(reviewSite('https://maps.app.goo.gl/abc')).toBe('Google reviews');
    expect(reviewSite('https://www.google.com/maps/place/Acme')).toBe('Google reviews');
    expect(reviewSite('https://www.google.com/search?q=acme')).toBeNull();
    expect(reviewSite('https://acme.com.au/testimonials')).toBeNull();
    expect(reviewSite('http://www.trustpilot.com/review/acme.com.au')).toBeNull();
    expect(reviewSite('https://trustpilot.com.evil.example/review')).toBeNull();
  });
});

describe('links and the subscription', () => {
  it('shows links while paid, and always for charities and not-for-profits', () => {
    expect(linksActive({ kind: 'business', plan: { linksUntil: '2027-01-01' } }, '2026-12-05')).toBe(true);
    expect(linksActive({ kind: 'business', plan: { linksUntil: '2026-12-04' } }, '2026-12-05')).toBe(false);
    expect(linksActive({ kind: 'business' }, '2026-12-05')).toBe(false);
    expect(linksActive({ kind: 'business', plan: { free: true } }, '2026-12-05')).toBe(false);
    expect(linksActive({ kind: 'charity', plan: { free: true } }, '2026-12-05')).toBe(true);
  });
});

describe('rivers', () => {
  it('puts only the founding on the main river, on the business line', () => {
    const evs = mainRiverEvents([DEMO_BUSINESS]);
    expect(evs).toHaveLength(1);
    expect(evs[0]).toMatchObject({ id: 'biz_demo_riverbend_bakery', field: 'business', business: { id: DEMO_BUSINESS.id, founding: true } });
    expect(evs[0].provenance?.importedFrom).toBe('business'); // not a "hand-picked landmark"
  });
  it('gives the business its own river with its own events, marked as run by the business', () => {
    const r = ownRiver(DEMO_BUSINESS);
    expect(r.business).toBe(DEMO_BUSINESS.id);
    expect(r.results.map((x) => x.id)).toEqual(['biz_demo_riverbend_bakery', 'biz_demo_riverbend_second_shop', 'biz_demo_riverbend_solar', 'biz_demo_riverbend_bread_program']);
    const ds = resultsDataset(seed, r);
    expect(ds.events.every((e) => e.business?.id === DEMO_BUSINESS.id)).toBe(true);
  });
  it('has five bubbles on the founding map, reviews only from review sites', () => {
    const b: Business = { ...DEMO_BUSINESS, map: { ...DEMO_BUSINESS.map, reviews: [...DEMO_BUSINESS.map.reviews, { label: 'Our testimonials', url: 'https://example.com/testimonials' }] } };
    const bubbles = foundingBubbles(b);
    expect(bubbles.map((x) => x.key)).toEqual(['story', 'what', 'reviews', 'status', 'credentials']);
    expect(bubbles[2].links.map((l) => l.url)).toEqual(['https://www.trustpilot.com/review/example.com']);
    expect(foundingEvent(b).title).toBe('Riverbend Bakery (demo) founded');
  });
});

const input: ListingInput = {
  name: 'Acme Bakery',
  kind: 'business',
  country: 'AU',
  registryType: 'ABN',
  registryNumber: '51 824 753 556',
  registryName: 'ACME BAKERY PTY LTD',
  website: 'https://www.acmebakery.com.au/about',
  founded: 'March 2009',
  place: 'Brisbane, Queensland',
  story: 'Started at a market stall.',
  what: 'A bakery.',
  credentials: [],
  reviews: ['https://www.trustpilot.com/review/acmebakery.com.au'],
  proofMethod: 'file',
  code: 'abc123',
};

describe('List your business', () => {
  it('builds a listing file and a GitHub issue with no personal details', () => {
    const l = buildListing(input, '2026-12-05');
    expect(l.errors).toEqual([]);
    expect(l.file).toBe('data/businesses/acme_bakery.json');
    expect(l.business).toMatchObject({ id: 'acme_bakery', domain: 'acmebakery.com.au', website: 'https://acmebakery.com.au', registry: { number: '51824753556' } });
    const body = new URL(l.issueUrl).searchParams.get('body')!;
    expect(body).toContain('https://acmebakery.com.au/.well-known/everriver.txt');
    expect(body).toContain('abc123');
    expect(new URL(l.issueUrl).searchParams.get('labels')).toBe('business-listing');
  });
  it('turns away bad numbers and fake review sites', () => {
    const l = buildListing({ ...input, registryNumber: '51 824 753 557', reviews: ['https://acmebakery.com.au/reviews'] }, '2026-12-05');
    expect(l.errors.join(' ')).toMatch(/valid Australian Business Number/);
    expect(l.errors.join(' ')).toMatch(/verified review site/);
  });
  it('gives charities free links', () => {
    expect(buildListing({ ...input, kind: 'charity' }, '2026-12-05').business.plan).toEqual({ free: true });
  });
  it('makes a listing the validator accepts once a reviewer dates the checks', () => {
    const { business } = buildListing(input, '2026-12-05');
    const approved = { ...business, registry: { ...business.registry, checkedAt: '2026-12-06' }, verification: { ...business.verification, checkedAt: '2026-12-06' } };
    expect(checkBusiness(approved, 'acme_bakery')).toEqual([]);
    expect(checkBusiness(business, 'acme_bakery').join(' ')).toMatch(/checkedAt/); // not yet checked
  });
});

describe('validator', () => {
  const ok = () => {
    const { business } = buildListing(input, '2026-12-05');
    return { ...business, registry: { ...business.registry, checkedAt: '2026-12-06' }, verification: { ...business.verification, checkedAt: '2026-12-06' } } as Record<string, unknown> & { events: unknown[] };
  };
  it('holds every business to the same limits', () => {
    const idea = { title: 'x', text: 'y' };
    const b = { ...ok(), events: [{ id: 'acme_bakery_x', title: 'X', summary: 'x', date: input && { earliest: 2010, latest: 2010, best: 2010, precision: 'year', method: 'community', sources: [] }, ideas: [idea, idea, idea, idea, idea, idea] }] };
    expect(checkBusiness(b, 'acme_bakery').join(' ')).toMatch(/at most 5/);
  });
  it("won't give a business free links or a website off its verified domain", () => {
    expect(checkBusiness({ ...ok(), plan: { free: true } }, 'acme_bakery').join(' ')).toMatch(/plan.free/);
    expect(checkBusiness({ ...ok(), website: 'https://other.com' }, 'acme_bakery').join(' ')).toMatch(/verified domain/);
  });
});

describe('ownership reports', () => {
  it('opens an issue that freezes the listing until a proof code settles it', () => {
    const r = buildClaimReport({ businessId: 'acme_bakery', businessName: 'Acme Bakery', role: 'owner', what: 'Someone else listed us.', code: 'zz9' }, 'acmebakery.com.au');
    expect(r.errors).toEqual([]);
    const body = new URL(r.issueUrl).searchParams.get('body')!;
    expect(body).toContain('zz9');
    expect(body).toContain('freeze the listing');
    expect(buildClaimReport({ businessId: 'a', businessName: 'A', role: '', what: '', code: 'x' }, '').errors).toHaveLength(2);
  });
});

describe('helpers', () => {
  it('reads domains and makes proof codes', () => {
    expect(domainOf('https://www.Acme.com.au/about')).toBe('acme.com.au');
    expect(domainOf('acme.com.au')).toBe('acme.com.au');
    expect(newVerificationCode((n) => new Uint8Array(n).fill(171))).toBe('abababababababab');
  });
  it('reads the business register’s answer and matches names', () => {
    const r = parseAbrJson('callback({"Abn":"51824753556","AbnStatus":"Active","EntityName":"ACME BAKERY PTY LTD","BusinessName":["Acme Bakery"],"Message":""})');
    expect(r).toEqual({ status: 'Active', names: ['ACME BAKERY PTY LTD', 'Acme Bakery'], message: '' });
    expect(nameMatches('Acme Bakery Pty. Ltd.', r.names)).toBe(true);
    expect(nameMatches('Acme Cakes', r.names)).toBe(false);
  });
});
