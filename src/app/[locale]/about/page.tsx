import type { Metadata } from "next";
import Image from "next/image";
import { founders } from "@data/team";
import { Atom, Dna, Spark } from "@/components/Doodles";
import { Band, Card, Container, PageBody, PageHeader, SectionTitle } from "@/components/ui";
import { getMessages, isLocale, pick, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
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

const avatarColors = ["bg-orange/35", "bg-sky/55", "bg-leaf/45"];

function initials(name: string) {
  return name
    .split(/\s+/)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export default async function AboutPage({ params }: PageProps<"/[locale]/about">) {
  const { locale: raw } = await params;
  const locale = raw as Locale;
  const m = getMessages(locale).about;
  const t = makeT(locale);

  return (
    <>
      <PageHeader
        title={m.title}
        intro={t(m.intro)}
        art={<Atom className="h-36 w-36 rotate-12" />}
      />

      <PageBody>
        {/* Mission, on the navy band */}
        <Band tone="navy" labelledBy="mission-title">
          <Container className="relative py-12 sm:py-16">
            <Spark className="absolute bottom-10 right-8 hidden h-8 w-8 sm:block lg:bottom-14" />
            <h2 id="mission-title" className="font-heading text-lg font-semibold uppercase tracking-wider text-orange">
              {m.missionTitle}
            </h2>
            <p className="mt-4 max-w-3xl font-heading text-2xl font-medium leading-snug sm:text-3xl">
              {t(m.mission)}
            </p>
          </Container>
        </Band>

        <Container className="space-y-16 sm:space-y-20">
          {/* Story */}
          <section aria-labelledby="story-title" className="grid gap-8 lg:grid-cols-[1fr_2fr]">
            <div>
              <SectionTitle id="story-title">{m.storyTitle}</SectionTitle>
              <Dna className="mt-6 hidden h-32 w-16 lg:block" />
            </div>
            <div className="space-y-4 text-lg text-navy/85">
              {m.story.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{t(paragraph)}</p>
              ))}
            </div>
          </section>

          {/* Founders */}
          <section aria-labelledby="founders-title">
            <SectionTitle id="founders-title">{m.foundersTitle}</SectionTitle>
            <ul className="mt-8 grid gap-6 md:grid-cols-2">
              {founders.map((person, i) => (
                <li key={person.name}>
                  <Card className="h-full">
                    <div className="flex items-center gap-4">
                      {person.photo ? (
                        <Image
                          src={person.photo}
                          alt={t(m.photoOf, { person: person.name })}
                          width={96}
                          height={96}
                          className="h-20 w-20 rounded-full border-2 border-navy object-cover sm:h-24 sm:w-24"
                        />
                      ) : (
                        <div
                          className={`grid h-20 w-20 shrink-0 place-items-center rounded-full border-2 border-navy font-heading text-2xl font-semibold sm:h-24 sm:w-24 ${avatarColors[i % avatarColors.length]}`}
                          aria-hidden="true"
                        >
                          {initials(person.name)}
                        </div>
                      )}
                      <div>
                        <h3 className="text-2xl">{person.name}</h3>
                        <p className="font-semibold text-orange-ink">{pick(person.role, locale)}</p>
                        <p className="text-navy/75">{pick(person.school, locale)}</p>
                      </div>
                    </div>
                    <p className="mt-5 text-navy/85">{pick(person.bio, locale)}</p>
                  </Card>
                </li>
              ))}
            </ul>
          </section>

          {/* Why student teachers */}
          <section aria-labelledby="why-title">
            <SectionTitle id="why-title">{m.whyTitle}</SectionTitle>
            <p className="mt-3 max-w-2xl text-lg text-navy/80">{m.whyIntro}</p>
            <ul className="mt-8 grid gap-6 sm:grid-cols-2">
              {m.why.map((item, i) => (
                <li key={item.title}>
                  <Card className="h-full">
                    <span
                      className="grid h-10 w-10 place-items-center rounded-full border-2 border-navy bg-orange font-heading text-lg font-semibold"
                      aria-hidden="true"
                    >
                      {i + 1}
                    </span>
                    <h3 className="mt-4 text-xl">{item.title}</h3>
                    <p className="mt-2 text-navy/80">{item.text}</p>
                  </Card>
                </li>
              ))}
            </ul>
          </section>
        </Container>
      </PageBody>
    </>
  );
}
