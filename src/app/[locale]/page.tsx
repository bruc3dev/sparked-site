import { Gamepad2, GraduationCap, School, type LucideIcon } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@config/site";
import { course } from "@data/course";
import { facts, heroBadge, impact } from "@data/impact";
import { PhotoSlot } from "@/components/PhotoSlot";
import { RecapCard } from "@/components/RecapCard";
import {
  Accent,
  Band,
  ButtonLink,
  IconTile,
  Label,
  Orbits,
  SectionHead,
  TextLink,
  cx,
} from "@/components/ui";
import { getMessages, isLocale, pick, type Locale } from "@/lib/i18n";
import { factIcons, subjects } from "@/lib/icons";
import { pageMetadata } from "@/lib/metadata";
import { getPhoto } from "@/lib/photos";
import { getRecaps } from "@/lib/recaps";
import { href, makeT } from "@/lib/site";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const m = getMessages(locale);
  const name = pick(site.name, locale);
  return pageMetadata({
    locale,
    path: "",
    title: `${name} | ${m.meta.homeTitle}`,
    absoluteTitle: true,
  });
}

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale: raw } = await params;
  const locale = raw as Locale;
  const messages = getMessages(locale);
  const h = messages.home;
  const t = makeT(locale);
  const [latest] = await getRecaps(locale);

  const sundayFacts = [
    { icon: factIcons.calendar, title: t(h.timeTitle), text: t(h.timeText) },
    { icon: factIcons.ages, title: t(h.agesTitle), text: t(h.agesText) },
    { icon: factIcons.free, title: t(h.freeTitle), text: t(h.freeText) },
  ];

  const invitations: {
    id: string;
    icon: LucideIcon;
    label: string;
    title: string;
    text: string;
    button: string;
    href: string;
  }[] = [
    {
      id: "invite-title",
      icon: School,
      label: h.inviteLabel,
      title: h.inviteTitle,
      text: h.inviteText,
      button: h.inviteButton,
      href: `${href(locale, "get-involved")}#schools`,
    },
    {
      id: "chapter-title",
      icon: GraduationCap,
      label: h.chapterLabel,
      title: t(h.chapterTitle),
      text: h.chapterText,
      button: h.chapterButton,
      href: href(locale, "chapters"),
    },
  ];

  return (
    <>
      {/* Hero */}
      <Band
        tone="navy"
        decor={
          <>
            <Orbits dots={false} className="-right-60 -top-60 w-[26rem] sm:-right-40 sm:-top-52 sm:w-[30rem] lg:-right-24 lg:-top-40 lg:w-[42rem]" />
            <Orbits dots={false} className="-bottom-72 -left-72 hidden w-[34rem] lg:block" />
          </>
        }
        className="grid items-center gap-x-10 gap-y-12 pt-12 sm:pt-16 lg:grid-cols-[1.1fr_1fr] lg:pt-20 xl:grid-cols-2 xl:gap-x-14"
      >
        <div>
          <Label>{t(h.eyebrow)}</Label>
          <h1 className="type-display mt-5">
            <Accent>{pick(site.tagline, locale)}</Accent>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-white/90">{t(h.intro)}</p>
          <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:gap-4">
            <ButtonLink href={`${href(locale, "get-involved")}#parents`}>{h.ctaPrimary}</ButtonLink>
            <ButtonLink href={href(locale, "classes")} variant="outlineWhite" icon={null}>
              {h.ctaSecondary}
            </ButtonLink>
          </div>
        </div>
        <PhotoSlot
          photo={getPhoto("hero", locale)}
          locale={locale}
          sizes="(min-width: 1024px) 560px, 100vw"
          border="sky"
          preload
          className="mb-8"
        >
          <p className="on-light absolute -bottom-8 left-4 rounded-2xl bg-white px-5 py-3.5 text-navy shadow-lift sm:-left-5 sm:px-6 sm:py-4">
            <span className="block font-heading text-2xl font-extrabold leading-tight text-orange-deep sm:text-[1.75rem]">
              {t(pick(heroBadge.value, locale))}
            </span>
            <span className="block text-base font-medium leading-snug">
              {t(pick(heroBadge.label, locale))}
            </span>
          </p>
        </PhotoSlot>
      </Band>

      {/* Mission and quick facts */}
      <Band tone="paper" curve="bowl" labelledBy="mission-title">
        <div className="grid gap-x-14 gap-y-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Label className="mb-4">{messages.about.missionTitle}</Label>
            <h2 id="mission-title" className="type-title">
              <Accent>{messages.about.missionLead}</Accent>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-lg">{messages.about.missionText}</p>
            <TextLink href={href(locale, "about")} className="mt-3">
              {h.missionLink}
            </TextLink>
          </div>
        </div>

        <ul aria-label={h.factsLabel} className="mt-12 grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-4">
          {facts.map((fact) => {
            const Icon = factIcons[fact.icon];
            return (
              <li
                key={fact.value.en}
                className="on-navy rounded-2xl bg-navy p-4.5 text-white shadow-card sm:p-7"
              >
                <Icon className="size-9 text-sky sm:size-11" strokeWidth={1.75} aria-hidden="true" />
                <p className="mt-5 font-heading text-[clamp(1.3rem,0.95rem+1.7vw,2rem)] font-extrabold leading-tight tracking-[-0.02em]">
                  {t(pick(fact.value, locale))}
                </p>
                <p className="mt-1.5 text-base leading-snug text-white/85">
                  {t(pick(fact.label, locale))}
                </p>
              </li>
            );
          })}
        </ul>

        {/* Real results. Hidden until data/impact.ts has real ones. */}
        {!impact.placeholder && (
          <div className="mt-5 rounded-2xl bg-sky p-7 sm:p-9">
            <h3 className="type-subheading">{h.impactTitle}</h3>
            <dl className="mt-5 grid gap-6 sm:auto-cols-fr sm:grid-flow-col">
              {impact.stats.map((stat) => (
                <div key={stat.label.en} className="flex flex-col-reverse justify-end">
                  <dt className="mt-1">{pick(stat.label, locale)}</dt>
                  <dd className="font-heading text-5xl font-extrabold leading-none tracking-[-0.03em]">
                    {stat.value.toLocaleString("en-US")}
                    {stat.suffix}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        )}
      </Band>

      {/* What a Sunday looks like */}
      <Band tone="navy" curve="wave" words="sky" labelledBy="sunday-title">
        <div className="grid items-center gap-x-16 gap-y-12 lg:grid-cols-2">
          <PhotoSlot
            photo={getPhoto("sunday", locale)}
            locale={locale}
            sizes="(min-width: 1024px) 560px, 100vw"
          />
          <div>
            <SectionHead
              titleId="sunday-title"
              label={pick(course.title, locale)}
              title={h.sundayTitle}
              intro={pick(course.summary, locale)}
            />
            <ul className="mt-8 space-y-5">
              {sundayFacts.map((fact) => (
                <li key={fact.title} className="flex gap-4">
                  <IconTile icon={fact.icon} tone="sky" />
                  <div>
                    <h3 className="font-semibold">{fact.title}</h3>
                    <p className="text-white/85">{fact.text}</p>
                  </div>
                </li>
              ))}
            </ul>
            <ButtonLink href={href(locale, "classes")} className="mt-9">
              {h.ctaSecondary}
            </ButtonLink>
          </div>
        </div>
      </Band>

      {/* Subjects */}
      <Band tone="paper" curve="hill" labelledBy="subjects-title">
        <SectionHead
          titleId="subjects-title"
          label={pick(course.year, locale)}
          title={h.subjectsTitle}
        />
        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          {course.units.map((unit) => {
            const { icon, tint, tile } = subjects[unit.id];
            return (
              <li
                key={unit.id}
                className={cx(
                  "relative rounded-2xl p-7 transition duration-200 hover:shadow-lift motion-safe:hover:-translate-y-1 sm:p-8",
                  tint,
                )}
              >
                <IconTile icon={icon} tone={tile} className="size-16 rounded-2xl [&>svg]:size-8" />
                <p className="mt-7 font-semibold">{pick(unit.season, locale)}</p>
                <h3 className="type-heading mt-0.5">
                  <Link
                    href={`${href(locale, "classes")}#${unit.id}`}
                    className="after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none focus-visible:after:outline-3 focus-visible:after:outline-offset-3 focus-visible:after:outline-navy"
                  >
                    {messages.units[unit.id]}
                  </Link>
                </h3>
                <p className="mt-2">{pick(unit.intro, locale)}</p>
              </li>
            );
          })}
        </ul>
      </Band>

      {/* Latest recap, and the game website we are building */}
      <Band tone="sky">
        <div className="grid gap-x-8 gap-y-14 lg:grid-cols-12">
          <section aria-labelledby="latest-title" className="flex flex-col lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
              <h2 id="latest-title" className="type-title">
                <Accent>{h.latestTitle}</Accent>
              </h2>
              {latest && <TextLink href={href(locale, "recaps")}>{h.allRecaps}</TextLink>}
            </div>
            {latest ? (
              <RecapCard recap={latest} locale={locale} className="mt-7 grow" />
            ) : (
              <p className="mt-7 text-lg">{h.noRecaps}</p>
            )}
          </section>
          <section
            aria-labelledby="teaser-title"
            className="on-navy flex flex-col rounded-2xl bg-navy p-7 text-white shadow-card sm:p-9 lg:col-span-5"
          >
            <IconTile icon={Gamepad2} tone="orange" className="size-16 rounded-2xl [&>svg]:size-8" />
            <Label className="mt-8">{h.teaserEyebrow}</Label>
            <h2 id="teaser-title" className="type-heading mt-3">
              <Accent>{h.teaserTitle}</Accent>
            </h2>
            <p className="mt-4 text-white/90">{h.teaserText}</p>
          </section>
        </div>
      </Band>

      {/* Invite us, and start a chapter */}
      <Band tone="orange" curve="wave">
        <div className="grid gap-y-14 lg:grid-cols-2 lg:divide-x-2 lg:divide-navy/20">
          {invitations.map((item) => (
            <section
              key={item.id}
              aria-labelledby={item.id}
              className="flex flex-col items-start lg:px-14 lg:first:pl-0 lg:last:pr-0"
            >
              <IconTile
                icon={item.icon}
                tone="navy"
                className="size-16 rounded-2xl [&>svg]:size-8"
              />
              <p className="mt-7 font-semibold">{item.label}</p>
              <h2 id={item.id} className="type-title mt-2">
                <Accent>{item.title}</Accent>
              </h2>
              <p className="mb-8 mt-4 max-w-lg text-lg">{item.text}</p>
              <ButtonLink href={item.href} variant="white" className="mt-auto">
                {item.button}
              </ButtonLink>
            </section>
          ))}
        </div>
      </Band>
    </>
  );
}
