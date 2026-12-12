import type { CSSProperties } from "react";
import { site } from "@config/site";
import { course } from "@data/course";
import { fill, pick, type Locale } from "./i18n";

/** CSS variables for the brand colors, set on <html> so Tailwind can use them. */
export function brandStyle(): CSSProperties {
  return {
    "--brand-navy": site.colors.navy,
    "--brand-orange": site.colors.orange,
    "--brand-cream": site.colors.cream,
    "--brand-sand": site.colors.sand,
    "--brand-sky": site.colors.sky,
    "--brand-leaf": site.colors.leaf,
  } as CSSProperties;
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

export const instagramUrl = `https://www.instagram.com/${site.contact.instagram}/`;

export function formspreeConfigured(): boolean {
  return site.contact.formspreeId.trim().length > 0;
}
