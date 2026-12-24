import { describe, expect, it } from 'vitest';
import { formatNumber } from '../ui';

describe('formatNumber', () => {
  it('uses Bangla digits in Bangla and Latin digits in English', () => {
    expect(formatNumber(1360, 'bn')).toBe('১৩৬০');
    expect(formatNumber(1360, 'en')).toBe('1360');
  });
});
