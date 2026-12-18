// Tests for the GEDCOM importer, on a small made-up family tree (not real people).
import { describe, expect, it } from 'vitest';
import { importGedcom, parseGedcomTree } from './gedcom';
import { yearToYmd } from './dates';

const TREE = `0 HEAD
1 GEDC
2 VERS 5.5.1
0 @S1@ SOUR
1 TITL Parish register, St Example's
1 PUBL 1921
0 @I1@ INDI
1 NAME Albert /Example/
1 BIRT
2 DATE 12 MAR 1920
2 PLAC Exampletown
2 SOUR @S1@
1 DEAT
2 DATE ABT 1995
0 @I2@ INDI
1 NAME Edith /Sample/
1 BIRT
2 DATE BET 1922 AND 1924
1 NOTE Loved the sea.
2 CONT Kept a diary.
0 @I3@ INDI
1 NAME Young /Example/
1 BIRT
2 DATE 1990
0 @I4@ INDI
1 NAME Mystery /Example/
1 BURI
2 DATE sometime
0 @F1@ FAM
1 HUSB @I1@
1 WIFE @I2@
1 MARR
2 DATE JUN 1946
2 PLAC Seaside
1 CHIL @I3@
0 TRLR`;

describe('GEDCOM import', () => {
  it('parses the line format, joining CONT lines', () => {
    const roots = parseGedcomTree(TREE);
    expect(roots.map((r) => r.tag)).toEqual(['HEAD', 'SOUR', 'INDI', 'INDI', 'INDI', 'INDI', 'FAM', 'TRLR']);
    const edith = roots.find((r) => r.xref === '@I2@')!;
    expect(edith.children.find((c) => c.tag === 'NOTE')!.value).toBe('Loved the sea.\nKept a diary.');
  });

  it('turns births, deaths and marriages into events and people', () => {
    const r = importGedcom(TREE, 2026);
    expect(r.people.map((p) => p.name)).toEqual(['Albert Example', 'Edith Sample', 'Young Example', 'Mystery Example']);
    expect(r.events.map((e) => e.title)).toEqual([
      'Birth of Albert Example',
      'Death of Albert Example',
      'Birth of Edith Sample',
      'Birth of Young Example',
      'Marriage of Albert Example and Edith Sample',
    ]);
    const albert = r.people[0];
    expect(yearToYmd(albert.born!.best + 1e-7)).toEqual({ y: 1920, m: 3, d: 12 });
    const marriage = r.events.find((e) => e.kind === 'marriage')!;
    expect(marriage.peopleIds).toEqual([r.people[0].id, r.people[1].id]);
    expect(marriage.summary).toBe('At Seaside.');
    expect(marriage.date.precision).toBe('month');
  });

  it('keeps fuzzy GEDCOM dates fuzzy, so they glow as spans', () => {
    const r = importGedcom(TREE, 2026);
    expect(r.people[0].died).toMatchObject({ earliest: 1993, latest: 1998, method: 'scholarly_estimate' });
    expect(r.people[1].born).toMatchObject({ earliest: 1922, latest: 1925 });
  });

  it('links citations to sources', () => {
    const r = importGedcom(TREE, 2026);
    expect(r.sources).toHaveLength(1);
    expect(r.sources[0]).toMatchObject({ title: "Parish register, St Example's", type: 'primary_document', year: 1921 });
    const birth = r.events.find((e) => e.title === 'Birth of Albert Example')!;
    expect(birth.sourceIds).toEqual([r.sources[0].id]);
    expect(birth.date.sources).toEqual([r.sources[0].id]);
  });

  it('marks living people by the family rule (born within 90 years; no dates at all → not living)', () => {
    const r = importGedcom(TREE, 2026);
    const living = Object.fromEntries(r.people.map((p) => [p.name, p.living]));
    expect(living).toEqual({ 'Albert Example': false, 'Edith Sample': false, 'Young Example': true, 'Mystery Example': false });
  });

  it('notes what it skipped instead of guessing', () => {
    const r = importGedcom(TREE, 2026);
    expect(r.skipped.join()).toContain('couldn’t read the date “sometime”');
    expect(r.events.some((e) => e.title.includes('Mystery'))).toBe(false);
  });

  it('rejects files that are not GEDCOM', () => {
    expect(() => importGedcom('hello world', 2026)).toThrow('GEDCOM');
  });
});

