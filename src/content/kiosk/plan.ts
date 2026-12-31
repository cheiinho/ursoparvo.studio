/**
 * The plan of the screen. It is 72 units wide and 128 high, and every block sits on it with
 * its own box, for each of the five moments of a purchase. `plan.test.ts` keeps the rules:
 * nothing overlaps, nothing leaves the screen, and what is touched is big enough and in reach.
 */
import type { Prefs } from "./prefs";
import { VIEWS, type View } from "./sale";

export type Box = readonly [x: number, y: number, width: number, height: number];
export type Plan = Record<string, Box | null>;

export const WIDTH = 72;
export const HEIGHT = 128;
/** The smallest side of anything touched: 5.5 cm on the glass, 44 px on the page. */
export const TOUCH = 10;

/** The 32 inch panel on the machine, in centimetres above the floor. */
export const PANEL = { width: 39.8, height: 70.8, base: 80 };
/** How high a seated person reaches (EN 301 549). */
export const REACH = 122;

/** Height above the floor of a place on the screen, in centimetres. */
export const heightOf = (y: number) => PANEL.base + PANEL.height * (1 - y / HEIGHT);
export const middleOf = ([, y, , h]: Box) => heightOf(y + h / 2);

type Layout = Pick<Prefs, "low" | "simple" | "left">;
export type Scene = {
  view: View;
  chosen: number;
  /** The products in the basket, in the order they are listed. */
  rows: readonly number[];
  /** Where each product stands in the menu. */
  order: readonly number[];
};

const M = 4;
const FULL = WIDTH - 2 * M;
const HALF = 30;
const RIGHT = WIDTH - M - HALF;
const four = [0, 1, 2, 3];

/** The place of a product in the menu: picture, name and price button. */
function cell(place: number, { low, simple }: Layout): { pic: Box | null; name: Box; act: Box } {
  if (simple) {
    const [y, h] = low ? [53 + place * 12, 10] : [17 + place * 21, 17];
    return { pic: null, name: [M, y, HALF, h], act: [RIGHT, y, HALF, h] };
  }
  const x = place % 2 ? RIGHT : M;
  const row = Math.floor(place / 2);
  if (low) {
    const y = 52.5 + row * 24.5;
    return { pic: [x, y, 12, 12], name: [x + 14, y, 16, 12], act: [x, y + 13, HALF, TOUCH] };
  }
  const y = 14 + row * 43;
  return { pic: [x, y, HALF, 21], name: [x, y + 22, HALF, 5], act: [x, y + 28, HALF, TOUCH] };
}

const mirror = ([x, y, w, h]: Box): Box => [WIDTH - x - w, y, w, h];

/** Every block of a moment, by name. `null` is not there. */
export function planOf({ view, chosen, rows, order }: Scene, layout: Layout): Plan {
  const { low, simple, left } = layout;
  const plan: Plan = {};
  const at = (boxes: Partial<Record<View, Box | null>>) => boxes[view] ?? null;

  plan.ad = simple ? null : at({ start: [0, 0, WIDTH, 60], choose: low ? [0, 0, WIDTH, 38] : null });
  plan.title = at({
    start: simple ? [M, 28, FULL, 8] : [M, 65, FULL, 8],
    choose: low ? [M, 42, FULL, 7] : [M, 5, FULL, 7],
    look: [M, 55, 44, 7],
    pay: [M, 5, FULL, 7],
  });
  plan.price = at({ look: [50, 55, 18, 7] });
  plan.lede = at({ start: simple ? [M, 37, FULL, 10] : [M, 73, FULL, 10], look: [M, 63, FULL, 12] });
  plan.main = at({
    start: simple ? [M, 53, FULL, 40] : [M, 84, FULL, 20],
    choose: [M, low ? 103 : 101, FULL, 11],
    look: [RIGHT, 84, HALF, 14],
    pay: [M, 62, FULL, 25],
    collect: [M, 5, FULL, 44],
  });
  plan.other = at({ look: [M, 84, HALF, 14], pay: [M, 101, FULL, 11], collect: [M, 101, FULL, 11] });

  for (const i of [0, 1, 2]) plan[`method-${i}`] = at({ pay: [M + i * 21.7, 89, 20.6, TOUCH] });
  for (const i of four) plan[`tool-${i}`] = [M + i * 16.5, 116, 14.5, TOUCH];
  for (const i of four) {
    const { pic, name, act } = cell(order[i], layout);
    const row = rows.indexOf(i);
    const line = (top: number): [Box, Box, Box] | [null, null, null] =>
      row < 0 ? [null, null, null] : [[M, top + row * 12, 10, 10], [M + 13, top + row * 12, 31, 10], [48, top + row * 12, 20, 10]];
    const [payPic, payName, payAct] = line(14);
    const [outPic, outName, outAct] = line(53);
    plan[`pic-${i}`] = at({ choose: pic, look: i === chosen ? [M, 5, FULL, 46] : null, pay: payPic, collect: outPic });
    plan[`name-${i}`] = at({ choose: name, pay: payName, collect: outName });
    plan[`act-${i}`] = at({ choose: act, pay: payAct, collect: outAct });
  }
  return left ? Object.fromEntries(Object.entries(plan).map(([id, box]) => [id, box && mirror(box)])) : plan;
}

/** What answers to a finger at each moment. */
export const TOUCHED: Record<View, RegExp> = {
  start: /^(main|tool-\d)$/,
  choose: /^(main|tool-\d|pic-\d|act-\d)$/,
  look: /^(main|other|tool-\d)$/,
  pay: /^(main|other|method-\d|tool-\d)$/,
  collect: /^(other|tool-\d)$/,
};

/** Where each block is, and whether it shows. One that does not waits in the last place it had. */
export function placesOf(scene: Scene, layout: Layout): Record<string, { box: Box; shown: boolean }> {
  const now = VIEWS.indexOf(scene.view);
  const plans = VIEWS.map((view) => planOf({ ...scene, view }, layout));
  const near = [...VIEWS.keys()].sort((a, b) => Math.abs(a - now) - Math.abs(b - now) || a - b);
  return Object.fromEntries(
    Object.keys(plans[now]).map((id) => {
      const from = near.find((i) => plans[i][id]);
      return [id, { box: (from === undefined ? null : plans[from][id]) ?? [M, M, TOUCH, TOUCH], shown: from === now }];
    }),
  );
}
