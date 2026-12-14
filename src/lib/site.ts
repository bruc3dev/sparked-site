import type { CSSProperties } from "react";
import { site } from "@config/site";
import { theme } from "@config/theme";
import { course } from "@data/course";
import { fill, pick, type Locale } from "./i18n";

/** CSS variables for the colors in config/theme.ts, set on <html> so the styles can use them. */
export function themeStyle(): CSSProperties {
  // For example, skyDeep becomes --theme-sky-deep.
  return Object.fromEntries(
    Object.entries(theme).map(([name, color]) => [
      `--theme-${name.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)}`,
      color,
    ]),
  ) as CSSProperties;
}

/** Values that can be used as {placeholders} in any translation string. */
export function siteVars(locale: Locale): Record<string, string | number> {
  return {
    name: pick(site.name, locale),
    school: pick(site.partnerSchool, locale),
    foundersSchool: pick(site.foundersSchool, locale),
    hometown: pick(site.hometown, locale),
    email: site.contact.email,
    min: course.ages.min,
    max: course.ages.max,
    schedule: pick(course.schedule, locale),
    location: pick(course.location.name, locale),
  };
}

/** Returns a function that fills site placeholders in a translation string. */
export function makeT(locale: Locale) {
  const vars = siteVars(locale);
  return (text: string, extra: Record<string, string | number> = {}) =>
    fill(text, { ...vars, ...extra });
}

/** Builds a link to a page in a given language, like /zh/classes/. */
export function href(locale: Locale, path = ""): string {
  const clean = path.replace(/^\/+|\/+$/g, "");
  return clean ? `/${locale}/${clean}/` : `/${locale}/`;
}

/** Link to our Instagram page, or null while there is no handle in config/site.ts. */
export const instagramUrl = site.contact.instagram.trim()
  ? `https://www.instagram.com/${site.contact.instagram.trim()}/`
  : null;

export function formspreeConfigured(): boolean {
  return site.contact.formspreeId.trim().length > 0;
}
