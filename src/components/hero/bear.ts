/**
 * The bear, as lines. Every line is given twice, sitting and asleep, with the
 * same points, so one drawing goes all the way from one to the other. What the
 * bear does by day, and its breath, move the points and never a picture.
 */
import type { Story } from "./story";
import {
  along, bump, clamp01, curve, ease, mix, mixPoint, seeded, TAU, type Pencil, type Point,
} from "./pencil";

export const YELLOW = "#ffff50";
export const INK = "#0a0a0a";

type Two = readonly [sitting: Point[], asleep: Point[]];
type LineName = "back" | "base" | "chest" | "haunch" | "foot" | "head" | "arm" | "ear" | "farEar" | "jaw";

const LINES: Record<LineName, Two> = {
  back: [
    [[206, 86], [262, 48], [335, 18], [405, 48], [475, 118], [535, 212], [562, 312], [548, 394]],
    [[140, 232], [200, 214], [290, 172], [375, 160], [462, 186], [540, 250], [576, 330], [556, 396]],
  ],
  base: [
    [[548, 394], [450, 397], [340, 394], [262, 394]],
    [[556, 396], [450, 398], [330, 396], [150, 397]],
  ],
  chest: [
    [[262, 394], [226, 330], [208, 262], [190, 190]],
    [[150, 397], [140, 380], [140, 340], [130, 300]],
  ],
  haunch: [
    [[352, 392], [362, 322], [418, 268], [482, 282], [516, 340], [512, 390]],
    [[362, 395], [374, 342], [430, 308], [492, 320], [526, 360], [520, 394]],
  ],
  foot: [
    [[262, 340], [232, 352], [196, 372], [184, 392], [262, 396]],
    [[262, 378], [232, 382], [206, 388], [196, 396], [262, 398]],
  ],
  head: [
    [[214, 96], [186, 62], [142, 62], [108, 100], [98, 136], [62, 156], [58, 182], [84, 198], [140, 204], [196, 208], [232, 186]],
    [[150, 250], [124, 212], [82, 216], [50, 252], [40, 288], [6, 312], [4, 338], [30, 352], [86, 356], [140, 354], [176, 330]],
  ],
  jaw: [
    [[176, 176], [120, 184], [74, 180], [70, 190], [92, 200], [140, 204], [184, 200]],
    [[120, 326], [66, 338], [20, 334], [16, 344], [38, 354], [86, 357], [130, 350]],
  ],
  arm: [
    [[300, 236], [240, 250], [170, 262], [118, 272], [98, 292], [112, 314], [170, 324], [250, 338], [318, 312]],
    [[292, 318], [240, 338], [160, 344], [70, 346], [18, 358], [20, 388], [80, 398], [200, 398], [300, 378]],
  ],
  ear: [
    [[176, 76], [166, 50], [184, 34], [208, 42], [214, 78]],
    [[108, 224], [96, 200], [112, 182], [138, 190], [146, 226]],
  ],
  farEar: [
    [[126, 80], [122, 58], [138, 46], [158, 62]],
    [[62, 238], [56, 214], [72, 204], [94, 218]],
  ],
};

/** Loops round a line, wide where the fur is dark: the gesture of the tangle. */
type Patch = { on: LineName; way: Two; wide: number[]; turns: number; times: number; width: number };

const PATCHES: Patch[] = [
  // Neck to belly: the dark side of the bear, in one sweep.
  { on: "back", way: [[[214, 150], [250, 182], [256, 236]], [[150, 300], [196, 312], [228, 330]]], wide: [30, 38, 28], turns: 0.17, times: 2, width: 1.4 },
  { on: "back", way: [[[336, 50], [314, 112], [288, 176], [264, 236]], [[366, 190], [312, 214], [270, 262], [236, 318]]], wide: [30, 42, 48, 36], turns: 0.13, times: 3, width: 1.5 },
  { on: "back", way: [[[446, 122], [396, 84], [340, 52]], [[474, 218], [412, 198], [356, 186]]], wide: [7, 24, 30], turns: 0.11, times: 2, width: 1.4 },
  { on: "back", way: [[[376, 258], [340, 310], [300, 364]], [[370, 330], [346, 350], [312, 374]]], wide: [22, 40, 36], turns: 0.14, times: 3, width: 1.5 },
  { on: "foot", way: [[[200, 387], [250, 372]], [[208, 393], [250, 388]]], wide: [7, 16], turns: 0.16, times: 2, width: 1.3 },
  { on: "head", way: [[[178, 192], [204, 174], [230, 158]], [[116, 344], [142, 324], [166, 304]]], wide: [6, 22, 36], turns: 0.12, times: 2, width: 1.3 },
  { on: "ear", way: [[[190, 54], [196, 70]], [[118, 202], [126, 216]]], wide: [9, 10], turns: 0.4, times: 2, width: 1.3 },
  { on: "arm", way: [[[110, 294], [134, 306], [168, 314]], [[28, 374], [56, 386], [104, 388]]], wide: [14, 13, 6], turns: 0.13, times: 2, width: 1.3 },
];

