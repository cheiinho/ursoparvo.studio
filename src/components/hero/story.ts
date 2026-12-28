/**
 * What the bear is up to by day: it waits, winds the line into a tangle, a fish
 * bites, it eats and shakes the tangle back into the river. No two rounds take
 * the same time. Nothing is set in place: the bear is only told where to go, and
 * each part of it follows with its own weight.
 */
import { between, bump, clamp01, ease, mix, mixPoint, type Point } from "./pencil";

export type Phase = "wait" | "wind" | "ready" | "bite" | "leap" | "hang" | "eat" | "shake";

/** Seconds, from the shortest to the longest. */
const LASTS: Record<Phase, [number, number]> = {
  wait: [2.2, 4],
  wind: [5.2, 6.6],
  ready: [1.6, 3.4],
  bite: [0.7, 0.9],
  leap: [0.85, 0.95],
  hang: [2, 2.8],
  eat: [3.2, 3.8],
  shake: [2.4, 2.7],
};
const NEXT: Record<Phase, Phase> = {
  wait: "wind", wind: "ready", ready: "bite", bite: "leap", leap: "hang", hang: "eat", eat: "shake", shake: "wait",
};

/** Shares of a phase. */
const CAUGHT = 0.2;
const SWALLOWED = 0.8;
const THROWN = 0.34;
const LANDED = 0.72;

/** How far each part is from its resting place, and how fast it follows. */
const REST = {
  headX: 0, headY: 0, headTurn: 0, jaw: 0, lean: 0, eye: 1, lookX: 0, lookY: 0,
  rod: 0, bend: 0, handX: 0, handY: 0, pawX: 112, pawY: 300,
};
type Part = keyof typeof REST;
const WEIGHT: Record<Part, number> = {
  headX: 9, headY: 8, headTurn: 8, jaw: 20, lean: 5, eye: 16, lookX: 7, lookY: 7,
  rod: 11, bend: 15, handX: 11, handY: 11, pawX: 8, pawY: 8,
};
const PARTS = Object.keys(REST) as Part[];

/** Where things are on the paper, told by whoever draws them. */
export type Places = {
  /** Middle of the tangle on the rod. */
  tangle: Point;
  /** Where the line enters the water. */
  water: Point;
  mouth: Point;
};

export type Fish = { at: Point; angle: number };

/** From the tangle to the middle of the fish. */
const HANG = 84;
/** Turns the short way round. */
const turn = (from: number, to: number, share: number) =>
  from + Math.atan2(Math.sin(to - from), Math.cos(to - from)) * share;

export class Story {
  phase: Phase = "wait";
  /** Seconds into the phase. */
  private clock = 0;
  private lasts = 3;
  private round = 0;
  readonly pose = { ...REST };
  private readonly speed = Object.fromEntries(PARTS.map((part) => [part, 0])) as Record<Part, number>;
  /** How much of the line is on the tangle, from 0 to 1. */
  wound = 0.12;
  /** Way of the tangle from the rod to the river, and how much of it is above water. */
  thrown = 0;
  afloat = 1;
  fish: Fish | null = null;
  private dropping = 0;
  /** Where something has just hit or left the water. */
  splash: Point | null = null;

  constructor(private readonly random = Math.random) {}

  private enter(phase: Phase) {
    this.phase = phase;
    this.clock = 0;
    this.round = this.random() * 6;
    this.lasts = between(...LASTS[phase], this.random);
  }

  /** Night falls: the fish gets away and the bear forgets what it was doing. */
  private interrupt(seconds: number, places: Places) {
    if (!this.fish) return;
    if (this.phase === "eat" && this.clock / this.lasts > CAUGHT) {
      // Too late for this one.
      this.fish = null;
    } else {
      this.dropping += seconds * 900;
      this.fish.at = [this.fish.at[0], this.fish.at[1] + this.dropping * seconds];
      this.fish.angle = turn(this.fish.angle, Math.PI / 2, 1 - Math.exp(-seconds * 6));
      if (this.fish.at[1] > places.water[1] + 20) {
        this.splash = [this.fish.at[0], places.water[1]];
        this.fish = null;
      }
    }
    if (!this.fish) {
      this.dropping = 0;
      this.enter("ready");
    }
  }

  /** The tangle is whole again: this is how the bear finds it in the morning. */
  morning() {
    this.enter("ready");
    this.wound = 1;
    this.thrown = 0;
    this.afloat = 1;
    this.fish = null;
    this.dropping = 0;
  }

