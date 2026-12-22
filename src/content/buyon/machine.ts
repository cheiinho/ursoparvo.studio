/** The machine behind the simulator: catalogue, prices and what each action does. Money is in cents. */

export const PRODUCT_IDS = [
  "cola",
  "water",
  "iceTea",
  "vinegar",
  "cheese",
  "ketchup",
  "espresso",
  "double",
  "decaf",
] as const;
export type ProductId = (typeof PRODUCT_IDS)[number];

export const CATEGORIES = ["snacks", "drinks", "coffee", "offers"] as const;
export type CategoryId = (typeof CATEGORIES)[number];

export const FILTERS = ["noSugar", "noCaffeine", "upToOne"] as const;
export type Filter = (typeof FILTERS)[number];

type Product = {
  category: Exclude<CategoryId, "offers">;
  image: string;
  /** Where it sits behind the glass. Coffee is made, so it has no place. */
  slot: string | null;
  stock: number;
  noSugar?: boolean;
  noCaffeine?: boolean;
};

export const PRODUCTS: Record<ProductId, Product> = {
  cola: { category: "drinks", image: "coca-cola", slot: "B1", stock: 6 },
  water: { category: "drinks", image: "water", slot: "B2", stock: 8, noSugar: true, noCaffeine: true },
  iceTea: { category: "drinks", image: "ice-tea", slot: "B3", stock: 2 },
  vinegar: { category: "snacks", image: "lays-vinegar", slot: "A1", stock: 5, noCaffeine: true },
  cheese: { category: "snacks", image: "lays-cheese", slot: "A2", stock: 4, noCaffeine: true },
  ketchup: { category: "snacks", image: "lays-ketchup", slot: "A3", stock: 3, noCaffeine: true },
  espresso: { category: "coffee", image: "espresso", slot: null, stock: 40, noSugar: true },
  double: { category: "coffee", image: "espresso", slot: null, stock: 40, noSugar: true },
  decaf: { category: "coffee", image: "espresso", slot: null, stock: 40, noSugar: true },
};

export const CREAM_PRICE = 20;
export const MAX_SUGAR = 5;
export const COMBO_DISCOUNT = 30;
export const VOUCHER_VALUE = 200;
export const COINS = [50, 100, 200] as const;

export const BLOCKS = ["categories", "banner", "popular", "snacks"] as const;
export type BlockId = (typeof BLOCKS)[number];
export const BANNERS = ["joker", "music"] as const;
export type Banner = (typeof BANNERS)[number];
export const CAMPAIGNS = ["pepsi", "buyon"] as const;
export type Campaign = (typeof CAMPAIGNS)[number];

/** Everything the remote management decides. */
export type Config = {
  service: boolean;
  theme: "light" | "dark";
  campaign: Campaign;
  banner: Banner;
  combo: boolean;
  blocks: { id: BlockId; on: boolean }[];
  products: Record<ProductId, { price: number; offer: boolean; on: boolean }>;
};

const product = (price: number, offer = false) => ({ price, offer, on: true });

export const INITIAL_CONFIG: Config = {
  service: true,
  theme: "light",
  campaign: "pepsi",
  banner: "joker",
  combo: true,
  blocks: BLOCKS.map((id) => ({ id, on: true })),
  products: {
    cola: product(100),
    water: product(50, true),
    iceTea: product(100),
    vinegar: product(120),
    cheese: product(120, true),
    ketchup: product(120),
    espresso: product(40),
    double: product(60),
    decaf: product(40),
  },
};

export type Extras = { sugar: number; cream: boolean };
export type Line = { key: string; id: ProductId; qty: number; extras: Extras | null };
export type Unit = { id: ProductId; refund: number; status: "waiting" | "out" | "stuck" };
export type Method = "card" | "mbway" | "alipay" | "money" | "voucher";

export type Screen =
  | { name: "attract" | "home" | "basket" | "dispense" | "done" }
  | { name: "category"; id: CategoryId }
  | { name: "product"; id: ProductId };

export type Machine = {
  config: Config;
  /** Published while someone is buying: it waits for the purchase to end. */
  pending: Config | null;
  stock: Record<ProductId, number>;
  credit: number;
  lines: Line[];
  screen: Screen;
  payment: { method: Method; status: "waiting" | "checking" | "refused" } | null;
  units: Unit[];
  /** Products lying in the hatch. */
  hatch: ProductId[];
  /** Faults the visitor asked for. Each one happens once. */
  faults: { refuse: boolean; jam: boolean };
};

