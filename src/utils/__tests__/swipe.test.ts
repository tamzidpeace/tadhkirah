import { describe, expect, it } from 'vitest';
import { getSwipeDirection } from '../swipe';

describe('getSwipeDirection', () => {
  it('commits a slow drag past the threshold', () => {
    expect(getSwipeDirection(-120, 0)).toBe('next');
    expect(getSwipeDirection(120, 0)).toBe('prev');
  });

  it('commits a short, fast flick', () => {
    expect(getSwipeDirection(-30, -600)).toBe('next');
    expect(getSwipeDirection(30, 600)).toBe('prev');
  });

  it('springs back on a small slow drag', () => {
    expect(getSwipeDirection(-40, 0)).toBeNull();
    expect(getSwipeDirection(0, 0)).toBeNull();
  });

  it('cancels when the card is flicked back toward the centre', () => {
    expect(getSwipeDirection(-60, 900)).toBeNull();
    expect(getSwipeDirection(120, -400)).toBeNull();
  });
});
