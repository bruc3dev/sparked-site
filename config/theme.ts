/**
 * THEME COLORS
 *
 * Every color on the site comes from this file. Change a code here and the
 * pages, buttons, footer, and share image all update.
 * (The small icon in the browser tab is its own file: src/app/icon.svg.)
 *
 * Keep text easy to read: check pairs at
 * https://webaim.org/resources/contrastchecker/ and aim for 4.5 to 1 or more
 * (3 to 1 is enough for big headlines).
 */

export const theme = {
  // Dark sections, the fact cards, the footer, and all text on light colors.
  navy: "#14213D",

  // A slightly lighter navy, for cards that sit on a navy section.
  navySoft: "#22335A",

  // SparkED orange: main buttons, key words on navy, and the call to action band.
  // Text on orange is always navy. White on this orange is too hard to read.
  orange: "#F28C28",

  // A deeper orange for key words in headlines on light sections, where the
  // main orange is too pale to read. Only use it for large text.
  orangeDeep: "#CC5F0C",

  // Very light orange, for the chemistry color.
  orangeTint: "#FDEBD6",

  // Sky blue: icons, small labels, and key words on navy.
  sky: "#6EC1E4",

  // A deeper blue for links and key words on light sections.
  skyDeep: "#1B6C93",

  // Very light blue, for some light sections and the physics color.
  skyTint: "#E2F2FA",

  // Very light navy, for the biology color.
  navyTint: "#E3E7F1",

  // Background of most light sections: a warm off white.
  paper: "#F7F5F0",

  // Thin lines and the edges of form boxes.
  rule: "#DDD8CC",
};