export function initialMachine(): Machine {
  return {
    config: INITIAL_CONFIG,
    pending: null,
    stock: Object.fromEntries(
      PRODUCT_IDS.map((id) => [id, PRODUCTS[id].stock]),
    ) as Machine["stock"],
    credit: 0,
    lines: [],
    screen: { name: "attract" },
    payment: null,
    units: [],
    hatch: [],
    faults: { refuse: false, jam: false },
  };
}

export type Action =
  | { type: "go"; screen: Screen }
  | { type: "add"; id: ProductId; extras?: Extras }
  | { type: "quantity"; key: string; by: 1 | -1 }
  | { type: "clear" }
  | { type: "pay"; method: Method }
  | { type: "payWithCredit" }
  | { type: "cancelPayment" }
  | { type: "present" }
  | { type: "settle" }
  | { type: "drop" }
  | { type: "insert"; amount: number }
  | { type: "returnCredit" }
  | { type: "collect" }
  | { type: "fault"; fault: keyof Machine["faults"]; on: boolean }
  | { type: "restock" }
  | { type: "publish"; config: Config }
  | { type: "leave" };

// ——— Prices and stock ———

export function priceOf(config: Config, id: ProductId): number {
  const { price, offer } = config.products[id];
  return offer ? Math.round(price * 0.8) : price;
}

export const linePrice = (config: Config, line: Pick<Line, "id" | "extras">) =>
  priceOf(config, line.id) + (line.extras?.cream ? CREAM_PRICE : 0);

const countOf = (lines: readonly Line[], category: Product["category"]) =>
  lines.reduce((sum, l) => sum + (PRODUCTS[l.id].category === category ? l.qty : 0), 0);

/** A cold drink and a snack together cost less, once per pair. */
export function comboDiscount(config: Config, lines: readonly Line[]): number {
  if (!config.combo) return 0;
  return Math.min(countOf(lines, "drinks"), countOf(lines, "snacks")) * COMBO_DISCOUNT;
}

export function totalOf(config: Config, lines: readonly Line[]): number {
  const sum = lines.reduce((acc, line) => acc + linePrice(config, line) * line.qty, 0);
  return sum - comboDiscount(config, lines);
}

/** What is left to pay once the credit is used. */
export const dueOf = (m: Machine) => Math.max(0, totalOf(m.config, m.lines) - m.credit);

export const unitsOf = (lines: readonly Line[]) => lines.reduce((sum, l) => sum + l.qty, 0);

/** How many more of a product fit in the basket. */
export function available(m: Machine, id: ProductId): number {
  const inBasket = m.lines.reduce((sum, l) => sum + (l.id === id ? l.qty : 0), 0);
  return m.stock[id] - inBasket;
}

export function productsIn(
  config: Config,
  category: CategoryId,
  filters: readonly Filter[] = [],
): ProductId[] {
  return PRODUCT_IDS.filter((id) => {
    const p = PRODUCTS[id];
    const sold = config.products[id];
    if (!sold.on) return false;
    if (category === "offers" ? !sold.offer : p.category !== category) return false;
    return filters.every((filter) =>
      filter === "upToOne" ? priceOf(config, id) <= 100 : Boolean(p[filter]),
    );
  });
}

/** What goes with the basket: first what completes a combo, then what the credit left still buys. */
export function suggestions(m: Machine, count: number): ProductId[] {
  const drinks = countOf(m.lines, "drinks");
  const snacks = countOf(m.lines, "snacks");
  const left = m.credit - totalOf(m.config, m.lines);
  const score = (id: ProductId) => {
    const { category } = PRODUCTS[id];
    const pairs =
      m.config.combo &&
      ((category === "drinks" && snacks > drinks) || (category === "snacks" && drinks > snacks));
    return (pairs ? 2 : 0) + (left > 0 && priceOf(m.config, id) <= left ? 1 : 0);
  };
  return PRODUCT_IDS.filter(
    (id) => m.config.products[id].on && available(m, id) > 0 && !m.lines.some((l) => l.id === id),
  )
    .sort((a, b) => score(b) - score(a))
    .slice(0, count);
}

// ——— What happens ———

/** Every unit to deliver, with what comes back if it gets stuck. */
function unitsToDeliver(config: Config, lines: readonly Line[]): Unit[] {
  const units: Unit[] = [];
  let left = lines.map((line) => ({ ...line }));
  for (const line of lines) {
    for (let i = 0; i < line.qty; i++) {
      const before = totalOf(config, left);
      left = left.map((l) => (l.key === line.key ? { ...l, qty: l.qty - 1 } : l));
      units.push({ id: line.id, refund: before - totalOf(config, left), status: "waiting" });
    }
  }
  return units;
}

