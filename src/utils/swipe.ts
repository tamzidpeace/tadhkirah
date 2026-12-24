const SWIPE_DISTANCE = 90;
const VELOCITY_WEIGHT = 0.2;

/** Decides a released drag from where the card is heading, not only where it is. */
export function getSwipeDirection(offsetX: number, velocityX: number): 'next' | 'prev' | null {
  const projected = offsetX + velocityX * VELOCITY_WEIGHT;
  if (Math.abs(projected) < SWIPE_DISTANCE || projected * offsetX <= 0) return null;
  return projected < 0 ? 'next' : 'prev';
}
