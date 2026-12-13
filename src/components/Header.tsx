import Link from "next/link";
import { site } from "@config/site";
import { getMessages, htmlLang, otherLocale, pick, type Locale } from "@/lib/i18n";
import { href, makeT } from "@/lib/site";
import { HeaderNav } from "./HeaderNav";
import { Logo } from "./Logo";
import { Container } from "./ui";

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
        className="sr-only z-50 bg-navy px-5 py-3 font-semibold text-paper focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        {m.skipToContent}
      </a>
      {/* The space above the top line scrolls away, so only the ruled bar stays in view. */}
      <header className="sticky -top-3 z-40 bg-paper pt-3 sm:-top-5 sm:pt-5">
        <Container>
          <div className="flex h-16 items-stretch justify-between border-y border-navy/30 sm:h-18">
            <Link
              href={href(locale)}
              className="flex min-w-0 items-center pr-4"
              aria-label={t(m.homeLink)}
            >
              <Logo name={name} />
            </Link>
            <HeaderNav
              items={items}
              labels={m}
              locale={locale}
              getInvolvedHref={href(locale, "get-involved")}
              otherLocale={otherLocale(locale)}
              otherLang={htmlLang[otherLocale(locale)]}
            />
          </div>
        </Container>
      </header>
    </>
  );
}
