import {
  Caveat,
  Cormorant_Garamond,
  Noto_Sans_SC,
  Noto_Serif_SC,
  Source_Sans_3,
} from "next/font/google";

// Fonts are downloaded once when the site builds and served from our own
// site, so visitors never connect to Google.

/** Headlines in English. */
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
});

/** Body text and navigation in English. */
const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-source-sans",
});

/** Small photo captions in English. */
const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  preload: false,
});

// The Chinese fonts are split into many small files. A phone only downloads
// the pieces with characters that are on the page, so they are not preloaded.

/** Headlines in Chinese. */
const notoSerifSC = Noto_Serif_SC({
  weight: "600",
  variable: "--font-noto-serif-sc",
  preload: false,
});

/** Body text in Chinese. */
const notoSansSC = Noto_Sans_SC({
  weight: ["400", "600"],
  variable: "--font-noto-sans-sc",
  preload: false,
});

export const fontVariables = [cormorant, sourceSans, caveat, notoSerifSC, notoSansSC]
  .map((font) => font.variable)
  .join(" ");
