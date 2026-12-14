import fs from "node:fs";
import path from "node:path";
import { photos, type PhotoName, type SitePhoto } from "@data/photos";
import { pick, type Locale } from "./i18n";

export type ReadyPhoto = Pick<SitePhoto, "src" | "width" | "height"> & {
  name: PhotoName;
  alt: string;
  caption?: string;
};

/**
 * Gets a photo slot from data/photos.ts in one language. It checks the file
 * while the site builds, so a typo stops the build with a clear message
 * instead of showing a broken image.
 */
export function getPhoto(name: PhotoName, locale: Locale): ReadyPhoto {
  const photo = photos[name];
  const { src, width, height } = photo;
  const alt = photo.alt[locale].trim();
  const where = `data/photos.ts, slot "${name}"`;

  if (src !== null) {
    if (!src.startsWith("/") || !fs.existsSync(path.join(process.cwd(), "public", src))) {
      throw new Error(
        `${where}: cannot find the photo "${src}". Put the file in the public folder and write its path starting with a slash, like "/photos/hero.jpg".`,
      );
    }
    if (!alt) {
      throw new Error(
        `${where}: the photo "${src}" needs a short description in "alt", in both languages.`,
      );
    }
  }
  return { name, src, width, height, alt, caption: photo.caption && pick(photo.caption, locale) };
}