  step(seconds: number, awake: boolean, places: Places) {
    this.splash = null;
    const goal = { ...REST };
    if (awake) {
      this.clock += seconds;
      if (this.clock >= this.lasts) this.enter(NEXT[this.phase]);
      this[this.phase](this.clock / this.lasts, this.clock, goal, places);
    } else {
      this.interrupt(seconds, places);
    }
    // In short steps: on a slow device a long one would throw the light parts about.
    const steps = Math.max(1, Math.ceil(seconds * 60 - 0.01));
    const each = seconds / steps;
    for (const part of PARTS) {
      // A spring with a hint of give: it sets off gently, passes a little and settles.
      const pull = WEIGHT[part];
      for (let i = 0; i < steps; i += 1) {
        this.speed[part] += ((goal[part] - this.pose[part]) * pull * pull - this.speed[part] * pull * 1.55) * each;
        this.pose[part] += this.speed[part] * each;
      }
    }
  }

  /** Every part in its place, at once. */
  rest() {
    for (const part of PARTS) {
      this.pose[part] = REST[part];
      this.speed[part] = 0;
    }
  }

  private wait(share: number, clock: number, goal: typeof REST) {
    this.fish = null;
    this.thrown = 0;
    this.afloat = 1;
    this.wound = Math.max(this.wound, 0.12 * ease(share * 2));
    goal.rod = Math.sin(clock * 0.9 + this.round) * 0.018;
    goal.headY = Math.sin(clock * 0.7 + this.round) * 3;
    goal.lookX = -1;
    goal.lookY = 1;
    // Something overhead, for a moment.
    if (share > 0.45 && share < 0.75) {
      goal.headTurn = 0.1;
      goal.lookY = -1;
    }
  }

  private wind(share: number, clock: number, goal: typeof REST) {
    // It winds, stops to look at the water, and goes on with more will.
    const pause = bump(share, 0.44, 0.62);
    const effort = 1 - Math.min(1, pause * 1.6);
    const progress = share < 0.44 ? (share / 0.44) * 0.5 : share < 0.62 ? 0.5 : 0.5 + ((share - 0.62) / 0.38) * 0.5;
    this.wound = Math.max(this.wound, mix(0.12, 1, progress));
    const round = clock * 6.4 + Math.sin(clock * 1.7 + this.round) * 0.9;
    goal.rod = Math.sin(round) * 0.075 * effort - pause * 0.03;
    goal.bend = Math.cos(round) * 5 * effort;
    goal.handX = Math.cos(round) * 7 * effort;
    goal.handY = Math.sin(round) * 5 * effort;
    goal.pawX = 74 + Math.cos(round + 1.2) * 11 * effort;
    goal.pawY = 252 + Math.sin(round + 1.2) * 11 * effort;
    goal.headY = Math.sin(round - 0.9) * 2.6 * effort + pause * 7;
    goal.headX = -4 - pause * 7;
    goal.lean = -0.25 + Math.sin(round * 0.5) * 0.2 * effort;
    goal.lookX = -1;
    goal.lookY = pause > 0.3 ? 1 : 0;
  }

  private ready(share: number, clock: number, goal: typeof REST) {
    goal.rod = Math.sin(clock * 0.9 + this.round) * 0.015;
    goal.headX = -3;
    goal.headY = 3 + Math.sin(clock * 0.8 + this.round) * 2;
    goal.lookX = -1;
    goal.lookY = 1;
    // The first nibble.
    goal.bend = bump(share, 0.72, 0.82) * 13;
  }

  private bite(share: number, clock: number, goal: typeof REST) {
    goal.bend = 30 + Math.sin(clock * 24) * 5;
    goal.rod = -0.1;
    goal.handX = -9;
    goal.handY = 4;
    goal.headX = 9;
    goal.headY = -7;
    goal.headTurn = 0.05;
    goal.eye = 1.45;
    goal.lean = -0.4 + share * 0.2;
    goal.pawX = 82;
    goal.pawY = 258;
    goal.lookX = -1;
    goal.lookY = 1;
  }

  /** Where the fish is when it hangs from the tangle. */
  private hanging(clock: number, places: Places): Point {
    const swing = 1.05 * Math.exp(-clock * 0.85) * Math.cos(clock * 3.9) + Math.sin(clock * 9) * 0.03;
    return [places.tangle[0] - Math.sin(swing) * HANG * 1.15, places.tangle[1] + 26 + Math.cos(swing) * HANG];
  }

