/**
 * IMPACT NUMBERS
 *
 * These show up in the navy strip on the home page.
 * Update the numbers whenever you like (once a month is plenty).
 */

import type { Bilingual } from "../config/site";

type Stat = {
  value: number;
  // Optional text after the number, like "+".
  suffix?: string;
  label: Bilingual;
};

export const impact: { placeholder: boolean; stats: Stat[] } = {
  // While this is true, the site shows a small "Sample numbers" tag so nobody
  // mistakes these for real results. Set it to false once the numbers are real.
  placeholder: true,

  stats: [
    {
      value: 30,
      suffix: "+",
      label: { en: "Students served", zh: "学生人数" },
    },
    {
      value: 10,
      label: { en: "Classes taught", zh: "已上课次数" },
    },
    {
      value: 8,
      label: { en: "Hours taught", zh: "授课小时数" },
    },
  ],
};
