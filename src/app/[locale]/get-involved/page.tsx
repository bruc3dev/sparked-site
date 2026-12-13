import type { Metadata } from "next";
import { site } from "@config/site";
import { ButtonAnchor, ButtonLink, PageHeader, RuledList, Section, Steps } from "@/components/ui";
import { getMessages, isLocale, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { href, makeT } from "@/lib/site";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/get-involved">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const m = getMessages(locale).meta;
  return pageMetadata({
    locale,
    path: "get-involved",
    title: m.getInvolvedTitle,
    description: m.getInvolvedDescription,
  });
}

export default async function GetInvolvedPage({
  params,
}: PageProps<"/[locale]/get-involved">) {
  const { locale: raw } = await params;
  const locale = raw as Locale;
  const m = getMessages(locale).getInvolved;
  const t = makeT(locale);
  const contact = href(locale, "contact");
  const volunteerMail = `mailto:${site.contact.email}?subject=${encodeURIComponent(m.volunteersEmailSubject)}`;

  const jumpLinks = [
    { id: "parents", label: m.parentsTab },
    { id: "schools", label: m.schoolsTab },
    { id: "volunteers", label: m.volunteersTab },
    { id: "chapter", label: m.chapterTab },
    { id: "donate", label: m.donateTab },
  ];

  return (
    <>
      <PageHeader label={m.label} title={m.title} intro={t(m.intro)}>
        <nav aria-label={m.jumpLabel} className="mt-12">
          <ul className="flex flex-wrap gap-x-8 gap-y-1 border-t border-rule pt-4">
            {jumpLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className="inline-flex min-h-11 items-center font-semibold underline-offset-[6px] hover:text-accent hover:underline"
                >
                  {link.label}
                  <span aria-hidden="true">&nbsp;↓</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHeader>

      <Section id="parents" titleId="parents-title" label={m.parentsEyebrow} title={m.parentsTitle}>
        <p className="max-w-2xl text-lg">{t(m.parentsText)}</p>
        <div className="mt-8">
          <Steps items={m.parentsSteps.map((step) => ({ text: t(step) }))} />
        </div>
        <p className="mt-8 text-navy/80">{m.parentsNote}</p>
        <ButtonLink href={`${contact}?topic=parent`} arrow="→" className="mt-6">
          {m.parentsButton}
        </ButtonLink>
      </Section>

      <Section id="schools" titleId="schools-title" label={m.schoolsEyebrow} title={m.schoolsTitle}>
        <p className="max-w-2xl text-lg">{m.schoolsText}</p>
        <h3 className="type-subheading mt-9">{m.schoolsListTitle}</h3>
        <RuledList items={m.schoolsList.map((item) => t(item))} className="mt-4" />
        <ButtonLink href={`${contact}?topic=school`} arrow="→" className="mt-9">
          {m.schoolsButton}
        </ButtonLink>
      </Section>

      <Section
        id="volunteers"
        titleId="volunteers-title"
        label={m.volunteersEyebrow}
        title={m.volunteersTitle}
      >
        <p className="max-w-2xl text-lg">{m.volunteersText}</p>
        <h3 className="type-subheading mt-9">{m.volunteersListTitle}</h3>
        <RuledList items={m.volunteersList} className="mt-4" />
        <p className="mt-8 max-w-2xl [overflow-wrap:anywhere]">{t(m.volunteersHowTo)}</p>
        <ButtonAnchor href={volunteerMail} arrow="→" className="mt-6">
          {m.volunteersButton}
        </ButtonAnchor>
      </Section>

      <Section id="chapter" titleId="chapter-title" label={m.chapterEyebrow} title={m.chapterTitle}>
        <p className="max-w-2xl text-lg">{t(m.chapterText)}</p>
        <h3 className="type-subheading mt-9">{m.chapterListTitle}</h3>
        <RuledList items={m.chapterList} className="mt-4" />
        <ButtonLink href={href(locale, "chapters")} arrow="→" className="mt-9">
          {m.chapterButton}
        </ButtonLink>
      </Section>

      <Section id="donate" titleId="donate-title" label={m.donateBadge} title={m.donateTitle}>
        <p className="max-w-2xl text-lg">{m.donateText}</p>
      </Section>
    </>
  );
}
