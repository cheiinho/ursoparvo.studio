import assert from "node:assert/strict";
import { describe, it } from "vitest";
import { KIOSK_LANGS, KIOSK_TEXT } from "./kiosk";
import { COIN, MAX_EACH, NEW_SALE, PRICES, countOf, dueOf, finished, step, totalOf, type Sale, type SaleAction } from "./sale";

const next = step(PRICES);
const run = (from: Sale, ...actions: SaleAction[]) => actions.reduce(next, from);
const add = (product: number): SaleAction => ({ type: "add", product });
const does = (type: "start" | "home" | "back" | "checkout" | "coin" | "tap" | "answer" | "eject" | "light" | "collect"): SaleAction => ({ type });
const ready = run(NEW_SALE, does("start"), add(0), add(2), does("checkout"));

describe("a purchase on the kiosk", () => {
  it("puts several products in one basket and pays once", () => {
    assert.equal(ready.view, "pay");
    assert.equal(totalOf(ready, PRICES), PRICES[0] + PRICES[2]);
    const out = run(ready, does("tap"), does("answer"), does("eject"), does("eject"));
    assert.ok(finished(out));
    assert.deepEqual(out.units.map((unit) => unit.status), ["out", "out"]);
    assert.deepEqual(run(out, does("collect")), NEW_SALE);
  });

  it("does not open an empty basket, nor take more than the limit", () => {
    assert.equal(run(NEW_SALE, does("start"), does("checkout")).view, "choose");
    const full = run(NEW_SALE, does("start"), ...Array.from({ length: MAX_EACH + 2 }, () => add(1)));
    assert.equal(countOf(full), MAX_EACH);
    assert.equal(countOf(run(NEW_SALE, does("start"), { type: "remove", product: 1 })), 0);
  });

  it("keeps the change as credit, and takes it off the next purchase", () => {
    const paid = run(ready, { type: "method", method: "coins" }, does("coin"), does("coin"));
    assert.equal(paid.view, "collect");
    assert.equal(paid.credit, 2 * COIN - 180);
    const again = run(paid, does("eject"), does("eject"), does("collect"), does("start"), add(1), does("checkout"));
    assert.equal(dueOf(again, PRICES), PRICES[1] - 20);
    assert.equal(run(again, does("tap"), does("answer")).credit, 0);
  });

  it("gives coins back as credit when the person changes their mind", () => {
    assert.equal(run(ready, does("coin"), does("back")).credit, COIN);
    assert.equal(run(ready, does("coin"), does("home")).credit, COIN);
  });

  it("takes no second payment while the first has no answer", () => {
    const lost = run({ ...ready, fault: "offline" }, does("tap"), does("answer"));
    assert.equal(lost.payment, "unknown");
    assert.deepEqual(run(lost, does("tap"), does("coin"), does("home"), add(1)), lost);
    const cancelled = run(lost, does("answer"));
    assert.equal(cancelled.payment, "cancelled");
    assert.deepEqual(cancelled.basket, ready.basket);
    assert.equal(run(cancelled, does("tap"), does("answer")).view, "collect");
  });

  it("asks for what is still due once a coin goes in after a failed payment", () => {
    const cancelled = run({ ...ready, fault: "offline" }, does("tap"), does("answer"), does("answer"), { type: "method", method: "coins" }, does("tap"));
    const paid = next({ ...cancelled, payment: "cancelled" }, does("coin"));
    assert.equal(paid.payment, "ready");
    assert.equal(dueOf(paid, PRICES), 80);
  });

  it("gives back the price of a product that gets stuck, and delivers the rest", () => {
    const out = run({ ...ready, fault: "jam" }, does("tap"), does("answer"), does("eject"), does("eject"));
    assert.deepEqual(out.units.map((unit) => unit.status), ["out", "stuck"]);
    assert.equal(out.credit, PRICES[2]);
    assert.equal(run(out, does("collect")).credit, PRICES[2]);
  });

  it("carries on where it was when the power comes back", () => {
    const dark = run({ ...ready, fault: "power" }, does("tap"), does("answer"), does("eject"), does("eject"));
    assert.ok(dark.dark && !finished(dark));
    assert.deepEqual(run(dark, does("eject")), dark);
    assert.ok(finished(run(dark, does("light"), does("eject"))));
  });

  it("says everything in every language", () => {
    const shape = (value: unknown, path = ""): string[] =>
      value && typeof value === "object"
        ? Object.entries(value).flatMap(([k, v]) => shape(v, `${path}.${k}`))
        : [`${path}:${typeof value === "string" && !value.trim() ? "empty" : typeof value}`];
    const expected = shape(KIOSK_TEXT.pt).sort();
    assert.ok(!expected.some((x) => x.endsWith(":empty")));
    for (const lang of KIOSK_LANGS) assert.deepEqual(shape(KIOSK_TEXT[lang]).sort(), expected, lang);
  });
});
