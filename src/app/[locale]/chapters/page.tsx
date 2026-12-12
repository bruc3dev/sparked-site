import type { Metadata } from "next";
import { site } from "@config/site";
import { MapPin, Spark } from "@/components/Doodles";
import {
  Band,
  ButtonAnchor,
  Card,
  CheckIcon,
  CheckList,
  Container,
  PageBody,
  PageHeader,
  SectionTitle,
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
      <a
        href={`mailto:${email}`}
        className="font-semibold underline [overflow-wrap:anywhere] decoration-orange decoration-2 underline-offset-4 hover:decoration-navy"
      >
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
      <PageHeader
        title={t(m.title)}
        intro={t(m.intro)}
        art={<MapPin className="h-32 w-32 -rotate-6" />}
      >
        <ButtonAnchor href="#apply">
          {m.applyButton}
          <span aria-hidden="true">↓</span>
        </ButtonAnchor>
      </PageHeader>

      <PageBody>
        {/* a. What a chapter is, and b. who can start one */}
        <Container className="grid gap-6 lg:grid-cols-2">
          <section aria-labelledby="what-title">
            <Card className="h-full">
              <h2 id="what-title" className="text-3xl">
                {m.whatTitle}
              </h2>
              <p className="mt-4 text-lg text-navy/85">{t(m.whatText)}</p>
              <p className="mt-5 flex gap-3 rounded-2xl border-2 border-dashed border-navy/30 bg-cream px-4 py-3 font-semibold">
                <Spark className="mt-1 h-4 w-4 shrink-0" />
                {m.whatNew}
              </p>
            </Card>
          </section>

          <section aria-labelledby="who-title">
            <Card tint="sky" className="h-full">
              <h2 id="who-title" className="text-3xl">
                {m.whoTitle}
              </h2>
              <p className="mt-4 text-lg text-navy/85">{m.whoIntro}</p>
              <div className="mt-4">
                <CheckList items={m.whoList} />
              </div>
            </Card>
          </section>
        </Container>

        {/* c. What SparkED provides, on the navy band */}
        <Band tone="navy" labelledBy="provide-title">
          <Container className="py-12 sm:py-16">
            <SectionTitle id="provide-title">{t(m.provideTitle)}</SectionTitle>
            <p className="mt-3 max-w-2xl text-lg text-cream/90">{m.provideIntro}</p>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {m.provideList.map((item) => (
                <li key={item} className="flex gap-3 rounded-2xl bg-white p-5 text-navy">
                  <CheckIcon />
                  <span className="font-semibold">{t(item)}</span>
                </li>
              ))}
            </ul>
          </Container>
        </Band>

        <Container className="space-y-16 sm:space-y-20">
          {/* d. What we ask of chapters */}
          <section aria-labelledby="ask-title">
            <Card tint="leaf">
              <h2 id="ask-title" className="text-3xl">
                {m.askTitle}
              </h2>
              <div className="mt-5 max-w-3xl text-lg">
                <CheckList items={m.askList} />
              </div>
            </Card>
          </section>

          {/* e. How it works */}
          <section aria-labelledby="steps-title">
            <SectionTitle id="steps-title">{m.stepsTitle}</SectionTitle>
            <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {m.steps.map((step, i) => (
                <li
                  key={step}
                  className="rounded-2xl border-2 border-line bg-white p-5 shadow-card"
                >
                  <span
                    className="grid h-9 w-9 place-items-center rounded-full border-2 border-navy bg-orange font-heading font-semibold"
                    aria-hidden="true"
                  >
                    {i + 1}
                  </span>
                  <p className="mt-3">{step}</p>
                </li>
              ))}
            </ol>
          </section>

          {/* f. Questions */}
          <section aria-labelledby="faq-title">
            <SectionTitle id="faq-title">{m.faqTitle}</SectionTitle>
            <dl className="mt-8 grid gap-4 md:grid-cols-2">
              {m.faq.map((item) => (
                <Card key={item.question} className="sm:p-6">
                  <dt className="font-heading text-xl font-semibold">{item.question}</dt>
                  <dd className="mt-2 text-navy/85">{item.answer}</dd>
                </Card>
              ))}
            </dl>
          </section>

          {/* g. Apply */}
          <section
            id="apply"
            aria-labelledby="apply-title"
            className="relative rounded-[2rem] border-2 border-navy bg-tint-orange px-6 py-10 text-center shadow-card sm:px-10"
          >
            <Spark className="absolute -top-4 right-8 h-8 w-8" />
            <h2 id="apply-title" className="text-2xl sm:text-3xl">
              {m.applyTitle}
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-navy/85">{m.applyText}</p>
            <p className="mx-auto mt-2 max-w-xl font-semibold">{m.applyUnder18}</p>

            {applyUrl ? (
              <>
                <ButtonAnchor
                  href={applyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6"
                >
                  {m.applyButton}
                  <span aria-hidden="true">↗</span>
                  <span className="sr-only">{m.applyNewTab}</span>
                </ButtonAnchor>
                <p className="mx-auto mt-5 max-w-xl text-navy/85">
                  <WithEmailLink text={t(m.applyQuestions)} />
                </p>
              </>
            ) : (
              <>
                {/* The form link is not in config/site.ts yet, so the button is turned off. */}
                <p
                  aria-disabled="true"
                  className="mt-6 inline-flex min-h-12 cursor-not-allowed flex-wrap items-center justify-center gap-2 rounded-full border-2 border-dashed border-navy/50 bg-white/70 px-6 py-3 font-heading font-semibold text-navy/80"
                >
                  {m.applyButton}
                  <span className="rounded-full bg-navy/10 px-2.5 py-0.5 text-sm text-navy">
                    {m.applyNotOpen}
                  </span>
                </p>
                <p className="mx-auto mt-5 max-w-xl text-navy/85">
                  <WithEmailLink text={t(m.applyNotReady)} />
                </p>
              </>
            )}
          </section>
        </Container>
      </PageBody>
    </>
  );
}
