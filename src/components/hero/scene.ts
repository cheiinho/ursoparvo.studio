/**
 * The home page scene. By day the bear winds the river into a tangle; when night
 * falls the tangle comes undone and its loops go up to be the stars, and in the
 * morning they come back down to the rod. One canvas, one pencil, no pictures.
 */
import { Bear, INK, YELLOW, type Mood } from "./bear";
import {
  between, clamp01, curve, ease, mix, mixPoint, Pencil, seeded, TAU, type Point,
} from "./pencil";
import { Story, type Fish } from "./story";

/** Seconds to fall asleep and to wake up. */
const FALL_ASLEEP = 4.8;
const WAKE_UP = 3.8;
/** Points of a star, the same as of the loop of the tangle it comes from. */
const DOTS = 26;
const WATER_Y = 388;
/** Size of the fish: enough to be a meal. */
const FISH = 1.5;

type Star = {
  /** In pixels of the canvas. */
  x: number;
  y: number;
  size: number;
  /** Drawn with straight strokes. */
  sharp: boolean;
  shape: Point[];
  loop: Point[];
  delay: number;
  phase: number;
};
type Ripple = { x: number; age: number; drops: Point[] };
export type Box = { left: number; top: number; right: number; bottom: number };

/** Ways of scribbling a star without lifting the pencil. */
const SHAPES: ((random: () => number) => Point[])[] = [
  // Five points, crossing over
  () => {
    const corner = (n: number): Point => [Math.cos(((n * 2) / 5) * TAU - TAU / 4), Math.sin(((n * 2) / 5) * TAU - TAU / 4)];
    return Array.from({ length: DOTS }, (_, i) => {
      const at = (i / (DOTS - 1)) * 5;
      return mixPoint(corner(Math.floor(at)), corner(Math.floor(at) + 1), at % 1);
    });
  },
  // Strokes across one another
  () =>
    Array.from({ length: DOTS }, (_, i) => {
      const at = (i / (DOTS - 1)) * 4;
      const n = Math.min(3, Math.floor(at));
      const way = (n % 2 ? 1 : -1) * (1 - 2 * (at - n));
      const angle = (n * TAU * 3) / 8 + 0.3;
      return [Math.cos(angle) * way, Math.sin(angle) * way];
    }),
  // A knot
  (random) => {
    const from = random() * 3;
    return Array.from({ length: DOTS }, (_, i) => {
      const far = 0.45 + 0.5 * Math.sin(i * 2.1 + from);
      return [Math.cos(from + i * 0.95) * far, Math.sin(from + i * 0.95) * far];
    });
  },
  // A curl
  () =>
    Array.from({ length: DOTS }, (_, i) => {
      const u = i / (DOTS - 1);
      return [Math.cos(u * TAU * 2.3) * u, Math.sin(u * TAU * 2.3) * u];
    }),
];

export class Scene {
  private readonly pencil: Pencil;
  private readonly story = new Story();
  private readonly mood: Mood;
  private readonly bear: Bear;
  private stars: Star[] = [];
  private ripples: Ripple[] = [];
  private width = 0;
  private height = 0;
  private ratio = 1;
  /** Pixels per unit of the paper, and where its corner is. */
  private scale = 1;
  private left = 0;
  private top = 0;
  /** Where the line enters the water: always in sight. */
  private entry = -270;
  private clock = 0;
  private sinceTake = 0;
  private breathFrom = 0;
  private breathFor = 3.6;
  private breathDeep = 1;
  private untilFlick = 4;
  private untilBlink = 2.5;
  private untilMeteor = 7;
  private meteor: { x: number; y: number; long: number; way: number; share: number } | null = null;
  /** River, rod and stars are ink by day and yellow by night. */
  private yellow: boolean;
  private sinceTheme = 9;
  private wasDark: boolean;
  private tangle: Point = [-66, 146];
  /** The page opened at night: the stars come out, one by one. */
  private out: number;

  constructor(private readonly canvas: HTMLCanvasElement, context: CanvasRenderingContext2D, dark: boolean) {
    this.pencil = new Pencil(context);
    this.mood = { sleep: dark ? 1 : 0, waking: 0, breath: 0, ear: 0, lid: dark ? 1 : 0, story: this.story };
    this.bear = new Bear(this.mood);
    this.yellow = dark;
    this.wasDark = dark;
    this.out = dark ? 0 : 1;
    if (dark) this.story.morning();
  }

