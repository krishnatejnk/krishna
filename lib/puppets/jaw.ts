import type { HandFrame } from './handFrame';
import { ramp } from './features';

/** How far the jaw is open, 0..1: the angle between the middle finger and pinky. */
export function jawOpening({ points }: HandFrame): number {
  const heading = (from: number, to: number) => Math.atan2(points[to].y - points[from].y, points[to].x - points[from].x);
  const between = heading(17, 20) - heading(9, 12);
  const degrees = Math.abs(Math.atan2(Math.sin(between), Math.cos(between))) * (180 / Math.PI);
  return ramp(degrees, 6, 27);
}
