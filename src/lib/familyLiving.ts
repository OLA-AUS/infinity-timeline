// Who in a family tree might still be living, by the rule the owner chose (6 Dec 2026; spec
// claude/pdf-family-import-spec.md section 6). Living people stay private on the device.
//
//   1. A death or burial is recorded → not living.
//   2. A birth (or baptism) date → living only if born within the last 90 years.
//   3. No birth date:
//      • if a parent was born (or is estimated to have been born) in 1912 or later, estimate their
//        birth as the parent's + 25 years, and apply rule 2 to that (estimates pass down through
//        every generation, so great-grandchildren of an 1890s couple stay private too);
//      • otherwise use a partner's birth or estimate, if they have one;
//      • otherwise (no dates at all) → not living.
//      Estimates chain down the generations, so the grandchildren of someone born in 1932 stay
//      private even when the book gives them no dates.
//   4. Anyone can be set by hand ("I know this person is alive"): `livingSet` wins.
//
// Pure; tested in familyLiving.test.ts.
import type { PersonalEvent, PersonalPerson } from './personal';

export const LIVING_WITHIN = 90;
const PARENT_GENERATION_FROM = 1912;
const GENERATION = 25;

export interface LivingVerdict {
  living: boolean;
  /** Plain words: why. */
  reason: string;
  /** The birth year used (own, or estimated). */
  born?: number;
  estimated?: boolean;
}

const BURIAL = /^(Burial|Cremation) of /;
const BAPTISM = /^(Baptism|Christening) of /;

export function livingStatus(people: PersonalPerson[], events: PersonalEvent[], thisYear: number): Map<string, LivingVerdict> {
  const live = people.filter((p) => !p.archived);
  const byId = new Map(live.map((p) => [p.id, p]));
  const mine = new Map<string, PersonalEvent[]>();
  for (const e of events) {
    if (e.archived) continue;
    for (const id of e.peopleIds) mine.set(id, [...(mine.get(id) ?? []), e]);
  }
  const dead = (p: PersonalPerson) => !!p.died || (mine.get(p.id) ?? []).some((e) => e.kind === 'death' || BURIAL.test(e.title));
  const ownBirth = (p: PersonalPerson): number | undefined => {
    if (p.born) return p.born.best;
    const evs = mine.get(p.id) ?? [];
    const b = evs.find((e) => e.kind === 'birth') ?? evs.filter((e) => BAPTISM.test(e.title)).sort((a, b) => a.date.best - b.date.best)[0];
    return b?.date.best;
  };

  // Birth years: own, then parent + 25, then a partner's. Repeat until settled. Estimates pass down
  // every generation (so a grandchild of someone born in 1897 is estimated about 1947), but an
  // estimate only counts towards "living" when it comes from a parent born (or estimated) in 1912
  // or later — otherwise the person is treated as having no dates.
  type Birth = { year: number; estimated: boolean; how: 'own' | 'parent' | 'partner'; counts: boolean };
  const birth = new Map<string, Birth>();
  for (const p of live) {
    const y = ownBirth(p);
    if (y !== undefined) birth.set(p.id, { year: y, estimated: false, how: 'own', counts: true });
  }
  for (let pass = 0; pass < 12; pass++) {
    let changed = false;
    for (const p of live) {
      if (birth.has(p.id)) continue;
      const parents = (p.parentIds ?? []).map((id) => birth.get(id)).filter((x) => !!x);
      if (parents.length) {
        const year = Math.max(...parents.map((x) => x.year));
        birth.set(p.id, { year: year + GENERATION, estimated: true, how: 'parent', counts: year >= PARENT_GENERATION_FROM });
        changed = true;
      }
    }
    for (const p of live) {
      if (birth.has(p.id)) continue;
      const partner = (p.partnerIds ?? []).map((id) => birth.get(id)).find((x) => !!x && x.counts);
      if (partner) {
        birth.set(p.id, { year: partner.year, estimated: true, how: 'partner', counts: true });
        changed = true;
      }
    }
    if (!changed) break;
  }

  const out = new Map<string, LivingVerdict>();
  const cutoff = thisYear - LIVING_WITHIN;
  for (const p of live) {
    if (p.livingSet) {
      out.set(p.id, { living: p.livingSet === 'yes', reason: p.livingSet === 'yes' ? 'Set by hand as living.' : 'Set by hand as having died.' });
      continue;
    }
    if (dead(p)) {
      out.set(p.id, { living: false, reason: 'A death or burial is recorded.' });
      continue;
    }
    const b = birth.get(p.id);
    if (!b || !b.counts) {
      out.set(p.id, { living: false, reason: 'No dates at all, and no recent parent or partner to go by.' });
      continue;
    }
    const year = Math.floor(b.year);
    const living = b.year >= cutoff;
    const why =
      b.how === 'own' ? `Born ${year}` : b.how === 'parent' ? `No birth date; estimated about ${year} from a parent born after ${PARENT_GENERATION_FROM - 1}` : `No birth date; a partner was born about ${year}`;
    out.set(p.id, { living, reason: `${why}, ${living ? `within the last ${LIVING_WITHIN} years` : `more than ${LIVING_WITHIN} years ago`}.`, born: year, ...(b.estimated ? { estimated: true } : {}) });
  }
  return out;
}

/** Apply the verdicts to the people (only `living` changes). */
export function withLiving<T extends PersonalPerson>(people: T[], events: PersonalEvent[], thisYear: number): T[] {
  const v = livingStatus(people, events, thisYear);
  return people.map((p) => (v.has(p.id) ? { ...p, living: v.get(p.id)!.living } : p));
}