  /** The canvas, and the wide box (1440 by 810) that the drawing is laid out in. */
  resize(width: number, height: number, ratio: number, box: { left: number; top: number; width: number }, busy: Box[]) {
    const unit = box.width / 1440;
    this.scale = unit * 1.25;
    this.left = box.left + 655 * unit;
    this.top = box.top + 170 * unit;
    this.entry = Math.max(-270, (26 - this.left) / this.scale);
    this.pencil.weight = Math.min(1.75, Math.max(0.95, 0.85 / this.scale));
    this.canvas.width = Math.round(width * ratio);
    this.canvas.height = Math.round(height * ratio);
    this.ratio = ratio;
    this.height = height;
    // A phone's bar comes and goes: the same sky stays unless the width changed.
    if (this.width === width && this.stars.length) return;
    this.width = width;
    this.scatter(busy);
  }

  private onPaper = (x: number, y: number): Point => [(x - this.left) / this.scale, (y - this.top) / this.scale];

  private scatter(busy: Box[]) {
    const random = seeded(11);
    const ground = this.top + 340 * this.scale;
    const count = Math.round(Math.min(96, Math.max(44, (this.width * ground) / 9000)));
    const large = Math.round(count / 6);
    const apart = Math.sqrt((this.width * ground) / count);
    this.stars = [];
    for (let tries = 0; this.stars.length < count && tries < 9000; tries += 1) {
      const big = this.stars.length < large;
      const x = 12 + random() * (this.width - 24);
      const y = 12 + random() * (ground - 12);
      const [px, py] = this.onPaper(x, y);
      const size = big ? 8.5 + random() * 7 : 2.4 + random() * 3.4;
      // Not on the bear, nor on what is written over the sky, nor on one another
      const roof = px < 20 ? 240 : px < 160 ? 172 : 156 + ((px - 370) / 230) ** 2 * 170;
      if (px > -40 && px < 610 && py > roof - 26) continue;
      if (busy.some((box) => x > box.left - size - 8 && x < box.right + size + 8 && y > box.top - size - 8 && y < box.bottom + size + 8)) continue;
      if (this.stars.some((star) => Math.hypot(star.x - x, star.y - y) < apart * (big ? 1.25 : 0.55))) continue;
      const kind = big && random() < 0.5 ? 0 : 1 + Math.floor(random() * 3);
      const tilt = random() - 0.5;
      const from = random() * TAU;
      const wide = 8 + random() * 20;
      const flat = 0.6 + random() * 0.5;
      const [ox, oy] = [(random() + random() - 1) * 56, (random() + random() - 1) * 42];
      this.stars.push({
        x, y, size, sharp: kind < 2, delay: random(), phase: random() * TAU,
        shape: SHAPES[kind](random).map(([a, b]) => [a * Math.cos(tilt) - b * Math.sin(tilt), a * Math.sin(tilt) + b * Math.cos(tilt)]),
        loop: Array.from({ length: DOTS }, (_, i) => {
          const angle = from + (i / (DOTS - 1)) * TAU * 1.9;
          const a = Math.cos(angle) * wide * (1 + i / 40);
          const b = Math.sin(angle) * wide * flat * (1 + 0.25 * Math.sin(i));
          return [ox + a * Math.cos(from) - b * Math.sin(from), oy + a * Math.sin(from) + b * Math.cos(from)];
        }),
      });
    }
    // Small and large, they are wound in no order.
    this.stars.sort((a, b) => a.phase - b.phase);
  }

  /** Nothing is moving fast. */
  get calm() {
    return (this.mood.sleep === 0 || this.mood.sleep === 1) && (this.wasDark || ["wait", "ready"].includes(this.story.phase));
  }

  /** Straight to the end, for whoever asked for no motion. */
  settle(dark: boolean) {
    this.out = 1;
    // Paused with nothing half way: it stops where it is.
    if (this.wasDark === dark && (this.mood.sleep === 0 || this.mood.sleep === 1)) return;
    this.mood.sleep = dark ? 1 : 0;
    this.mood.lid = dark ? 1 : 0;
    this.mood.waking = 0;
    this.yellow = dark;
    this.wasDark = dark;
    this.sinceTheme = 9;
    this.meteor = null;
    this.story.morning();
    this.story.rest();
    this.tangle = this.onRod();
  }

