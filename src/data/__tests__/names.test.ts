import { describe, expect, it } from 'vitest';
import { DIVINE_NAMES, formatSource } from '../names';

describe('DIVINE_NAMES', () => {
  it('holds 99 different names', () => {
    expect(new Set(DIVINE_NAMES.map((n) => n.arabic)).size).toBe(99);
    expect(new Set(DIVINE_NAMES.map((n) => n.transliteration.bn)).size).toBe(99);
    expect(new Set(DIVINE_NAMES.map((n) => n.transliteration.en)).size).toBe(99);
  });

  it('gives every name and practice a precise source', () => {
    for (const { source, practice } of DIVINE_NAMES) {
      expect(source).toMatch(/^(quran \d+:\d+|(bukhari|muslim|abudawud) \d+)$/);
      if (practice) expect(practice.source).toMatch(/^(bukhari|muslim|abudawud|tirmidhi|nasai) \d+$/);
    }
  });

  it('writes sources in the reader’s language', () => {
    expect(formatSource('quran 59:23', 'bn')).toBe('কুরআন ৫৯:২৩');
    expect(formatSource('muslim 2713', 'en')).toBe('Sahih Muslim 2713');
  });
});
