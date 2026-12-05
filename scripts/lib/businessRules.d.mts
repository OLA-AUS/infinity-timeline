// Types for businessRules.mjs, so the site (TypeScript) can import the same rules as the scripts.
import type { Business } from '../../src/types';

export interface Registry {
  country: string;
  type: string;
  label: string;
  digits: number;
  check: (n: string) => boolean;
  lookup: (n: string) => string;
}
export const REGISTRIES: Registry[];
export const COUNTRIES: { code: string; name: string }[];
export function cleanNumber(n: string): string;
export function isAbn(n: string): boolean;
export function isAcn(n: string): boolean;
export function isNzbn(n: string): boolean;
export function isUkCompanyNumber(n: string): boolean;
export function isCanadaBn(n: string): boolean;
export function isEin(n: string): boolean;
export function registryFor(country: string, type: string): Registry | undefined;
export const REVIEW_SITES: { name: string; hosts: string[] }[];
export function reviewSite(url: string): string | null;
export const LIMITS: { events: number; ideas: number; credentials: number; reviews: number; story: number; what: number; summary: number };
export function linksActive(b: Pick<Business, 'kind' | 'plan'>, today: string): boolean;
export function proofFileUrl(domain: string): string;
export function proofDnsName(domain: string): string;
export function proofDnsValue(code: string): string;
export function domainOf(text: string): string;