  /** Middle of the tangle, when it is on the rod. */
  private onRod(): Point {
    const rod = this.bear.rod();
    return mixPoint(rod[10], rod[11], 0.4);
  }

  step(seconds: number, dark: boolean) {
    const { mood, story } = this;
    this.clock += seconds;
    this.out = clamp01(this.out + seconds / 2.4);
    if (dark !== this.wasDark) {
      this.wasDark = dark;
      this.sinceTheme = 0;
    }
    this.sinceTheme += seconds;
    // The page crosses over in a second and a half: the ink changes when it is half way.
    if (this.sinceTheme > 0.5) this.yellow = dark;

    const before = mood.sleep;
    mood.sleep = clamp01(before + (dark ? seconds / FALL_ASLEEP : -seconds / WAKE_UP));
    mood.waking += ((dark ? 0 : 1) - mood.waking) * (1 - Math.exp(-seconds * 5));
    if (mood.sleep === 1 && before < 1) story.morning();

    // The line trembles when the bear moves and all but stops when it rests.
    this.sinceTake += seconds;
    if (this.sinceTake > (mood.sleep === 1 ? 0.34 : this.calm ? 0.26 : 0.13)) {
      this.sinceTake = 0;
      this.pencil.take += 1;
    }

    const held = this.onRod();
    const { thrown } = story;
    this.tangle = [mix(held[0], this.entry, thrown), mix(held[1], WATER_Y, thrown * thrown) - Math.sin(thrown * Math.PI) * 70 * (1 - thrown)];
    story.step(seconds, !dark && mood.sleep === 0, { tangle: this.tangle, water: [this.entry, WATER_Y], mouth: this.bear.mouth });
    if (story.splash) this.splash(story.splash[0]);
    this.ripples = this.ripples.filter((ripple) => (ripple.age += seconds) < 1.5);

    this.breathe(seconds, dark);
    this.look(seconds, dark);
    this.shoot(seconds);
  }

  /** Never twice the same breath, and now and then a sigh. */
  private breathe(seconds: number, dark: boolean) {
    let share = (this.clock - this.breathFrom) / this.breathFor;
    if (share >= 1) {
      this.breathFrom = this.clock;
      this.breathFor = (dark ? 4.4 : 3) + Math.random() * 1.8;
      this.breathDeep = Math.random() < 0.14 ? 1.6 : between(0.8, 1.15);
      share = 0;
    }
    const goal = (share < 0.4 ? ease(share / 0.4) : 1 - ease((share - 0.4) / 0.5)) * this.breathDeep * (dark ? 1.2 : 0.55);
    this.mood.breath += (goal - this.mood.breath) * (1 - Math.exp(-seconds * 8));
  }

  private look(seconds: number, dark: boolean) {
    const { mood, story } = this;
    this.untilFlick -= seconds;
    if (this.untilFlick < -0.6) this.untilFlick = between(5, 15);
    const flick = this.untilFlick < 0 ? Math.abs(Math.sin(this.untilFlick * 11)) * clamp01(1 + this.untilFlick * 1.8) : 0;
    mood.ear += (flick - mood.ear) * (1 - Math.exp(-seconds * 24));

    this.untilBlink -= seconds;
    if (this.untilBlink < -0.12) this.untilBlink = Math.random() < 0.2 ? 0.16 : between(2, 6);
    const { sleep } = mood;
    let lid = this.untilBlink < 0 ? 1 : 1 - Math.min(1, story.pose.eye);
    if (dark) {
      // Heavy, open again with a start, and then shut.
      lid = sleep < 0.06 ? lid : sleep < 0.17 ? 0.8 : sleep < 0.215 ? 0.1 : sleep < 0.27 ? 0.6 : 1;
    } else if (sleep > 0) {
      // A peek first; shut again for the yawn.
      lid = sleep > 0.9 ? 1 : sleep > 0.74 ? 0.45 : sleep > 0.26 ? 1 : 0.25;
    }
    mood.lid += (clamp01(lid) - mood.lid) * (1 - Math.exp(-seconds * (sleep === 0 ? 30 : 13)));
  }

