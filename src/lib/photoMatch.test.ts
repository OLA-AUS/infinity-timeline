import { describe, expect, it } from 'vitest';
import { fileNameWords, isJunkPath, linkFile, matchFileName, nameForms } from './photoMatch';
import type { PersonalPerson } from './personal';

const fd = (y: number) => ({ earliest: y, latest: y + 1, best: y + 0.5, precision: 'year' as const, method: 'documented' as const, sources: [] });
const P = (id: string, name: string, extra: Partial<PersonalPerson> = {}): PersonalPerson => ({ id, name, ...extra });

describe('linkFile', () => {
  const paths = ['tree/photos/P017_1.JPG', 'tree/photos/kevin.png', 'other/notes.txt'];
  it('finds the image a GEDCOM FILE names, by path, name or stem', () => {
    expect(linkFile('photos/p017_1.jpg', paths)).toBe('tree/photos/P017_1.JPG');
    expect(linkFile('C:\\Users\\me\\Pictures\\p017_1.jpg', paths)).toBe('tree/photos/P017_1.JPG');
    expect(linkFile('photos/kevin.jpeg', paths)).toBe('tree/photos/kevin.png');
    expect(linkFile('photos/missing.jpg', paths)).toBeUndefined();
  });
  it('ignores junk files', () => {
    expect(['__MACOSX/photos/._a.jpg', 'photos/.DS_Store', 'photos/thumbnails/a.jpg', 'photos/a.jpg'].filter((p) => !isJunkPath(p))).toEqual(['photos/a.jpg']);
  });
});

describe('fileNameWords', () => {
  it('splits names, drops counters and junk, and keeps years and pages', () => {
    expect(fileNameWords('John_smith01.jpg').words).toEqual(['john', 'smith']);
    expect(fileNameWords('JohnSmith-Wedding (1).JPG').words).toEqual(['john', 'smith', 'wedding']);
    expect(fileNameWords('john_smith & mary_brown.png').words).toEqual(['john', 'smith', '&', 'mary', 'brown']);
    expect(fileNameWords('john_smith_b1917.jpg')).toMatchObject({ words: ['john', 'smith'], years: [1917] });
    expect(fileNameWords('william_jones_1790.jpg').years).toEqual([1790]); // convict-era trees go back past 1800
    expect(fileNameWords('margaret_hartwell_p017_1.jpg')).toMatchObject({ words: ['margaret', 'hartwell'], page: 17 });
    expect(fileNameWords('IMG_2041 copy.jpg').words).toEqual([]);
    expect(fileNameWords('José_Núñez.jpg').words).toEqual(['jose', 'nunez']);
  });
});

describe('matchFileName (the owner’s examples)', () => {
  const people = [P('js', 'John James Smith', { born: fd(1917) }), P('mb', 'Mary Brown', { note: 'Also known as: Mary Smith (married), Molly' })];
  const one = (f: string) => matchFileName(f, people);
  it('matches first + last, first + middle + last, with anything after', () => {
    expect(one('john_smith01.jpg').matches).toEqual([{ personIds: ['js'], level: 'likely', name: 'john smith' }]);
    expect(one('john_james_smith.jpg').matches[0]).toMatchObject({ personIds: ['js'], level: 'sure' });
    expect(one('john_smithatsuperbowl.jpg').matches[0]).toMatchObject({ personIds: ['js'] });
    expect(one('john_james_smith_wedding_1952.jpg')).toMatchObject({ matches: [{ personIds: ['js'] }], leftover: ['wedding'] });
  });
  it('finds several people, married names and nicknames', () => {
    for (const f of ['john_smith+mary_brown.jpg', 'john_smith_and_mary_brown.jpg', 'john_smith & mary_brown.jpg']) {
      expect(one(f).matches.map((m) => m.personIds[0])).toEqual(['js', 'mb']);
    }
    expect(one('mary_smith_1950.jpg').matches[0].personIds).toEqual(['mb']);
    expect(one('molly_brown.jpg').matches[0].personIds).toEqual(['mb']);
  });
  it('only suggests a one-letter-off name', () => {
    expect(one('jon_james_smith.jpg').matches[0]).toMatchObject({ personIds: ['js'], level: 'suggest' });
    expect(one('holiday_beach.jpg').matches).toEqual([]);
  });
});

describe('matchFileName with people who share a name', () => {
  // Made-up family with the same kinds of duplicates as a real tree: an elder and younger Kevin
  // Hart, four Thomas Hartwells, two Rose Hartwells.
  const people = [
    P('k1', 'Kevin Charles Hart', { born: fd(1929) }),
    P('k2', 'Kevin Hart', { parentIds: ['k1'] }),
    P('t1', 'Thomas Hartwell', { born: fd(1798) }), P('t2', 'Thomas Hartwell', { born: fd(1826) }),
    P('t3', 'Thomas Hartwell', { born: fd(1865) }), P('t4', 'Thomas Hartwell', { born: fd(1899) }),
    P('r1', 'Rose Hartwell', { born: fd(1840) }), P('r2', 'Rose Hartwell', { born: fd(1842) }),
  ];
  const forms = nameForms(people);
  it('asks which one, unless a year settles it', () => {
    expect(matchFileName('kevin_hart.jpg', people, forms).matches[0]).toMatchObject({ level: 'ask', personIds: ['k2', 'k1'] });
    expect(matchFileName('kevin_charles_hart.jpg', people, forms).matches[0]).toMatchObject({ level: 'sure', personIds: ['k1'] });
    expect(matchFileName('kevin_hart_1929.jpg', people, forms).matches[0]).toMatchObject({ personIds: ['k1'] });
    expect(matchFileName('thomas_hartwell.jpg', people, forms).matches[0]).toMatchObject({ level: 'ask', personIds: ['t1', 't2', 't3', 't4'] });
    expect(matchFileName('thomas_hartwell_b1865.jpg', people, forms).matches[0]).toMatchObject({ level: 'sure', personIds: ['t3'] });
    expect(matchFileName('rose_hartwell_1841.jpg', people, forms).matches[0]).toMatchObject({ level: 'ask', personIds: ['r1', 'r2'] });
  });
});
