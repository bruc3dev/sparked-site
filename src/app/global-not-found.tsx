import type { Metadata } from "next";
import { site } from "@config/site";
import { Logo } from "@/components/Logo";
import { ButtonLink, Orbits } from "@/components/ui";
import { fontVariables } from "@/lib/fonts";
import { themeStyle } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  title: `Page not found | 找不到页面 | ${site.name.en}`,
  robots: { index: false },
};

/** One 404 page for both languages, shown for any address that does not exist. */
export default function GlobalNotFound() {
  return (
    <html lang="en" className={fontVariables} style={themeStyle()}>
      <body className="on-navy bg-navy text-white">
        <main className="relative grid min-h-dvh place-items-center overflow-hidden px-5 py-16">
          <div aria-hidden="true">
            <Orbits className="-right-40 -top-32 w-[34rem]" />
            <Orbits className="-bottom-52 -left-52 w-[34rem]" />
          </div>
          <div className="relative w-full max-w-lg text-center">
            <Logo name={site.name.en} size={52} />
            <h1 className="mt-10">
              <span className="type-title block">We could not find that page.</span>
              <span className="type-heading mt-3 block" lang="zh-Hans">
                找不到这个页面。
              </span>
            </h1>
            <div className="mt-10 grid gap-3.5 sm:grid-cols-2">
              <ButtonLink href="/en/" hrefLang="en" icon={null}>
                English home
              </ButtonLink>
              <ButtonLink
                href="/zh/"
                hrefLang="zh-Hans"
                lang="zh-Hans"
                variant="outlineWhite"
                icon={null}
              >
                中文首页
              </ButtonLink>
            </div>
          </div>
        </main>
      </body>
    </html>
  );
}