describe('family links for lifelines', () => {
  const ged = [
    '0 HEAD',
    '0 @I1@ INDI', '1 NAME John /Smith/', '1 BIRT', '2 DATE 1798', '1 IMMI', '2 DATE 1821', '2 PLAC Sydney',
    '0 @I2@ INDI', '1 NAME Mary /Brown/', '1 BIRT', '2 DATE 1805',
    '0 @I3@ INDI', '1 NAME Thomas /Smith/', '1 BIRT', '2 DATE 1826',
    '0 @F1@ FAM', '1 HUSB @I1@', '1 WIFE @I2@', '1 CHIL @I3@', '1 MARR', '2 DATE 1824', '1 DIV', '2 DATE 1840',
    '0 TRLR',
  ].join('\n');
  const r = importGedcom(ged, 2026);
  const byName = (n: string) => r.people.find((p) => p.name.startsWith(n))!;

  it('gives children their parents', () => {
    expect(byName('Thomas').parentIds?.sort()).toEqual([byName('John').id, byName('Mary').id].sort());
  });

  it('imports divorces and arrivals as their own kinds', () => {
    expect(r.events.find((e) => e.title.startsWith('Divorce'))?.kind).toBe('divorce');
    const arrival = r.events.find((e) => e.title.startsWith('Arrival'));
    expect(arrival?.kind).toBe('arrival');
    expect(arrival?.summary).toContain('Sydney');
  });
});

describe('rich import for the mind map', () => {
  // A made-up convict family, not real people.
  const ged = [
    '0 HEAD',
    '0 @S0@ SOUR', '1 TITL Our Family History', '1 AUTH A. Grandad', '1 PUBL 1998',
    '0 @N1@ NOTE Told around the fire every Christmas.',
    '0 @I1@ INDI',
    '1 NAME William /Example/', '2 NICK Bill', '1 NAME William /Exampel/', '1 SEX M',
    '1 BIRT', '2 DATE ABT 1800', '2 PLAC Kent, England', '2 SOUR @S0@', '3 PAGE p. 3',
    '1 EVEN Stole a sheep', '2 TYPE Convicted', '2 DATE 12 MAR 1820', '2 PLAC Maidstone Assizes', '2 NOTE Sentenced to 7 years.', '2 SOUR @S0@', '3 PAGE p. 5',
    '1 IMMI', '2 DATE 1821', '2 PLAC Sydney', '2 NOTE Ship: the Example.',
    '1 OCCU Shepherd', '2 DATE 1830',
    '1 OCCU Publican',
    '1 RESI', '2 PLAC Goulburn',
    '1 DEAT', '2 DATE 1870', '2 AGE 70', '2 CAUS old age',
    '1 OBJE', '2 TITL Portrait, about 1860',
    '1 NOTE @N1@',
    '1 NOTE Known for his singing.',
    '0 @I2@ INDI', '1 NAME Mary /Sample/', '1 SEX F',
    '0 @F1@ FAM', '1 HUSB @I1@', '1 WIFE @I2@', '1 MARR', '2 PLAC Parramatta', '1 NOTE They met on the ship.',
    '0 TRLR',
  ].join('\n');
  const r = importGedcom(ged, 2026, '2026-12-06T00:00:00.000Z');
  const bill = r.people.find((p) => p.name === 'William Example')!;
  const mary = r.people.find((p) => p.name === 'Mary Sample')!;

  it('turns custom events, jobs and arrivals into events with their details', () => {
    const conv = r.events.find((e) => e.title === 'Convicted: William Example')!;
    expect(conv.place).toBe('Maidstone Assizes');
    expect(conv.summary).toBe('Stole a sheep. At Maidstone Assizes. Source: Our Family History, p. 5.');
    expect(conv.sourceIds).toEqual([r.sources[0].id]);
    expect(r.events.some((e) => e.title === 'William Example works as Shepherd')).toBe(true);
    expect(r.events.find((e) => e.title === 'Death of William Example')!.summary).toBe('Aged 70. Cause: old age.');
  });

  it('turns notes into stories on the right events, told by the source author', () => {
    const texts = r.stories.map((s) => s.text);
    expect(texts).toContain('Sentenced to 7 years.');
    expect(texts).toContain('Ship: the Example.');
    const birth = r.events.find((e) => e.title === 'Birth of William Example')!;
    expect(r.stories.filter((s) => s.eventId === birth.id).map((s) => s.text)).toEqual(['Told around the fire every Christmas.', 'Known for his singing.']);
    expect(r.stories.every((s) => s.toldBy === 'A. Grandad' && s.recordedAt === '2026-12-06T00:00:00.000Z')).toBe(true);
  });

  it('keeps undated facts, other names, photos and pages in the profile', () => {
    expect(bill.note).toContain('Also known as: William Exampel, Bill');
    expect(bill.sex).toBe('M');
    expect(bill.note ?? '').not.toContain('Sex:');
    expect(bill.note).toContain('Occupation: Publican');
    expect(bill.note).toContain('Lived at Goulburn');
    expect(r.media).toEqual([expect.objectContaining({ title: 'Portrait, about 1860', personIds: [bill.id] })]);
    expect(bill.note).toContain('Married (with Mary Sample) at Parramatta');
    expect(mary.note).toContain('Married (with William Example) at Parramatta');
    expect(mary.note).toContain('They met on the ship.');
  });

  it('still imports birth dates for everyone, living or not', () => {
    expect(bill.born).toMatchObject({ earliest: 1798 });
    expect(bill.living).toBe(false);
  });
});

