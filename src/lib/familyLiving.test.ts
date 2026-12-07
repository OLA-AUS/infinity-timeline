import { describe, expect, it } from 'vitest';
import { livingStatus } from './familyLiving';
import type { PersonalEvent, PersonalPerson } from './personal';
import { fd } from './familyTestTree';

const ev = (id: string, who: string, kind: PersonalEvent['kind'], year: number, title = `${kind} of ${who}`): PersonalEvent => ({ id, title, date: fd(year), summary: '', peopleIds: [who], sourceIds: [], kind });

describe('livingStatus (the owner’s rule, spec section 6)', () => {
  const people: PersonalPerson[] = [
    { id: 'gran', name: 'Gran', born: fd(1932) },                       // born 1932: over 90 → not living
    { id: 'dad', name: 'Dad', parentIds: ['gran'], partnerIds: ['mum'] }, // no dates, parent 1932 → est 1957 → living
    { id: 'mum', name: 'Mum', partnerIds: ['dad'] },                     // partner's estimate → living
    { id: 'kid', name: 'Kid', parentIds: ['dad', 'mum'] },               // chain: 1982 → living
    { id: 'old', name: 'Old', parentIds: ['ggran'] },                    // parent born 1880: no estimate → not living
    { id: 'ggran', name: 'Great-gran', born: fd(1880) },
    { id: 'wife', name: 'Wife', partnerIds: ['young'] },                 // partner born 1950 → living
    { id: 'young', name: 'Young', born: fd(1950), partnerIds: ['wife'] },
    { id: 'gone', name: 'Gone', born: fd(1960) },                        // death recorded → not living
    { id: 'buried', name: 'Buried', born: fd(1970) },                    // burial recorded → not living
    { id: 'nothing', name: 'Nobody known' },                             // no dates at all → not living
    { id: 'hand', name: 'Known alive', livingSet: 'yes' },               // set by hand
  ];
  const events = [ev('d', 'gone', 'death', 2001), ev('b', 'buried', 'other', 2010, 'Burial of Buried')];
  const v = livingStatus(people, events, 2026);
  const living = Object.fromEntries([...v].map(([id, x]) => [id, x.living]));

  it('applies each part of the rule', () => {
    expect(living).toEqual({ gran: false, dad: true, mum: true, kid: true, old: false, ggran: false, wife: true, young: true, gone: false, buried: false, nothing: false, hand: true });
  });

  it('says why in plain words', () => {
    expect(v.get('dad')!.reason).toContain('estimated about 1957');
    expect(v.get('kid')!.born).toBe(1982);
    expect(v.get('nothing')!.reason).toContain('No dates');
  });
});

describe('estimates pass down the generations', () => {
  it('keeps the grandchildren of an 1897 couple private even with no dates', () => {
    const people: PersonalPerson[] = [
      { id: 'nan', name: 'Nan', born: fd(1897) },
      { id: 'kid', name: 'Kid', parentIds: ['nan'] },     // est 1922: from a parent born before 1912 → no dates → not living
      { id: 'grandkid', name: 'Grandkid', parentIds: ['kid'] }, // est 1947 from an estimate of 1922 → living
    ];
    const v = livingStatus(people, [], 2026);
    expect([v.get('kid')!.living, v.get('grandkid')!.living]).toEqual([false, true]);
  });
});
