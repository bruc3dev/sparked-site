/**
 * IMPACT NUMBERS
 *
 * These show up in a navy band on the home page, once they are real.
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
  // The numbers below are samples. While this is true, the whole band is hidden,
  // so nobody mistakes them for real results. Put in your real numbers, then set
  // this to false and the band appears. Three or four numbers fit best.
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
