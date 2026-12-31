import assert from "node:assert/strict";
import { describe, it } from "vitest";
import { HEIGHT, REACH, TOUCH, TOUCHED, WIDTH, heightOf, middleOf, planOf, type Box, type Scene } from "./plan";
import { VIEWS } from "./sale";

const yes = [false, true];
const LAYOUTS = yes.flatMap((low) => yes.flatMap((simple) => yes.map((left) => ({ low, simple, left }))));
const scene = (view: Scene["view"]): Scene => ({ view, chosen: 2, rows: [0, 1, 2, 3], order: [2, 0, 3, 1] });
const each = (check: (plan: [string, Box][], view: Scene["view"], layout: (typeof LAYOUTS)[number], name: string) => void) => {
  for (const view of VIEWS)
    for (const layout of LAYOUTS) {
      const plan = Object.entries(planOf(scene(view), layout)).filter((entry): entry is [string, Box] => entry[1] !== null);
      check(plan, view, layout, `${view} ${JSON.stringify(layout)}`);
    }
};

describe("the plan of the kiosk", () => {
  it("keeps every block inside the screen, and none on top of another", () => {
    each((plan, _view, _layout, name) => {
      for (const [id, [x, y, w, h]] of plan) {
        assert.ok(x >= 0 && y >= 0 && x + w <= WIDTH && y + h <= HEIGHT, `${name}: ${id} leaves the screen`);
        for (const [other, [ox, oy, ow, oh]] of plan) {
          if (other <= id) continue;
          assert.ok(x + w <= ox || ox + ow <= x || y + h <= oy || oy + oh <= y, `${name}: ${id} covers ${other}`);
        }
      }
    });
  });

  it("makes everything that is touched big enough for a finger", () => {
    each((plan, view, _layout, name) => {
      for (const [id, [, , w, h]] of plan) {
        if (TOUCHED[view].test(id)) assert.ok(w >= TOUCH && h >= TOUCH, `${name}: ${id} is ${w} by ${h}`);
      }
    });
  });

  it("brings everything that is touched within reach when the screen is lowered", () => {
    each((plan, view, { low }, name) => {
      if (!low) return;
      for (const [id, [, y]] of plan) if (TOUCHED[view].test(id)) assert.ok(heightOf(y) <= REACH, `${name}: ${id} at ${heightOf(y)}`);
    });
  });

  it("has something out of reach before that, or lowering it would be pointless", () => {
    const plan = planOf(scene("choose"), { low: false, simple: false, left: false });
    assert.ok(middleOf(plan["pic-1"]!) > REACH);
  });

  it("never moves the four tools", () => {
    const tools = new Set(VIEWS.map((view) => JSON.stringify(planOf(scene(view), LAYOUTS[0])["tool-0"])));
    assert.equal(tools.size, 1);
  });
});
