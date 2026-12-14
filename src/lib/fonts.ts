import { Inter, Noto_Sans_SC, Plus_Jakarta_Sans } from "next/font/google";

// Fonts are downloaded once when the site builds and served from our own
// site, so visitors never connect to Google.

/** Headings in English, and the SparkED name. */
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
});

/** Body text, buttons, and navigation in English. */
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

/**
 * All Chinese text. The font is split into many small files. A phone only
 * downloads the pieces with characters that are on the page, so it is not
 * preloaded.
 */
const notoSansSC = Noto_Sans_SC({
  variable: "--font-noto-sans-sc",
  preload: false,
});

export const fontVariables = [jakarta, inter, notoSansSC].map((font) => font.variable).join(" ");
