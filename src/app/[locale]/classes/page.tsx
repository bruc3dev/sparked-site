import type { Metadata } from "next";
import type { ReactNode } from "react";
import { course, type UnitId } from "@data/course";
import { Molecule, Leaf, PaperPlane, Rocket, Spark } from "@/components/Doodles";
import {
  Band,
  ButtonLink,
  Card,
  Container,
  Eyebrow,
  PageBody,
  PageHeader,
  SectionTitle,
  TextLink,
  UnitTag,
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

const unitArt: Record<UnitId, ReactNode> = {
  physics: <PaperPlane className="h-10 w-12" />,
  chemistry: <Molecule className="h-11 w-11" />,
  biology: <Leaf className="h-10 w-10" />,
};

const unitBorder: Record<UnitId, string> = {
  physics: "border-t-orange",
  chemistry: "border-t-sky",
  biology: "border-t-leaf",
};

export default async function ClassesPage({ params }: PageProps<"/[locale]/classes">) {
  const { locale: raw } = await params;
  const locale = raw as Locale;
  const messages = getMessages(locale);
  const m = messages.classes;
  const t = makeT(locale);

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
            className="mt-1 inline-block font-semibold underline decoration-orange decoration-2 underline-offset-4 hover:decoration-navy"
          >
            {m.mapLink}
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
      <PageHeader
        title={m.title}
        intro={m.intro}
        art={<Rocket className="h-36 w-36 -rotate-12" />}
      />

      <PageBody>
        <Container className="space-y-16 sm:space-y-20">
          {/* Course summary and details */}
          <section aria-labelledby="course-title" className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
            <Card tint="sky">
              <Eyebrow>{pick(course.year, locale)}</Eyebrow>
              <h2 id="course-title" className="mt-2 text-3xl sm:text-4xl">
                {pick(course.title, locale)}
              </h2>
              <p className="mt-4 text-lg text-navy/85">{pick(course.summary, locale)}</p>
              <p className="mt-4 text-navy/85">{m.chemistryNote}</p>
            </Card>

            <Card>
              <h2 className="text-2xl">{m.detailsTitle}</h2>
              <dl className="mt-5 divide-y divide-navy/10">
                {details.map((item) => (
                  <div key={item.label} className="grid grid-cols-[7rem_1fr] gap-3 py-3 first:pt-0 last:pb-0">
                    <dt className="font-bold">{item.label}</dt>
                    <dd>{item.value}</dd>
                  </div>
                ))}
              </dl>
            </Card>
          </section>

          {/* Who can join */}
          <section aria-labelledby="who-title" className="max-w-3xl">
            <SectionTitle id="who-title">{m.whoTitle}</SectionTitle>
            <p className="mt-4 text-lg text-navy/85">{t(m.whoText)}</p>
            <p className="mt-4">
              <TextLink href={`${href(locale, "get-involved")}#parents`}>{m.signupLink} →</TextLink>
            </p>
          </section>
        </Container>

        {/* How each class works, on the navy band */}
        <Band tone="navy" labelledBy="format-title">
          <Container className="py-12 sm:py-16">
            <SectionTitle id="format-title">{m.formatTitle}</SectionTitle>
            <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {m.format.map((step, i) => (
                <li key={step.title}>
                  <Card className="h-full sm:p-6">
                    <span
                      className="grid h-10 w-10 place-items-center rounded-full border-2 border-navy bg-orange font-heading text-lg font-semibold"
                      aria-hidden="true"
                    >
                      {i + 1}
                    </span>
                    <h3 className="mt-4 text-xl">{step.title}</h3>
                    <p className="mt-2 text-navy/80">{step.text}</p>
                  </Card>
                </li>
              ))}
            </ol>
          </Container>
        </Band>

        <Container className="space-y-16 sm:space-y-20">
          {/* Course outline */}
          <section aria-labelledby="outline-title">
            <div className="flex items-center gap-3">
              <SectionTitle id="outline-title">{m.outlineTitle}</SectionTitle>
              <Spark className="h-7 w-7" color="leaf" />
            </div>
            <p className="mt-3 max-w-2xl text-lg text-navy/80">{m.outlineIntro}</p>

            <div className="mt-8 space-y-8">
              {course.units.map((unit) => (
                <section
                  key={unit.id}
                  aria-labelledby={`unit-${unit.id}`}
                  className={`rounded-3xl border-2 border-t-8 border-line bg-white p-6 shadow-card sm:p-8 ${unitBorder[unit.id]}`}
                >
                  <div className="flex flex-wrap items-center gap-4">
                    {unitArt[unit.id]}
                    <div>
                      <h3 id={`unit-${unit.id}`} className="text-2xl sm:text-3xl">
                        {messages.units[unit.id]}
                      </h3>
                      <p className="text-navy/80">{pick(unit.intro, locale)}</p>
                    </div>
                    <div className="ml-auto flex flex-wrap gap-2">
                      <UnitTag unit={unit.id} label={pick(unit.season, locale)} />
                      <span className="inline-flex items-center rounded-full bg-navy/5 px-3 py-1 text-sm font-bold">
                        {t(m.topicCount, { count: unit.lessons.length })}
                      </span>
                    </div>
                  </div>

                  <ol className="mt-6 grid gap-4 md:grid-cols-2">
                    {unit.lessons.map((lesson, i) => (
                      <li key={lesson.title.en} className="rounded-2xl bg-cream p-5">
                        <h4 className="font-heading text-lg font-semibold">
                          <span className="mr-2 text-navy/60">{i + 1}.</span>
                          {pick(lesson.title, locale)}
                        </h4>
                        <p className="mt-1 text-navy/80">{pick(lesson.description, locale)}</p>
                        {lesson.challenge && (
                          <div className="mt-3 rounded-xl border border-dashed border-navy/25 bg-white px-3 py-2 text-[0.95rem]">
                            <p className="flex items-center gap-1.5 text-sm font-bold text-orange-ink">
                              <Spark className="h-3.5 w-3.5" />
                              {m.challengeLabel}
                            </p>
                            <p className="mt-0.5">{pick(lesson.challenge, locale)}</p>
                          </div>
                        )}
                      </li>
                    ))}
                  </ol>
                </section>
              ))}
            </div>
          </section>

          {/* Call to action */}
          <section className="rounded-[2rem] border-2 border-navy bg-tint-orange px-6 py-10 text-center shadow-card sm:px-10">
            <h2 className="text-2xl sm:text-3xl">{m.ctaTitle}</h2>
            <p className="mx-auto mt-3 max-w-xl text-navy/85">{m.ctaText}</p>
            <ButtonLink href={`${href(locale, "get-involved")}#parents`} className="mt-6">
              {m.ctaButton}
            </ButtonLink>
          </section>
        </Container>
      </PageBody>
    </>
  );
}
