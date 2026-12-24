/** Orientation as a unit quaternion [w, x, y, z]: free turning on any axis, with no gimbal lock. */
export type Orientation = [number, number, number, number];

export const FACING_FRONT: Orientation = [1, 0, 0, 0];

const DEGREES_PER_PX = 0.55;

/** Turns the card the way a finger pushes its surface, whatever side is showing. */
export function turnByDrag([w, x, y, z]: Orientation, dx: number, dy: number): Orientation {
  const distance = Math.hypot(dx, dy);
  if (distance === 0) return [w, x, y, z];
  const half = (distance * DEGREES_PER_PX * Math.PI) / 360;
  const c = Math.cos(half);
  const ax = (-dy / distance) * Math.sin(half);
  const ay = (dx / distance) * Math.sin(half);
  const next = [c * w - ax * x - ay * y, c * x + ax * w + ay * z, c * y + ay * w - ax * z, c * z + ax * y - ay * x];
  const length = Math.hypot(...next);
  return next.map((n) => n / length) as Orientation;
}

/** Shortest turn away from the front, as an axis and an angle in degrees. */
export function toAxisAngle([w, x, y, z]: Orientation) {
  const sign = w < 0 ? -1 : 1;
  const angle = (2 * Math.acos(Math.min(1, Math.abs(w))) * 180) / Math.PI;
  return { x: x * sign, y: y * sign, z: z * sign, angle };
}

/** 1 when a face looks straight at the viewer, 0 when the card is edge-on. */
export function facing([, x, y]: Orientation): number {
  return Math.abs(1 - 2 * (x * x + y * y));
}
