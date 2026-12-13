import type { Metadata } from "next";
import { course } from "@data/course";
import {
  ButtonLink,
  ClosingCall,
  Label,
  Numeral,
  PageHeader,
  Section,
  Steps,
  TextLink,
  textLinkClass,
} from "@/components/ui";
import { getMessages, isLocale, pick, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { href, makeT } from "@/lib/site";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/classes">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const m = getMessages(locale).meta;
  return pageMetadata({
    locale,
    path: "classes",
    title: m.classesTitle,
    description: makeT(locale)(m.classesDescription),
  });
}

export default async function ClassesPage({ params }: PageProps<"/[locale]/classes">) {
  const { locale: raw } = await params;
  const locale = raw as Locale;
  const messages = getMessages(locale);
  const m = messages.classes;
  const t = makeT(locale);
  const signUp = `${href(locale, "get-involved")}#parents`;

  const details = [
    { label: m.whenLabel, value: pick(course.schedule, locale) },
    {
      label: m.whereLabel,
      value: (
        <>
          {pick(course.location.name, locale)}
          <br />
          <span className="text-navy/75">{course.location.address}</span>
          <br />
          <a
            href={course.location.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-block py-1 ${textLinkClass}`}
          >
            {m.mapLink}
            <span aria-hidden="true"> ↗</span>
          </a>
        </>
      ),
    },
    { label: m.whoLabel, value: t(m.whoValue) },
    { label: m.costLabel, value: m.costValue },
    { label: m.bringLabel, value: m.bringValue },
  ];

  return (
    <>
      <PageHeader label={m.label} title={m.title} intro={m.intro} />

      {/* Course summary and details */}
      <Section
        titleId="course-title"
        label={pick(course.year, locale)}
        title={pick(course.title, locale)}
      >
        <div className="max-w-2xl space-y-4 text-lg">
          <p>{pick(course.summary, locale)}</p>
          <p>{m.chemistryNote}</p>
        </div>
        <h3 className="type-label mt-12">{m.detailsTitle}</h3>
        <dl className="mt-4 border-b border-rule">
          {details.map((item) => (
            <div
              key={item.label}
              className="grid gap-x-6 gap-y-1 border-t border-rule py-4 sm:grid-cols-[11rem_1fr]"
            >
              <dt className="font-semibold">{item.label}</dt>
              <dd>{item.value}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section titleId="who-title" title={m.whoTitle}>
        <p className="max-w-2xl text-lg">{t(m.whoText)}</p>
        <TextLink href={signUp} className="mt-6">
          {m.signupLink}
        </TextLink>
      </Section>

      <Section titleId="format-title" title={m.formatTitle} stacked>
        <Steps items={m.format} />
      </Section>

      {/* Course outline */}
      <Section titleId="outline-title" title={m.outlineTitle} intro={m.outlineIntro} stacked>
        <div className="space-y-14 sm:space-y-20">
          {course.units.map((unit) => (
            <section
              key={unit.id}
              aria-labelledby={`unit-${unit.id}`}
              className="grid gap-x-12 gap-y-6 border-t border-navy pt-6 lg:grid-cols-12"
            >
              <div className="lg:col-span-4">
                <Label className="text-navy/75">
                  {pick(unit.season, locale)}
                  <span aria-hidden="true"> · </span>
                  {t(m.topicCount, { count: unit.lessons.length })}
                </Label>
                <h3 id={`unit-${unit.id}`} className="type-title mt-3">
                  {messages.units[unit.id]}
                </h3>
                <p className="mt-3 max-w-md text-navy/80">{pick(unit.intro, locale)}</p>
              </div>
              <ol className="lg:col-span-8">
                {unit.lessons.map((lesson, i) => (
                  <li
                    key={lesson.title.en}
                    className="grid grid-cols-[2.75rem_1fr] border-rule py-6 not-first:border-t first:pt-1 last:pb-0 sm:grid-cols-[4rem_1fr]"
                  >
                    <Numeral n={i + 1} className="text-2xl leading-[1.3]" />
                    <div className="max-w-2xl">
                      <h4 className="type-subheading">{pick(lesson.title, locale)}</h4>
                      <p className="mt-1 text-navy/80">{pick(lesson.description, locale)}</p>
                      {lesson.challenge && (
                        <p className="mt-3">
                          <span className="font-semibold">{m.challengeLabel}</span>
                          <span className="mx-2 text-navy/75" aria-hidden="true">
                            |
                          </span>
                          {pick(lesson.challenge, locale)}
                        </p>
                      )}
                    </div>
                  </li>
                ))}
              </ol>
            </section>
          ))}
        </div>
      </Section>

      <ClosingCall titleId="cta-title" title={m.ctaTitle}>
        <p className="text-lg text-navy/80">{m.ctaText}</p>
        <ButtonLink href={signUp} arrow="→" className="mt-8">
          {m.ctaButton}
        </ButtonLink>
      </ClosingCall>
    </>
  );
}
