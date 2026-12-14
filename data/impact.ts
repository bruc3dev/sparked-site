/**
 * NUMBERS ON THE HOME PAGE
 *
 * 1. heroBadge: the small white badge on the big photo
 * 2. facts:     the four navy cards
 * 3. impact:    your real results, hidden until you fill them in
 *
 * {min} and {max} are filled in with the ages from data/course.ts.
 */

import type { Bilingual } from "../config/site";

// 50 minutes comes from our class time, 2:30 to 3:20 PM. When you have a real
// number to show, like students served, change both lines here.
export const heroBadge: { value: Bilingual; label: Bilingual } = {
  value: { en: "50 minutes", zh: "50分钟" },
  label: { en: "of science every Sunday", zh: "每个周日的科学课" },
};

// Icons you can use: "ages", "calendar", "free", "teacher", "students", "classes", "time"
export type FactIcon = "ages" | "calendar" | "free" | "teacher" | "students" | "classes" | "time";

export type Fact = {
  icon: FactIcon;
  value: Bilingual;
  label: Bilingual;
};

// To show a real number instead, change a card's value and label, for example
// the label { en: "Students served", zh: "学生人数" } with the icon "students".
// Keep it to four cards so they fit in one row.
export const facts: Fact[] = [
  {
    icon: "ages",
    value: { en: "{min} to {max}", zh: "{min}至{max}岁" },
    label: { en: "Ages", zh: "孩子的年龄" },
  },
  {
    icon: "calendar",
    value: { en: "Sundays", zh: "每周日" },
    label: { en: "Every week", zh: "每个星期都有课" },
  },
  {
    icon: "free",
    value: { en: "100% free", zh: "100%免费" },
    label: { en: "No cost to families", zh: "家长不需要付任何费用" },
  },
  {
    icon: "teacher",
    value: { en: "Student led", zh: "学生主导" },
    label: { en: "Taught by high schoolers", zh: "由高中生授课" },
  },
];

type Stat = {
  value: number;
  // Optional text after the number, like "+".
  suffix?: string;
  label: Bilingual;
};

export const impact: { placeholder: boolean; stats: Stat[] } = {
  // The numbers below are samples. While this is true, they are hidden, so
  // nobody mistakes them for real results. Put in your real numbers, then set
  // this to false and they appear under the four fact cards. Three or four
  // numbers fit best.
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
