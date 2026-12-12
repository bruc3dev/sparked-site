import type { MetadataRoute } from "next";
import { site } from "@config/site";
import { htmlLang, locales } from "@/lib/i18n";
import { getAllRecapSlugs } from "@/lib/recaps";
import { href } from "@/lib/site";

export const dynamic = "force-static";

/** Lists every page in both languages so search engines can find them. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = ["", "about", "classes", "recaps", "get-involved", "chapters", "contact"];
  const recapPages = (await getAllRecapSlugs()).map((slug) => `recaps/${slug}`);

  return [...pages, ...recapPages].flatMap((path) => {
    const languages = Object.fromEntries(
      locales.map((l) => [htmlLang[l], `${site.url}${href(l, path)}`]),
    );
    return locales.map((locale) => ({
      url: `${site.url}${href(locale, path)}`,
      changeFrequency: path.startsWith("recaps") ? ("weekly" as const) : ("monthly" as const),
      priority: path === "" ? 1 : 0.7,
      alternates: { languages },
    }));
  });
}
