import type { Metadata } from "next";
import { site } from "@config/site";
import { course } from "@data/course";
import { ContactForm } from "@/components/ContactForm";
import { Accent, Container, PageHeader, textLinkClass } from "@/components/ui";
import { getMessages, isLocale, pick, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { instagramUrl, makeT } from "@/lib/site";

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
      <PageHeader label={m.label} title={m.title} intro={m.intro} />

      {/* Who this form is for */}
      <section aria-labelledby="adults-only-title" className="on-navy bg-navy text-paper">
        <Container className="grid gap-x-12 gap-y-5 py-12 sm:py-16 lg:grid-cols-12">
          <h2 id="adults-only-title" className="type-title lg:col-span-5">
            <Accent>{m.adultsOnlyTitle}</Accent>
          </h2>
          <div className="space-y-3 lg:col-span-7 lg:pt-2">
            <p className="text-lg">{m.adultsOnlyText}</p>
            <p className="text-paper/85">{m.privacyText}</p>
          </div>
        </Container>
      </section>

      <Container className="grid gap-x-16 gap-y-16 py-16 sm:py-24 lg:grid-cols-12">
        <section aria-labelledby="form-title" className="lg:col-span-7">
          <h2 id="form-title" className="type-title mb-8">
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

        <aside aria-labelledby="other-ways" className="lg:col-span-5">
          <h2 id="other-ways" className="type-label">
            {m.otherWaysTitle}
          </h2>
          <dl className="mt-5 border-b border-rule">
            <div className="border-t border-rule py-5">
              <dt className="text-navy/75">{m.emailCardLabel}</dt>
              <dd className="mt-1 text-lg">
                <a
                  href={`mailto:${site.contact.email}`}
                  className={`${textLinkClass} [overflow-wrap:anywhere]`}
                >
                  {site.contact.email}
                </a>
              </dd>
            </div>
            {instagramUrl && (
              <div className="border-t border-rule py-5">
                <dt className="text-navy/75">{m.instagramCardLabel}</dt>
                <dd className="mt-1 text-lg">
                  <a
                    href={instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={textLinkClass}
                  >
                    @{site.contact.instagram}
                  </a>
                </dd>
              </div>
            )}
            <div className="border-t border-rule py-5">
              <dt className="text-navy/75">{m.locationCardLabel}</dt>
              <dd className="mt-1">
                <p className="text-lg font-semibold">{pick(course.location.name, locale)}</p>
                <p>{course.location.address}</p>
                <p className="mt-2">{pick(course.schedule, locale)}</p>
              </dd>
            </div>
          </dl>
        </aside>
      </Container>
    </>
  );
}
