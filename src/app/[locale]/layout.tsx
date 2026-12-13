import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { site } from "@config/site";
import { theme } from "@config/theme";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { fontVariables } from "@/lib/fonts";
import { htmlLang, isLocale, locales, pick } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { themeStyle } from "@/lib/site";
import "../globals.css";

// Build one copy of every page for each language: /en/... and /zh/...
export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}
export const dynamicParams = false;

export async function generateMetadata({
  params,
}: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const name = pick(site.name, locale);
  return {
    ...pageMetadata({ locale, path: "" }),
    metadataBase: new URL(site.url),
    title: { default: name, template: `%s | ${name}` },
    applicationName: name,
  };
}

export const viewport: Viewport = {
  themeColor: theme.paper,
  width: "device-width",
  initialScale: 1,
};

export default async function LocaleLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return (
    <html lang={htmlLang[locale]} className={fontVariables} style={themeStyle()}>
      <body className="flex min-h-dvh flex-col">
        <Header locale={locale} />
        <main id="main" tabIndex={-1} className="focus:outline-none">
          {children}
        </main>
        <Footer locale={locale} />
      </body>
    </html>
  );
}
