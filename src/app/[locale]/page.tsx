import type { Metadata } from "next";
import { site } from "@config/site";
import { impact } from "@data/impact";
import { heroPhoto } from "@data/photos";
import { PhotoSlot } from "@/components/PhotoSlot";
import { RecapEntry } from "@/components/RecapEntry";
import { Accent, ButtonLink, Container, Label, Section, TextLink } from "@/components/ui";
import { getMessages, isLocale, pick, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { checkedPhoto } from "@/lib/photos";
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
  const photoAlt = pick(heroPhoto.alt, locale);

  const facts = [
    { title: t(h.agesTitle), text: t(h.agesText) },
    { title: t(h.timeTitle), text: t(h.timeText) },
    { title: t(h.freeTitle), text: t(h.freeText) },
  ];

  const invitations = [
    {
      id: "invite-title",
      label: h.inviteLabel,
      title: h.inviteTitle,
      text: h.inviteText,
      button: h.inviteButton,
      href: `${href(locale, "get-involved")}#schools`,
    },
    {
      id: "chapter-title",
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
      <Container className="grid gap-x-16 gap-y-14 pb-16 pt-12 sm:pb-24 sm:pt-16 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <Label className="text-accent">{t(h.eyebrow)}</Label>
          <h1 className="type-display mt-7">
            <Accent>{pick(site.tagline, locale)}</Accent>
          </h1>
          <p className="mt-8 max-w-xl text-lg text-navy/80">{t(h.intro)}</p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:gap-4">
            <ButtonLink href={`${href(locale, "get-involved")}#parents`} arrow="→">
              {h.ctaPrimary}
            </ButtonLink>
            <ButtonLink href={href(locale, "classes")} variant="outline" arrow="↗">
              {h.ctaSecondary}
            </ButtonLink>
          </div>
        </div>
        <div className="lg:col-span-5">
          <PhotoSlot
            src={checkedPhoto(heroPhoto.src, photoAlt, "data/photos.ts")}
            alt={photoAlt}
            emptyLabel={messages.photos.comingSoon}
            caption={pick(heroPhoto.caption, locale)}
            sizes="(min-width: 1024px) 480px, 100vw"
            priority
            className="aspect-[4/3] lg:aspect-[4/5]"
          />
        </div>
      </Container>

      {/* Impact numbers. Hidden until data/impact.ts has real ones. */}
      {!impact.placeholder && (
        <section aria-labelledby="impact-title" className="on-navy bg-navy text-paper">
          <Container className="py-14 sm:py-16">
            <h2 id="impact-title" className="type-label text-accent-on-navy">
              {h.impactTitle}
            </h2>
            <dl className="mt-9 flex flex-col gap-8 sm:flex-row sm:gap-0 sm:divide-x sm:divide-paper/30">
              {impact.stats.map((stat) => (
                <div
                  key={stat.label.en}
                  className="flex flex-1 flex-col-reverse justify-end sm:px-8 sm:first:pl-0 sm:last:pr-0"
                >
                  <dt className="mt-3 text-paper/85">{pick(stat.label, locale)}</dt>
                  <dd
                    lang="en"
                    className="font-serif text-6xl font-medium leading-none lining-nums lg:text-7xl"
                  >
                    {stat.value.toLocaleString("en-US")}
                    {stat.suffix}
                  </dd>
                </div>
              ))}
            </dl>
          </Container>
        </section>
      )}

      {/* Quick facts */}
      <section aria-labelledby="facts-title">
        <Container>
          <h2 id="facts-title" className="sr-only">
            {h.factsLabel}
          </h2>
          <ul className="grid divide-y divide-rule border-t border-rule md:grid-cols-3 md:divide-x md:divide-y-0">
            {facts.map((fact) => (
              <li
                key={fact.title}
                className="py-8 md:px-8 md:py-10 md:first:pl-0 md:last:pr-0"
              >
                <h3 className="type-subheading">{fact.title}</h3>
                <p className="mt-2 text-navy/80">{fact.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Mission */}
      <section aria-labelledby="mission-title">
        <Container>
          <div className="grid gap-x-12 gap-y-6 border-t border-rule py-16 sm:py-24 lg:grid-cols-12">
            <h2 id="mission-title" className="type-label pt-2 lg:col-span-3">
              {messages.about.missionTitle}
            </h2>
            <div className="lg:col-span-9">
              <p className="type-title text-balance">{t(messages.about.mission)}</p>
              <TextLink href={href(locale, "about")} className="mt-8">
                {h.missionLink}
              </TextLink>
            </div>
          </div>
        </Container>
      </section>

      {/* Latest recap */}
      <Section titleId="latest-title" title={h.latestTitle}>
        {latest ? (
          <>
            <RecapEntry recap={latest} locale={locale} />
            <TextLink href={href(locale, "recaps")} className="mt-8">
              {h.allRecaps}
            </TextLink>
          </>
        ) : (
          <p className="text-lg text-navy/80">{h.noRecaps}</p>
        )}
      </Section>

      {/* The game website we are building */}
      <Section titleId="teaser-title" label={h.teaserEyebrow} title={h.teaserTitle}>
        <p className="max-w-2xl text-lg text-navy/80">{h.teaserText}</p>
      </Section>

      {/* Invite us, and start a chapter */}
      <Container className="pb-16 sm:pb-24">
        <div className="grid divide-y divide-rule border-y border-navy/30 lg:grid-cols-2 lg:divide-x lg:divide-y-0">
          {invitations.map((item) => (
            <section
              key={item.id}
              aria-labelledby={item.id}
              className="flex flex-col items-start py-12 sm:py-16 lg:px-12 lg:first:pl-0 lg:last:pr-0"
            >
              <Label className="text-navy/75">{item.label}</Label>
              <h2 id={item.id} className="type-title mt-4">
                <Accent>{item.title}</Accent>
              </h2>
              <p className="mb-8 mt-5 max-w-lg text-navy/80">{item.text}</p>
              <ButtonLink href={item.href} variant="outline" arrow="→" className="mt-auto">
                {item.button}
              </ButtonLink>
            </section>
          ))}
        </div>
      </Container>
    </>
  );
}
