import { describe, expect, it } from 'vitest';
import { qidMatches } from './qidCheck.mjs';

describe('does a Wikidata item match the event naming it', () => {
  it('matches on a shared word in the label or an alias', () => {
    expect(qidMatches('Sina launches Weibo', 'Sina Weibo')).toBe(true);
    expect(qidMatches('EU adopts the GDPR', 'General Data Protection Regulation', ['GDPR'])).toBe(true);
    expect(qidMatches('Café opens in Zürich', 'Zurich')).toBe(true); // accents ignored
  });
  it('does not match an unrelated item, or on common words alone', () => {
    expect(qidMatches('Apple App Store opens', 'Bristol Channel floods, 1607')).toBe(false);
    expect(qidMatches('Telegram launches on iOS', 'The first launch')).toBe(false);
  });
});
