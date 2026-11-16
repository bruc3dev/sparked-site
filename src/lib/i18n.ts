import en from "@messages/en.json";
import zh from "@messages/zh.json";
import type { Bilingual } from "@config/site";

export const locales = ["en", "zh"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export type Messages = typeof en;

// If TypeScript shows an error on the next line, zh.json is missing a key
// (or has a different shape) compared to en.json. Add the missing text.
const zhMessages: Messages = zh;

const dictionaries: Record<Locale, Messages> = { en, zh: zhMessages };

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function getMessages(locale: Locale): Messages {
  return dictionaries[locale];
}

export function otherLocale(locale: Locale): Locale {
  return locale === "en" ? "zh" : "en";
}

/** Value for the <html lang> attribute and hreflang tags. */
export const htmlLang: Record<Locale, string> = { en: "en", zh: "zh-Hans" };

/** Value for Open Graph's og:locale tag. */
export const ogLocale: Record<Locale, string> = { en: "en_US", zh: "zh_CN" };

/** Pick the right language from a { en, zh } pair. Falls back to English. */
export function pick(text: Bilingual, locale: Locale): string {
  return text[locale] || text.en;
}

/** Replace {placeholders} in a string with values. */
export function fill(
  template: string,
  values: Record<string, string | number>,
): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  );
}

/** Format a YYYY-MM-DD date for display, like "November 8, 2026" or "2026年11月8日". */
export function formatDate(isoDate: string, locale: Locale): string {
  const date = new Date(`${isoDate}T12:00:00Z`);
  return new Intl.DateTimeFormat(locale === "zh" ? "zh-CN" : "en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  }).format(date);
}
