/** The machine behind the simulator: catalogue, prices and what each action does. Money is in cents. */
import { INITIAL_CAMPAIGNS, type Campaign, type Daypart } from "./campaigns";
import type { Picture } from "./catalogue";
import { NO_PREFS, type Prefs } from "./prefs";

export const VENUES = ["vending", "restaurant"] as const;
export type Venue = (typeof VENUES)[number];
export const FORMATS = ["portrait", "landscape"] as const;
export type Format = (typeof FORMATS)[number];

export const PRODUCT_IDS = [
  // The one the operator adds
  "fresh",
  "burger",
  "veggie",
  "bowl",
  "fries",
  "soup",
  "cola",
  "water",
  "iceTea",
  "vinegar",
  "cheese",
  "ketchup",
  "espresso",
  "double",
  "decaf",
  "cake",
  "fruit",
] as const;
export type ProductId = (typeof PRODUCT_IDS)[number];

export type CategoryId =
  | "snacks"
  | "drinks"
  | "coffee"
  | "offers"
  | "meals"
  | "sides"
  | "desserts";

export type Filter =
  | "noSugar"
  | "noCaffeine"
  | "upToOne"
  | "vegetarian"
  | "noGluten"
  | "noMilk";

export type Method = "card" | "phone" | "money" | "voucher" | "counter";

export type Shelf = Exclude<CategoryId, "offers">;

type Product = {
  venues: readonly Venue[];
  category: Shelf;
  image: string;
  /** A photograph that fills its frame, not a product cut out on its own. */
  cover?: boolean;
  /** Where it sits behind the glass. What is made on the spot has no place. */
  slot: string | null;
  stock: number;
  tags: readonly Exclude<Filter, "upToOne">[];
};

const food = (
  category: Product["category"],
  image: string,
  stock: number,
  tags: Product["tags"],
): Product => ({ venues: ["restaurant"], category, image, cover: true, slot: null, stock, tags });

const packed = (
  category: Product["category"],
  image: string,
  slot: string | null,
  stock: number,
  tags: Product["tags"],
  venues: readonly Venue[] = ["vending"],
): Product => ({ venues, category, image, slot, stock, tags });

const PLANT = ["vegetarian", "noGluten", "noMilk"] as const;

export const PRODUCTS: Record<ProductId, Product> = {
  fresh: packed("drinks", "no-picture", "C1", 6, [], VENUES),
  burger: food("meals", "burger", 20, []),
  veggie: food("meals", "veggie-burger", 12, ["vegetarian"]),
  bowl: food("meals", "bowl", 9, PLANT),
  fries: food("sides", "fries", 30, PLANT),
  soup: food("sides", "soup", 14, ["vegetarian", "noGluten"]),
  cola: packed("drinks", "cola", "B1", 6, PLANT, VENUES),
  water: packed("drinks", "water", "B2", 8, ["noSugar", "noCaffeine", ...PLANT], VENUES),
  iceTea: packed("drinks", "ice-tea", "B3", 2, PLANT, VENUES),
  vinegar: packed("snacks", "crisps-vinegar", "A1", 5, ["noCaffeine"]),
  cheese: packed("snacks", "crisps-cheese", "A2", 4, ["noCaffeine"]),
  ketchup: packed("snacks", "crisps-ketchup", "A3", 3, ["noCaffeine"]),
  espresso: packed("coffee", "espresso", null, 40, ["noSugar"]),
  double: packed("coffee", "espresso", null, 40, ["noSugar"]),
  decaf: packed("coffee", "espresso", null, 40, ["noSugar"]),
  cake: food("desserts", "cake", 8, ["vegetarian"]),
  fruit: food("desserts", "fruit", 10, PLANT),
};

type VenueSpec = {
  categories: readonly CategoryId[];
  filters: readonly Filter[];
  methods: readonly Method[];
  popular: readonly ProductId[];
  more: readonly ProductId[];
  /** One of each costs less, once per pair. */
  combo: { pair: readonly [CategoryId, CategoryId]; discount: number };
};

