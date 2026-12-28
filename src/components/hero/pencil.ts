/**
 * The pencil. Everything on the home page is drawn with it, the bear, the river
 * and the stars, so it all comes from the same hand.
 */

export type Point = [number, number];

export const TAU = Math.PI * 2;
export const clamp01 = (value: number) => Math.min(1, Math.max(0, value));
export const mix = (from: number, to: number, share: number) => from + (to - from) * share;
export const between = (from: number, to: number, random = Math.random) => from + random() * (to - from);
export const ease = (value: number) => {
  const x = clamp01(value);
  return x * x * (3 - 2 * x);
};
/** Up from 0 and back, between two moments. */
export const bump = (value: number, from: number, to: number) =>
  Math.sin(clamp01((value - from) / (to - from)) * Math.PI);

/** The same numbers for the same seed, so a drawing can be repeated. */
export function seeded(seed: number): () => number {
  let state = seed | 0;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const mixPoint = (a: Point, b: Point, share: number): Point => [mix(a[0], b[0], share), mix(a[1], b[1], share)];

/** A smooth line through every point. */
export function curve(points: readonly Point[], steps = 6): Point[] {
  const out: Point[] = [];
  for (let i = 0; i < points.length - 1; i += 1) {
    const b = points[i];
    const c = points[i + 1];
    const a = points[i - 1] ?? b;
    const d = points[i + 2] ?? c;
    for (let k = 0; k < steps; k += 1) {
      const t = k / steps;
      const on = (j: 0 | 1) =>
        0.5 *
        (2 * b[j] +
          (c[j] - a[j]) * t +
          (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t +
          (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t * t * t);
      out.push([on(0), on(1)]);
    }
  }
  out.push(points[points.length - 1]);
  return out;
}

/** Where a path is at a share of its points. */
export function along(points: readonly Point[], share: number): Point {
  const x = clamp01(share) * (points.length - 1);
  const i = Math.min(points.length - 2, Math.floor(x));
  return mixPoint(points[i], points[i + 1], x - i);
}

type Stroke = {
  /** How far the hand strays, in units of the drawing. */
  shake?: number;
  /** Points drawn with the same pressure. */
  run?: number;
  /** Which redrawing this is; by default the one everything shares. */
  take?: number;
};

export class Pencil {
  /** Goes up each time the drawing is gone over again. */
  take = 0;
  /** Thicker on small screens, where a thin line would vanish. */
  weight = 1;

  constructor(readonly context: CanvasRenderingContext2D) {}

  /** A line by hand: it strays a little and the pressure changes on the way. */
  line(points: readonly Point[], width: number, colour: string, seed: number, stroke: Stroke = {}) {
    if (points.length < 2) return;
    const { context } = this;
    const { shake = 1.2, run = 9, take = this.take } = stroke;
    const random = seeded(seed * 131 + take * 977);
    const a = random() * 9;
    const b = random() * 9;
    const pace = 0.3 + random() * 0.3;
    const pressure = seeded(seed)() * 9;
    context.strokeStyle = colour;
    context.beginPath();
    for (let i = 0; i < points.length; i += 1) {
      const x = points[i][0] + Math.sin(i * pace + a) * shake;
      const y = points[i][1] + Math.cos(i * pace * 0.8 + b) * shake;
      if (i === 0) context.moveTo(x, y);
      else context.lineTo(x, y);
      if (i === points.length - 1 || (i > 0 && i % run === 0)) {
        context.lineWidth = width * this.weight * (0.72 + 0.5 * Math.abs(Math.sin(i * 0.16 + pressure)));
        context.stroke();
        context.beginPath();
        context.moveTo(x, y);
      }
    }
  }

  fill(points: readonly Point[], colour: string) {
    const { context } = this;
    context.fillStyle = colour;
    context.beginPath();
    for (const [x, y] of points) context.lineTo(x, y);
    context.closePath();
    context.fill();
  }
}
