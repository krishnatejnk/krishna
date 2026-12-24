import type { HandFrame } from './handFrame';

export type ShapeId = 'rabbit' | 'dog' | 'snail' | 'swan';

/** Horizontal distance between two landmarks, in on-screen palm lengths. */
function across({ points }: HandFrame, from: number, to: number): number {
  const palm = Math.hypot(points[9].x - points[0].x, points[9].y - points[0].y) || 1;
  return (points[to].x - points[from].x) / palm;
}

/** Which way each animal looks on screen: positive for right. */
export const FACING: Record<ShapeId, (hand: HandFrame) => number> = {
  rabbit: (hand) => across(hand, 17, 5),
  dog: (hand) => across(hand, 0, 12),
  snail: (hand) => (across(hand, 0, 8) + across(hand, 0, 12)) / 2,
  swan: (hand) => (across(hand, 5, 8) + across(hand, 9, 12)) / 2,
};
