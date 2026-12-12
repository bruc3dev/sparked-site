import type { Metadata } from "next";
import { site } from "@config/site";
import { course } from "@data/course";
import { ContactForm } from "@/components/ContactForm";
import { Heart, Spark } from "@/components/Doodles";
import { Band, Card, Container, PageBody, PageHeader } from "@/components/ui";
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
      <PageHeader
        title={m.title}
        intro={m.intro}
        art={<Spark className="h-24 w-24" color="sky" />}
      />

      <PageBody>
        {/* Who this form is for, on the navy band */}
        <Band tone="navy" labelledBy="adults-only-title">
          <Container className="py-10 sm:py-12">
            <div className="flex items-start gap-5">
              <Heart className="hidden h-14 w-14 shrink-0 sm:block" />
              <div className="max-w-3xl">
                <h2 id="adults-only-title" className="text-2xl sm:text-3xl">
                  {m.adultsOnlyTitle}
                </h2>
                <p className="mt-3 text-lg">{m.adultsOnlyText}</p>
                <p className="mt-2 text-cream/85">{m.privacyText}</p>
              </div>
            </div>
          </Container>
        </Band>

        <Container className="grid gap-8 lg:grid-cols-[1.5fr_1fr]">
          <div className="space-y-6">
            <Card>
              <h2 className="mb-5 text-2xl">{m.formTitle}</h2>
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
            </Card>
          </div>

          <aside aria-labelledby="other-ways" className="space-y-4">
            <h2 id="other-ways" className="text-2xl">
              {m.otherWaysTitle}
            </h2>
            <Card className="sm:p-6">
              <h3 className="text-sm font-bold uppercase tracking-wider text-orange-ink">
                {m.emailCardLabel}
              </h3>
              <a
                href={`mailto:${site.contact.email}`}
                className="mt-1 block break-all font-heading text-xl font-semibold underline decoration-orange decoration-2 underline-offset-4 hover:decoration-navy"
              >
                {site.contact.email}
              </a>
            </Card>
            <Card className="sm:p-6">
              <h3 className="text-sm font-bold uppercase tracking-wider text-orange-ink">
                {m.instagramCardLabel}
              </h3>
              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 block font-heading text-xl font-semibold underline decoration-orange decoration-2 underline-offset-4 hover:decoration-navy"
              >
                @{site.contact.instagram}
              </a>
            </Card>
            <Card className="sm:p-6">
              <h3 className="text-sm font-bold uppercase tracking-wider text-orange-ink">
                {m.locationCardLabel}
              </h3>
              <p className="mt-1 font-heading text-xl font-semibold">
                {pick(course.location.name, locale)}
              </p>
              <p className="text-navy/80">{course.location.address}</p>
              <p className="mt-2 text-navy/80">{pick(course.schedule, locale)}</p>
            </Card>
          </aside>
        </Container>
      </PageBody>
    </>
  );
}
