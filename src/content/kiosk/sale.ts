/** One purchase, from the first touch to the hatch. Amounts are in cents. */

export const PRODUCT_IDS = ["water", "juice", "crisps", "cookies"] as const;
export type ProductId = (typeof PRODUCT_IDS)[number];
/** By product, in the order of `PRODUCT_IDS`. */
export type PerProduct = readonly number[];

export const PRICES: PerProduct = [80, 120, 100, 110];
/** Each shelf holds two. */
export const MAX_EACH = 2;
export const COIN = 100;

export const VIEWS = ["start", "choose", "look", "pay", "collect"] as const;
export type View = (typeof VIEWS)[number];

export const METHODS = ["card", "phone", "coins"] as const;
export type Method = (typeof METHODS)[number];

/** What can go wrong with nobody around. It happens once, then it is over. */
export const FAULTS = ["offline", "jam", "power"] as const;
export type Fault = (typeof FAULTS)[number];

type Unit = { product: number; status: "waiting" | "out" | "stuck" };

export type Sale = {
  view: View;
  /** The product being looked at. */
  chosen: number;
  basket: PerProduct;
  method: Method;
  payment: "ready" | "checking" | "unknown" | "cancelled";
  /** Coins put in for this purchase. */
  coins: number;
  /** What the machine owes the person. */
  credit: number;
  units: readonly Unit[];
  fault: Fault | null;
  /** The light went out halfway. */
  dark: boolean;
};

export type SaleAction =
  | { type: "start" | "home" | "back" | "checkout" | "coin" | "tap" | "answer" | "eject" | "light" | "collect" }
  | { type: "see" | "add" | "remove"; product: number }
  | { type: "method"; method: Method }
  /** Sets the stage for a fault, with the basket ready to be paid. */
  | { type: "scene"; fault: Fault | null };

export const NEW_SALE: Sale = {
  view: "start",
  chosen: 0,
  basket: PRICES.map(() => 0),
  method: "card",
  payment: "ready",
  coins: 0,
  credit: 0,
  units: [],
  fault: null,
  dark: false,
};

export const countOf = (sale: Sale) => sale.basket.reduce((sum, n) => sum + n, 0);
export const totalOf = (sale: Sale, prices: PerProduct) => sale.basket.reduce((sum, n, i) => sum + n * prices[i], 0);
/** What is still to be paid, once coins and credit are counted. */
export const dueOf = (sale: Sale, prices: PerProduct) => Math.max(0, totalOf(sale, prices) - sale.credit - sale.coins);
export const finished = (sale: Sale) => sale.view === "collect" && sale.units.every((unit) => unit.status !== "waiting");

const waiting = (sale: Sale) => sale.payment === "checking" || sale.payment === "unknown";

/** The money is in: whatever is over stays as credit, and the products start to come out. */
function deliver(sale: Sale, prices: PerProduct): Sale {
  return {
    ...sale,
    view: "collect",
    payment: "ready",
    credit: Math.max(0, sale.credit + sale.coins - totalOf(sale, prices)),
    coins: 0,
    units: sale.basket.flatMap((n, product) => Array.from({ length: n }, (): Unit => ({ product, status: "waiting" }))),
  };
}

function eject(sale: Sale, prices: PerProduct): Sale {
  const next = sale.units.findIndex((unit) => unit.status === "waiting");
  if (next < 0 || sale.dark) return sale;
  const last = next === sale.units.length - 1;
  // Halfway if there is a halfway, so there is something to compare with
  const now = next > 0 || last;
  if (sale.fault === "power" && now) return { ...sale, dark: true, fault: null };
  const stuck = sale.fault === "jam" && now;
  const { product } = sale.units[next];
  return {
    ...sale,
    fault: stuck ? null : sale.fault,
    credit: sale.credit + (stuck ? prices[product] : 0),
    units: sale.units.map((unit, i) => (i === next ? { product, status: stuck ? "stuck" : "out" } : unit)),
  };
}

export function step(prices: PerProduct) {
  return (sale: Sale, action: SaleAction): Sale => {
    // Nobody can change a purchase while the bank is answering, or while it is coming out
    if (waiting(sale) && action.type !== "answer" && action.type !== "scene") return sale;
    if (sale.view === "collect" && !finished(sale) && !["eject", "light", "scene"].includes(action.type)) return sale;

    switch (action.type) {
      case "start":
        return { ...sale, view: "choose" };
      case "home":
      case "collect":
        return { ...NEW_SALE, credit: sale.credit + sale.coins, fault: sale.fault };
      case "see":
        return sale.view === "collect" ? sale : { ...sale, view: "look", chosen: action.product };
      case "add":
      case "remove": {
        const n = Math.min(MAX_EACH, Math.max(0, sale.basket[action.product] + (action.type === "add" ? 1 : -1)));
        return { ...sale, view: "choose", basket: sale.basket.map((was, i) => (i === action.product ? n : was)) };
      }
      case "back":
        return { ...sale, view: sale.view === "choose" ? "start" : "choose", payment: "ready", credit: sale.credit + sale.coins, coins: 0 };
      case "checkout":
        return countOf(sale) > 0 ? { ...sale, view: "pay", payment: "ready" } : sale;
      case "method":
        return { ...sale, method: action.method, payment: "ready" };
      case "coin": {
        if (sale.view !== "pay") return sale;
        const paid: Sale = { ...sale, payment: "ready", coins: sale.coins + COIN };
        return dueOf(paid, prices) === 0 ? deliver(paid, prices) : paid;
      }
      case "tap":
        if (sale.view !== "pay") return sale;
        // Credit that covers everything needs no bank
        return dueOf(sale, prices) === 0 ? deliver(sale, prices) : { ...sale, payment: "checking" };
      case "answer":
        if (sale.payment === "checking") return sale.fault === "offline" ? { ...sale, payment: "unknown", fault: null } : deliver(sale, prices);
        return sale.payment === "unknown" ? { ...sale, payment: "cancelled" } : sale;
      case "eject":
        return sale.view === "collect" ? eject(sale, prices) : sale;
      case "light":
        return { ...sale, dark: false };
      case "scene":
        return action.fault ? { ...NEW_SALE, view: "pay", basket: [1, 0, 1, 0], fault: action.fault } : NEW_SALE;
    }
  };
}
