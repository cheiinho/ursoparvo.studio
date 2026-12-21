import { Recursive } from "next/font/google";

/**
 * Recursive (SIL OFL 1.1): the site's only family. One variable font with
 * five axes; the site uses three voices from it:
 * - text: Linear (CASL 0), proportional (MONO 0);
 * - titles: Casual (CASL 1), heavy, for the studio's voice;
 * - labels, years, numbers: Mono (MONO 1).
 * The interactive mockups use Geist instead (see components/mock).
 */
export const recursive = Recursive({
  subsets: ["latin", "latin-ext"],
  axes: ["CASL", "MONO", "CRSV", "slnt"],
  variable: "--font-brand",
  display: "swap",
});

/** Font variables for every root <html>. */
export const fontVariables = recursive.variable;
