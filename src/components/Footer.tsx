import Link from "next/link";
import { site } from "@config/site";
import { getMessages, pick, type Locale } from "@/lib/i18n";
import { href, instagramUrl, makeT } from "@/lib/site";
import { Atom, Spark } from "./Doodles";
import { Container } from "./ui";

export function Footer({ locale }: { locale: Locale }) {
  const messages = getMessages(locale);
  const m = messages.footer;
  const nav = messages.nav;
  const t = makeT(locale);
  const name = pick(site.name, locale);

  const links = [
    { href: href(locale), label: nav.home },
    { href: href(locale, "about"), label: nav.about },
    { href: href(locale, "classes"), label: nav.classes },
    { href: href(locale, "recaps"), label: nav.recaps },
    { href: href(locale, "get-involved"), label: nav.getInvolved },
    { href: href(locale, "chapters"), label: nav.chapters },
    { href: href(locale, "contact"), label: nav.contact },
  ];

  // The footer grows to fill any space left on short pages, so it always
  // sits right after the content with no empty gap above it.
  return (
    <footer className="surface-dark relative flex-1 overflow-hidden bg-navy text-cream">
      <Atom className="pointer-events-none absolute -right-6 -top-6 h-32 w-32 opacity-20 [&_*]:stroke-cream" />
      <Container className="relative py-12 sm:py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="flex items-center gap-2 font-heading text-2xl font-semibold">
              <Spark className="h-6 w-6" />
              {name}
            </p>
            <p className="mt-3 max-w-sm text-cream/90">{pick(site.tagline, locale)}</p>
            <p className="mt-2 max-w-sm text-cream/90">{t(m.program)}</p>
          </div>

          <nav aria-labelledby="footer-pages">
            <h2 id="footer-pages" className="font-heading text-lg text-orange">
              {m.pagesTitle}
            </h2>
            <ul className="mt-3 space-y-1">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-block py-1 underline-offset-4 hover:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="font-heading text-lg text-orange">{m.contactTitle}</h2>
            <ul className="mt-3 space-y-1">
              <li>
                <a
                  href={`mailto:${site.contact.email}`}
                  className="inline-block break-all py-1 underline-offset-4 hover:underline"
                >
                  {site.contact.email}
                </a>
              </li>
              <li>
                <a
                  href={instagramUrl}
                  className="inline-block py-1 underline-offset-4 hover:underline"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  Instagram: @{site.contact.instagram}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-cream/20 pt-6 text-sm text-cream/85">
          <p className="max-w-3xl">{m.privacy}</p>
          <p className="mt-3">
            © {new Date().getFullYear()} {name}
          </p>
        </div>
      </Container>
    </footer>
  );
}