  /** Now and then a line is cast across the sky. The bear hears it. */
  private shoot(seconds: number) {
    if (this.meteor) {
      this.meteor.share += seconds / 1.6;
      if (this.meteor.share >= 1.5 || this.mood.sleep < 1) this.meteor = null;
      return;
    }
    if (this.mood.sleep < 1) return;
    this.untilMeteor -= seconds;
    if (this.untilMeteor > 0) return;
    this.untilMeteor = between(10, 24);
    this.untilFlick = 0.9;
    const way = Math.random() < 0.5 ? -1 : 1;
    this.meteor = {
      way, share: 0, long: between(0.22, 0.4) * Math.max(520, this.width * 0.7),
      x: this.width * (way < 0 ? between(0.45, 0.85) : between(0.1, 0.4)), y: this.height * between(0.08, 0.2),
    };
  }

  private splash(x: number) {
    this.ripples.push({ x, age: 0, drops: Array.from({ length: 7 }, () => [between(-75, 75), between(120, 260)]) });
  }

  /** The bear and the river alone, as in the pictures shown before the canvas is ready. */
  drawStill() {
    this.stars = this.yellow ? [] : this.stars;
    this.draw();
  }

  draw() {
    const { pencil, story } = this;
    const { context } = pencil;
    const k = this.ratio * this.scale;
    context.setTransform(1, 0, 0, 1, 0, 0);
    context.clearRect(0, 0, this.canvas.width, this.canvas.height);
    context.setTransform(k, 0, 0, k, this.left * this.ratio, this.top * this.ratio);
    context.lineCap = "round";
    context.lineJoin = "round";
    const ink = this.yellow ? YELLOW : INK;
    this.river(ink);
    this.sky(ink);
    this.line(ink);
    const eating = story.fish !== null && story.phase === "eat";
    if (story.fish && !eating) this.fish(story.fish);
    this.bear.draw(pencil, ink, () => {
      if (story.fish && eating) this.fish(story.fish);
    });
  }

  /** Each stroke of the river has its own pace. Wound by the bear, it goes stroke by stroke. */
  private river(ink: string) {
    const random = seeded(4);
    const wound = this.story.wound * (1 - ease(this.story.thrown * 4 - 3)) * (1 - ease(this.mood.sleep * 2.2 - 0.9));
    for (let i = 0; i < 26; i += 1) {
      const [u, y, wide, phase, pace] = [random(), 376 + random() * 32, 40 + random() * 110, random() * TAU, 0.3 + random() * 0.5];
      const x = mix(-500, 560, u);
      // What is nearest the line goes last, and comes back first.
      const far = clamp01(Math.abs(x + wide / 2 - this.entry) / 700);
      const left = clamp01((1.12 - wound * 1.05 - far * 0.9 * wound) * 3.2);
      if (left <= 0.03) continue;
      const from = x + Math.sin(this.clock * pace * 0.5 + phase) * 12;
      const long = wide * (0.8 + 0.2 * Math.sin(this.clock * pace + phase)) * left;
      this.pencil.line(
        curve([[from, y], [from + long * 0.3, y - 3], [from + long * 0.65, y + 2], [from + long, y - 1]], 5), 1.5, ink, 120 + i,
      );
    }
    for (const { x, age, drops } of this.ripples) {
      const share = age / 1.5;
      for (const side of [-1, 1]) {
        const at = x + side * (10 + ease(share) * 70);
        const long = 34 * (1 - share);
        this.pencil.line(curve([[at - long / 2, WATER_Y + 3], [at, WATER_Y - 2], [at + long / 2, WATER_Y + 3]], 4), 1.5, ink, 400 + side);
      }
      drops.forEach(([vx, vy], i) => {
        const [dx, dy] = [x + vx * age, WATER_Y - vy * age + 330 * age * age];
        if (dy < WATER_Y) this.pencil.line([[dx, dy], [dx + 1.5, dy + 5]], 1.8, ink, 420 + i, { shake: 0.3 });
      });
    }
  }

