import type { Metadata } from "next";
import { site } from "@config/site";
import {
  ButtonAnchor,
  ClosingCall,
  PageHeader,
  RuledList,
  Section,
  Steps,
  cx,
  textLinkClass,
} from "@/components/ui";
import { getMessages, isLocale, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { makeT } from "@/lib/site";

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
      <a href={`mailto:${email}`} className={cx(textLinkClass, "[overflow-wrap:anywhere]")}>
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
      <PageHeader label={m.label} title={t(m.title)} intro={t(m.intro)}>
        <ButtonAnchor href="#apply" arrow="↓" className="mt-10">
          {m.applyButton}
        </ButtonAnchor>
      </PageHeader>

      <Section titleId="what-title" title={m.whatTitle}>
        <div className="max-w-2xl space-y-4 text-lg">
          <p>{t(m.whatText)}</p>
          <p className="font-semibold">{m.whatNew}</p>
        </div>
      </Section>

      <Section titleId="who-title" title={m.whoTitle}>
        <p className="text-lg">{m.whoIntro}</p>
        <RuledList items={m.whoList} className="mt-5" />
      </Section>

      <Section titleId="provide-title" title={t(m.provideTitle)}>
        <p className="text-lg">{m.provideIntro}</p>
        <RuledList items={m.provideList.map((item) => t(item))} className="mt-5" />
      </Section>

      <Section titleId="ask-title" title={m.askTitle}>
        <RuledList items={m.askList} />
      </Section>

      <Section titleId="steps-title" title={m.stepsTitle} stacked>
        <Steps items={m.steps.map((step) => ({ text: step }))} />
      </Section>

      <Section titleId="faq-title" title={m.faqTitle}>
        <dl className="border-b border-rule">
          {m.faq.map((item) => (
            <div key={item.question} className="border-t border-rule py-6">
              <dt className="type-subheading">{item.question}</dt>
              <dd className="mt-2 max-w-2xl text-navy/80">{item.answer}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <ClosingCall id="apply" titleId="apply-title" title={m.applyTitle}>
        <p className="text-lg">{m.applyText}</p>
        <p className="mt-2 font-semibold">{m.applyUnder18}</p>

        {applyUrl ? (
          <>
            <ButtonAnchor
              href={applyUrl}
              target="_blank"
              rel="noopener noreferrer"
              arrow="↗"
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
              className="mt-8 inline-flex min-h-13 cursor-not-allowed flex-wrap items-center gap-x-4 gap-y-1 border border-dashed border-navy/60 px-7 py-3 font-semibold text-navy/80"
            >
              {m.applyButton}
              <span className="font-normal">{m.applyNotOpen}</span>
            </p>
            <p className="mt-6">
              <WithEmailLink text={t(m.applyNotReady)} />
            </p>
          </>
        )}
      </ClosingCall>
    </>
  );
}
