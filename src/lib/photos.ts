import fs from "node:fs";
import path from "node:path";

/**
 * Checks a photo path from the data folder while the site builds, so a typo
 * stops the build with a clear message instead of showing a broken image.
 */
export function checkedPhoto(src: string | null, alt: string, where: string): string | null {
  if (!src) return null;
  if (!src.startsWith("/") || !fs.existsSync(path.join(process.cwd(), "public", src))) {
    throw new Error(
      `${where}: cannot find the photo "${src}". Put the file in the public folder and write its path starting with a slash, like "/photos/class.jpg".`,
    );
  }
  if (!alt.trim()) {
    throw new Error(`${where}: the photo "${src}" needs a short description in "alt", in both languages.`);
  }
  return src;
}
