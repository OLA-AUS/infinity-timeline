// A small made-up family (not real people) shared by the family-tool tests and the demo.
import type { FuzzyDate } from '../types';
import { createSpace, type PersonalSpace } from './personal';

export const fd = (earliest: number, latest = earliest, precision: FuzzyDate['precision'] = 'year'): FuzzyDate => ({ earliest, latest: precision === 'year' && latest === earliest ? earliest + 1 : latest, best: (earliest + (precision === 'year' && latest === earliest ? earliest + 1 : latest)) / 2, precision, method: 'documented', sources: [] });

/** William (convict, 1800–1870) marries Mary; their son John (1825–1900); John's son Tom (1896–1916, killed at Pozières). */
export function testTree(): PersonalSpace {
  const s = createSpace('Example family', 'family', '2026-01-01T00:00:00.000Z', [], 'space_test');
  return {
    ...s,
    people: [
      { id: 'william', name: 'William Example', sex: 'M', born: fd(1800), died: fd(1870), note: 'Transported on the ship Asia.' },
      { id: 'mary', name: 'Mary Sample', sex: 'F', born: fd(1805), died: fd(1880) },
      { id: 'john', name: 'John Example', sex: 'M', born: fd(1825), died: fd(1900), parentIds: ['william', 'mary'] },
      { id: 'tom', name: 'Tom Example', sex: 'M', born: fd(1896), died: fd(1916.55, 1916.6, 'day'), parentIds: ['john'] },
      { id: 'kid', name: 'Kid Example', born: fd(1830), parentIds: ['tom'] },
      { id: 'william2', name: 'William Example', born: fd(1801) },
      { id: 'ann', name: 'Ann Example', living: true, born: fd(1960) },
    ],
    events: [
      { id: 'e_wb', title: 'Birth of William Example', date: fd(1800), summary: '', place: 'Kent, England', peopleIds: ['william'], sourceIds: [], kind: 'birth' },
      { id: 'e_conv', title: 'Convicted: William Example', date: fd(1820.2, 1820.21, 'day'), summary: 'Stole a sheep.', place: 'Maidstone, Kent', peopleIds: ['william'], sourceIds: [], kind: 'other' },
      { id: 'e_arr', title: 'Arrival of William Example', date: fd(1821), summary: 'Aboard the Asia.', place: 'Sydney, New South Wales', peopleIds: ['william'], sourceIds: [], kind: 'arrival' },
      { id: 'e_marr', title: 'Marriage of William Example and Mary Sample', date: fd(1824), summary: '', place: 'Parramatta', peopleIds: ['william', 'mary'], sourceIds: [], kind: 'marriage' },
      { id: 'e_jb', title: 'Birth of John Example', date: fd(1825), summary: '', place: 'Parramatta', peopleIds: ['john'], sourceIds: [], kind: 'birth' },
      { id: 'e_jo', title: 'John Example works as Shepherd', date: fd(1850), summary: '', place: 'Goulburn', peopleIds: ['john'], sourceIds: [], kind: 'other' },
      { id: 'e_tom_enl', title: 'Tom Example enlists in the 10th Battalion', date: fd(1915.3, 1915.31, 'day'), summary: 'AIF', place: 'Adelaide', peopleIds: ['tom'], sourceIds: [], kind: 'other' },
      { id: 'e_tom_d', title: 'Death of Tom Example', date: fd(1916.55, 1916.6, 'day'), summary: 'Killed in action at Pozières.', place: 'Pozières, France', peopleIds: ['tom'], sourceIds: [], kind: 'death' },
      { id: 'e_wd', title: 'Death of William Example', date: fd(1870), summary: '', place: 'Goulburn', peopleIds: ['william'], sourceIds: [], kind: 'death' },
      { id: 'e_late', title: 'William Example opens a shop', date: fd(1875), summary: '', peopleIds: ['william'], sourceIds: [], kind: 'other' },
    ],
    stories: [{ id: 'st1', eventId: 'e_tom_enl', text: 'He sailed on the ship Ascanius with his mates from the 10th Battalion.', toldBy: 'Grandad', recordedAt: '2026-01-01T00:00:00.000Z' }],
  };
}
