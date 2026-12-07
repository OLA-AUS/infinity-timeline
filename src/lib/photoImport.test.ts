import { describe, expect, it } from 'vitest';
import { planPhotos, readPhotoList, type MediaRef, type UploadImage } from './photoImport';
import type { PersonalAttachment, PersonalPerson } from './personal';

const fd = (y: number) => ({ earliest: y, latest: y + 1, best: y + 0.5, precision: 'year' as const, method: 'documented' as const, sources: [] });
const people: PersonalPerson[] = [
  { id: 'js', name: 'John Smith', born: fd(1917), gedcomId: '@I1@' },
  { id: 'mb', name: 'Mary Brown', born: fd(1920), gedcomId: '@I2@' },
  { id: 'k1', name: 'Kevin Charles Hart', born: fd(1929) },
  { id: 'k2', name: 'Kevin Hart', parentIds: ['k1'], living: true },
];
let n = 0;
const newId = (p: string) => `${p}_${++n}`;
const img = (path: string): UploadImage => ({ path, size: 1000 });
const plan = (media: MediaRef[], images: UploadImage[], placeholders: PersonalAttachment[] = []) => planPhotos({ media, images, people, placeholders, now: 'T', importId: 'imp', newId });

describe('photos the tree links', () => {
  it('stores each image once, on everyone it names, with its caption and page', () => {
    const p = plan(
      [{ file: 'photos/p017_1.jpg', title: 'John Smith m Mary Brown', page: 'p. 17', personIds: ['js'] }, { file: 'P017_1.JPG', personIds: ['mb'] }],
      [img('tree/photos/p017_1.jpg')],
    );
    expect(p.attachments).toHaveLength(1);
    expect(p.attachments[0]).toMatchObject({ title: 'John Smith m Mary Brown', source: 'p. 17', personIds: ['js', 'mb'], mime: 'image/jpeg', importId: 'imp' });
    expect(p.files.get(p.attachments[0].id)).toBe('tree/photos/p017_1.jpg');
    expect(p.counts).toEqual({ linked: 1, matched: 0, unmatched: 0, listed: 0 });
  });

  it('keeps a listed photo with no image as a placeholder, and flags a file that is missing', () => {
    const p = plan([{ title: 'Kukemum and Kukedad (PDF p. 3)', personIds: ['js', 'mb'] }, { file: 'photos/gone.jpg', title: 'Gone', personIds: ['js'] }], [img('other.jpg')]);
    expect(p.attachments.filter((a) => a.placeholder).map((a) => a.title)).toEqual(['Kukemum and Kukedad (PDF p. 3)', 'Gone']);
    expect(p.counts.listed).toBe(2);
    expect(p.issues.find((q) => q.type === 'missing')!.message).toContain('“gone.jpg” is named in the tree but wasn’t in the upload');
  });

  it('a tree with no images at all lists every photo, with no missing-file noise', () => {
    const p = plan([{ file: 'photos/a.jpg', title: 'A', personIds: ['js'] }], []);
    expect(p.counts.listed).toBe(1);
    expect(p.issues).toEqual([]);
  });
});

describe('photos matched by file name (spec section 7, test 3 and 4)', () => {
  it('places clear names, and both people in a group photo', () => {
    const p = plan([], ['john_smith01.jpg', 'john_smithatsuperbowl.jpg', 'john_smith+mary_brown.jpg'].map(img));
    const on = (f: string) => p.attachments.find((a) => a.fileName === f)!.personIds;
    expect([on('john_smith01.jpg'), on('john_smithatsuperbowl.jpg'), on('john_smith+mary_brown.jpg')]).toEqual([['js'], ['js'], ['js', 'mb']]);
    expect(p.counts.matched).toBe(3);
  });

  it('asks which Kevin Hart, and never tags a living person without asking', () => {
    const p = plan([], [img('kevin_hart.jpg'), img('kevin_hart_1929.jpg'), img('kevin_charles_hart.jpg'), img('IMG_2041.jpg')]);
    const at = (f: string) => p.attachments.find((a) => a.fileName === f)!;
    const [ask, none] = [at('kevin_hart.jpg'), at('IMG_2041.jpg')];
    expect(ask.personIds).toEqual([]);
    const q = p.issues.find((x) => x.attachmentId === ask.id)!;
    expect(q.options!.map((o) => o.label)).toEqual(['Kevin Hart (child of Kevin) · living', 'Kevin Charles Hart, b. 1929']);
    expect(q.suggested).toBeUndefined();
    expect(at('kevin_hart_1929.jpg').personIds).toEqual(['k1']); // the year settles it
    expect(at('kevin_charles_hart.jpg').personIds).toEqual(['k1']);
    expect(p.issues.find((x) => x.attachmentId === none.id)!.message).toContain('No one in the tree matches');
    expect(p.counts).toMatchObject({ matched: 2, unmatched: 2 });
  });
});

describe('filling placeholders later (spec section 7, test 2)', () => {
  const earlier: PersonalAttachment[] = [
    { id: 'ph1', kind: 'photo', title: 'John Smith m Mary Brown (PDF p. 17)', fileName: '', mime: '', size: 0, personIds: ['js', 'mb'], eventIds: [], addedAt: 'T0', placeholder: true },
    { id: 'ph2', kind: 'photo', title: 'Family group', fileName: 'group.jpg', mime: '', size: 0, personIds: ['js'], eventIds: [], addedAt: 'T0', placeholder: true, filePath: 'photos/group.jpg' },
  ];
  it('fills by the tree’s file name, or by the people and page the image name gives', () => {
    const p = plan([], [img('photos/group.jpg'), img('photos/john_smith+mary_brown_p017_1.jpg')], earlier);
    expect(p.fills.map((a) => [a.id, a.fileName, a.placeholder])).toEqual([['ph2', 'group.jpg', undefined], ['ph1', 'john_smith+mary_brown_p017_1.jpg', undefined]]);
    expect(p.attachments).toEqual([]);
    expect(p.counts.matched).toBe(2);
  });
});

describe('photos/photo-list.csv', () => {
  it('reads the list and uses it for links the tree left out', () => {
    const rows = readPhotoList('file,page,caption,person ids,person names\r\nphotos/a.jpg,17,"Smith, John and Mary",I1;I2,John Smith; Mary Brown\n');
    expect(rows).toEqual([{ file: 'photos/a.jpg', page: '17', caption: 'Smith, John and Mary', personIds: ['I1', 'I2'], names: 'John Smith; Mary Brown' }]);
    const p = planPhotos({ media: [], images: [img('photos/a.jpg')], people, photoList: rows, now: 'T', newId });
    expect(p.attachments[0]).toMatchObject({ personIds: ['js', 'mb'], title: 'Smith, John and Mary' });
    expect(p.counts.linked).toBe(1);
  });
});
