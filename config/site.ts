/**
 * SITE SETTINGS
 *
 * This is the one place to change the organization name, logo, colors,
 * and contact info. Every page reads from this file, so one edit here
 * updates the whole site.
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
  colors: {
    navy: string;
    orange: string;
    cream: string;
    sand: string;
    sky: string;
    leaf: string;
  };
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

  // Short line shown on the home page and in link previews.
  tagline: {
    en: "Science, taught by students who love it.",
    zh: "热爱科学的学生，带孩子发现科学的乐趣。",
  },

  // One or two sentences that Google shows under your site name.
  description: {
    en: "Free weekly science classes for kids ages 8 to 14 in Edison, NJ, taught by high school students.",
    zh: "由高中生授课，为新泽西州爱迪生市8至14岁的孩子开设的免费每周科学课。",
  },

  // Your live web address, with no slash at the end.
  // PLACEHOLDER: change this after you connect your own domain.
  url: "https://sparked-site.vercel.app",

  // Logo: put your logo file in the /public folder, then write its path here,
  // for example "/logo.svg" or "/logo.png". A square image works best.
  // Leave it as null to show the placeholder logo.
  logo: { src: null },

  // Brand colors. Navy is used for text, so keep it dark.
  // Orange buttons use navy text, so keep orange fairly light.
  // To change where each color is used (bands, card shadows, the dot
  // texture), see the THEME TOKENS block at the top of src/app/globals.css.
  colors: {
    navy: "#14213D", // text, dark bands, and the footer
    orange: "#F28C28", // buttons and highlights
    cream: "#FBF7F0", // header, light text on navy, share image background
    sand: "#EEE3CE", // page background behind the white cards
    sky: "#9CCFEA", // supporting color for doodles and tags
    leaf: "#8CC084", // supporting color for doodles and tags
  },

  contact: {
    // PLACEHOLDER: your organization email.
    email: "hello@example.org",
    // PLACEHOLDER: your Instagram handle, without the @.
    instagram: "your.handle",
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