  private sky(ink: string) {
    const { stars, story, pencil } = this;
    const { sleep } = this.mood;
    stars.forEach((star, i) => {
      const flight = ease((sleep - star.delay * 0.42 - 0.03) / 0.5);
      // Loops not yet wound come straight from the rod.
      const wound = ease(story.wound * stars.length - i) * story.afloat;
      const size = Math.max(wound, flight);
      if (size < 0.02) return;
      const [sx, sy] = this.onPaper(star.x, star.y);
      const x = mix(this.tangle[0], sx, flight);
      const y = mix(this.tangle[1], sy, flight) - Math.sin(flight * Math.PI) * 46;
      // Up there each one is gone over in its own time: that is how they twinkle
      const up = flight === 1;
      const twinkle = 1 + 0.17 * Math.sin(this.clock * (0.5 + star.delay) + star.phase);
      const wide = (star.size * twinkle * ease(this.out * 1.6 - star.delay * 0.6)) / this.scale;
      if (up && wide < 0.2) return;
      const points = star.shape.map((point, n): Point => {
        const loop = star.loop[n];
        return [x + mix(loop[0] * size, point[0] * wide, flight), y + mix(loop[1] * size, point[1] * wide, flight)];
      });
      pencil.line(star.sharp && flight > 0.9 ? points : curve(points, 3), up && star.size > 8 ? 2.1 : 1.6, ink, 300 + i, {
        shake: up ? Math.min(1.2, wide * 0.15) : 0.8,
        run: 26,
        take: up ? Math.floor(this.clock * (0.6 + star.delay * 0.9) + star.phase) : undefined,
      });
    });
    if (this.meteor) {
      const { x, y, long, way, share } = this.meteor;
      const [from, to] = [clamp01(share - 0.5), clamp01(share)];
      if (to > from) {
        const line = Array.from({ length: 24 }, (_, i): Point => {
          const u = mix(from, to, i / 23);
          return this.onPaper(x + way * u * long, y + u * long * 0.42 + Math.sin(u * 21) * 4 * (1 - u * 0.5));
        });
        pencil.line(line, 2, ink, 95, { shake: 0.8 });
      }
    }
  }

  /** From the rod to the river, or to whatever has bitten. */
  private line(ink: string) {
    const { story, mood, tangle } = this;
    const water: Point = [this.entry, WATER_Y];
    const rod = this.bear.rod();
    const tip = rod[rod.length - 1];
    let from = tangle;
    let to = water;
    let slack = 26 + Math.sin(this.clock * 0.7) * 7;
    if (story.phase === "bite") slack = 3;
    else if (story.fish) {
      if (story.phase === "eat") return;
      const { at, angle } = story.fish;
      to = [at[0] + Math.cos(angle) * 30 * FISH, at[1] + Math.sin(angle) * 30 * FISH];
      slack = 2;
    } else if (story.phase === "hang" || story.phase === "eat" || (story.phase === "shake" && story.thrown === 0)) return;
    else if (story.phase === "shake") {
      from = tip;
      to = tangle;
      slack = 14;
    }
    const left = 1 - ease(mood.sleep * 9);
    if (left <= 0) return;
    // After the first cast of the round the line hangs from the tip until there is something wound.
    if (story.phase === "wait") from = mixPoint(tip, tangle, ease(story.wound / 0.12));
    const line = Array.from({ length: 21 }, (_, i): Point => {
      const u = (i / 20) * left;
      const [x, y] = mixPoint(from, to, u);
      return [x, y + Math.sin(u * Math.PI) * slack];
    });
    this.pencil.line(line, 1.6, ink, 90);
  }

  private fish({ at, angle }: Fish) {
    const [cos, sin] = [Math.cos(angle) * FISH, Math.sin(angle) * FISH];
    const wag = Math.sin(this.clock * 15) * 2.5;
    const place = ([x, y]: Point): Point => {
      const bent = y + ((x - 10) / 30) ** 2 * wag * (x < 10 ? 1 : 0);
      return [at[0] + x * cos - bent * sin, at[1] + x * sin + bent * cos];
    };
    const body = curve(([[30, 0], [18, -9], [0, -11], [-20, -4], [-36, -13], [-33, 0], [-36, 12], [-20, 4], [0, 10], [18, 8], [30, 0]] as Point[]).map(place), 4);
    this.pencil.fill(body, YELLOW);
    this.pencil.line(body, 2, INK, 500, { shake: 0.8 });
    const scales = Array.from({ length: 46 }, (_, i): Point => place([12 - i * 0.7 + Math.cos(i * 0.8) * 4, -5 + Math.sin(i * 0.8) * 3.4]));
    this.pencil.line(scales, 1.2, INK, 501, { shake: 0.4, run: 24 });
    const eye = place([21, -2]);
    this.pencil.line([eye, [eye[0] + 0.6, eye[1] + 0.6]], 3.2, INK, 502, { shake: 0 });
  }
}