export const VENUE: Record<Venue, VenueSpec> = {
  vending: {
    categories: ["snacks", "drinks", "coffee", "offers"],
    filters: ["noSugar", "noCaffeine", "upToOne"],
    methods: ["card", "phone", "money", "voucher"],
    popular: ["cola", "vinegar", "espresso", "water"],
    more: ["iceTea", "cheese", "ketchup"],
    combo: { pair: ["drinks", "snacks"], discount: 30 },
  },
  restaurant: {
    categories: ["meals", "sides", "drinks", "desserts"],
    filters: ["vegetarian", "noGluten", "noMilk"],
    methods: ["card", "phone", "counter"],
    popular: ["burger", "fries", "bowl", "veggie"],
    more: ["soup", "fruit", "cake"],
    combo: { pair: ["drinks", "meals"], discount: 100 },
  },
};

export const CREAM_PRICE = 20;
export const MAX_SUGAR = 5;
export const VOUCHER_VALUE = 200;
export const COINS = [50, 100, 200] as const;

const BLOCKS = ["popular", "more", "categories", "banner"] as const;
export type BlockId = (typeof BLOCKS)[number];

export type Sold = {
  price: number;
  offer: boolean;
  /** Percent taken off while it is on offer. */
  off: number;
  on: boolean;
  /** Written by the operator, in one language. Empty means the translated text. */
  name: string;
  detail: string;
  picture: Picture | null;
  shelf: Shelf;
};

/** Everything the remote management decides. */
export type Config = {
  service: boolean;
  theme: "light" | "dark";
  combo: boolean;
  campaigns: readonly Campaign[];
  blocks: { id: BlockId; on: boolean }[];
  products: Record<ProductId, Sold>;
};

const PRICES: Record<ProductId, number> = {
  fresh: 150,
  burger: 790,
  veggie: 750,
  bowl: 850,
  fries: 250,
  soup: 280,
  cola: 100,
  water: 50,
  iceTea: 100,
  vinegar: 120,
  cheese: 120,
  ketchup: 120,
  espresso: 40,
  double: 60,
  decaf: 40,
  cake: 320,
  fruit: 290,
};

export const INITIAL_CONFIG: Config = {
  service: true,
  theme: "light",
  combo: true,
  campaigns: INITIAL_CAMPAIGNS,
  // A second row is there for whoever wants it. Without it, everything else has room.
  blocks: BLOCKS.map((id) => ({ id, on: id !== "more" })),
  products: Object.fromEntries(
    PRODUCT_IDS.map((id): [ProductId, Sold] => [
      id,
      {
        price: PRICES[id],
        offer: id === "water" || id === "cheese",
        off: 20,
        on: id !== "fresh",
        name: "",
        detail: "",
        picture: null,
        shelf: PRODUCTS[id].category,
      },
    ]),
  ) as Record<ProductId, Sold>,
};

export type Extras = { sugar: number; cream: boolean };
export type Line = { key: string; id: ProductId; qty: number; extras: Extras | null };
export type Unit = { id: ProductId; refund: number; status: "waiting" | "out" | "stuck" };

export type Screen =
  | { name: "attract" | "home" | "basket" | "dispense" | "done" }
  | { name: "category"; id: CategoryId }
  | { name: "product"; id: ProductId };

export type Machine = {
  venue: Venue;
  format: Format;
  config: Config;
  /** Published while someone is buying: it waits for the purchase to end. */
  pending: Config | null;
  /** What this person asked the screen to be. Forgotten when they leave. */
  prefs: Prefs;
  time: Daypart;
  /** People served, so that campaigns take turns between them. */
  visits: number;
  stock: Record<ProductId, number>;
  credit: number;
  lines: Line[];
  screen: Screen;
  payment: { method: Method; status: "waiting" | "checking" | "unknown" | "refused" } | null;
  units: Unit[];
  /** Products lying in the hatch or on the counter. */
  hatch: ProductId[];
  /** Restaurant only: here or to go, and whether someone brings it. */
  meal: { away: boolean; table: boolean };
  order: number;
  unpaid: boolean;
  /** Faults the visitor asked for. Each one happens once. */
  faults: { refuse: boolean; offline: boolean; jam: boolean };
};

/** The bank has been asked and has not answered yet. */
export const isPending = (payment: Machine["payment"]) =>
  payment?.status === "checking" || payment?.status === "unknown";

