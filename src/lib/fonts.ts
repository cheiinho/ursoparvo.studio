import { Inter } from "next/font/google";

/** The only typeface: Inter, variable weight and optical size. */
export const inter = Inter({
  // Preloaded subsets only: latin-ext is still served, on demand.
  subsets: ["latin"],
  axes: ["opsz"],
  style: ["normal", "italic"],
  variable: "--font-inter",
  display: "swap",
});
