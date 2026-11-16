import Link from "next/link";
import { site } from "@config/site";
import { getMessages, htmlLang, otherLocale, pick, type Locale } from "@/lib/i18n";
import { href, makeT } from "@/lib/site";
import { HeaderNav } from "./HeaderNav";
import { Logo } from "./Logo";

export function Header({ locale }: { locale: Locale }) {
  const m = getMessages(locale).nav;
  const t = makeT(locale);
  const name = pick(site.name, locale);

  const items = [
    { href: href(locale, "about"), label: m.about },
    { href: href(locale, "classes"), label: m.classes },
    { href: href(locale, "recaps"), label: m.recaps },
    { href: href(locale, "get-involved"), label: m.getInvolved },
    { href: href(locale, "contact"), label: m.contact },
  ];

  return (
    <>
      <a
        href="#main"
        className="sr-only z-50 rounded-full bg-navy px-5 py-3 font-semibold text-cream focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        {m.skipToContent}
      </a>
      <header className="sticky top-0 z-40 border-b border-navy/10 bg-cream/95 backdrop-blur supports-[backdrop-filter]:bg-cream/85">
        <div className="relative mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:h-20 sm:px-6 lg:px-8">
          <Link
            href={href(locale)}
            className="flex min-w-0 rounded-2xl"
            aria-label={t(m.homeLink)}
          >
            <Logo name={name} />
          </Link>
          <HeaderNav
            items={items}
            labels={m}
            locale={locale}
            otherLocale={otherLocale(locale)}
            otherLang={htmlLang[otherLocale(locale)]}
          />
        </div>
      </header>
    </>
  );
}
