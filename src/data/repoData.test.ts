// Tests that the data files in data/ load cleanly and fit with the demo seed.
import { describe, expect, it } from 'vitest';
import { seed } from './seed';
import { loadRepoData, mergeDatasets } from './repoData';
import { resolveEventDate } from '../lib/dateDispute';
import { sourceTrust } from '../lib/trust';

const repo = loadRepoData();
const all = mergeDatasets(seed, repo);

describe('repo data', () => {
  it('ids are unique across seed and data files', () => {
    for (const list of [all.events, all.entities, all.sources]) {
      const ids = list.map((x) => x.id);
      expect(new Set(ids).size).toBe(ids.length);
    }
  });

  it('every event remembers which file it came from (for "suggest an edit" links)', () => {
    for (const ev of repo.events) expect(ev.provenance?.file).toMatch(/^data\/events\/.+\.json$/);
  });

  it('every source a date cites exists, and is trust-scored with an explanation', () => {
    for (const ev of repo.events) {
      for (const id of ev.date.sources) {
        const s = all.sources.find((x) => x.id === id);
        expect(s, `${ev.id} cites missing source ${id}`).toBeDefined();
        expect(sourceTrust(s!, all).factors.length).toBeGreaterThan(0);
      }
    }
  });

  it('real data never points at demo entities', () => {
    for (const s of repo.sources) {
      for (const id of [...s.authorIds, ...s.funderIds, s.institutionId].filter(Boolean)) {
        expect(seed.entities.some((e) => e.id === id), `${s.id} → demo entity ${id}`).toBe(false);
      }
    }
  });

  it('every event resolves to a date', () => {
    for (const ev of all.events) expect(Number.isFinite(resolveEventDate(ev, all).date.best)).toBe(true);
  });
});

describe('links from data files', () => {
  it('load as EventLinks with stable ids, pointing at loaded events', () => {
    expect(repo.links.length).toBeGreaterThan(50);
    const ids = new Set(all.events.map((e) => e.id));
    for (const l of repo.links) {
      expect(l.id).toBe(`${l.from}>${l.type}>${l.to}`);
      expect(ids.has(l.from) && ids.has(l.to)).toBe(true);
      // Links the importer took from Wikidata say so; researched links are community links.
      const from = all.events.find((e) => e.id === l.from)!;
      expect(l.origin).toBe(from.provenance?.importedFrom === 'wikidata' ? 'wikidata' : 'community');
      expect(l.wellSourced).toEqual({ up: 0, down: 0 });
    }
  });

  it('loads researched topics with their claims, evidence and named claimants', () => {
    for (const t of repo.topics) {
      expect(all.events.some((e) => e.id === t.eventId && e.topicIds.includes(t.id))).toBe(true);
      for (const id of t.claimIds) {
        const c = repo.claims.find((x) => x.id === id)!;
        expect(c.topicId).toBe(t.id);
        const who = all.entities.find((e) => e.id === c.claimantId)!;
        expect(who.undated).toBe(true); // named only: never drawn on the river
        for (const ev of c.evidenceIds) expect(all.sources.some((s) => s.id === repo.evidence.find((x) => x.id === ev)!.sourceId)).toBe(true);
      }
    }
  });

  it('loads groups whose events are all on the river', () => {
    const ids = new Set(all.events.map((e) => e.id));
    for (const g of repo.groups ?? []) for (const id of g.eventIds) expect(ids.has(id), `${g.id}: ${id}`).toBe(true);
  });

  it('every link source exists as a Source', () => {
    for (const l of repo.links) for (const s of l.sources) expect(all.sources.some((x) => x.id === s), s).toBe(true);
  });
});
