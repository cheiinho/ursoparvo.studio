import { Inter } from "next/font/google";

/** The only typeface: Inter, variable weight and optical size. */
export const inter = Inter({
  // Preloaded subsets only: latin-ext is still served, on demand.
  subsets: ["latin"],
  axes: ["opsz"],
  style: "normal",
  variable: "--font-inter",
  display: "swap",
});

/** Its italic, for the few asides that use it: fetched only where it appears. */
export const interItalic = Inter({
  subsets: ["latin"],
  axes: ["opsz"],
  style: "italic",
  variable: "--font-inter-italic",
  display: "swap",
  preload: false,
});
