import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { describe, it } from "vitest";
import {
  COMBO_DISCOUNT,
  INITIAL_CONFIG,
  PRODUCTS,
  available,
  dueOf,
  initialMachine,
  productsIn,
  reduce,
  suggestions,
  totalOf,
  type Action,
  type Machine,
} from "./machine";

const run = (actions: Action[], from: Machine = initialMachine()) => actions.reduce(reduce, from);
const deliver = (m: Machine) => {
  while (m.screen.name === "dispense") m = reduce(m, { type: "drop" });
  return m;
};
const total = (m: Machine) => totalOf(m.config, m.lines);

describe("buyon machine", () => {
  it("has a picture for every product", () => {
    for (const { image } of Object.values(PRODUCTS)) {
      assert.ok(existsSync(`public/images/buyon/${image}.webp`), image);
    }
  });

  it("prices offers, extras and combos", () => {
    assert.equal(total(run([{ type: "add", id: "water" }])), 40);
    assert.equal(
      total(run([{ type: "add", id: "espresso", extras: { sugar: 0, cream: true } }])),
      60,
    );
    const pair = run([{ type: "add", id: "cola" }, { type: "add", id: "vinegar" }]);
    assert.equal(total(pair), 220 - COMBO_DISCOUNT);
    assert.equal(total(reduce(pair, { type: "add", id: "cola" })), 320 - COMBO_DISCOUNT);
  });

  it("never sells more than it holds", () => {
    const m = run(Array(5).fill({ type: "add", id: "iceTea" }));
    assert.equal(m.lines[0].qty, 2);
    assert.equal(available(m, "iceTea"), 0);
    assert.equal(reduce(m, { type: "quantity", key: "iceTea", by: 1 }).lines[0].qty, 2);
  });

  it("uses the credit first and charges only the rest", () => {
    const m = run([
      { type: "insert", amount: 50 },
      { type: "add", id: "cola" },
      { type: "add", id: "cola" },
    ]);
    assert.equal(dueOf(m), 150);
    assert.equal(reduce(m, { type: "payWithCredit" }), m);
    const paid = run([{ type: "pay", method: "card" }, { type: "present" }, { type: "settle" }], m);
    assert.equal(paid.credit, 0);
    assert.equal(paid.units.length, 2);
  });

  it("keeps what is left of the credit", () => {
    const m = deliver(
      run([{ type: "insert", amount: 200 }, { type: "add", id: "cola" }, { type: "payWithCredit" }]),
    );
    assert.equal(m.screen.name, "done");
    assert.equal(m.credit, 100);
    assert.deepEqual(m.hatch, ["cola"]);
    assert.equal(m.stock.cola, PRODUCTS.cola.stock - 1);
  });

  it("charges nothing when the payment is refused, and lets it be tried again", () => {
    const m = run([
      { type: "fault", fault: "refuse", on: true },
      { type: "add", id: "cola" },
      { type: "pay", method: "mbway" },
      { type: "present" },
      { type: "settle" },
    ]);
    assert.equal(m.payment?.status, "refused");
    assert.equal(m.lines.length, 1);
    assert.equal(run([{ type: "present" }, { type: "settle" }], m).screen.name, "dispense");
  });

  it("gives back what was really paid for a stuck product", () => {
    const m = deliver(
      run([
        { type: "fault", fault: "jam", on: true },
        { type: "add", id: "cola" },
        { type: "add", id: "vinegar" },
        { type: "pay", method: "card" },
        { type: "present" },
        { type: "settle" },
      ]),
    );
    assert.deepEqual(m.units.map((u) => u.status), ["stuck", "out"]);
    assert.equal(m.credit, 100 - COMBO_DISCOUNT);
    assert.equal(m.units.reduce((sum, u) => sum + u.refund, 0), 220 - COMBO_DISCOUNT);
    assert.equal(m.stock.cola, PRODUCTS.cola.stock);
  });

  it("cannot be interrupted while it delivers", () => {
    const m = run([{ type: "insert", amount: 100 }, { type: "add", id: "cola" }, { type: "payWithCredit" }]);
    assert.equal(run([{ type: "go", screen: { name: "home" } }, { type: "leave" }], m).screen.name, "dispense");
  });

  it("holds a new version until the purchase ends", () => {
    const config = {
      ...INITIAL_CONFIG,
      products: { ...INITIAL_CONFIG.products, cola: { price: 150, offer: false, on: true } },
    };
    const buying = run([{ type: "add", id: "cola" }, { type: "publish", config }]);
    assert.equal(total(buying), 100);
    assert.ok(buying.pending);
    const after = reduce(buying, { type: "clear" });
    assert.equal(after.pending, null);
    assert.equal(total(reduce(after, { type: "add", id: "cola" })), 150);
  });

  it("filters, and suggests what completes a combo", () => {
    assert.deepEqual(productsIn(INITIAL_CONFIG, "drinks", ["noSugar"]), ["water"]);
    assert.deepEqual(productsIn(INITIAL_CONFIG, "offers"), ["water", "cheese"]);
    const [first] = suggestions(run([{ type: "add", id: "cola" }]), 3);
    assert.equal(PRODUCTS[first].category, "snacks");
  });
});
