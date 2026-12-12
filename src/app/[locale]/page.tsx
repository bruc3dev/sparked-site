import type { Metadata } from "next";
import { site } from "@config/site";
import { impact } from "@data/impact";
import {
  Clock,
  GameController,
  Heart,
  HeroArt,
  MapPin,
  Rocket,
  Spark,
  SquiggleArrow,
} from "@/components/Doodles";
import { RecapCard } from "@/components/RecapCard";
import {
  Band,
  ButtonLink,
  Card,
  Container,
  Eyebrow,
  SectionTitle,
  TextLink,
} from "@/components/ui";
import { getMessages, isLocale, pick, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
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
  const m = getMessages(locale);
  const h = m.home;
  const t = makeT(locale);
  const recaps = await getRecaps(locale);
  const latest = recaps[0];

  const facts = [
    { icon: <Rocket className="h-10 w-10" />, title: t(h.agesTitle), text: t(h.agesText) },
    { icon: <Clock className="h-10 w-10" />, title: t(h.timeTitle), text: t(h.timeText) },
    { icon: <Heart className="h-10 w-10" />, title: t(h.freeTitle), text: t(h.freeText) },
  ];

  return (
    <>
      {/* Hero, on a light blue band */}
      <Band tone="sky" className="border-b-2 border-line">
        <Container className="grid items-center gap-10 pb-20 pt-10 sm:pb-24 sm:pt-14 lg:grid-cols-[1.1fr_1fr] lg:gap-12 lg:pb-28 lg:pt-20">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-navy/15 bg-white px-4 py-1.5 text-sm font-bold text-navy">
              <Spark className="h-4 w-4" />
              {t(h.eyebrow)}
            </p>
            <h1
              className={
                locale === "zh"
                  ? "mt-5 text-[1.875rem] leading-[1.3] sm:text-5xl"
                  : "mt-5 text-[2.6rem] leading-[1.05] sm:text-6xl"
              }
            >
              {pick(site.tagline, locale)}
            </h1>
            <p className="mt-5 max-w-xl text-lg text-navy/80 sm:text-xl">{t(h.intro)}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink
                href={latest ? href(locale, `recaps/${latest.slug}`) : href(locale, "classes")}
              >
                {h.ctaPrimary}
                <span aria-hidden="true">→</span>
              </ButtonLink>
              <ButtonLink variant="secondary" href={`${href(locale, "get-involved")}#parents`}>
                {h.ctaSecondary}
              </ButtonLink>
            </div>
          </div>
          <div className="relative">
            <div className="rounded-[2.5rem] border-2 border-navy bg-cream p-4 shadow-[0_6px_0_0_var(--brand-navy)] sm:p-8">
              <HeroArt className="h-auto w-full" />
            </div>
            <SquiggleArrow className="absolute -bottom-8 -left-6 hidden h-14 w-28 -rotate-12 lg:block" />
          </div>
        </Container>
      </Band>

      {/* Quick facts. The cards overlap the bottom of the hero band. */}
      <section aria-labelledby="facts-title" className="relative -mt-12 sm:-mt-14">
        <Container>
          <h2 id="facts-title" className="sr-only">
            {h.factsLabel}
          </h2>
          <ul className="grid gap-4 md:grid-cols-3">
            {facts.map((fact) => (
              <li key={fact.title}>
                <Card className="flex h-full gap-4 sm:p-6">
                  <div className="shrink-0">{fact.icon}</div>
                  <div>
                    <h3 className="text-xl">{fact.title}</h3>
                    <p className="mt-1 text-navy/80">{fact.text}</p>
                  </div>
                </Card>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Impact numbers, on the navy band */}
      <Band tone="navy" labelledBy="impact-title" className="mt-16 sm:mt-20">
        <Container className="py-12 sm:py-16">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <h2 id="impact-title" className="text-2xl text-cream sm:text-3xl">
                {h.impactTitle}
              </h2>
              {impact.placeholder && (
                <span
                  className="rounded-full border border-dashed border-cream/60 px-3 py-1 text-sm font-bold text-cream"
                  title={h.sampleNumbersNote}
                >
                  {h.sampleNumbers}
                </span>
              )}
            </div>
            <dl className="mt-8 grid gap-8 sm:grid-cols-3">
              {impact.stats.map((stat) => (
                <div key={stat.label.en} className="flex flex-col-reverse">
                  <dt className="mt-1 text-lg text-cream/90">{pick(stat.label, locale)}</dt>
                  <dd className="font-heading text-5xl font-semibold text-orange sm:text-6xl">
                    {stat.value.toLocaleString(locale === "zh" ? "zh-CN" : "en-US")}
                    {stat.suffix}
                  </dd>
                </div>
              ))}
            </dl>
            {impact.placeholder && (
              <p className="mt-6 text-sm text-cream/80">{h.sampleNumbersNote}</p>
            )}
          </div>
        </Container>
      </Band>

      {/* Latest recap and game teaser */}
      <section className="mt-16 sm:mt-20">
        <Container className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <div className="flex flex-wrap items-end justify-between gap-3">
              <SectionTitle>{h.latestTitle}</SectionTitle>
              {latest && <TextLink href={href(locale, "recaps")}>{h.allRecaps}</TextLink>}
            </div>
            <div className="mt-6">
              {latest ? (
                <RecapCard recap={latest} locale={locale} headingLevel="h3" large />
              ) : (
                <Card>
                  <p>{h.noRecaps}</p>
                </Card>
              )}
            </div>
          </div>

          <aside aria-labelledby="teaser-title" className="lg:pt-[3.75rem]">
            <div className="relative h-full rounded-3xl border-2 border-dashed border-navy/40 bg-cream/80 p-6 sm:p-8">
              <div className="flex items-center justify-between gap-3">
                <Eyebrow>{h.teaserEyebrow}</Eyebrow>
                <span className="rounded-full bg-sky/45 px-3 py-1 text-sm font-bold">
                  {h.teaserBadge}
                </span>
              </div>
              <GameController className="mt-5 h-16 w-24" />
              <h2 id="teaser-title" className="mt-4 text-2xl">
                {h.teaserTitle}
              </h2>
              <p className="mt-3 text-navy/80">{h.teaserText}</p>
            </div>
          </aside>
        </Container>
      </section>

      {/* Invite us */}
      <section className="mt-16 pb-14 sm:mt-20 sm:pb-16">
        <Container>
          <div className="relative overflow-hidden rounded-[2rem] border-2 border-navy bg-tint-orange px-6 py-10 shadow-card sm:px-10 md:flex md:items-center md:justify-between md:gap-8">
            <div className="max-w-xl">
              <h2 className="text-2xl sm:text-3xl">{h.inviteTitle}</h2>
              <p className="mt-3 text-navy/85">{h.inviteText}</p>
            </div>
            <ButtonLink
              href={`${href(locale, "get-involved")}#schools`}
              variant="secondary"
              className="mt-6 w-full shrink-0 md:mt-0 md:w-auto"
            >
              {h.inviteButton}
            </ButtonLink>
          </div>
        </Container>
      </section>

      {/* Start a chapter: a small callout band right above the footer */}
      <Band tone="leaf" labelledBy="chapter-callout-title" className="border-t-2 border-line">
        <Container className="py-10 sm:py-12 md:flex md:items-center md:justify-between md:gap-8">
          <div className="flex items-start gap-4">
            <MapPin className="h-12 w-12 shrink-0 sm:h-14 sm:w-14" />
            <div className="max-w-xl">
              <h2 id="chapter-callout-title" className="text-2xl">
                {t(h.chapterTitle)}
              </h2>
              <p className="mt-2 text-navy/85">{h.chapterText}</p>
            </div>
          </div>
          <ButtonLink
            href={href(locale, "chapters")}
            variant="secondary"
            className="mt-6 w-full shrink-0 md:mt-0 md:w-auto"
          >
            {h.chapterButton}
            <span aria-hidden="true">→</span>
          </ButtonLink>
        </Container>
      </Band>
    </>
  );
}
