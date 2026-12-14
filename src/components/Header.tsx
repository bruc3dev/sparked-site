import Link from "next/link";
import { site } from "@config/site";
import { getMessages, htmlLang, otherLocale, pick, type Locale } from "@/lib/i18n";
import { href, makeT } from "@/lib/site";
import { HeaderNav } from "./HeaderNav";
import { Logo } from "./Logo";
import { Container } from "./ui";

export function Header({ locale }: { locale: Locale }) {
  const messages = getMessages(locale);
  const m = messages.nav;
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
        className="sr-only z-50 rounded-full bg-navy px-5 py-3 font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        {m.skipToContent}
      </a>
      <header className="on-light sticky top-0 z-40 bg-white text-navy shadow-card">
        <Container className="flex h-17 items-center justify-between gap-4 lg:h-20">
          <Link
            href={href(locale)}
            className="flex min-w-0 items-center rounded-xl"
            aria-label={t(m.homeLink)}
          >
            <Logo name={name} />
          </Link>
          <HeaderNav
            items={items}
            labels={m}
            joinLabel={messages.home.ctaPrimary}
            joinHref={`${href(locale, "get-involved")}#parents`}
            locale={locale}
            otherLocale={otherLocale(locale)}
            otherLang={htmlLang[otherLocale(locale)]}
          />
        </Container>
      </header>
    </>
  );
}
