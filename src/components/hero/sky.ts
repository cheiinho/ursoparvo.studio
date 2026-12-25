/**
 * The night sky: stars that turn slowly round a pole, as they do, each with its
 * own twinkle, a faint Milky Way and a shooting star every few seconds.
 */

type Star = {
  /** Round the pole. */
  angle: number;
  distance: number;
  size: number;
  light: number;
  colour: string;
  /** Twinkle: how fast, how much, and from where. */
  pace: number;
  depth: number;
  phase: number;
  /** When it comes out, from 0 to 1 of nightfall. */
  dusk: number;
};

type Meteor = { x: number; y: number; angle: number; length: number; age: number; life: number };

const TURN = 0.0042; // radians per second: seen to move, never to spin
/** Slope of the Milky Way when the page opens. */
const BAND = -0.55;
const COLOURS = ["#ffffff", "#ffffff", "#fffde0", "#ffffb0", "#ffff50"];
const TAU = Math.PI * 2;

const between = (from: number, to: number) => from + Math.random() * (to - from);
const clamp01 = (value: number) => Math.min(1, Math.max(0, value));
/** Close to a bell curve, from -1 to 1. */
const bell = () => (Math.random() + Math.random() + Math.random()) / 1.5 - 1;

export class Sky {
  private stars: Star[] = [];
  private meteors: Meteor[] = [];
  private width = 0;
  private height = 0;
  private pole = { x: 0, y: 0 };
  private clock = 0;
  private night: number;
  private nextMeteor = 1.6;
  private drift = { x: 0, y: 0 };
  /** Where the pointer asks the sky to lean, from -1 to 1. */
  lean = { x: 0, y: 0 };

  constructor(
    private readonly canvas: HTMLCanvasElement,
    dark: boolean,
  ) {
    this.night = dark ? 1 : 0;
  }

  resize(width: number, height: number, ratio: number) {
    this.canvas.width = Math.round(width * ratio);
    this.canvas.height = Math.round(height * ratio);
    this.canvas.getContext("2d")?.setTransform(ratio, 0, 0, ratio, 0, 0);
    // A phone's bar comes and goes: the same sky stays unless the size really changed.
    if (this.width === width && Math.abs(this.height - height) < 120) {
      this.height = height;
      return;
    }
    this.width = width;
    this.height = height;
    this.pole = { x: width * 0.66, y: height * 0.3 };
    this.fill();
  }

  private fill() {
    const reach = Math.hypot(this.width * 0.7, this.height * 0.75) + 40;
    const area = Math.PI * reach * reach;
    const count = Math.min(2400, Math.round(area / 1000));
    const dust = Math.min(2200, Math.round(area / 1000));
    const star = (angle: number, distance: number, light: number, size: number): Star => ({
      angle,
      distance,
      light,
      size,
      colour: COLOURS[Math.floor(Math.random() * COLOURS.length)],
      pace: between(0.7, 2.6),
      depth: between(0.35, 0.95),
      phase: between(0, TAU),
      dusk: clamp01(0.85 - light * 0.7 + between(-0.1, 0.15)),
    });
    this.stars = Array.from({ length: count }, () => {
      // Many faint stars, few bright ones, as in a real sky.
      const light = 0.36 + 0.64 * Math.random() ** 6;
      return star(between(0, TAU), Math.sqrt(Math.random()) * reach, light, between(0.35, 0.6) + light ** 1.6 * 1.25);
    });
    // The Milky Way: a band that crosses the disc, denser along its middle.
    for (let i = 0; i < dust; i += 1) {
      const along = between(-1, 1) * reach;
      const across = bell() * reach * 0.17 + reach * 0.16;
      this.stars.push(
        star(Math.atan2(across, along) + BAND, Math.hypot(along, across), between(0.12, 0.5), between(0.35, 0.7)),
      );
    }
    this.stars.sort((a, b) => a.light - b.light);
  }

  get hidden() {
    return this.night <= 0;
  }

  settle(dark: boolean) {
    this.night = dark ? 1 : 0;
    this.meteors = [];
  }

  step(seconds: number, dark: boolean) {
    this.clock += seconds;
    this.night = clamp01(this.night + (dark ? seconds / 2.6 : -seconds / 0.7));
    const follow = 1 - Math.exp(-seconds * 2);
    this.drift.x += (this.lean.x - this.drift.x) * follow;
    this.drift.y += (this.lean.y - this.drift.y) * follow;

    this.meteors = this.meteors.filter((meteor) => (meteor.age += seconds) < meteor.life);
    if (!dark || this.night < 1) return;
    this.nextMeteor -= seconds;
    if (this.nextMeteor > 0) return;
    this.nextMeteor = between(3, 7);
    const leftwards = Math.random() < 0.5;
    const slope = between(0.3, 0.62);
    this.meteors.push({
      x: this.width * (leftwards ? between(0.45, 0.95) : between(0.05, 0.55)),
      y: this.height * between(0.08, 0.35),
      angle: leftwards ? Math.PI - slope : slope,
      length: between(110, 210),
      age: 0,
      life: between(0.8, 1.25),
    });
  }

