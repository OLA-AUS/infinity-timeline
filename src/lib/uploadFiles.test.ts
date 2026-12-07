import { describe, expect, it } from 'vitest';
import { zipSync, strToU8, unzipSync } from 'fflate';
import { sortUpload, uploadKind } from './uploadFiles';

describe('what an upload holds', () => {
  it('knows trees, replies, images, photo lists, zips and junk', () => {
    expect(['tree.ged', 'reply.json', 'Photos/A.JPG', 'photos/photo-list.csv', 'all.zip', '__MACOSX/photos/._a.jpg', '.DS_Store', 'notes.pdf'].map(uploadKind))
      .toEqual(['text', 'text', 'image', 'photo-list', 'zip', 'skip', 'skip', 'skip']);
  });
  it('sorts a zip: the tree, every image in any folder, the photo list', () => {
    const zip = zipSync({ 'family-tree.ged': strToU8('0 HEAD\n0 TRLR'), photos: { 'a_b_p001_1.jpg': new Uint8Array([1, 2, 3]), 'photo-list.csv': strToU8('file\nphotos/a_b_p001_1.jpg') }, '__MACOSX/photos/._a_b_p001_1.jpg': new Uint8Array([0]), 'readme.pdf': new Uint8Array([9]) });
    const set = sortUpload(Object.entries(unzipSync(zip)));
    expect(set.texts.map((t) => t.name)).toEqual(['family-tree.ged']);
    expect(set.images.map((i) => [i.path, i.size, i.type])).toEqual([['photos/a_b_p001_1.jpg', 3, 'image/jpeg']]);
    expect(set.photoList).toContain('photos/a_b_p001_1.jpg');
    expect(set.skipped).toEqual(['readme.pdf']);
  });
});
