import { PUPPETS } from "./index";
import { FACING, type ShapeId } from "./facing";
import { distance, features, ramp } from "./features";
import { apparentScale, drawHandShadow } from "./handShadow";
import { jawOpening } from "./jaw";
import { toHandFrame, type HandFrame, type Point } from "./handFrame";

type Triple = [number, number, number];
export type PuppetRecording = { aspect: number; frames: { t: number; l: Triple[]; w: Triple[] }[] };

const point = ([x, y, z]: Triple): Point => ({ x, y, z });

/** Plays forwards then backwards, so the loop has no jump. */
export function handAt({ frames, aspect }: PuppetRecording, ms: number): HandFrame {
  const length = frames[frames.length - 1].t;
  const phase = ms % (length * 2);
  const t = phase < length ? phase : length * 2 - phase;
  const next = Math.max(1, frames.findIndex((f) => f.t >= t));
  const [a, b] = [frames[next - 1], frames[next]];
  const k = Math.min(1, Math.max(0, (t - a.t) / (b.t - a.t)));
  const mix = (from: Triple[], to: Triple[]) =>
    from.map((p, i) => point(p.map((v, axis) => v + (to[i][axis] - v) * k) as Triple));
  return toHandFrame({ landmarks: mix(a.l, b.l), worldLandmarks: mix(a.w, b.w), handedness: "", score: 1 }, aspect);
}

/**
 * Paints white where the hand blocks the light and black elsewhere.
 * `morph` runs from the plain hand (0) to the animal (1).
 */
export function paint(
  ctx: CanvasRenderingContext2D,
  layer: CanvasRenderingContext2D,
  recording: PuppetRecording,
  shape: ShapeId,
  morph: number,
  ms: number,
) {
  const { width, height } = ctx.canvas;
  const hand = handAt(recording, ms);
  const palm = distance(hand.world[0], hand.world[9]);
  const perMetre = apparentScale(hand);
  // Size and place every hand alike, wherever it was in the camera picture.
  const unit = height * 0.33;
  const scale = unit / (perMetre * palm);
  const facing = FACING[shape](hand) >= 0 ? 1 : -1;
  const wrist = hand.points[0];
  const origin = { x: width / 2 - facing * unit * (shape === "rabbit" ? 0.1 : 0.8), y: height * 0.86 };
  const points = hand.points.map((p) => ({ x: origin.x + (p.x - wrist.x) * scale, y: origin.y + (p.y - wrist.y) * scale }));
  const pxPerMetre = perMetre * scale;

  for (const target of [ctx, layer]) {
    target.globalAlpha = 1;
    target.fillStyle = "#000";
    target.fillRect(0, 0, width, height);
    target.fillStyle = "#fff";
  }
  drawHandShadow(ctx, points, pxPerMetre, height);
  if (morph <= 0) return;
  PUPPETS[shape](layer, {
    points,
    pxPerMetre,
    unit,
    facing,
    features: features(hand),
    jaw: jawOpening(hand),
    bottom: height,
    detail: ramp(morph, 0.65, 1),
    seconds: ms / 1000,
  });
  ctx.globalAlpha = ramp(morph, 0, 1);
  ctx.drawImage(layer.canvas, 0, 0);
  ctx.globalAlpha = 1;
}
