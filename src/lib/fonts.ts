import { Fredoka, Nunito_Sans } from "next/font/google";

// Fonts are downloaded once when the site builds and served from our own
// site, so visitors never connect to Google.
// These fonts have no Chinese characters, so Chinese text falls back to the
// phone's built-in Chinese font (see the font lists in globals.css).

export const fredoka = Fredoka({
  subsets: ["latin"],
  variable: "--font-fredoka",
  display: "swap",
});

export const nunitoSans = Nunito_Sans({
  subsets: ["latin"],
  variable: "--font-nunito",
  display: "swap",
});

export const fontVariables = `${fredoka.variable} ${nunitoSans.variable}`;
