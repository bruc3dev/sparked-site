import { AtSign, CalendarDays, Mail, MapPin } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@config/site";
import { course } from "@data/course";
import { getMessages, pick, type Locale } from "@/lib/i18n";
import { href, instagramUrl, makeT } from "@/lib/site";
import { Logo } from "./Logo";
import { Accent, Band } from "./ui";

const linkClass =
  "inline-block py-1.5 text-white/90 underline-offset-[6px] hover:text-sky hover:underline";
const iconClass = "mt-[0.35em] size-5 shrink-0 text-sky";

function Column({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="font-heading text-lg font-bold">{title}</h2>
      <div className="mt-3">{children}</div>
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

  return (
    <Band as="footer" tone="navy" curve="hill" className="pb-10">
      <div className="grid gap-x-12 gap-y-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Logo name={name} size={48} />
          <p className="type-heading mt-6 max-w-sm">
            <Accent>{pick(site.tagline, locale)}</Accent>
          </p>
          <p className="mt-4 text-white/85">{t(m.program)}</p>
        </div>

        <div className="grid gap-x-8 gap-y-10 sm:grid-cols-[2fr_3fr] lg:col-span-7">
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

          <div className="space-y-10">
            <Column title={m.contactTitle}>
              <p className="flex gap-3">
                <span className="py-1.5">
                  <Mail className={iconClass} aria-hidden="true" />
                </span>
                <a
                  href={`mailto:${site.contact.email}`}
                  className={`${linkClass} [overflow-wrap:anywhere]`}
                >
                  {site.contact.email}
                </a>
              </p>
              {instagramUrl && (
                <p className="flex gap-3">
                  <span className="py-1.5">
                    <AtSign className={iconClass} aria-hidden="true" />
                  </span>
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
            <Column title={messages.contact.locationCardLabel}>
              <p className="flex gap-3 py-1.5 text-white/90">
                <MapPin className={iconClass} aria-hidden="true" />
                {pick(course.location.name, locale)}
              </p>
              <p className="flex gap-3 py-1.5 text-white/90">
                <CalendarDays className={iconClass} aria-hidden="true" />
                {pick(course.schedule, locale)}
              </p>
            </Column>
          </div>
        </div>
      </div>

      <div className="mt-14 grid gap-x-12 gap-y-3 border-t border-white/20 pt-6 text-sm text-white/85 lg:grid-cols-12">
        <p className="lg:col-span-5">
          © {new Date().getFullYear()} {name}
        </p>
        <p className="lg:col-span-7">{m.privacy}</p>
      </div>
    </Band>
  );
}
