import { describe, expect, it } from 'vitest';
import { bundleToItems } from './importBundle';
import { gedcomItems } from './importStage';
import { readAnswerKey, scoreImport } from './importScore';

const NOW = '2026-12-07T00:00:00.000Z';
import GED from './fixtures/sample-family.ged.txt?raw';
import SAMPLE_TEXT from './fixtures/sample-bundle.json?raw';
const SAMPLE = JSON.parse(SAMPLE_TEXT);

describe('scoreImport (Phase 0)', () => {
  it('reads an answer key: names, births, parents, partners and dated events', () => {
    const key = readAnswerKey(GED);
    expect(key).toHaveLength(7);
    const william = key.find((k) => k.names.includes('william james hartwell'))!;
    expect(william.parents).toHaveLength(2);
    expect(william.events.map((e) => e.kind)).toEqual(['birth', 'other', 'death']);
  });

  it('scores a GEDCOM against itself as complete', () => {
    const s = scoreImport(GED, gedcomItems(GED, 2026, NOW));
    expect(s.share).toEqual({ people: 100, links: 100, events: 100 });
    expect(s.falsePeople).toBe(0);
  });

  it('scores a bundle of the same book, counting what it missed and what it made up', () => {
    const b = { ...SAMPLE, people: [...SAMPLE.people, { id: 'PX', names: [{ given: 'Nobody', surname: 'Real' }] }] };
    const s = scoreImport(GED, bundleToItems(b, NOW));
    expect(s.found.people).toBe(7);
    expect(s.falsePeople).toBe(1);
    expect(s.share.links).toBe(100);
    expect(s.share.events).toBeGreaterThan(60); // the bundle leaves out some occupations and arrivals
    expect(s.share.events).toBeLessThan(100);
  });
});