  draw() {
    const context = this.canvas.getContext("2d");
    if (!context) return;
    const { width, height } = this;
    context.clearRect(0, 0, width, height);
    if (this.hidden) return;

    const turned = this.clock * TURN;
    this.haze(context, turned);
    for (const star of this.stars) {
      const out = clamp01((this.night - star.dusk) / 0.15);
      if (out === 0) continue;
      const angle = star.angle + turned;
      const near = star.light * 9;
      const x = this.pole.x + Math.cos(angle) * star.distance - this.drift.x * near;
      const y = this.pole.y + Math.sin(angle) * star.distance - this.drift.y * near;
      if (x < -8 || x > width + 8 || y < -8 || y > height) continue;
      // Air is thicker near the ground: stars fade towards the river.
      const horizon = clamp01((height - y) / (height * 0.3));
      const wave = Math.sin(this.clock * star.pace + star.phase) * Math.sin(this.clock * star.pace * 0.61 + star.phase * 2);
      const light = star.light * out * horizon * (1 - star.depth * (0.5 + 0.5 * wave));
      context.globalAlpha = clamp01(light * 1.15);
      context.fillStyle = star.colour;
      if (star.size < 0.95) {
        context.fillRect(x, y, star.size * 1.5, star.size * 1.5);
        continue;
      }
      context.beginPath();
      context.arc(x, y, star.size, 0, TAU);
      context.fill();
      if (star.light > 0.72) this.glow(context, x, y, star, light);
    }
    for (const meteor of this.meteors) this.trail(context, meteor);
    context.globalAlpha = 1;
  }

  /** The light of the stars too faint to see, along the Milky Way. */
  private haze(context: CanvasRenderingContext2D, turned: number) {
    const reach = Math.hypot(this.width, this.height);
    const middle = Math.hypot(this.width * 0.7, this.height * 0.75) * 0.16;
    context.save();
    context.globalAlpha = clamp01(this.night * 1.6 - 0.6);
    context.translate(this.pole.x, this.pole.y);
    context.rotate(BAND + turned);
    const wide = reach * 0.16;
    const light = context.createLinearGradient(0, middle - wide, 0, middle + wide);
    light.addColorStop(0, "rgb(255 255 200 / 0)");
    light.addColorStop(0.35, "rgb(255 255 200 / 0.035)");
    light.addColorStop(0.5, "rgb(255 255 200 / 0.065)");
    light.addColorStop(0.65, "rgb(255 255 200 / 0.035)");
    light.addColorStop(1, "rgb(255 255 200 / 0)");
    context.fillStyle = light;
    context.fillRect(-reach, middle - wide, reach * 2, wide * 2);
    context.restore();
    // It dims towards the river, like the stars.
    const ground = context.createLinearGradient(0, this.height * 0.55, 0, this.height);
    ground.addColorStop(0, "rgb(0 0 0 / 0)");
    ground.addColorStop(1, "rgb(0 0 0 / 1)");
    context.globalCompositeOperation = "destination-out";
    context.fillStyle = ground;
    context.fillRect(0, this.height * 0.55, this.width, this.height * 0.45 + 1);
    context.globalCompositeOperation = "source-over";
  }

  /** A soft halo and four thin rays that breathe with the twinkle. */
  private glow(context: CanvasRenderingContext2D, x: number, y: number, star: Star, light: number) {
    context.globalAlpha = light * 0.1;
    for (const radius of [2.6, 4.6]) {
      context.beginPath();
      context.arc(x, y, star.size * radius, 0, TAU);
      context.fill();
    }
    const ray = star.size * (1.5 + (star.light - 0.6) * 22 * light);
    context.globalAlpha = light * 0.55;
    for (const [dx, dy] of [[ray, 0.35], [0.35, ray]]) {
      context.beginPath();
      context.ellipse(x, y, dx, dy, 0, 0, TAU);
      context.fill();
    }
  }

  private trail(context: CanvasRenderingContext2D, meteor: Meteor) {
    const share = meteor.age / meteor.life;
    const gone = meteor.length * 2.6 * (1 - (1 - share) ** 2);
    const tail = Math.min(gone, meteor.length);
    const cos = Math.cos(meteor.angle);
    const sin = Math.sin(meteor.angle);
    const x = meteor.x + cos * gone;
    const y = meteor.y + sin * gone;
    const line = context.createLinearGradient(x, y, x - cos * tail, y - sin * tail);
    line.addColorStop(0, "#ffffff");
    line.addColorStop(0.25, "rgb(255 255 160 / 0.6)");
    line.addColorStop(1, "rgb(255 255 80 / 0)");
    context.globalAlpha = Math.sin(Math.PI * Math.min(1, share * 1.05)) * clamp01((this.height - y) / 80);
    context.strokeStyle = line;
    context.lineWidth = 1.6;
    context.lineCap = "round";
    context.beginPath();
    context.moveTo(x, y);
    context.lineTo(x - cos * tail, y - sin * tail);
    context.stroke();
  }
}
