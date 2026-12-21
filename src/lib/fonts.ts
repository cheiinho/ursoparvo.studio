import { Inter } from "next/font/google";

/** The only typeface: Inter, variable weight and optical size. */
export const inter = Inter({
  subsets: ["latin", "latin-ext"],
  axes: ["opsz"],
  style: ["normal", "italic"],
  variable: "--font-inter",
  display: "swap",
});