/** Loops worked out once: a share of the way, and a distance from it in widths. */
const LOOPS = PATCHES.map((patch, index) => {
  const long = patch.way[0].slice(1).reduce((sum, [x, y], i) => sum + Math.hypot(x - patch.way[0][i][0], y - patch.way[0][i][1]), 0);
  return Array.from({ length: patch.times }, (_, time) => {
    const random = seeded(index * 97 + time * 31 + 7);
    const steps = 14;
    const count = Math.round(Math.max(3, long * patch.turns) * steps);
    let angle = random() * TAU;
    let [size, x, y] = [0.6, 0, 0];
    let [nextSize, nextX, nextY] = [size, x, y];
    return Array.from({ length: count + 1 }, (_, i) => {
      if (i % steps === 0) {
        nextSize = 0.3 + random() * 0.62;
        nextX = (random() - 0.5) * 1.15;
        nextY = (random() - 0.5) * 0.9;
      }
      size += (nextSize - size) * 0.1;
      x += (nextX - x) * 0.1;
      y += (nextY - y) * 0.1;
      angle += TAU / steps;
      const across = Math.cos(angle) * size;
      const down = Math.sin(angle) * size * 1.25;
      return [i / count, x + across * 0.85 - down * 0.4, y + across * 0.3 + down * 0.9] as const;
    });
  });
});

/**
 * The coat: short strokes that follow the fur. Each group fills a patch between
 * four corners, given twice like the lines, and leans its own way.
 */
type Coat = { on: LineName; count: number; corners: Two; lean: number; long: [number, number]; width: number };

const COAT: Coat[] = [
  // Off the dark of the shoulder, down the back
  { on: "back", count: 74, corners: [[[372, 74], [474, 146], [522, 330], [336, 228]], [[420, 200], [508, 246], [540, 350], [336, 300]]], lean: 1, long: [14, 34], width: 1.35 },
  { on: "back", count: 20, corners: [[[262, 60], [326, 34], [300, 150], [250, 140]], [[204, 222], [300, 180], [280, 270], [190, 290]]], lean: 1.9, long: [14, 28], width: 1.3 },
  { on: "haunch", count: 34, corners: [[[392, 300], [478, 300], [504, 376], [368, 376]], [[402, 334], [486, 334], [514, 382], [380, 384]]], lean: 1.9, long: [12, 28], width: 1.25 },
  { on: "head", count: 18, corners: [[[126, 82], [190, 92], [196, 160], [122, 170]], [[70, 234], [128, 240], [130, 312], [66, 324]]], lean: 0.9, long: [7, 15], width: 1.15 },
  { on: "arm", count: 26, corners: [[[150, 276], [290, 250], [300, 306], [160, 316]], [[90, 356], [280, 336], [290, 370], [100, 390]]], lean: 2.75, long: [12, 30], width: 1.25 },
];

const HAIRS = COAT.flatMap((coat, group) => {
  const random = seeded(group * 41 + 3);
  const inside = ([a, b, c, d]: Point[], u: number, v: number) => mixPoint(mixPoint(a, b, u), mixPoint(d, c, u), v);
  return Array.from({ length: coat.count }, (_, i) => {
    // Spread over the patch, but never in rows
    const [u, v] = [(i * 0.618 + random() * 0.14) % 1, (i + random()) / coat.count];
    const angle = coat.lean + (random() - 0.5) * 0.6;
    const long = mix(...coat.long, random() ** 1.5);
    const bend = (random() - 0.3) * 0.5;
    return {
      on: coat.on,
      width: coat.width,
      sitting: inside(coat.corners[0], u, v),
      asleep: inside(coat.corners[1], u, v),
      stroke: [0, 0.5, 1].map((t): Point => [Math.cos(angle + bend * t) * long * t, Math.sin(angle + bend * t) * long * t]),
    };
  });
});

