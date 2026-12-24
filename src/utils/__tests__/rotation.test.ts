import { describe, expect, it } from 'vitest';
import { FACING_FRONT, facing, toAxisAngle, turnByDrag, type Orientation } from '../rotation';

const HALF_TURN_PX = 180 / 0.55;

describe('card rotation', () => {
  it('shows the back after a half turn and the front again after a full turn', () => {
    const half = turnByDrag(FACING_FRONT, HALF_TURN_PX, 0);
    expect(toAxisAngle(half).angle).toBeCloseTo(180);
    expect(facing(half)).toBeCloseTo(1);
    expect(toAxisAngle(turnByDrag(half, HALF_TURN_PX, 0)).angle).toBeCloseTo(0);
  });

  it('is edge-on at a quarter turn, on either axis', () => {
    expect(facing(turnByDrag(FACING_FRONT, HALF_TURN_PX / 2, 0))).toBeCloseTo(0);
    expect(facing(turnByDrag(FACING_FRONT, 0, HALF_TURN_PX / 2))).toBeCloseTo(0);
  });

  it('undoes a drag with the opposite drag and never drifts off unit length', () => {
    let q: Orientation = turnByDrag(FACING_FRONT, 80, -35);
    expect(toAxisAngle(turnByDrag(q, -80, 35)).angle).toBeCloseTo(0);
    for (let i = 0; i < 2000; i++) q = turnByDrag(q, Math.sin(i) * 20, Math.cos(i * 1.7) * 20);
    expect(Math.hypot(...q)).toBeCloseTo(1);
  });
});