  private leap(share: number, clock: number, goal: typeof REST, places: Places) {
    if (!this.fish) this.splash = places.water;
    const from: Point = [places.water[0] + 26, places.water[1] + 34];
    const to = this.hanging(0, places);
    const top: Point = [mix(from[0], to[0], 0.35), Math.min(from[1], to[1]) - 190];
    const u = 1 - (1 - share) ** 1.5;
    const at = mixPoint(mixPoint(from, top, u), mixPoint(top, to, u), u);
    const before = this.fish?.at ?? [at[0] - 1, at[1] - 4];
    const heading = Math.atan2(at[1] - before[1], at[0] - before[0]);
    const line = Math.atan2(places.tangle[1] - at[1], places.tangle[0] - at[0]);
    this.fish = { at, angle: this.fish ? turn(this.fish.angle, turn(heading, line, ease(share * 1.6)), 0.25) : -1.2 };
    goal.bend = -11;
    goal.rod = 0.13;
    goal.handX = 9;
    goal.handY = -9;
    goal.lean = 0.8;
    goal.headX = 9;
    goal.headY = -9;
    goal.headTurn = 0.1;
    goal.eye = 1.45;
    goal.lookX = -1;
    goal.lookY = -1;
  }

  private hang(share: number, clock: number, goal: typeof REST, places: Places) {
    const at = this.hanging(clock, places);
    const line = Math.atan2(places.tangle[1] - at[1], places.tangle[0] - at[0]);
    // It still wriggles.
    const wriggle = Math.sin(clock * 17) * 0.16 * Math.exp(-clock * 0.9);
    this.fish = { at, angle: turn(this.fish?.angle ?? line, line + wriggle, 0.3) };
    goal.bend = Math.cos(clock * 3.9) * 5 * Math.exp(-clock);
    goal.eye = 1.15;
    goal.lookX = -1;
    // Head to one side: is this for me?
    goal.headTurn = share > 0.3 ? -0.1 : 0.04;
    goal.headX = share > 0.3 ? -10 : 2;
    goal.headY = share > 0.3 ? 5 : -3;
    if (share > 0.68) goal.jaw = 0.35;
  }

  private eat(share: number, clock: number, goal: typeof REST, places: Places) {
    const [x, y] = places.mouth;
    if (share < CAUGHT) {
      // The bear tugs, the fish flies.
      const u = ease(share / CAUGHT);
      const from = this.hanging(this.lasts, places);
      const at = mixPoint(mixPoint(from, [mix(from[0], x, 0.5), y - 70], u), mixPoint([mix(from[0], x, 0.5), y - 70], [x - 40, y], u), u);
      this.fish = { at: mixPoint(this.fish?.at ?? at, at, 0.45), angle: turn(this.fish?.angle ?? 0, 0.12, 0.2) };
      goal.jaw = 1;
      goal.headX = -15;
      goal.headTurn = 0.07;
      goal.rod = 0.09;
      goal.pawX = 60;
      goal.pawY = 240;
    } else {
      const chewing = (share - CAUGHT) / (SWALLOWED - CAUGHT);
      const bites = clamp01(chewing) * 4;
      // In four gulps, each one a little pull.
      const gulp = (Math.floor(bites) + ease((bites % 1) * 2.2)) / 4;
      if (chewing < 1) {
        const at: Point = [x + mix(-40, 78, gulp), y + Math.sin(clock * 13) * 1.4];
        this.fish = { at: mixPoint(this.fish?.at ?? at, at, 0.4), angle: turn(this.fish?.angle ?? 0, 0.06 + Math.sin(clock * 13) * 0.1, 0.3) };
        goal.jaw = 0.16 + 0.24 * Math.max(0, Math.sin(clock * 9.5));
        goal.headY = Math.sin(clock * 9.5) * 2.4;
        goal.eye = 0.25;
      } else {
        this.fish = null;
        // Content.
        goal.eye = 0;
        goal.headY = -5;
        goal.headTurn = 0.06;
      }
      goal.headX = -2;
    }
  }

  private shake(share: number, clock: number, goal: typeof REST, places: Places) {
    this.fish = null;
    if (share < THROWN) {
      const back = share / THROWN;
      goal.rod = back < 0.6 ? 0.2 : -0.12;
      goal.bend = back < 0.6 ? -9 : 14;
      goal.handX = back < 0.6 ? 10 : -12;
      goal.handY = back < 0.6 ? -10 : 5;
      goal.lean = back < 0.6 ? 0.6 : -0.5;
      goal.pawX = 82;
      goal.pawY = 256;
    } else if (share < LANDED) {
      this.thrown = (share - THROWN) / (LANDED - THROWN);
      goal.rod = -0.05;
      goal.headX = -6;
    } else {
      if (this.thrown < 1) this.splash = places.water;
      this.thrown = 1;
      this.afloat = 1 - ease((share - LANDED) / 0.24);
      if (this.afloat === 0) this.wound = 0;
      goal.headY = 4;
      goal.headX = -5;
    }
    goal.lookX = -1;
    goal.lookY = share < THROWN ? -1 : 1;
  }
}