function startDelivery(m: Machine): Machine {
  return {
    ...m,
    credit: Math.max(0, m.credit - totalOf(m.config, m.lines)),
    units: unitsToDeliver(m.config, m.lines),
    lines: [],
    payment: null,
    screen: { name: "dispense" },
  };
}

function step(m: Machine, action: Action): Machine {
  const busy = m.screen.name === "dispense" || m.payment?.status === "checking";
  switch (action.type) {
    case "go":
      return busy ? m : { ...m, screen: action.screen, payment: null };
    case "add": {
      if (busy || !m.config.products[action.id].on || available(m, action.id) < 1) return m;
      const extras = PRODUCTS[action.id].category === "coffee"
        ? (action.extras ?? { sugar: 2, cream: false })
        : null;
      const key = extras ? `${action.id}-${extras.sugar}-${extras.cream}` : action.id;
      const known = m.lines.some((l) => l.key === key);
      return {
        ...m,
        lines: known
          ? m.lines.map((l) => (l.key === key ? { ...l, qty: l.qty + 1 } : l))
          : [...m.lines, { key, id: action.id, qty: 1, extras }],
      };
    }
    case "quantity": {
      const line = m.lines.find((l) => l.key === action.key);
      if (busy || !line || (action.by > 0 && available(m, line.id) < 1)) return m;
      return {
        ...m,
        lines: m.lines
          .map((l) => (l === line ? { ...l, qty: l.qty + action.by } : l))
          .filter((l) => l.qty > 0),
      };
    }
    case "clear":
      return busy ? m : { ...m, lines: [], payment: null };
    case "pay":
      if (busy || m.lines.length === 0) return m;
      return { ...m, payment: { method: action.method, status: "waiting" } };
    case "payWithCredit":
      return busy || m.lines.length === 0 || dueOf(m) > 0 ? m : startDelivery(m);
    case "cancelPayment":
      return busy ? m : { ...m, payment: null };
    case "present":
      if (!m.payment || busy || m.payment.method === "money" || m.payment.method === "voucher") return m;
      return { ...m, payment: { ...m.payment, status: "checking" } };
    case "settle":
      if (m.payment?.status !== "checking") return m;
      if (m.faults.refuse) {
        return {
          ...m,
          payment: { ...m.payment, status: "refused" },
          faults: { ...m.faults, refuse: false },
        };
      }
      return startDelivery(m);
    case "drop": {
      const index = m.units.findIndex((u) => u.status === "waiting");
      if (m.screen.name !== "dispense") return m;
      if (index < 0) return { ...m, screen: { name: "done" } };
      const unit = m.units[index];
      const stuck = m.faults.jam && PRODUCTS[unit.id].slot !== null;
      const units = m.units.map((u, i): Unit =>
        i === index ? { ...u, status: stuck ? "stuck" : "out" } : u,
      );
      if (stuck) {
        return { ...m, units, credit: m.credit + unit.refund, faults: { ...m.faults, jam: false } };
      }
      return {
        ...m,
        units,
        stock: { ...m.stock, [unit.id]: m.stock[unit.id] - 1 },
        hatch: [...m.hatch, unit.id],
      };
    }
    case "insert":
      return { ...m, credit: m.credit + action.amount };
    case "returnCredit":
      return busy ? m : { ...m, credit: 0 };
    case "collect":
      return { ...m, hatch: [] };
    case "fault":
      return { ...m, faults: { ...m.faults, [action.fault]: action.on } };
    case "restock":
      return { ...m, stock: initialMachine().stock };
    case "publish":
      return { ...m, pending: action.config };
    case "leave":
      return busy ? m : { ...m, lines: [], payment: null, screen: { name: "attract" } };
  }
}

/** Prices never move under someone's basket: a new version enters between purchases. */
function applyPending(m: Machine): Machine {
  if (!m.pending || m.lines.length > 0 || m.screen.name === "dispense") return m;
  const { screen, pending } = m;
  const gone = screen.name === "product" && !pending.products[screen.id].on;
  return { ...m, config: pending, pending: null, screen: gone ? { name: "home" } : screen };
}

export const reduce = (m: Machine, action: Action): Machine => applyPending(step(m, action));
