/**
 * SITE PHOTOS
 *
 * Every photo slot on the site is set here: class photos and founder photos.
 * (Photos inside a weekly recap are set in that recap's own file.)
 *
 * To add a photo:
 *   1. Put the file in /public/photos/, for example /public/photos/hero.jpg.
 *   2. Find its slot below and change  src: null  to  src: "/photos/hero.jpg"
 *   3. Describe the photo in alt, in both languages, for people who cannot see
 *      it. (Founder photos already have a description, so you can skip this.)
 *
 * Each slot lists the best size in pixels. A bigger photo with the same shape
 * also works. Other shapes are cropped to fit.
 *
 * Until then, the page shows a frame that says "Photo coming soon". When you
 * run the site on your own computer with `npm run dev`, the frame also shows
 * the file name and size to use. Visitors never see that part.
 *
 * PRIVACY: only use a photo of students if every parent gave permission.
 * Never write a child's full name in alt, the caption, or the file name.
 */

import type { Bilingual } from "../config/site";

export type SitePhoto = {
  src: string | null;
  alt: Bilingual;
  width: number;
  height: number;
  // Optional short line shown on top of the photo.
  caption?: Bilingual;
};

export type PhotoName =
  | "hero"
  | "sunday"
  | "story"
  | "classes"
  | "schools"
  | "chapter"
  | "bruce"
  | "pranav";

export const photos: Record<PhotoName, SitePhoto> = {
  // Home page, the big photo at the top. Best: kids building or testing something.
  hero: {
    src: null,
    alt: { en: "", zh: "" },
    width: 1440,
    height: 1200,
    caption: {
      en: "Sunday science in Edison, NJ",
      zh: "爱迪生市的周日科学课",
    },
  },

  // Home page, the dark section about Sundays. Best: a whole class at work.
  sunday: {
    src: null,
    alt: { en: "", zh: "" },
    width: 1200,
    height: 960,
  },

  // About page, next to our story. Best: you and Pranav teaching together.
  story: {
    src: null,
    alt: { en: "", zh: "" },
    width: 1200,
    height: 960,
  },

  // Classes page. Best: a team build challenge.
  classes: {
    src: null,
    alt: { en: "", zh: "" },
    width: 1200,
    height: 960,
  },

  // Get involved page, the part for schools. Best: a demonstration for a group.
  schools: {
    src: null,
    alt: { en: "", zh: "" },
    width: 1200,
    height: 960,
  },

  // Start a chapter page. Best: high school students teaching or planning.
  chapter: {
    src: null,
    alt: { en: "", zh: "" },
    width: 1200,
    height: 960,
  },

  // Founder photos on the About page.
  bruce: {
    src: null,
    alt: { en: "Photo of Bruce He", zh: "Bruce He的照片" },
    width: 1000,
    height: 1000,
  },
  pranav: {
    src: null,
    alt: { en: "Photo of Pranav Kumar", zh: "Pranav Kumar的照片" },
    width: 1000,
    height: 1000,
  },
};
