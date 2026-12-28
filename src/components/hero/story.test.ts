import { describe, expect, it } from "vitest";
import { seeded, type Point } from "./pencil";
import { Story, type Phase, type Places } from "./story";

const PLACES: Places = { tangle: [-66, 146], water: [-270, 388], mouth: [70, 186] };
const FRAME = 1 / 60;
const far = (a: Point, b: Point) => Math.hypot(a[0] - b[0], a[1] - b[1]);

const look = (story: Story) => ({
  phase: story.phase,
  pose: { ...story.pose },
  wound: story.wound,
  thrown: story.thrown,
  afloat: story.afloat,
  fish: story.fish && { at: [...story.fish.at] as Point, angle: story.fish.angle },
});

/** Ten minutes of fishing, looked at frame by frame. */
function fishing(seed: number, each: (story: Story, before: ReturnType<typeof look>) => void) {
  const story = new Story(seeded(seed));
  for (let i = 0; i < 600 / FRAME; i += 1) {
    const before = look(story);
    story.step(FRAME, true, PLACES);
    each(story, before);
  }
}

describe("the day of the bear", () => {
  it("goes through every moment, in order, and starts again", () => {
    const seen: Phase[] = [];
    fishing(1, (story, before) => {
      if (story.phase !== before.phase) seen.push(story.phase);
    });
    expect(seen.slice(0, 8)).toEqual(["wind", "ready", "bite", "leap", "hang", "eat", "shake", "wait"]);
    expect(seen.length).toBeGreaterThan(160);
  });

  it("never jumps: the body, the fish and the tangle move a little each frame", () => {
    const most = { body: 0, rod: 0, paw: 0, fish: 0 };
    for (const seed of [1, 2, 3]) {
      fishing(seed, (story, before) => {
        for (const part of ["headX", "headY", "handX", "handY", "bend"] as const) {
          most.body = Math.max(most.body, Math.abs(story.pose[part] - before.pose[part]));
        }
        most.rod = Math.max(most.rod, Math.abs(story.pose.rod - before.pose.rod));
        most.paw = Math.max(most.paw, far([story.pose.pawX, story.pose.pawY], [before.pose.pawX, before.pose.pawY]));
        if (story.fish && before.fish) most.fish = Math.max(most.fish, far(story.fish.at, before.fish.at));
        // The tangle goes back to the rod only when none of it is showing.
        if (before.thrown === 1 && story.thrown === 0 && before.afloat !== 0) throw new Error("the tangle jumped to the rod");
        if (story.wound < before.wound && story.afloat !== 0) throw new Error("the tangle shrank in sight");
      });
    }
    expect(most.body).toBeLessThan(5);
    expect(most.rod).toBeLessThan(0.05);
    expect(most.paw).toBeLessThan(6);
    // It leaves the water at 23 a frame and only slows down from there.
    expect(most.fish).toBeLessThan(24);
  });

  it("stays in one piece on a slow device", () => {
    const story = new Story(seeded(4));
    let widest = 0;
    for (let i = 0; i < 120 * 20; i += 1) {
      story.step(1 / 20, true, PLACES);
      widest = Math.max(widest, Math.abs(story.pose.jaw));
    }
    expect(widest).toBeLessThan(1.5);
  });

  it("lets the fish go at nightfall, wherever it was", () => {
    for (const phase of ["leap", "hang", "eat"] as const) {
      const story = new Story(seeded(5));
      while (story.phase !== phase || !story.fish) story.step(FRAME, true, PLACES);
      for (let i = 0; i < 2 / FRAME; i += 1) story.step(FRAME, false, PLACES);
      expect(story.fish).toBeNull();
    }
  });

  it("finds the whole tangle on the rod in the morning", () => {
    const story = new Story(seeded(6));
    story.morning();
    expect(story).toMatchObject({ phase: "ready", wound: 1, thrown: 0, afloat: 1 });
  });
});
