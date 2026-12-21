import localFont from "next/font/local";

/**
 * Strichpunkt Sans (SIL OFL 1.1, licence in public/fonts/strichpunkt/OFL.txt):
 * the only typeface. One variable file with a weight axis (400 to 900) and a
 * width axis (100 to 200). Titles take weight; text stays at 400.
 * There is no italic, so emphasis comes from weight, not slant.
 */
export const strichpunkt = localFont({
  src: [
    {
      path: "../../public/fonts/strichpunkt/StrichpunktSans-Variable.woff2",
      weight: "400 900",
      style: "normal",
    },
  ],
  variable: "--font-brand",
  display: "swap",
});

/** Font variables for every root <html>. */
export const fontVariables = strichpunkt.variable;
