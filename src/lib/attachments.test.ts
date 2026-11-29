import { describe, expect, it } from 'vitest';
import { attachmentsOf, fileKey, formatSize, kindOfFile, packSpace, photoOf, titleFromFileName, totalSize, unpackSpace } from './attachments';
import { archive, createSpace, importSpace, pid, spaceToDataset, upsert, type PersonalAttachment } from './personal';
import type { FuzzyDate } from '../types';

const NOW = '2026-11-29T00:00:00.000Z';
const d = (y: number): FuzzyDate => ({ earliest: y, latest: y + 1, best: y + 0.5, precision: 'year', method: 'community', sources: [] });
const att = (id: string, kind: PersonalAttachment['kind'], extra: Partial<PersonalAttachment> = {}): PersonalAttachment => ({
  id, kind, title: id, fileName: `${id}.bin`, mime: kind === 'photo' ? 'image/jpeg' : 'application/pdf', size: 1000, personIds: [], eventIds: [], addedAt: NOW, ...extra,
});

function family() {
  let s = createSpace('Smith family', 'family', NOW, [], 'space-1');
  s = upsert(s, 'person', { id: 'john', name: 'John Smith', photoId: 'portrait' }, NOW);
  s = upsert(s, 'attachment', att('portrait', 'photo', { personIds: ['john'], date: d(1850) }), NOW);
  s = upsert(s, 'attachment', att('book', 'document', { title: "Grandad's book", description: 'Family history he wrote', fileName: 'book.pdf', size: 5_000_000 }), NOW);
  s = upsert(s, 'attachment', att('wedding', 'photo', { personIds: ['john'], eventIds: ['m1'], date: d(1824) }), NOW);
  return s;
}

describe('photos and files in spaces', () => {
  it('tells photos from documents', () => {
    expect(kindOfFile('image/jpeg')).toBe('photo');
    expect(kindOfFile('application/pdf')).toBe('document');
    expect(kindOfFile('application/vnd.openxmlformats-officedocument.wordprocessingml.document')).toBe('document');
    expect(kindOfFile('', 'scan.HEIC')).toBe('photo');
    expect(kindOfFile('audio/mpeg')).toBe('audio');
    expect(kindOfFile('application/octet-stream', 'thing.xyz')).toBe('other');
  });

  it('formats sizes and titles', () => {
    expect(formatSize(500)).toBe('500 B');
    expect(formatSize(1536)).toBe('1.5 KB');
    expect(formatSize(5_000_000)).toBe('4.8 MB');
    expect(titleFromFileName("Grandad's_book.pdf")).toBe("Grandad's book");
    expect(fileKey('space-1', 'book')).toBe('space-1/book');
  });

  it('lists a person’s or an event’s photos, photos first then by date', () => {
    const s = family();
    expect(attachmentsOf(s).map((a) => a.id)).toEqual(['wedding', 'portrait', 'book']);
    expect(attachmentsOf(s, { personId: 'john' }).map((a) => a.id)).toEqual(['wedding', 'portrait']);
    expect(attachmentsOf(s, { eventId: 'm1' }).map((a) => a.id)).toEqual(['wedding']);
    expect(totalSize(s)).toBe(5_002_000);
  });

  it('shows a person’s chosen photo, until it’s removed', () => {
    let s = family();
    expect(photoOf(s, s.people[0])?.id).toBe('portrait');
    s = archive(s, 'attachment', 'portrait', NOW);
    expect(photoOf(s, s.people[0])).toBeUndefined();
    expect(s.attachments!.find((a) => a.id === 'portrait')?.archived).toBe(true); // kept, not deleted
    expect(s.log[s.log.length - 1].summary).toContain('kept in history');
  });

  it('puts a person’s photo on the river (and takes it off when removed)', () => {
    let s = family();
    const en = () => spaceToDataset(s, 0).entities.find((e) => e.id === pid(s.id, 'john'))!;
    expect(en().space?.photo).toBe('space-1/portrait');
    s = archive(s, 'attachment', 'portrait', NOW);
    expect(en().space?.photo).toBeUndefined();
  });

  it('handles spaces saved before attachments existed', () => {
    const old = { ...createSpace('Old', 'friends', NOW, [], 'space-old') };
    delete (old as { attachments?: unknown }).attachments;
    expect(attachmentsOf(old)).toEqual([]);
    const s = upsert(old, 'attachment', att('a', 'photo'), NOW);
    expect(s.attachments).toHaveLength(1);
  });

  it('backs up a space with its files as one zip, and reads it back', () => {
    const s = family();
    const files = new Map([['portrait', new Uint8Array([1, 2, 3])], ['book', new Uint8Array(2000).fill(7)]]);
    const { zip, missing } = packSpace(s, files, NOW);
    expect(missing).toEqual(['wedding']); // not on this device: listed, not invented
    const back = unpackSpace(zip);
    expect([...back.files.keys()].sort()).toEqual(['book', 'portrait']);
    expect([...back.files.get('portrait')!]).toEqual([1, 2, 3]);
    const space = importSpace(back.json, [], NOW);
    expect(space.attachments).toHaveLength(3);
    expect(space.people[0].photoId).toBe('portrait');
  });

  it('refuses a zip that isn’t a backup', () => {
    expect(() => unpackSpace(new Uint8Array([1, 2, 3]))).toThrow(/couldn’t be opened/);
  });

  it('checks attachments in shared files', () => {
    const s = family();
    const bad = JSON.stringify({ format: 'infinity-timeline/personal-space', version: 1, space: { ...s, attachments: [{ id: 'x', title: 'x', kind: 'hologram', fileName: 'x', mime: 'x', size: 1, personIds: [], eventIds: [] }] } });
    expect(() => importSpace(bad, [], NOW)).toThrow(/unknown kind of file/);
  });
});
