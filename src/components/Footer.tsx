import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@config/site";
import { course } from "@data/course";
import { getMessages, pick, type Locale } from "@/lib/i18n";
import { href, instagramUrl, makeT } from "@/lib/site";
import { Accent, Container } from "./ui";

const linkClass =
  "inline-block py-1.5 underline-offset-[6px] hover:text-accent-on-navy hover:underline";

function Column({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="type-label text-accent-on-navy">{title}</h2>
      <div className="mt-4">{children}</div>
    </div>
  );
}

export function Footer({ locale }: { locale: Locale }) {
  const messages = getMessages(locale);
  const m = messages.footer;
  const nav = messages.nav;
  const t = makeT(locale);
  const name = pick(site.name, locale);

  const links = [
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
    <footer className="on-navy flex-1 bg-navy text-paper">
      <Container className="pb-10 pt-16 sm:pt-20">
        <div className="grid gap-x-12 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="type-title max-w-md">
              <Accent>{pick(site.tagline, locale)}</Accent>
            </p>
            <p className="mt-5 text-paper/85">{t(m.program)}</p>
          </div>
          <div className="grid gap-x-8 gap-y-10 sm:grid-cols-3 lg:col-span-7">
            <nav aria-label={m.pagesTitle}>
              <Column title={m.pagesTitle}>
                <ul>
                  {links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className={linkClass}>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </Column>
            </nav>
            <Column title={messages.contact.locationCardLabel}>
              <p className="py-1.5">{pick(course.location.name, locale)}</p>
              <p className="py-1.5 text-paper/85">{pick(course.schedule, locale)}</p>
            </Column>
            <Column title={m.contactTitle}>
              <p>
                <a
                  href={`mailto:${site.contact.email}`}
                  className={`${linkClass} [overflow-wrap:anywhere]`}
                >
                  {site.contact.email}
                </a>
              </p>
              {instagramUrl && (
                <p>
                  <a
                    href={instagramUrl}
                    className={linkClass}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    Instagram: @{site.contact.instagram}
                  </a>
                </p>
              )}
            </Column>
          </div>
        </div>

        <div className="mt-14 grid gap-x-12 gap-y-4 border-t border-paper/25 pt-6 text-sm text-paper/85 lg:grid-cols-12">
          <p className="lg:col-span-5">
            © {new Date().getFullYear()} {name}
          </p>
          <p className="lg:col-span-7">{m.privacy}</p>
        </div>
      </Container>
    </footer>
  );
}
