import { describe, expect, it } from 'vitest';
import { bundleToItems } from './importBundle';
import { applyAction, gedcomItems, issueCounts, issueSummary, markChecked, reviewIssues, sameFileImported, setLiving, stageImport } from './importStage';
import { createSpace } from './personal';

const NOW = '2026-12-07T00:00:00.000Z';
import SAMPLE from './fixtures/sample-bundle.json?raw';
import GED from './fixtures/sample-family.ged.txt?raw';
const fresh = () => createSpace('Hartwells', 'family', NOW, [], 'space_h');

describe('stageImport', () => {
  const staged = stageImport(fresh(), { kind: 'bundle', fileName: 'hartwell.json', fileHash: 'abc', items: bundleToItems(JSON.parse(SAMPLE), NOW) }, 'imp1', NOW, 2026);

  it('adds everything marked imported and not yet checked, with an import record', () => {
    expect(staged.people).toHaveLength(7);
    expect(staged.people.every((p) => p.importId === 'imp1' && p.checked === false)).toBe(true);
    expect(staged.imports![0]).toMatchObject({ fileName: 'hartwell.json', counts: { people: 7, families: 2 } });
    expect(staged.importIssues!.every((q) => q.importId === 'imp1')).toBe(true);
    expect(sameFileImported(staged, 'abc')?.id).toBe('imp1');
  });

  it('lists the document’s issues and the app’s checks together', () => {
    const issues = reviewIssues(staged, 2026);
    expect(issues.some((q) => q.type === 'conflict' && !q.live)).toBe(true); // the document's 1871/1872
    expect(issues.some((q) => q.id.startsWith('check:duplicate:'))).toBe(true); // two Thomas Hartwells
    expect(issues.some((q) => q.id.startsWith('check:young-parent:'))).toBe(true); // Ellen aged 8 at Rose's birth
    expect(issueSummary(issues).map((s) => s.type)).toEqual(expect.arrayContaining(['conflict', 'inferred', 'possible-duplicate']));
    const thomas = staged.people.find((p) => p.name === 'Thomas Hartwell')!;
    expect(issueCounts(issues).get(thomas.id)).toBeGreaterThan(0);
  });

  it('resolves issues without deleting anything', () => {
    const issues = reviewIssues(staged, 2026);
    const conflict = issues.find((q) => q.type === 'conflict' && !q.live)!;
    const used = applyAction(staged, conflict, { kind: 'use', option: 1 }, NOW);
    const death = used.events.find((e) => e.title === 'Death of Thomas Hartwell')!;
    expect(death.date.best).toBeCloseTo(1872.5);
    expect(death.summary).toContain('also gives 1871');
    expect(used.importIssues!.find((q) => q.id === conflict.id)!.status).toBe('resolved');
    expect(reviewIssues(used, 2026).some((q) => q.id === conflict.id)).toBe(false);

    const dup = issues.find((q) => q.id.startsWith('check:duplicate:'))!;
    const ok = applyAction(staged, dup, { kind: 'not-a-problem' }, NOW);
    expect(reviewIssues(ok, 2026).some((q) => q.id === dup.id)).toBe(false);

    const later = applyAction(staged, issues.find((q) => q.type === 'unreadable')!, { kind: 'later' }, NOW);
    expect(reviewIssues(later, 2026, { includeLater: false }).some((q) => q.type === 'unreadable')).toBe(false);
  });

  it('keeps one of two death records, setting the other aside', () => {
    const s = stageImport(fresh(), { kind: 'gedcom', fileName: 'x.ged', items: gedcomItems([
      '0 HEAD', '0 @I1@ INDI', '1 NAME Alex /Kerr/', '1 BIRT', '2 DATE 1843', '1 DEAT', '2 DATE 13 MAY 1913', '1 DEAT', '2 DATE JUN 1913', '0 TRLR'].join('\n'), 2026, NOW) }, 'imp2', NOW, 2026);
    const two = reviewIssues(s, 2026).find((q) => q.id.startsWith('check:two-dates:'))!;
    expect(two.options!.map((o) => o.label)).toHaveLength(2);
    const kept = applyAction(s, two, { kind: 'use', option: 0 }, NOW);
    expect(kept.events.filter((e) => e.kind === 'death' && !e.archived)).toHaveLength(1);
    expect(kept.events.filter((e) => e.kind === 'death')).toHaveLength(2); // still in the history
    expect(reviewIssues(kept, 2026).some((q) => q.id === two.id)).toBe(false);
  });

  it('marks people checked, and lets a person be set living by hand', () => {
    const ids = staged.people.slice(0, 2).map((p) => p.id);
    const checked = markChecked(staged, ids, NOW);
    expect(checked.people.filter((p) => p.checked === true)).toHaveLength(2);
    const alive = setLiving(staged, ids[0], true, NOW);
    expect(alive.people[0]).toMatchObject({ living: true, livingSet: 'yes' });
  });
});

describe('GEDCOM through the same staging', () => {
  it('gives the same people and families as the bundle of the same book', () => {
    const items = gedcomItems(GED, 2026, NOW);
    expect(items.people).toHaveLength(7);
    expect(items.families).toBe(2);
  });
});
