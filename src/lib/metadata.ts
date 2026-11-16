import type { Metadata } from "next";
import { site } from "@config/site";
import { htmlLang, locales, ogLocale, otherLocale, pick, type Locale } from "./i18n";
import { href } from "./site";

type PageMetaInput = {
  locale: Locale;
  /** Path after the language, like "about" or "recaps/2026-11-08-forces-and-bridges". */
  path: string;
  title?: string;
  description?: string;
  /** Use the title as-is, without adding " | SparkED" after it. */
  absoluteTitle?: boolean;
  type?: "website" | "article";
};

/** Title, description, language links, and share preview info for one page. */
export function pageMetadata({
  locale,
  path,
  title,
  description,
  absoluteTitle,
  type = "website",
}: PageMetaInput): Metadata {
  const name = pick(site.name, locale);
  const finalDescription = description ?? pick(site.description, locale);
  const languages: Record<string, string> = {};
  for (const l of locales) languages[htmlLang[l]] = href(l, path);
  languages["x-default"] = href("en", path);

  return {
    title: title ? (absoluteTitle ? { absolute: title } : title) : undefined,
    description: finalDescription,
    alternates: {
      canonical: href(locale, path),
      languages,
    },
    openGraph: {
      type,
      siteName: name,
      title: title ? (absoluteTitle ? title : `${title} | ${name}`) : name,
      description: finalDescription,
      url: href(locale, path),
      locale: ogLocale[locale],
      alternateLocale: ogLocale[otherLocale(locale)],
      images: [{ url: `/${locale}/og.png`, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
    },
  };
}
