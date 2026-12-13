import type { Metadata } from "next";
import { site } from "@config/site";
import { Logo } from "@/components/Logo";
import { ButtonLink } from "@/components/ui";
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
      <body>
        <main className="grid min-h-dvh place-items-center px-5 py-16">
          <div className="w-full max-w-lg text-center">
            <Logo name={site.name.en} size={48} />
            <h1 className="mt-8 border-t border-navy/30 pt-10">
              <span className="type-title block">We could not find that page.</span>
              <span className="type-heading mt-3 block" lang="zh-Hans">
                找不到这个页面。
              </span>
            </h1>
            <div className="mt-10 grid gap-3 sm:grid-cols-2">
              <ButtonLink href="/en/" hrefLang="en">
                English home
              </ButtonLink>
              <ButtonLink href="/zh/" hrefLang="zh-Hans" lang="zh-Hans" variant="outline">
                中文首页
              </ButtonLink>
            </div>
          </div>
        </main>
      </body>
    </html>
  );
}
