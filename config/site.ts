/**
 * SITE SETTINGS
 *
 * This is the one place to change the organization name, logo, and contact
 * info. Every page reads from this file, so one edit here updates the whole
 * site. Colors are next door, in config/theme.ts.
 *
 * Text that appears in both languages is written like this:
 *   { en: "English text", zh: "中文" }
 *
 * Lines marked PLACEHOLDER still need your real info.
 * Run `npm run check` to see which placeholders are left.
 */

export type Bilingual = { en: string; zh: string };

type SiteConfig = {
  name: Bilingual;
  tagline: Bilingual;
  description: Bilingual;
  url: string;
  logo: { src: string | null };
  contact: {
    email: string;
    instagram: string;
    formspreeId: string;
  };
  chapterApplicationUrl: string;
  partnerSchool: Bilingual;
  foundersSchool: Bilingual;
  hometown: Bilingual;
};

export const site: SiteConfig = {
  // Organization name. If you do not have a Chinese name yet, use the same
  // name in both places.
  name: { en: "SparkED", zh: "SparkED" },

  // The big headline on the home page, also used in the footer and in link
  // previews. Words between *asterisks* are shown in the accent color, and in
  // italics in English.
  tagline: {
    en: "Science, taught by students who *love it.*",
    zh: "热爱科学的学生，带孩子*发现科学的乐趣。*",
  },

  // One or two sentences that Google shows under your site name.
  description: {
    en: "Free weekly science classes for kids ages 8 to 14 in Edison, NJ, taught by high school students.",
    zh: "由高中生授课，为新泽西州爱迪生市8至14岁的孩子开设的免费每周科学课。",
  },

  // Your live web address, with no slash at the end.
  // Change this after you connect your own domain.
  url: "https://sparked-site1.vercel.app",

  // Logo: put your logo file in the /public folder, then write its path here,
  // for example "/logo.svg" or "/logo.png". A square image works best.
  // Leave it as null to show only the name, set in the headline font.
  logo: { src: null },

  contact: {
    // The email shown on the site.
    email: "bruc33848@gmail.com",
    // Your Instagram handle, without the @, for example "sparked.nj".
    // While this is empty, Instagram is not shown anywhere on the site.
    instagram: "",
    // The form ID from formspree.io (the part after /f/ in your form link).
    // Leave it empty until you set it up. The form will ask people to email you instead.
    formspreeId: "",
  },

  // Link to the Google Form where students apply to start a chapter.
  // Paste the full link, for example "https://forms.gle/abc123".
  // While this is empty, the Apply button on the chapters page is turned off
  // and asks people to email you instead.
  // See CHAPTER_FORM_QUESTIONS.md for the questions to put in the form.
  // PLACEHOLDER: paste your Google Form link here.
  chapterApplicationUrl: "",

  // The Chinese school where we teach.
  partnerSchool: { en: "HuaXia Chinese School", zh: "华夏中文学校" },

  foundersSchool: {
    en: "John P. Stevens High School",
    zh: "John P. Stevens 高中",
  },

  hometown: { en: "Edison, NJ", zh: "新泽西州爱迪生市" },
};
