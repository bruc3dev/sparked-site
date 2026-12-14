import {
  ArrowUpRight,
  Backpack,
  BookOpen,
  CalendarDays,
  Gift,
  Hammer,
  Lightbulb,
  MapPin,
  MessageCircle,
  MonitorPlay,
  Puzzle,
  Users,
  type LucideIcon,
} from "lucide-react";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { course } from "@data/course";
import { PhotoSlot } from "@/components/PhotoSlot";
import {
  Accent,
  Band,
  ButtonLink,
  IconTile,
  PageHeader,
  SectionHead,
  Steps,
  cardClass,
  cx,
  textLinkClass,
} from "@/components/ui";
import { getMessages, isLocale, pick, type Locale } from "@/lib/i18n";
import { subjects } from "@/lib/icons";
import { pageMetadata } from "@/lib/metadata";
import { getPhoto } from "@/lib/photos";
import { href, makeT } from "@/lib/site";

// One icon for each step in classes.format, in the same order.
const formatIcons = [Lightbulb, MonitorPlay, Hammer, MessageCircle];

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

  const details: { icon: LucideIcon; label: string; value: ReactNode }[] = [
    { icon: CalendarDays, label: m.whenLabel, value: pick(course.schedule, locale) },
    {
      icon: MapPin,
      label: m.whereLabel,
      value: (
        <>
          {pick(course.location.name, locale)}
          <br />
          <span className="text-navy/80">{course.location.address}</span>
          <br />
          <a
            href={course.location.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-1 py-1 ${textLinkClass}`}
          >
            {m.mapLink}
            <ArrowUpRight className="size-4.5 shrink-0" aria-hidden="true" />
          </a>
        </>
      ),
    },
    { icon: Users, label: m.whoLabel, value: t(m.whoValue) },
    { icon: Gift, label: m.costLabel, value: m.costValue },
    { icon: Backpack, label: m.bringLabel, value: m.bringValue },
  ];

  return (
    <>
      <PageHeader label={m.label} title={m.title} intro={m.intro} icon={BookOpen} />

      {/* Course summary and details */}
      <Band tone="paper" curve="bowl" labelledBy="course-title">
        <div className="grid gap-x-16 gap-y-10 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHead
              titleId="course-title"
              label={pick(course.year, locale)}
              title={pick(course.title, locale)}
            />
            <p className="mt-5 text-lg">{pick(course.summary, locale)}</p>
            <div className="mt-7 flex gap-4 rounded-2xl bg-orange-tint p-5 sm:p-6">
              <IconTile icon={subjects.chemistry.icon} tone="orange" />
              <p>{m.chemistryNote}</p>
            </div>
          </div>
          <div className={cx(cardClass, "p-6 sm:p-8")}>
            <h3 className="type-heading">{m.detailsTitle}</h3>
            <dl className="mt-6 space-y-5">
              {details.map((item) => (
                <div key={item.label} className="flex gap-4">
                  <IconTile icon={item.icon} tone="skyTint" />
                  <div>
                    <dt className="font-semibold">{item.label}</dt>
                    <dd>{item.value}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Band>

      {/* Who can join */}
      <Band tone="navy" curve="wave" words="sky" labelledBy="who-title">
        <div className="grid items-center gap-x-16 gap-y-12 lg:grid-cols-2">
          <PhotoSlot
            photo={getPhoto("classes", locale)}
            locale={locale}
            sizes="(min-width: 1024px) 560px, 100vw"
          />
          <div>
            <SectionHead titleId="who-title" title={m.whoTitle} intro={t(m.whoText)} />
            <ButtonLink href={signUp} className="mt-8">
              {m.signupLink}
            </ButtonLink>
          </div>
        </div>
      </Band>

      {/* What happens in class */}
      <Band tone="paper" curve="hill" labelledBy="format-title">
        <SectionHead titleId="format-title" title={m.formatTitle} />
        <Steps
          items={m.format.map((step, i) => ({
            ...step,
            icon: formatIcons[i % formatIcons.length],
          }))}
          className="mt-10"
        />
      </Band>

      {/* Course outline */}
      <Band tone="sky" words="sky" labelledBy="outline-title">
        <SectionHead titleId="outline-title" title={m.outlineTitle} intro={m.outlineIntro} />
        <div className="mt-12 space-y-16">
          {course.units.map((unit) => {
            const { icon, tile } = subjects[unit.id];
            return (
              <section key={unit.id} id={unit.id} aria-labelledby={`unit-${unit.id}`}>
                <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                  <IconTile
                    icon={icon}
                    tone={tile}
                    className="size-16 rounded-2xl [&>svg]:size-8"
                  />
                  <div>
                    <p className="font-semibold">
                      {pick(unit.season, locale)}
                      <span aria-hidden="true"> · </span>
                      {t(m.topicCount, { count: unit.lessons.length })}
                    </p>
                    <h3 id={`unit-${unit.id}`} className="type-title">
                      {messages.units[unit.id]}
                    </h3>
                  </div>
                </div>
                <p className="mt-4 max-w-2xl text-lg">{pick(unit.intro, locale)}</p>
                <ol className="mt-7 grid gap-5 md:grid-cols-2">
                  {unit.lessons.map((lesson) => (
                    <li
                      key={lesson.title.en}
                      className={cx(cardClass, "flex flex-col p-6 sm:p-7")}
                    >
                      <h4 className="type-subheading">{pick(lesson.title, locale)}</h4>
                      <p className="mb-5 mt-1.5 text-navy/80">{pick(lesson.description, locale)}</p>
                      {lesson.challenge && (
                        <div className="mt-auto flex gap-3 rounded-xl bg-orange-tint p-4">
                          <Puzzle className="mt-0.5 size-5.5 shrink-0" aria-hidden="true" />
                          <p className="text-base">
                            <span className="block font-semibold">{m.challengeLabel}</span>
                            {pick(lesson.challenge, locale)}
                          </p>
                        </div>
                      )}
                    </li>
                  ))}
                </ol>
              </section>
            );
          })}
        </div>
      </Band>

      <Band tone="orange" curve="wave" labelledBy="cta-title">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div>
            <h2 id="cta-title" className="type-title">
              <Accent>{m.ctaTitle}</Accent>
            </h2>
            <p className="mt-3 text-lg">{m.ctaText}</p>
          </div>
          <ButtonLink href={signUp} variant="white">
            {m.ctaButton}
          </ButtonLink>
        </div>
      </Band>
    </>
  );
}