const fullStock = () =>
  Object.fromEntries(PRODUCT_IDS.map((id) => [id, PRODUCTS[id].stock])) as Machine["stock"];

export function initialMachine(venue: Venue = "vending", config: Config = INITIAL_CONFIG): Machine {
  return {
    venue,
    format: "portrait",
    config,
    pending: null,
    prefs: NO_PREFS,
    time: "afternoon",
    visits: 0,
    stock: fullStock(),
    credit: 0,
    lines: [],
    screen: { name: "attract" },
    payment: null,
    units: [],
    hatch: [],
    meal: { away: false, table: false },
    order: 26,
    unpaid: false,
    faults: { refuse: false, offline: false, jam: false },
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
  | { type: "meal"; meal: Partial<Machine["meal"]> }
  | { type: "prefs"; prefs: Partial<Prefs> }
  | { type: "fault"; fault: keyof Machine["faults"]; on: boolean }
  | { type: "venue"; venue: Venue }
  | { type: "format"; format: Format }
  | { type: "time"; time: Daypart }
  | { type: "handover"; venue: Venue; lines: readonly Line[]; prefs: Prefs }
  | { type: "restock" }
  | { type: "publish"; config: Config }
  | { type: "leave" };

// ——— Prices and stock ———

export function priceOf(config: Config, id: ProductId): number {
  const { price, offer, off } = config.products[id];
  return offer ? Math.round((price * (100 - off)) / 100) : price;
}

export const linePrice = (config: Config, line: Pick<Line, "id" | "extras">) =>
  priceOf(config, line.id) + (line.extras?.cream ? CREAM_PRICE : 0);

export const shelfOf = (config: Config, id: ProductId): Shelf => config.products[id].shelf;

const countOf = (config: Config, lines: readonly Line[], category: CategoryId) =>
  lines.reduce((sum, l) => sum + (shelfOf(config, l.id) === category ? l.qty : 0), 0);

/** No place sells the other's pair, so both can be counted without asking where we are. */
export function comboDiscount(config: Config, lines: readonly Line[]): number {
  if (!config.combo) return 0;
  return VENUES.reduce((sum, venue) => {
    const { pair, discount } = VENUE[venue].combo;
    return sum + Math.min(countOf(config, lines, pair[0]), countOf(config, lines, pair[1])) * discount;
  }, 0);
}

export function totalOf(config: Config, lines: readonly Line[]): number {
  const sum = lines.reduce((acc, line) => acc + linePrice(config, line) * line.qty, 0);
  return sum - comboDiscount(config, lines);
}

/** What is left to pay once the credit is used. */
export const dueOf = (m: Machine) => Math.max(0, totalOf(m.config, m.lines) - m.credit);

export const unitsOf = (lines: readonly Line[]) => lines.reduce((sum, l) => sum + l.qty, 0);

const sells = (m: Pick<Machine, "config" | "venue">, id: ProductId) =>
  m.config.products[id].on &&
  PRODUCTS[id].venues.includes(m.venue) &&
  VENUE[m.venue].categories.includes(shelfOf(m.config, id));

/** What the start of the menu shows. Something new goes first and takes the last one's place. */
export function popularIn(m: Pick<Machine, "config" | "venue">): ProductId[] {
  const { popular } = VENUE[m.venue];
  const all = sells(m, "fresh") ? (["fresh", ...popular.slice(0, 3)] as const) : popular;
  return all.filter((id) => sells(m, id));
}

/** How many more of a product fit in the basket. */
export function available(m: Machine, id: ProductId): number {
  const inBasket = m.lines.reduce((sum, l) => sum + (l.id === id ? l.qty : 0), 0);
  return m.stock[id] - inBasket;
}

export function productsIn(
  m: Pick<Machine, "config" | "venue">,
  category: CategoryId,
  filters: readonly Filter[] = [],
): ProductId[] {
  return PRODUCT_IDS.filter((id) => {
    if (!sells(m, id)) return false;
    if (category === "offers" ? !m.config.products[id].offer : shelfOf(m.config, id) !== category) {
      return false;
    }
    return filters.every((filter) =>
      filter === "upToOne" ? priceOf(m.config, id) <= 100 : PRODUCTS[id].tags.includes(filter),
    );
  });
}

/** What goes with the basket: first what completes a pair, then what the credit left still buys. */
export function suggestions(m: Machine, count: number): ProductId[] {
  const [a, b] = VENUE[m.venue].combo.pair;
  const missing = countOf(m.config, m.lines, a) - countOf(m.config, m.lines, b);
  const left = m.credit - totalOf(m.config, m.lines);
  const score = (id: ProductId) => {
    const category = shelfOf(m.config, id);
    const pairs = m.config.combo && ((category === a && missing < 0) || (category === b && missing > 0));
    return (pairs ? 2 : 0) + (left > 0 && priceOf(m.config, id) <= left ? 1 : 0);
  };
  return PRODUCT_IDS.filter(
    (id) => sells(m, id) && available(m, id) > 0 && !m.lines.some((l) => l.id === id),
  )
    .sort((x, y) => score(y) - score(x))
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

function startDelivery(m: Machine, unpaid = false): Machine {
  return {
    ...m,
    credit: unpaid ? m.credit : Math.max(0, m.credit - totalOf(m.config, m.lines)),
    units: unitsToDeliver(m.config, m.lines),
    lines: [],
    payment: null,
    order: m.order + 1,
    unpaid,
    screen: { name: "dispense" },
  };
}

function step(m: Machine, action: Action): Machine {
  const busy = m.screen.name === "dispense" || isPending(m.payment);
  switch (action.type) {
    case "go":
      return busy ? m : { ...m, screen: action.screen, payment: null };
    case "add": {
      if (busy || !sells(m, action.id) || available(m, action.id) < 1) return m;
      const extras = shelfOf(m.config, action.id) === "coffee"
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
      if (action.method === "counter") return startDelivery(m, true);
      return { ...m, payment: { method: action.method, status: "waiting" } };
    case "payWithCredit":
      return busy || m.lines.length === 0 || dueOf(m) > 0 ? m : startDelivery(m);
    case "cancelPayment":
      return busy ? m : { ...m, payment: null };
    case "present":
      if (!m.payment || busy || m.payment.method === "money" || m.payment.method === "voucher") return m;
      return { ...m, payment: { ...m.payment, status: "checking" } };
    case "settle":
      if (!m.payment || !isPending(m.payment)) return m;
      // Without an answer nobody can say whether the money left, so nothing else can be paid
      if (m.faults.offline) {
        return {
          ...m,
          payment: { ...m.payment, status: "unknown" },
          faults: { ...m.faults, offline: false },
        };
      }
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
      const stuck = m.faults.jam && m.venue === "vending" && PRODUCTS[unit.id].slot !== null;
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
    case "meal":
      return busy ? m : { ...m, meal: { ...m.meal, ...action.meal } };
    case "prefs":
      return { ...m, prefs: { ...m.prefs, ...action.prefs } };
    case "fault":
      return { ...m, faults: { ...m.faults, [action.fault]: action.on } };
    case "venue":
      if (action.venue === m.venue) return m;
      return {
        ...initialMachine(action.venue, m.pending ?? m.config),
        format: m.format,
        prefs: m.prefs,
        time: m.time,
      };
    case "format":
      return { ...m, format: action.format };
    case "time":
      return { ...m, time: action.time };
    case "handover": {
      if (busy) return m;
      const here = step(step(m, { type: "venue", venue: action.venue }), { type: "clear" });
      const filled = action.lines
        .flatMap((line) => Array.from({ length: line.qty }, () => line))
        .reduce((to, { id, extras }) => step(to, { type: "add", id, extras: extras ?? undefined }), here);
      return { ...filled, prefs: action.prefs, payment: null, screen: { name: "basket" } };
    }
    case "restock":
      return { ...m, stock: fullStock() };
    case "publish":
      return { ...m, pending: action.config };
    case "leave":
      if (busy) return m;
      return {
        ...m,
        lines: [],
        payment: null,
        prefs: NO_PREFS,
        meal: { away: false, table: false },
        visits: m.visits + 1,
        screen: { name: "attract" },
      };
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
