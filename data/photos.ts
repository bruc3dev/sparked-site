/**
 * SITE PHOTOS
 *
 * The big photo at the top of the home page. (Founder photos are in
 * data/team.ts, and recap photos are set in each recap file.)
 *
 * To add a photo:
 *   1. Put the file in /public/photos/, for example /public/photos/class.jpg.
 *      A tall photo (4 wide by 5 high) about 1400 pixels wide works best.
 *   2. Set src to its path: src: "/photos/class.jpg"
 *   3. Describe the photo in alt, for people who cannot see it.
 *
 * Until then, the page shows a plain frame that says "Photo coming soon".
 *
 * PRIVACY: only use a photo of students if every parent gave permission.
 * Never write a child's full name in alt, the caption, or the file name.
 */

import type { Bilingual } from "../config/site";

export type SitePhoto = {
  src: string | null;
  alt: Bilingual;
  caption: Bilingual;
};

export const heroPhoto: SitePhoto = {
  // PLACEHOLDER: add a real class photo.
  src: null,
  alt: { en: "", zh: "" },
  // Shown under the photo in a handwritten style.
  caption: {
    en: "Sunday science in Edison, NJ",
    zh: "爱迪生市的周日科学课",
  },
};
