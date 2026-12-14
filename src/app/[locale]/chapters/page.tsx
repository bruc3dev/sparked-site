import {
  ArrowDown,
  ArrowUpRight,
  BookOpen,
  ClipboardList,
  GraduationCap,
  Languages,
  Package,
  Phone,
  BadgeCheck,
} from "lucide-react";
import type { Metadata } from "next";
import { site } from "@config/site";
import { PhotoSlot } from "@/components/PhotoSlot";
import {
  Accent,
  Band,
  ButtonAnchor,
  CheckList,
  IconTile,
  PageHeader,
  SectionHead,
  Steps,
  cardClass,
  cx,
} from "@/components/ui";
import { getMessages, isLocale, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { getPhoto } from "@/lib/photos";
import { makeT } from "@/lib/site";

// One icon for each item in chapters.provideList, in the same order.
const provideIcons = [BookOpen, ClipboardList, Package, Languages, Phone, BadgeCheck];

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/chapters">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const m = getMessages(locale).meta;
  return pageMetadata({
    locale,
    path: "chapters",
    title: m.chaptersTitle,
    description: makeT(locale)(m.chaptersDescription),
  });
}

/** The Google Form link from config/site.ts, or null if it is not filled in yet. */
function applicationUrl(): string | null {
  const url = site.chapterApplicationUrl.trim();
  return url.startsWith("https://") ? url : null;
}

/** Shows a sentence with our email address in it, with the address as a link. */
function WithEmailLink({ text }: { text: string }) {
  const email = site.contact.email;
  const [before, ...rest] = text.split(email);
  if (rest.length === 0) return <>{text}</>;
  return (
    <>
      {before}
      <a href={`mailto:${email}`} className="font-semibold underline decoration-2 underline-offset-4 [overflow-wrap:anywhere] hover:no-underline">
        {email}
      </a>
      {rest.join(email)}
    </>
  );
}

export default async function ChaptersPage({ params }: PageProps<"/[locale]/chapters">) {
  const { locale: raw } = await params;
  const locale = raw as Locale;
  const m = getMessages(locale).chapters;
  const t = makeT(locale);
  const applyUrl = applicationUrl();

  return (
    <>
      <PageHeader label={m.label} title={t(m.title)} intro={t(m.intro)} icon={GraduationCap}>
        <ButtonAnchor href="#apply" icon={ArrowDown} className="mt-8">
          {m.applyButton}
        </ButtonAnchor>
      </PageHeader>

      {/* What a chapter is */}
      <Band tone="paper" curve="bowl" labelledBy="what-title">
        <div className="grid items-center gap-x-16 gap-y-12 lg:grid-cols-2">
          <div>
            <SectionHead titleId="what-title" title={m.whatTitle} intro={t(m.whatText)} />
            <p className="mt-6 rounded-2xl bg-sky-tint p-5 font-semibold">{m.whatNew}</p>
          </div>
          <PhotoSlot
            photo={getPhoto("chapter", locale)}
            locale={locale}
            sizes="(min-width: 1024px) 560px, 100vw"
          />
        </div>
      </Band>

      {/* Who can start one */}
      <Band tone="sky" words="sky" labelledBy="who-title">
        <div className="grid gap-x-16 gap-y-8 lg:grid-cols-12 lg:items-center">
          <SectionHead
            titleId="who-title"
            title={m.whoTitle}
            intro={m.whoIntro}
            className="lg:col-span-5"
          />
          <div className={cx(cardClass, "p-7 sm:p-9 lg:col-span-7")}>
            <CheckList items={m.whoList} />
          </div>
        </div>
      </Band>

      {/* What we provide */}
      <Band tone="navy" curve="wave" labelledBy="provide-title">
        <SectionHead titleId="provide-title" title={t(m.provideTitle)} intro={m.provideIntro} />
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {m.provideList.map((item, i) => (
            <li key={item} className="flex items-center gap-4 rounded-2xl bg-navy-soft p-5 sm:p-6">
              <IconTile
                icon={provideIcons[i % provideIcons.length]}
                tone={i % 2 === 0 ? "sky" : "orange"}
              />
              <p className="font-semibold">{t(item)}</p>
            </li>
          ))}
        </ul>
      </Band>

      {/* What we ask, and the steps */}
      <Band tone="paper" curve="hill" labelledBy="ask-title">
        <div className="grid gap-x-16 gap-y-8 lg:grid-cols-12 lg:items-center">
          <SectionHead titleId="ask-title" title={m.askTitle} className="lg:col-span-5" />
          <div className={cx(cardClass, "p-7 sm:p-9 lg:col-span-7")}>
            <CheckList items={m.askList} />
          </div>
        </div>
        <section aria-labelledby="steps-title" className="mt-16 sm:mt-24">
          <SectionHead titleId="steps-title" title={m.stepsTitle} />
          <Steps items={m.steps.map((step) => ({ text: step }))} className="mt-8" />
        </section>
      </Band>

      {/* Questions */}
      <Band tone="sky" labelledBy="faq-title">
        <SectionHead titleId="faq-title" title={m.faqTitle} />
        <dl className="mt-8 grid gap-5 md:grid-cols-2">
          {m.faq.map((item) => (
            <div key={item.question} className={cx(cardClass, "p-6 sm:p-7")}>
              <dt className="type-subheading">{item.question}</dt>
              <dd className="mt-2 text-navy/80">{item.answer}</dd>
            </div>
          ))}
        </dl>
      </Band>

      {/* Apply */}
      <Band id="apply" tone="orange" curve="wave" labelledBy="apply-title">
        <div className="max-w-3xl">
          <h2 id="apply-title" className="type-title">
            <Accent>{m.applyTitle}</Accent>
          </h2>
          <p className="mt-4 text-lg">{m.applyText}</p>
          <p className="mt-2 font-semibold">{m.applyUnder18}</p>

          {applyUrl ? (
            <>
              <ButtonAnchor
                href={applyUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="white"
                icon={ArrowUpRight}
                className="mt-8"
              >
                {m.applyButton}
                <span className="sr-only">{m.applyNewTab}</span>
              </ButtonAnchor>
              <p className="mt-6">
                <WithEmailLink text={t(m.applyQuestions)} />
              </p>
            </>
          ) : (
            <>
              {/* The form link is not in config/site.ts yet, so the button is turned off. */}
              <p
                aria-disabled="true"
                className="mt-8 inline-flex min-h-13 cursor-not-allowed flex-wrap items-center gap-x-4 gap-y-1 rounded-3xl border-2 border-dashed border-navy px-7 py-3 font-semibold"
              >
                {m.applyButton}
                <span className="rounded-full bg-navy px-3 py-1 text-sm text-white">
                  {m.applyNotOpen}
                </span>
              </p>
              <p className="mt-6">
                <WithEmailLink text={t(m.applyNotReady)} />
              </p>
            </>
          )}
        </div>
      </Band>
    </>
  );
}
