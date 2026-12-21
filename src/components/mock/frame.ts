import "./mock.css";

/** Classes for a product mockup root: shared shadcn tokens, FK Grotesk Neue, and the product's colour. */
export function mockClass(product: "carpool" | "intraday"): string {
  return `mock mock--${product}`;
}