describe('partners and brothers and sisters', () => {
  it('links partners with no dated marriage, and siblings with no parents named', () => {
    const r = importGedcom(['0 HEAD',
      '0 @I1@ INDI', '1 NAME Ann /Doe/', '0 @I2@ INDI', '1 NAME Bob /Doe/',
      '0 @I3@ INDI', '1 NAME Cy /Roe/', '0 @I4@ INDI', '1 NAME Di /Roe/',
      '0 @F1@ FAM', '1 HUSB @I2@', '1 WIFE @I1@',
      '0 @F2@ FAM', '1 CHIL @I3@', '1 CHIL @I4@', '0 TRLR'].join('\n'), 2026);
    const by = Object.fromEntries(r.people.map((p) => [p.name, p]));
    expect(by['Ann Doe'].partnerIds).toEqual([by['Bob Doe'].id]);
    expect(by['Cy Roe'].siblingIds).toEqual([by['Di Roe'].id]);
  });

  it('treats "1 DEAT Y" as a recorded death', () => {
    const r = importGedcom(['0 HEAD', '0 @I1@ INDI', '1 NAME Ann /Doe/', '1 BIRT', '2 DATE 1950', '1 DEAT Y', '0 TRLR'].join('\n'), 2026);
    expect(r.people[0].living).toBe(false);
  });
});

describe('photos the file links (GEDCOM 5.5.1 and 7.0)', () => {
  const ged = [
    '0 HEAD', '1 GEDC', '2 VERS 7.0',
    '0 @I1@ INDI', '1 NAME Margaret /Hartwell/', '1 OBJE', '2 FILE photos/p017_1.jpg', '3 FORM jpg', '3 TITL Margaret Hartwell m James Corey', '2 _PAGE p. 17',
    '1 OBJE @M2@', '1 OBJE', '2 TITL Listed only, no file (PDF p. 3)', '1 FAMS @F1@',
    '0 @I2@ INDI', '1 NAME James /Corey/', '1 OBJE', '2 FILE C:\\Scans\\P017_1.JPG', '2 TITL Same picture, other caption', '1 FAMS @F1@',
    '0 @I3@ INDI', '1 NAME Rose /Corey/', '1 OBJE @M2@', '1 OBJE', '2 TITL Listed only, no file (PDF p. 3)',
    '0 @F1@ FAM', '1 HUSB @I2@', '1 WIFE @I1@', '1 OBJE', '2 FILE photos/wedding.png', '2 TITL The wedding',
    '0 @M2@ OBJE', '1 FILE photos/group.jpg', '2 FORM jpg', '1 TITL Family group, 1890', '1 NOTE From the album.',
    '0 TRLR'].join('\n');
  const r = importGedcom(ged, 2026);
  const id = (n: string) => r.people.find((p) => p.name === n)!.id;
  const byTitle = (t: string) => r.media.find((m) => m.title === t)!;

  it('keeps one entry per image, naming everyone linked to it', () => {
    expect(r.media).toHaveLength(4);
    expect(byTitle('Margaret Hartwell m James Corey')).toMatchObject({ file: 'photos/p017_1.jpg', page: 'p. 17', personIds: [id('Margaret Hartwell'), id('James Corey')] });
    expect(byTitle('Family group, 1890')).toMatchObject({ file: 'photos/group.jpg', note: 'From the album.', personIds: [id('Margaret Hartwell'), id('Rose Corey')] });
    expect(byTitle('The wedding').personIds).toEqual([id('James Corey'), id('Margaret Hartwell')]);
  });
  it('keeps a photo listed with no file, once, on everyone it names', () => {
    expect(byTitle('Listed only, no file (PDF p. 3)')).toEqual({ title: 'Listed only, no file (PDF p. 3)', personIds: [id('Margaret Hartwell'), id('Rose Corey')] });
  });
});

describe('what the file says about living people', () => {
  // Made-up people. The rule alone would call Alma (no dates, partner born 1930) not living.
  const ged = `0 HEAD
0 @I1@ INDI
1 NAME Ted /Marsh/
1 SEX M
1 REFN MARSH-0001
1 BIRT
2 DATE 1930
1 DEAT
2 DATE 2019
1 FAMS @F1@
0 @I2@ INDI
1 NAME Alma //
1 SEX F
1 FAMS @F1@
1 NOTE Living. Second wife; name not established.
0 @I3@ INDI
1 NAME Joy /Marsh/
1 _LIVING Y
0 @I4@ INDI
1 NAME Old /Marsh/
1 NOTE Living, said the family
1 DEAT Y
0 @F1@ FAM
1 HUSB @I1@
1 WIFE @I2@
0 TRLR`;
  const r = importGedcom(ged, 2026);
  const by = (n: string) => r.people.find((p) => p.name === n)!;

  it('believes "NOTE Living" and "_LIVING Y" unless a death is recorded', () => {
    expect(by('Alma').living).toBe(true);
    expect(by('Joy Marsh').living).toBe(true);
    expect(by('Old Marsh').living).toBe(false);
    expect(by('Ted Marsh').living).toBe(false);
  });

  it('keeps the reference number for joining trees later', () => {
    expect(by('Ted Marsh').refn).toBe('MARSH-0001');
    expect(by('Alma').refn).toBeUndefined();
  });
});
