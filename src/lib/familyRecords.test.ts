import { describe, expect, it } from 'vitest';
import SAMPLE from './fixtures/sample-bundle.json?raw';
import { familyRecords, recordsAbout } from './familyRecords';
import { bundleToItems } from './importBundle';
import { attachRecordFile, recordSource, stageImport } from './importStage';
import { createSpace, upsert, type PersonalAttachment } from './personal';

const NOW = '2026-12-07T10:00:00.000Z';
const items = () => bundleToItems(JSON.parse(SAMPLE), NOW);
const TITLE: string = JSON.parse(SAMPLE).document.title;

describe('the uploaded file as a family record', () => {
  const src = recordSource({ kind: 'bundle', fileName: 'hartwell.json', title: 'The Hartwell Family Story', documentKind: 'book', year: '2001', author: 'Test Author' }, NOW, 'src_rec');
  const staged = stageImport(createSpace('H', 'family', NOW, [], 'sp'), { kind: 'bundle', fileName: 'hartwell.json', title: TITLE, items: items(), record: src }, 'imp1', NOW, 2026);

  it('is a source every imported fact cites', () => {
    expect(src).toMatchObject({ title: 'Family record: The Hartwell Family Story', type: 'book', year: 2001 });
    expect(src.note).toContain('read by an AI chat');
    expect(staged.events.every((e) => e.sourceIds.includes('src_rec'))).toBe(true);
    expect(staged.imports![0].sourceId).toBe('src_rec');
  });

  it('keeps the stored file with its import, and lists it once under Imported files', () => {
    const file: PersonalAttachment = { id: 'file1', kind: 'document', title: 'hartwell', fileName: 'hartwell.json', mime: 'application/json', size: 4096, personIds: staged.people.map((p) => p.id), eventIds: [], addedAt: NOW };
    const kept = attachRecordFile(staged, 'imp1', file, NOW);
    expect(kept.imports![0].attachmentIds).toEqual(['file1']);
    const recs = familyRecords(kept);
    const imp = recs.filter((r) => r.kind === 'import');
    expect(imp).toHaveLength(1);
    expect(imp[0]).toMatchObject({ attachmentId: 'file1', title: TITLE });
    expect(imp[0].personIds).toHaveLength(7);
    expect(recs.some((r) => r.id === 'file:file1' || r.id === 'source:src_rec')).toBe(false); // not listed twice
    expect(recs.some((r) => r.kind === 'source' && r.title === TITLE)).toBe(false); // nor its own S0
  });
});

describe('familyRecords', () => {
  it('lists research, stories, sources and files with who they are about', () => {
    let s = stageImport(createSpace('H', 'family', NOW, [], 'sp'), { kind: 'bundle', fileName: 'h.json', items: items() }, 'imp1', NOW, 2026);
    const thomas = s.people.find((p) => p.name === 'Thomas Hartwell')!;
    const birth = s.events.find((e) => e.title === 'Birth of Thomas Hartwell')!;
    s = upsert(s, 'source', { id: 'src_ai', title: 'Kent baptisms 1798', type: 'primary_document', note: '“baptised 1798” · Found by AI research' }, NOW);
    s = upsert(s, 'event', { ...birth, sourceIds: [...birth.sourceIds, 'src_ai'] }, NOW);
    s = upsert(s, 'attachment', { id: 'file2', kind: 'photo', title: 'Headstone', fileName: 'stone.jpg', mime: 'image/jpeg', size: 2_000_000, personIds: [], eventIds: [birth.id], addedAt: '2026-12-08T00:00:00.000Z' }, NOW);
    const recs = familyRecords(s);
    expect(recs[0].id).toBe('file:file2'); // newest first
    const ai = recs.find((r) => r.id === 'source:src_ai')!;
    expect(ai).toMatchObject({ kind: 'research', personIds: [thomas.id] });
    expect(ai.detail).not.toContain('Found by');
    expect(recs.find((r) => r.kind === 'story')!.detail).toBe('Told by Test Author');
    const mine = recordsAbout(recs, thomas.id).map((r) => r.kind);
    expect(mine).toEqual(expect.arrayContaining(['import', 'research', 'story', 'file', 'source']));
  });
});
