/**
 * The two pieces of equipment as blocks. Each block says where it is in the five
 * moments of a purchase: start, choose, look, pay, collect. `null` is not there.
 * The last scheme is a phone that hands its basket over, in four moments.
 */

export type Box = readonly [x: number, y: number, width: number, height: number];
type Five = readonly [Box | null, Box | null, Box | null, Box | null, Box | null];
type Four = readonly [Box | null, Box | null, Box | null, Box | null];

export type Block = {
  id: string;
  kind: "picture" | "main" | "button" | "title" | "text" | "soft" | "edge" | "hatch";
  at: Five | Four;
  /** Touching it chooses this product. */
  product?: number;
  /** It drops instead of sliding. */
  falls?: boolean;
};

export type Scheme = {
  id: "machine" | "counter" | "handover";
  size: readonly [width: number, height: number];
  products: number;
  blocks: (chosen: number) => Block[];
  /** What a finger goes for at each moment. */
  touch: (chosen: number) => readonly Box[];
};

const always = (box: Box): Five => [box, box, box, box, box];
const range = (n: number) => Array.from({ length: n }, (_, i) => i);
const inside = (x: number, y: number) => {
  const move = (box: Box | null): Box | null => (box ? [box[0] + x, box[1] + y, box[2], box[3]] : null);
  return ([a, b, c, d, e]: Five): Five => [move(a), move(b), move(c), move(d), move(e)];
};

// ——— Vending machine: shelves on the left, the screen, and the hatch under both ———

const SHELF = { rows: 4, step: 32, top: 14, width: 13, height: 19 };
const HATCH: Box = [7, 144, 122, 24];
const screen = inside(56, 7);
const shelfBox = (row: number, column: number): Box => [13 + column * 17, SHELF.top + row * SHELF.step, SHELF.width, SHELF.height];
const cell = (i: number): Box => [7 + (i % 2) * 31, 22 + Math.floor(i / 2) * 44, 28, 28];
const landed = (chosen: number): Box => [shelfBox(chosen, 0)[0], HATCH[1] + 3, SHELF.width, SHELF.height];

export const MACHINE: Scheme = {
  id: "machine",
  size: [136, 175],
  products: 4,
  blocks: (chosen) => [
    { id: "glass", kind: "edge", at: always([7, 7, 43, 130]) },
    { id: "screen", kind: "edge", at: always([56, 7, 73, 130]) },
    { id: "hatch", kind: "hatch", at: always(HATCH) },
    ...range(SHELF.rows).map((row): Block => ({
      id: `shelf-${row}`,
      kind: "text",
      at: always([11, SHELF.top + row * SHELF.step + SHELF.height + 1.5, 35, 0.8]),
    })),
    ...range(SHELF.rows).map((row): Block => ({ id: `back-${row}`, kind: "picture", at: always(shelfBox(row, 1)), product: row })),
    ...range(SHELF.rows).map((row): Block => {
      const box = shelfBox(row, 0);
      return { id: `front-${row}`, kind: "picture", at: [box, box, box, box, row === chosen ? landed(row) : box], product: row, falls: true };
    }),
    { id: "pay", kind: "soft", at: screen([null, null, null, [0.6, 52, 71.8, 77.4], null]) },
    { id: "ad", kind: "picture", at: screen([[0, 0, 73, 72], null, null, null, null]) },
    { id: "title", kind: "title", at: screen([[7, 80, 42, 5], [7, 10, 42, 5], [7, 77, 40, 5], [40, 59, 26, 6], [7, 74, 42, 5]]) },
    { id: "line-1", kind: "text", at: screen([null, null, [7, 87, 54, 2.5], [26, 22, 30, 3], [7, 84, 54, 2.5]]) },
    { id: "line-2", kind: "text", at: screen([null, null, [7, 92, 36, 2.5], [26, 28, 18, 2.5], [7, 89, 30, 2.5]]) },
    ...range(4).map((i): Block => ({
      id: `small-${i}`,
      kind: "button",
      at: screen([[7 + i * 15.3, 111, 13, 9], [cell(i)[0], cell(i)[1] + 31, 28, 7], null, [7 + i * 15.3, 104, 13, 11], null]),
    })),
    ...range(4).map((i): Block => ({
      id: `product-${i}`,
      kind: "picture",
      at: screen([null, cell(i), ...(i === chosen ? ([[7, 14, 59, 56], [7, 18, 14, 16], null] as const) : ([null, null, null] as const))]),
      product: i,
    })),
    { id: "other", kind: "button", at: screen([null, null, [7, 104, 28, 13], null, [7, 104, 59, 13]]) },
    { id: "main", kind: "main", at: screen([[7, 91, 59, 14], [7, 112, 59, 12], [38, 104, 28, 13], [7, 73, 59, 24], [7, 12, 59, 54]]) },
  ],
  touch: (chosen) => {
    const [x, y, w, h] = cell(chosen);
    return [[63, 98, 59, 14], [56 + x, 7 + y, w, h], [94, 111, 28, 13], [63, 80, 59, 24], landed(chosen)];
  },
};

