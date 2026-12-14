import { AtSign, CalendarDays, Mail, MapPin, MessageCircle, Users } from "lucide-react";
import type { Metadata } from "next";
import { site } from "@config/site";
import { course } from "@data/course";
import { ContactForm } from "@/components/ContactForm";
import { Accent, Band, IconTile, PageHeader, cardClass, cx } from "@/components/ui";
import { getMessages, isLocale, pick, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { instagramUrl, makeT } from "@/lib/site";

const linkClass =
  "inline-block py-1 font-semibold underline decoration-sky decoration-2 underline-offset-[6px] hover:text-sky [overflow-wrap:anywhere]";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/contact">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const m = getMessages(locale).meta;
  return pageMetadata({
    locale,
    path: "contact",
    title: m.contactTitle,
    description: makeT(locale)(m.contactDescription),
  });
}

export default async function ContactPage({ params }: PageProps<"/[locale]/contact">) {
  const { locale: raw } = await params;
  const locale = raw as Locale;
  const m = getMessages(locale).contact;
  const t = makeT(locale);

  return (
    <>
      <PageHeader label={m.label} title={m.title} intro={m.intro} icon={MessageCircle} />

      <Band tone="paper" curve="bowl">
        {/* Who this form is for */}
        <section
          aria-labelledby="adults-only-title"
          className="flex flex-col gap-5 rounded-2xl bg-orange-tint p-6 sm:flex-row sm:p-8"
        >
          <IconTile icon={Users} tone="orange" />
          <div>
            <h2 id="adults-only-title" className="type-heading">
              <Accent>{m.adultsOnlyTitle}</Accent>
            </h2>
            <p className="mt-2 text-lg">{m.adultsOnlyText}</p>
            <p className="mt-1">{m.privacyText}</p>
          </div>
        </section>

        <div className="mt-8 grid items-start gap-8 lg:grid-cols-12">
          <section
            aria-labelledby="form-title"
            className={cx(cardClass, "p-6 sm:p-10 lg:col-span-7")}
          >
            <h2 id="form-title" className="type-title mb-6">
              <Accent>{m.formTitle}</Accent>
            </h2>
            <ContactForm
              formspreeId={site.contact.formspreeId}
              locale={locale}
              labels={{
                nameLabel: m.nameLabel,
                emailLabel: m.emailLabel,
                roleLabel: m.roleLabel,
                roleParent: m.roleParent,
                roleSchool: m.roleSchool,
                roleOther: m.roleOther,
                messageLabel: m.messageLabel,
                requiredNote: m.requiredNote,
                send: m.send,
                sending: m.sending,
                success: m.success,
                error: t(m.error),
                notConnected: t(m.notConnected),
                emailSubject: t(m.emailSubject),
              }}
            />
          </section>

          <aside
            aria-labelledby="other-ways"
            className="on-navy rounded-2xl bg-navy p-6 text-white shadow-card sm:p-9 lg:col-span-5"
          >
            <h2 id="other-ways" className="type-heading">
              {m.otherWaysTitle}
            </h2>
            <dl className="mt-7 space-y-7">
              <div className="flex gap-4">
                <IconTile icon={Mail} tone="sky" />
                <div>
                  <dt className="text-white/85">{m.emailCardLabel}</dt>
                  <dd>
                    <a href={`mailto:${site.contact.email}`} className={linkClass}>
                      {site.contact.email}
                    </a>
                  </dd>
                </div>
              </div>
              {instagramUrl && (
                <div className="flex gap-4">
                  <IconTile icon={AtSign} tone="sky" />
                  <div>
                    <dt className="text-white/85">{m.instagramCardLabel}</dt>
                    <dd>
                      <a
                        href={instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={linkClass}
                      >
                        @{site.contact.instagram}
                      </a>
                    </dd>
                  </div>
                </div>
              )}
              <div className="flex gap-4">
                <IconTile icon={MapPin} tone="sky" />
                <div>
                  <dt className="text-white/85">{m.locationCardLabel}</dt>
                  <dd>
                    <p className="font-semibold">{pick(course.location.name, locale)}</p>
                    <p>{course.location.address}</p>
                    <p className="mt-2 flex items-center gap-2">
                      <CalendarDays className="size-5 shrink-0 text-sky" aria-hidden="true" />
                      {pick(course.schedule, locale)}
                    </p>
                  </dd>
                </div>
              </div>
            </dl>
          </aside>
        </div>
      </Band>
    </>
  );
}