/** Some parts set off before others. */
const LAG: Partial<Record<LineName, number>> = { arm: 0.05, head: 0.16, jaw: 0.16, ear: 0.19, farEar: 0.19, foot: 0.3 };
const onHead = (name: LineName) => name === "head" || name === "jaw" || name === "ear" || name === "farEar";

export type Mood = {
  /** From sitting (0) to asleep (1). */
  sleep: number;
  /** From falling asleep (0) to waking up (1): the two ways are not the same. */
  waking: number;
  breath: number;
  ear: number;
  /** How closed the eye is. */
  lid: number;
  story: Story;
};

export class Bear {
  constructor(private readonly mood: Mood) {}

  /** How far a part is on its way to sleep. */
  private rest(name: LineName) {
    const way = clamp01(this.mood.sleep * 1.5 - 0.22 - (LAG[name] ?? 0.1));
    // The weight lands, gives a little and settles.
    return ease(way) + bump(way, 0.8, 1) * 0.018;
  }

  private place([x0, y0]: Point, name: LineName): Point {
    let [x, y] = [x0, y0];
    const { sleep, waking, breath, ear, story: { pose } } = this.mood;
    const day = 1 - this.rest("back");
    const above = clamp01((396 - y) / 220);

    if (onHead(name)) {
      if (name === "jaw") {
        const yawn = bump(sleep, 0.2, 0.62) * waking;
        const open = Math.max(0, Math.max(pose.jaw * day, yawn));
        const hinge = mixPoint([172, 184], [114, 334], this.rest("head"));
        const [cos, sin] = [Math.cos(-open * 0.42), Math.sin(-open * 0.42)];
        const [dx, dy] = [x - hinge[0], y - hinge[1]];
        [x, y] = [hinge[0] + dx * cos - dy * sin, hinge[1] + dx * sin + dy * cos - (1 - open) * 5];
      }
      if (name === "ear" && ear) {
        const tip = clamp01((mix(84, 230, this.rest("ear")) - y) / 40);
        x += ear * 8 * tip;
        y += ear * 5 * tip;
      }
      // Falling asleep it nods, catches itself, and nods again. Waking, it lifts its nose and yawns.
      const nod = (bump(sleep, 0.05, 0.19) * 0.09 + bump(sleep, 0.2, 0.33) * 0.15) * (1 - waking);
      const stretch = bump(sleep, 0.18, 0.7) * waking;
      const angle = pose.headTurn * day - nod + stretch * 0.2;
      const neck = mixPoint([222, 150], [160, 300], this.rest("head"));
      const [cos, sin] = [Math.cos(angle), Math.sin(angle)];
      const [dx, dy] = [x - neck[0], y - neck[1]];
      x = neck[0] + dx * cos - dy * sin + pose.headX * day;
      y = neck[1] + dx * sin + dy * cos + pose.headY * day + nod * 40 - stretch * 10 - breath * 1.6;
    } else if (name === "arm") {
      const hand = clamp01((300 - x) / 200);
      const stretch = bump(sleep, 0.3, 0.92) * waking;
      x += pose.handX * day * hand - stretch * 24 * hand;
      y += pose.handY * day * hand;
    } else {
      // Arching the back is how a bear gets up.
      const stretch = bump(sleep, 0.35, 0.95) * waking;
      y -= stretch * 24 * above * Math.exp(-(((x - 440) / 110) ** 2));
      x += pose.lean * day * above * 6;
    }
    if (name !== "arm" && !onHead(name)) {
      x += breath * (x - 330) * 0.012 * above;
      y -= breath * 7 * above * Math.exp(-(((x - 390) / 190) ** 2));
    }
    return [x, y];
  }

  private points(name: LineName): Point[] {
    const share = this.rest(name);
    const [sitting, asleep] = LINES[name];
    return curve(sitting.map((point, i) => this.place(mixPoint(point, asleep[i], share), name)));
  }

  /** Something on a part, from its two places. */
  private on(name: LineName, sitting: Point, asleep: Point): Point {
    return this.place(mixPoint(sitting, asleep, this.rest(name)), name);
  }

  get mouth(): Point {
    return this.on("head", [70, 186], [14, 340]);
  }

