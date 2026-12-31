import assert from "node:assert/strict";
import { describe, it } from "vitest";
import {
  INITIAL_CONFIG,
  PRODUCTS,
  VENUE,
  available,
  dueOf,
  initialMachine,
  popularIn,
  productsIn,
  reduce,
  suggestions,
  totalOf,
  type Action,
  type Machine,
} from "./machine";
import { centsOf, checkPicture, complete, drawnArea, fits, missing } from "./catalogue";
import { NO_PREFS } from "./prefs";
import { FRAME, placeholder } from "./placeholders";

const COMBO_DISCOUNT = VENUE.vending.combo.discount;
const run = (actions: Action[], from: Machine = initialMachine()) => actions.reduce(reduce, from);
const deliver = (m: Machine) => {
  while (m.screen.name === "dispense") m = reduce(m, { type: "drop" });
  return m;
};
const total = (m: Machine) => totalOf(m.config, m.lines);

const FRESH = {
  ...INITIAL_CONFIG,
  products: {
    ...INITIAL_CONFIG.products,
    fresh: {
      ...INITIAL_CONFIG.products.fresh,
      on: true,
      name: "Sumo",
      price: 200,
      offer: true,
      off: 30,
      picture: { src: "data:", clear: true, light: "#ff9900" },
    },
  },
};

describe("kiosk machine", () => {
  it("shows a new product first, only where its shelf exists", () => {
    const m = run([{ type: "publish", config: FRESH }]);
    assert.equal(popularIn(m)[0], "fresh");
    assert.equal(popularIn(m).length, 4);
    assert.ok(!popularIn(initialMachine()).includes("fresh"));
    assert.equal(total(reduce(m, { type: "add", id: "fresh" })), 140);
    const coffee = { ...FRESH, products: { ...FRESH.products, fresh: { ...FRESH.products.fresh, shelf: "coffee" as const } } };
    assert.ok(!popularIn(initialMachine("restaurant", coffee)).includes("fresh"));
  });

  it("does not publish a new product without a picture or a name", () => {
    assert.ok(complete(INITIAL_CONFIG));
    assert.ok(complete(FRESH));
    const { fresh } = FRESH.products;
    assert.deepEqual(missing("fresh", { ...fresh, picture: null, name: " " }), ["picture", "name"]);
    assert.deepEqual(missing("fresh", { ...fresh, picture: null, on: false }), []);
  });

  it("takes square and landscape pictures, and prefers no background", () => {
    const ok = (width: number, height: number, clear = true) => fits(checkPicture({ width, height, clear }));
    assert.ok(ok(800, 800) && ok(1600, 900) && ok(800, 800, false));
    assert.ok(!ok(900, 1600) && !ok(300, 300));
  });

  it("finds the product inside a picture", () => {
    const pixels = new Uint8ClampedArray(5 * 4 * 4);
    assert.equal(drawnArea(pixels, 5, 4), null);
    for (const [x, y] of [[1, 1], [3, 2]]) pixels[(y * 5 + x) * 4 + 3] = 255;
    assert.deepEqual(drawnArea(pixels, 5, 4), { x: 1, y: 1, width: 3, height: 2, clear: true });
    assert.equal(drawnArea(pixels.fill(255), 5, 4)?.clear, false);
  });

  it("reads a price the way people write it", () => {
    for (const text of ["1,20", "1.2", " 1,20 € "]) assert.equal(centsOf(text), 120, text);
    for (const text of ["", "abc", "0", "1,234", "-1", "999"]) assert.equal(centsOf(text), null, text);
  });

  it("has a placeholder that fits its frame for every product", () => {
    for (const { category } of Object.values(PRODUCTS)) {
      const { box, cross } = placeholder(category);
      const numbers = `${box}${cross}`.match(/-?\d+(\.\d+)?/g)?.map(Number) ?? [];
      assert.ok(numbers.length > 0 && numbers.every((n) => n >= 0 && n <= FRAME.height), category);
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
      { type: "pay", method: "phone" },
      { type: "present" },
      { type: "settle" },
    ]);
    assert.equal(m.payment?.status, "refused");
    assert.equal(m.lines.length, 1);
    assert.equal(run([{ type: "present" }, { type: "settle" }], m).screen.name, "dispense");
  });

  it("takes no second payment while the first has no answer", () => {
    const m = run([
      { type: "fault", fault: "offline", on: true },
      { type: "add", id: "cola" },
      { type: "pay", method: "card" },
      { type: "present" },
      { type: "settle" },
    ]);
    assert.equal(m.payment?.status, "unknown");
    const retried = run([{ type: "cancelPayment" }, { type: "pay", method: "phone" }, { type: "leave" }], m);
    assert.deepEqual(retried, m);
    assert.equal(run([{ type: "settle" }], m).screen.name, "dispense");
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
      products: { ...INITIAL_CONFIG.products, cola: { ...INITIAL_CONFIG.products.cola, price: 150 } },
    };
    const buying = run([{ type: "add", id: "cola" }, { type: "publish", config }]);
    assert.equal(total(buying), 100);
    assert.ok(buying.pending);
    const after = reduce(buying, { type: "clear" });
    assert.equal(after.pending, null);
    assert.equal(total(reduce(after, { type: "add", id: "cola" })), 150);
  });

  it("filters, and suggests what completes a combo", () => {
    assert.deepEqual(productsIn(initialMachine(), "drinks", ["noSugar"]), ["water"]);
    assert.deepEqual(productsIn(initialMachine(), "offers"), ["water", "cheese"]);
    const [first] = suggestions(run([{ type: "add", id: "cola" }]), 3);
    assert.equal(PRODUCTS[first].category, "snacks");
  });

  it("sells each place its own products", () => {
    for (const venue of ["vending", "restaurant"] as const) {
      const m = initialMachine(venue);
      const spec = VENUE[venue];
      for (const id of spec.categories) assert.ok(productsIn(m, id).length > 0, `${venue} ${id}`);
      for (const id of [...spec.popular, ...spec.more]) assert.ok(available(m, id) > 0, id);
    }
    assert.ok(!VENUE.restaurant.methods.includes("money"));
    assert.ok(VENUE.restaurant.methods.includes("counter"));
  });

  it("forgets how one person used the screen before the next arrives", () => {
    const m = run([{ type: "prefs", prefs: { large: true, lang: "de" } }, { type: "add", id: "cola" }]);
    assert.equal(m.prefs.large, true);
    const next = reduce(m, { type: "leave" });
    assert.deepEqual(next.prefs, NO_PREFS);
    assert.equal(next.lines.length, 0);
  });

  it("takes an order to be paid at the counter, without charging it", () => {
    const m = run(
      [{ type: "add", id: "burger" }, { type: "pay", method: "counter" }, { type: "settle" }],
      initialMachine("restaurant"),
    );
    assert.equal(m.unpaid, true);
    assert.ok(m.order);
  });
});