// ——— Restaurant kiosk: the menu on the left, the basket always on the right ———

const plate = (i: number): Box => [8 + i * 33, 36, 29, 30];
const wide = inside(3, 3);

export const COUNTER: Scheme = {
  id: "counter",
  size: [166, 96],
  products: 3,
  blocks: (chosen) => [
    { id: "rail", kind: "soft", at: wide([null, [112, 0, 48, 90], [112, 0, 48, 90], [92, 0, 68, 90], null]) },
    { id: "rail-title", kind: "title", at: wide([null, [118, 9, 20, 4], [118, 9, 20, 4], null, null]) },
    ...range(2).map((i): Block => ({
      id: `rail-${i}`,
      kind: "text",
      at: wide([null, [118, 20 + i * 6, 36 - i * 12, 2.5], [118, 20 + i * 6, 36 - i * 12, 2.5], null, null]),
    })),
    { id: "ad", kind: "picture", at: wide([[0, 0, 90, 90], null, null, null, null]) },
    { id: "title", kind: "title", at: wide([[100, 14, 42, 5], [8, 9, 42, 5], [56, 20, 40, 5], [126, 14, 26, 6], [84, 18, 46, 5]]) },
    { id: "line-1", kind: "text", at: wide([null, null, [56, 30, 46, 2.5], [28, 21, 36, 3], [84, 28, 60, 2.5]]) },
    { id: "line-2", kind: "text", at: wide([null, null, [56, 35, 30, 2.5], [28, 27, 20, 2.5], [84, 33, 40, 2.5]]) },
    ...range(3).map((i): Block => ({
      id: `small-${i}`,
      kind: "button",
      at: wide([[100 + i * 18, 72, 16, 9], [8 + i * 33, 70, 29, 8], null, i < 2 ? [100 + i * 27, 62, 25, 14] : null, null]),
    })),
    ...range(3).map((i): Block => ({ id: `filter-${i}`, kind: "button", at: wide([null, [8 + i * 33, 20, 29, 9], null, null, null]) })),
    ...range(3).map((i): Block => ({
      id: `product-${i}`,
      kind: "picture",
      at: wide([null, plate(i), ...(i === chosen ? ([[8, 14, 42, 62], [8, 16, 16, 16], [84, 44, 30, 32]] as const) : ([null, null, null] as const))]),
      product: i,
    })),
    { id: "other", kind: "button", at: wide([[131, 28, 23, 34], null, [56, 58, 23, 13], null, [120, 62, 34, 14]]) },
    { id: "main", kind: "main", at: wide([[100, 28, 27, 34], [118, 70, 36, 12], [82, 58, 23, 13], [100, 28, 52, 28], [8, 14, 66, 62]]) },
  ],
  touch: (chosen) => {
    const [x, y, w, h] = plate(chosen);
    return [[103, 31, 27, 34], [3 + x, 3 + y, w, h], [85, 61, 23, 13], [103, 31, 52, 28], [87, 47, 30, 32]];
  },
};