  /** The rod, from the butt to the tip. */
  rod(): Point[] {
    const { sleep, story: { pose } } = this.mood;
    const fall = ease(clamp01(sleep * 1.7 - 0.45));
    const day = 1 - fall;
    const angle = pose.rod * day;
    const [cos, sin] = [Math.cos(-angle), Math.sin(-angle)];
    const held = ([x, y]: Point): Point => {
      const [dx, dy] = [x - 112, y - 284];
      return [112 + dx * cos - dy * sin + pose.handX * day, 284 + dx * sin + dy * cos + pose.handY * day];
    };
    // The tip falls first and lands on the water; the paw lets go last.
    const butt = mixPoint(held([140, 308]), [40, 397], ease(fall * fall));
    const tip = mixPoint(held([-118, 106]), [-230, 403], fall * fall);
    const settle = bump(sleep, 0.84, 1) * -4 * (1 - this.mood.waking);
    return Array.from({ length: 15 }, (_, i) => {
      const u = i / 14;
      const [x, y] = mixPoint(butt, tip, u);
      const give = (Math.sin(u * Math.PI) * -9 + Math.sin(u * 17) * 2) * mix(1, 0.6, fall);
      return [x + pose.bend * day * u * u * 0.35, y + give + pose.bend * day * u * u + settle * u];
    });
  }

  private outline(pencil: Pencil, names: LineName[], seed: number) {
    const lines = names.map((name) => this.points(name));
    pencil.fill(lines.flat(), YELLOW);
    lines.forEach((line, i) => {
      pencil.line(line, 2.4, INK, seed + i * 7);
      // Gone over twice more, never quite in the same place
      pencil.line(line.slice(3, -4), 1.4, INK, seed + i * 7 + 1, { shake: 2.6 });
      pencil.line(line.slice(6, -8), 1.2, INK, seed + i * 7 + 2, { shake: 3.8 });
    });
  }

  private patches(pencil: Pencil, on: LineName) {
    PATCHES.forEach((patch, index) => {
      if (patch.on !== on) return;
      const share = this.rest(on);
      const way = patch.way[0].map((point, i) => mixPoint(point, patch.way[1][i], share));
      LOOPS[index].forEach((loop, time) => {
        // On a phone the lines are thicker for their size: one pass less, or the scribble closes up
        if (time > 0 && time === patch.times - 1 && pencil.weight > 1.25) return;
        const spread = 1 + time * 0.16;
        const line = loop.map(([u, x, y]): Point => {
          const [cx, cy] = along(way, u);
          const at = u * (patch.wide.length - 1);
          const i = Math.min(patch.wide.length - 2, Math.floor(at));
          const wide = mix(patch.wide[i], patch.wide[i + 1], at - i);
          return this.place([cx + x * wide * spread, cy + y * wide * spread], on);
        });
        pencil.line(line, patch.width, INK, index * 5 + 60 + time * 400, { shake: 0.7, run: 28 });
      });
    });
  }

  private coat(pencil: Pencil, on: LineName) {
    const share = this.rest(on);
    HAIRS.forEach((hair, i) => {
      if (hair.on !== on) return;
      const [x, y] = mixPoint(hair.sitting, hair.asleep, share);
      const line = hair.stroke.map(([dx, dy]) => this.place([x + dx, y + dy], on));
      pencil.line(curve(line, 3), hair.width, INK, 600 + i, { shake: 0.7 });
    });
  }

