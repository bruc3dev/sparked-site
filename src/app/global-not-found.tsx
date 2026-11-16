import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@config/site";
import { Atom, Spark } from "@/components/Doodles";
import { Logo } from "@/components/Logo";
import { fontVariables } from "@/lib/fonts";
import { brandStyle } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  title: `Page not found | 找不到页面 | ${site.name.en}`,
  robots: { index: false },
};

/** One 404 page for both languages, shown for any address that does not exist. */
export default function GlobalNotFound() {
  return (
    <html lang="en" className={fontVariables} style={brandStyle()}>
      <body>
        <main className="grid min-h-dvh place-items-center px-4 py-16">
          <div className="relative w-full max-w-lg text-center">
            <Spark className="absolute -top-6 left-4 h-8 w-8" />
            <Spark className="absolute right-6 top-24 h-6 w-6" color="sky" />
            <div className="flex justify-center">
              <Logo name={site.name.en} size={48} />
            </div>
            <Atom className="mx-auto mt-10 h-24 w-24" />
            <h1 className="mt-6 text-3xl sm:text-4xl">
              We could not find that page.
              <span className="mt-2 block" lang="zh-Hans">
                找不到这个页面。
              </span>
            </h1>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <Link
                href="/en/"
                hrefLang="en"
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-orange px-6 font-heading text-lg font-semibold text-navy shadow-[0_3px_0_0_var(--brand-navy)]"
              >
                English home
              </Link>
              <Link
                href="/zh/"
                hrefLang="zh-Hans"
                lang="zh-Hans"
                className="inline-flex min-h-12 items-center justify-center rounded-full border-2 border-navy bg-white px-6 font-heading text-lg font-semibold text-navy"
              >
                中文首页
              </Link>
            </div>
          </div>
        </main>
      </body>
    </html>
  );
}