// ——— Phone and machine: what is chosen on one lands on the other ———

const still = (box: Box): Four => [box, box, box, box];
const phone = (x: number, y: number, w: number, h: number): Box => [12 + x, 14 + y, w, h];
const panel = (x: number, y: number, w: number, h: number): Box => [106 + x, 12 + y, w, h];
const tile = (i: number): Box => phone((i % 2) * 20, 12 + Math.floor(i / 2) * 24, 18, 21);
const PINS: readonly Box[] = [phone(6, 18, 7, 7), phone(24, 26, 7, 7), phone(12, 42, 7, 7)];
const stock = (i: number): Box => [82 + (i % 2) * 9, 15 + Math.floor(i / 2) * 20, 7, 14];

export const HANDOVER: Scheme = {
  id: "handover",
  size: [158, 112],
  products: 4,
  blocks: (chosen) => {
    // The one that was chosen, and the one beside it
    const pair = [chosen, (chosen + 1) % 4];
    return [
      { id: "phone", kind: "edge", at: still([8, 6, 46, 100]) },
      { id: "cabinet", kind: "edge", at: still([74, 6, 76, 100]) },
      { id: "glass", kind: "edge", at: still([79, 11, 22, 66]) },
      { id: "screen", kind: "edge", at: still([106, 11, 39, 66]) },
      { id: "hatch", kind: "hatch", at: still([79, 82, 66, 19]) },
      ...range(3).map((row): Block => ({ id: `shelf-${row}`, kind: "text", at: still([81, 30 + row * 20, 18, 0.8]) })),
      ...range(6).map((i): Block => {
        const falls = i < 2;
        const landed: Box = [94 + i * 20, 84, 7, 14];
        return { id: `stock-${i}`, kind: "picture", at: [stock(i), stock(i), stock(i), falls ? landed : stock(i)], falls };
      }),
      { id: "ad", kind: "picture", at: [panel(0, -1, 39, 66), panel(0, -1, 39, 66), null, null] },
      { id: "title", kind: "title", at: [phone(0, 2, 24, 4), phone(0, 2, 24, 4), phone(0, 2, 24, 4), phone(0, 2, 24, 4)] },
      { id: "map", kind: "soft", at: [phone(0, 12, 38, 45), null, null, null] },
      ...PINS.map((box, i): Block => ({ id: `pin-${i}`, kind: i === 1 ? "main" : "button", at: [box, null, null, null] })),
      ...range(4).map((i): Block => {
        const seat = pair.indexOf(i);
        const there = seat < 0 ? null : panel(5 + seat * 15, 12, 13, 15);
        return { id: `product-${i}`, kind: "picture", at: [null, tile(i), there, null], product: i };
      }),
      { id: "asked", kind: "title", at: [null, null, panel(5, 5, 20, 3), panel(5, 47, 20, 3)] },
      { id: "line-1", kind: "text", at: [phone(0, 62, 30, 2.5), null, phone(0, 12, 34, 2.5), phone(0, 12, 34, 2.5)] },
      { id: "line-2", kind: "text", at: [phone(0, 67, 18, 2.5), null, phone(0, 17, 22, 2.5), phone(0, 17, 22, 2.5)] },
      { id: "go", kind: "main", at: [null, phone(0, 68, 38, 14), panel(5, 33, 28, 26), panel(5, 6, 28, 36)] },
      { id: "keep", kind: "button", at: [phone(0, 74, 38, 8), null, phone(0, 26, 38, 56), phone(0, 74, 38, 8)] },
    ];
  },
  touch: (chosen) => [PINS[1], tile(chosen), panel(5, 33, 28, 26), [94, 82, 34, 19]],
};

export const SCHEMES: Record<Scheme["id"], Scheme> = { machine: MACHINE, counter: COUNTER, handover: HANDOVER };
