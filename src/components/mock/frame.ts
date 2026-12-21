import { GeistSans } from "geist/font/sans";
import "./mock.css";

/** Classes for a product mockup root: shared shadcn tokens, Geist, and the product's colour. */
export function mockClass(product: "carpool" | "intraday"): string {
  return `mock mock--${product} ${GeistSans.variable}`;
}
