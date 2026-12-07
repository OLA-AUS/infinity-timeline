// Acceptance test for the GEDCOM + photos import (spec docs/specs/gedcom-photos-import.md section
// 7, tests 1, 2 and 4) on a real family's zip. It holds living people, so it is never committed: point
// FAMILY_PHOTOS_ZIP at a local copy to run this. Skipped otherwise.
import { describe, expect, it } from 'vitest';
import { unzipSync } from 'fflate';
import { gedcomItems } from './importStage';
import { planPhotos, readPhotoList } from './photoImport';
import { matchFileName } from './photoMatch';
import { sortUpload } from './uploadFiles';
import { newId } from './personal';

const path: string | undefined = import.meta.env.FAMILY_PHOTOS_ZIP;
const readFile = path ? ((await import(/* @vite-ignore */ `node:${'fs'}`)) as { readFileSync: (p: string) => Uint8Array }).readFileSync : () => new Uint8Array();

describe.skipIf(!path)('family tree with photos (private, local only)', () => {
  const set = path ? sortUpload(Object.entries(unzipSync(readFile(path)))) : { texts: [], images: [], skipped: [] };
  const ged = set.texts.find((t) => /\.ged$/i.test(t.name))?.text ?? '0 HEAD\n0 @I1@ INDI\n1 NAME A /B/\n0 TRLR';
  const items = gedcomItems(ged, 2026, 'T', 'imp');
  const rows = set.photoList ? readPhotoList(set.photoList) : [];
  const plan = planPhotos({ media: items.media, images: set.images.map((i) => ({ path: i.path, size: i.size })), people: items.people, photoList: rows, now: 'T', importId: 'imp', newId });
  const byXref = new Map(items.people.map((p) => [p.gedcomId!.replace(/@/g, ''), p]));

  it('brings in every person and every photo, each stored once', () => {
    console.log(`people ${items.people.length}, images ${set.images.length}, links ${items.media.length}, counts ${JSON.stringify(plan.counts)}, issues ${plan.issues.length}`);
    expect(items.people.length).toBe(262);
    expect(plan.files.size).toBe(set.images.length);
    expect(new Set(plan.files.values()).size).toBe(set.images.length);
    expect(plan.counts.unmatched).toBe(0);
  });

  it('puts every photo on everyone its caption names (per the photo list)', () => {
    const wrong: string[] = [];
    for (const row of rows) {
      const a = plan.attachments.find((x) => plan.files.get(x.id)?.endsWith(row.file));
      if (!a) { wrong.push(`${row.file}: not imported`); continue; }
      for (const x of row.personIds) {
        const p = byXref.get(x);
        if (!p || !a.personIds.includes(p.id)) wrong.push(`${row.file}: missing ${x}`);
      }
    }
    if (wrong.length) console.log(wrong.join('\n'));
    expect(wrong).toEqual([]);
  });

  it('the tree on its own keeps every photo as a placeholder, and the photos fill them all in later', () => {
    const alone = planPhotos({ media: items.media, images: [], people: items.people, now: 'T', importId: 'imp', newId });
    expect(alone.counts.listed).toBe(set.images.length);
    const links = alone.attachments.reduce((n, a) => n + a.personIds.length, 0);
    const later = planPhotos({ media: [], images: set.images.map((i) => ({ path: i.path, size: i.size })), people: items.people, placeholders: alone.attachments, now: 'T', importId: 'imp2', newId });
    console.log(`alone: ${alone.counts.listed} placeholders, ${links} person links; later: ${later.fills.length} filled, ${later.attachments.length} new, ${later.issues.length} issues`);
    expect(later.fills.length).toBe(set.images.length);
    expect(later.attachments.length).toBe(0);
    for (const f of later.fills) expect(alone.attachments.find((a) => a.id === f.id)?.personIds).toEqual(f.personIds);
  });

  it('asks which of two people with the same name, and a birth year settles it', () => {
    // Found in the tree itself, so no real names are written here.
    const born = (p: (typeof items.people)[number]) => items.events.find((e) => e.kind === 'birth' && e.peopleIds.includes(p.id))?.date.best;
    const byName = new Map<string, typeof items.people>();
    for (const p of items.people) if (!p.living) byName.set(p.name.toLowerCase(), [...(byName.get(p.name.toLowerCase()) ?? []), p]);
    const pair = [...byName.values()].find((ps) => ps.length > 1 && ps.every((p) => born(p) !== undefined) && Math.abs(born(ps[0])! - born(ps[1])!) > 5);
    expect(pair).toBeDefined();
    const file = pair![0].name.toLowerCase().replace(/\s+/g, '_');
    const ask = matchFileName(`${file}.jpg`, items.people);
    expect(ask.matches[0].level).toBe('ask');
    const sure = matchFileName(`${file}_${Math.floor(born(pair![0])!)}.jpg`, items.people);
    expect(sure.matches[0].personIds).toEqual([pair![0].id]);
  });
});
