import "./mock.css";

/** Classes for a product mockup root: shared shadcn tokens, Inter, and the product's colour. */
export function mockClass(product: "carpool" | "intraday" | "desks"): string {
  return `mock mock--${product}`;
}