  /** The other arm, that comes and goes behind the first. */
  private farArm(pencil: Pencil) {
    const { sleep, story: { pose } } = this.mood;
    const gone = ease(sleep * 4);
    const shoulder = mixPoint([232, 238], [180, 350], this.rest("back"));
    const paw = mixPoint([pose.pawX, pose.pawY], mixPoint([112, 300], [60, 378], this.rest("arm")), gone);
    const [dx, dy] = [paw[0] - shoulder[0], paw[1] - shoulder[1]];
    const long = Math.hypot(dx, dy) || 1;
    const [nx, ny] = [-dy / long, dx / long];
    const elbow = Math.max(0, 190 - long) * 0.35;
    const edge = (u: number, side: number): Point => {
      const wide = mix(25, 15, u) * side;
      const sag = Math.sin(u * Math.PI) * elbow;
      return [shoulder[0] + dx * u - nx * (wide + sag), shoulder[1] + dy * u - ny * (wide + sag)];
    };
    const tip: Point = [paw[0] + (dx / long) * 15, paw[1] + (dy / long) * 15];
    const line = curve([edge(0, 1), edge(0.4, 1), edge(0.75, 1), edge(0.97, 0.95), tip, edge(0.97, -0.95), edge(0.75, -1), edge(0.4, -1), edge(0, -1)]);
    pencil.fill(line, YELLOW);
    pencil.line(line, 2.2, INK, 110);
    pencil.line(line.slice(5, -6), 1.2, INK, 111, { shake: 2.4 });
    const fur = Array.from({ length: 60 }, (_, i): Point => {
      const [x, y] = mixPoint(shoulder, paw, 0.72 + (i / 59) * 0.32);
      const size = 8 + Math.sin(i * 0.9) * 4;
      return [x + Math.cos(i * 0.62) * size, y + Math.sin(i * 0.62) * size];
    });
    pencil.line(fur, 1.3, INK, 112, { shake: 0.8, run: 28 });
  }

  private face(pencil: Pencil) {
    const { lid, story: { pose }, sleep } = this.mood;
    const day = 1 - ease(sleep * 3);
    const head = (sitting: Point, asleep: Point, [dx, dy]: Point) =>
      this.on("head", [sitting[0] + dx, sitting[1] + dy], [asleep[0] + dx, asleep[1] + dy]);
    const eye = (offset: Point) => head([124, 126], [64, 282], offset);
    const open = 1 - lid;
    if (open < 0.3) {
      pencil.line(curve(([[-13, -3], [-5, 4], [5, 5], [13, -2]] as Point[]).map(eye)), 2.8, INK, 70, { shake: 0.8 });
    } else {
      const wide = 6.2 * (0.6 + 0.4 * Math.max(1, pose.eye * day));
      const round = Array.from({ length: 16 }, (_, i): Point =>
        eye([pose.lookX * 2 * day + Math.cos((i / 16) * TAU) * wide, pose.lookY * 1.6 * day + Math.sin((i / 16) * TAU) * wide * Math.min(1, open)]));
      pencil.fill(round, INK);
      pencil.line([...round, round[0]], 1.3, INK, 71, { shake: 0.8 });
      // Eyebrow: it goes up when something bites
      const up = (Math.max(0.6, pose.eye) - 1) * 16 * day;
      pencil.line(curve(([[-11, -15 - up], [1, -20 - up], [12, -16 - up * 0.6]] as Point[]).map(eye)), 1.8, INK, 74, { shake: 0.8 });
    }
    const nose = Array.from({ length: 44 }, (_, i): Point =>
      head([66, 163], [12, 319], [Math.cos(i * 1.1) * 12 * Math.sin(i * 0.4), Math.sin(i * 1.1) * 9 * Math.cos(i * 0.3)]));
    pencil.line(nose, 2.6, INK, 72, { shake: 0.6 });
    pencil.line(curve(([[2, 14], [16, 25], [40, 20]] as Point[]).map((d) => head([66, 163], [12, 319], d))), 2, INK, 73);
  }

  /** `inMouth` is drawn between the body and the head. */
  draw(pencil: Pencil, rodInk: string, inMouth: () => void) {
    this.outline(pencil, ["back", "base", "chest"], 1);
    this.coat(pencil, "back");
    this.patches(pencil, "back");
    pencil.line(this.points("haunch"), 2, INK, 30);
    this.coat(pencil, "haunch");
    this.outline(pencil, ["foot"], 40);
    this.patches(pencil, "foot");
    this.outline(pencil, ["farEar"], 44);
    if (this.mood.sleep < 0.9) this.farArm(pencil);
    this.outline(pencil, ["jaw"], 46);
    inMouth();
    this.outline(pencil, ["head"], 48);
    this.coat(pencil, "head");
    this.patches(pencil, "head");
    this.outline(pencil, ["ear"], 54);
    this.patches(pencil, "ear");
    this.face(pencil);
    const rod = this.rod();
    pencil.line(rod, 6, rodInk, 80, { shake: 0.9 });
    if (rodInk === YELLOW) pencil.line(rod, 1.6, INK, 81);
    this.outline(pencil, ["arm"], 58);
    this.coat(pencil, "arm");
    this.patches(pencil, "arm");
  }
}
