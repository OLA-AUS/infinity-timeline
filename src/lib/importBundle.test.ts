import { describe, expect, it } from 'vitest';
import { bundleDateText, bundleErrors, bundleToItems, bundlesInText, countFamilies, readBundleText, type ImportBundle } from './importBundle';

import SAMPLE from './fixtures/sample-bundle.json?raw';
const NOW = '2026-12-07T00:00:00.000Z';

describe('reading bundles', () => {
  it('finds every ```json block in a pasted reply and merges the parts', () => {
    const b = JSON.parse(SAMPLE) as ImportBundle;
    const part1 = { ...b, people: b.people.slice(0, 4), events: b.events!.slice(0, 9), relationships: b.relationships!.slice(0, 4), issues: [] };
    const part2 = { ...b, people: [...b.people.slice(4), { id: 'P3', names: [{ given: 'Jim', surname: 'Hartwell', type: 'aka' }] }], events: b.events!.slice(9) };
    const text = `Part 1:\n\`\`\`json\n${JSON.stringify(part1)}\n\`\`\`\nPart 2:\n\`\`\`json\n${JSON.stringify(part2)}\n\`\`\``;
    expect(bundlesInText(text)).toHaveLength(2);
    const merged = readBundleText(text);
    expect(merged.people).toHaveLength(7);
    expect(merged.people.find((p) => p.id === 'P3')!.names).toHaveLength(2);
    expect(merged.events).toHaveLength(14);
  });

  it('explains what is wrong in plain words', () => {
    expect(bundleErrors({ people: [{ id: 'P1', names: [] }], relationships: [{ id: 'L1', type: 'partner', a: 'P1', b: 'P9' }] })).toEqual(['P1 has no name.', 'Relationship L1 points at “P9”, who isn’t in the people list.']);
    expect(() => readBundleText('no json here')).toThrow('JSON');
  });

  it('writes dates the way the date reader understands, never adding a day', () => {
    expect(bundleDateText({ value: '1855-06-14' })).toBe('1855-06-14');
    expect(bundleDateText({ value: '1803', qualifier: 'about' })).toBe('ABT 1803');
    expect(bundleDateText({ value: '1853', qualifier: 'between', end: '1854' })).toBe('BET 1853 and 1854');
    expect(bundleDateText({ text_as_written: 'sometime in the war' })).toBe('sometime in the war');
  });
});

describe('bundleToItems', () => {
  const items = bundleToItems(JSON.parse(SAMPLE), NOW, 'imp1');
  const by = Object.fromEntries([...items.people].reverse().map((p) => [p.name, p])); // first of a name wins

  it('makes people with their other names, and links parents, partners and families', () => {
    expect(items.people).toHaveLength(7);
    expect(by['Margaret Doyle'].note).toContain('Margaret Hartwell (married)');
    expect(by['James Hartwell'].note).toContain('Jim');
    expect(by['James Hartwell'].parentIds).toEqual([by['Thomas Hartwell'].id, by['Margaret Doyle'].id]);
    expect(by['Thomas Hartwell'].partnerIds).toEqual([by['Margaret Doyle'].id]);
    expect(items.families).toBe(countFamilies(items.people));
    expect(items.families).toBe(2); // Thomas+Margaret and James+Ellen (their children's parent sets are the same pairs)
    expect(by['Thomas Hartwell'].importId).toBe('imp1');
  });

  it('keeps dates as written, with pages as sources, and undated facts in the profile', () => {
    const birth = items.events.find((e) => e.title === 'Birth of Thomas Hartwell')!;
    expect(birth.date.precision).toBe('day');
    expect(birth.summary).toContain('Written as “12th March 1798”');
    expect(birth.summary).toContain('Source: p. 3.');
    expect(birth.sourceIds).toHaveLength(1);
    expect(items.events.find((e) => e.title === 'Death of Thomas Hartwell')!.summary).toContain('Aged 73.');
    expect(items.events.some((e) => e.title.startsWith('Military service'))).toBe(false);
    expect(by['William James Hartwell'].note).toContain('Military service');
    expect(items.skipped[0]).toContain('sometime in the war');
  });

  it('turns notes into stories, photos into profile lines, and inferred links and conflicts into issues', () => {
    expect(items.stories[0].text).toContain('stealing a sheep');
    expect(items.stories[0].toldBy).toBe('Test Author');
    expect(items.media).toEqual([{ title: 'Thomas and Margaret, about 1860', page: 'p. 6', personIds: [by['Thomas Hartwell'].id, by['Margaret Doyle'].id] }]);
    const types = items.issues.map((q) => q.type);
    expect(types.filter((t) => t === 'inferred')).toHaveLength(2);
    const conflict = items.issues.find((q) => q.type === 'conflict')!;
    expect(conflict.options!.map((o) => o.label)).toEqual(['1871', '1872']);
    expect(conflict.options![1].refs![0]).toMatchObject({ page: 30, quote: 'died 1872' });
    expect(conflict.options![0].date!.best).toBeCloseTo(1871.5);
    expect(conflict.eventIds).toHaveLength(1);
  });
});
