import localFont from "next/font/local";

/** The only typeface: Inter, variable weight and optical size, served from here. Licence in src/fonts. */
export const inter = localFont({
  src: "../fonts/inter-latin-opsz-normal.woff2",
  weight: "100 900",
  style: "normal",
  variable: "--font-inter",
  display: "swap",
});

/** Letters beyond western European languages, for the gallery's markets: fetched only where they appear. */
export const interExt = localFont({
  src: "../fonts/inter-latin-ext-opsz-normal.woff2",
  weight: "100 900",
  style: "normal",
  variable: "--font-inter-ext",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C0, U+2113, U+2C60-2C7F, U+A720-A7FF",
    },
  ],
});

/** Its italic, for the few asides that use it: fetched only where it appears. */
export const interItalic = localFont({
  src: "../fonts/inter-latin-opsz-italic.woff2",
  weight: "100 900",
  style: "italic",
  variable: "--font-inter-italic",
  display: "swap",
  preload: false,
});
