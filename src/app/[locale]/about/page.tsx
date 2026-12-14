import { Brain, MessageCircle, Sparkles, TrendingUp, Users } from "lucide-react";
import type { Metadata } from "next";
import { founders } from "@data/team";
import { PhotoSlot } from "@/components/PhotoSlot";
import {
  Accent,
  Band,
  IconTile,
  Label,
  PageHeader,
  SectionHead,
  cardClass,
  cx,
} from "@/components/ui";
import { getMessages, isLocale, pick, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { getPhoto } from "@/lib/photos";
import { makeT } from "@/lib/site";

// One icon for each reason in about.why, in the same order.
const whyIcons = [MessageCircle, Brain, Sparkles, TrendingUp];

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
  const m = getMessages(locale).about;
  const t = makeT(locale);

  return (
    <>
      <PageHeader label={t(m.label)} title={m.title} intro={t(m.intro)} icon={Users} />

      {/* Mission */}
      <Band tone="sky" curve="bowl" labelledBy="mission-title">
        <Label className="mb-4">{m.missionTitle}</Label>
        <div className="grid gap-x-14 gap-y-5 lg:grid-cols-12 lg:items-end">
          <h2 id="mission-title" className="type-title lg:col-span-7">
            <Accent>{m.missionLead}</Accent>
          </h2>
          <p className="text-lg lg:col-span-5">{m.missionText}</p>
        </div>
      </Band>

      {/* Our story */}
      <Band tone="paper" labelledBy="story-title">
        <div className="grid gap-x-16 gap-y-12 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHead titleId="story-title" title={m.storyTitle} />
            <div className="mt-6 space-y-5 text-lg">
              {m.story.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{t(paragraph)}</p>
              ))}
            </div>
          </div>
          <PhotoSlot
            photo={getPhoto("story", locale)}
            locale={locale}
            sizes="(min-width: 1024px) 560px, 100vw"
          />
        </div>
      </Band>

      {/* Founders */}
      <Band tone="navy" curve="wave" labelledBy="founders-title">
        <SectionHead titleId="founders-title" title={m.foundersTitle} />
        <ul className="mt-10 grid gap-8 lg:grid-cols-2">
          {founders.map((person, i) => (
            <li
              key={person.name}
              className={cx(cardClass, "flex flex-col gap-7 p-6 sm:flex-row sm:p-8")}
            >
              <PhotoSlot
                photo={getPhoto(person.photo, locale)}
                locale={locale}
                sizes="(min-width: 640px) 220px, 100vw"
                border={i % 2 === 0 ? "orange" : "sky"}
                className="sm:w-52 sm:shrink-0 sm:self-start"
              />
              <div>
                <h3 className="type-heading">{person.name}</h3>
                <p className="mt-1 font-semibold text-sky-deep">{pick(person.role, locale)}</p>
                <p className="text-navy/80">{pick(person.school, locale)}</p>
                <p className="mt-4">{pick(person.bio, locale)}</p>
              </div>
            </li>
          ))}
        </ul>
      </Band>

      {/* Why student teachers */}
      <Band tone="paper" curve="hill" words="sky" labelledBy="why-title">
        <SectionHead titleId="why-title" title={m.whyTitle} intro={m.whyIntro} />
        <ul className="mt-10 grid gap-5 sm:grid-cols-2">
          {m.why.map((item, i) => (
            <li key={item.title} className={cx(cardClass, "flex gap-5 p-6 sm:p-8")}>
              <IconTile
                icon={whyIcons[i % whyIcons.length]}
                tone={i % 3 === 0 ? "sky" : "orange"}
              />
              <div>
                <h3 className="type-subheading">{item.title}</h3>
                <p className="mt-1.5 text-navy/80">{item.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </Band>
    </>
  );
}
