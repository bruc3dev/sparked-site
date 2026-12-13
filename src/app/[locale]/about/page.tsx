import type { Metadata } from "next";
import { founders } from "@data/team";
import { PhotoSlot } from "@/components/PhotoSlot";
import { Container, Numeral, PageHeader, Section } from "@/components/ui";
import { getMessages, isLocale, pick, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { checkedPhoto } from "@/lib/photos";
import { makeT } from "@/lib/site";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/about">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const m = getMessages(locale).meta;
  return pageMetadata({
    locale,
    path: "about",
    title: m.aboutTitle,
    description: makeT(locale)(m.aboutDescription),
  });
}

export default async function AboutPage({ params }: PageProps<"/[locale]/about">) {
  const { locale: raw } = await params;
  const locale = raw as Locale;
  const messages = getMessages(locale);
  const m = messages.about;
  const t = makeT(locale);

  return (
    <>
      <PageHeader label={t(m.label)} title={m.title} intro={t(m.intro)} />

      {/* Mission */}
      <section aria-labelledby="mission-title" className="on-navy bg-navy text-paper">
        <Container className="grid gap-x-12 gap-y-6 py-16 sm:py-24 lg:grid-cols-12">
          <h2 id="mission-title" className="type-label pt-2 text-accent-on-navy lg:col-span-3">
            {m.missionTitle}
          </h2>
          <p className="type-title text-balance lg:col-span-9">{t(m.mission)}</p>
        </Container>
      </section>

      {/* The rule above the first section is hidden because the navy band is right there. */}
      <div className="[&>section:first-child>div>div]:border-t-0">
        <Section titleId="story-title" title={m.storyTitle}>
          <div className="max-w-2xl space-y-5 text-lg">
            {m.story.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{t(paragraph)}</p>
            ))}
          </div>
        </Section>

        <Section titleId="founders-title" title={m.foundersTitle}>
          <ul className="grid gap-x-10 gap-y-14 sm:grid-cols-2">
            {founders.map((person) => {
              const alt = t(m.photoOf, { person: person.name });
              return (
                <li key={person.name}>
                  <PhotoSlot
                    src={checkedPhoto(person.photo, alt, "data/team.ts")}
                    alt={alt}
                    emptyLabel={messages.photos.comingSoon}
                    sizes="(min-width: 1024px) 380px, (min-width: 640px) 45vw, 100vw"
                  />
                  <h3 className="type-heading mt-6">{person.name}</h3>
                  <p className="mt-1 font-semibold">{pick(person.role, locale)}</p>
                  <p className="text-navy/75">{pick(person.school, locale)}</p>
                  <p className="mt-4 border-t border-rule pt-4 text-navy/80">
                    {pick(person.bio, locale)}
                  </p>
                </li>
              );
            })}
          </ul>
        </Section>

        <Section titleId="why-title" title={m.whyTitle} intro={m.whyIntro}>
          <ol className="border-b border-rule">
            {m.why.map((item, i) => (
              <li
                key={item.title}
                className="grid grid-cols-[3rem_1fr] border-t border-rule py-7 sm:grid-cols-[4.5rem_1fr]"
              >
                <Numeral n={i + 1} className="text-2xl leading-[1.3]" />
                <div>
                  <h3 className="type-subheading">{item.title}</h3>
                  <p className="mt-2 max-w-xl text-navy/80">{item.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </Section>
      </div>
    </>
  );
}
