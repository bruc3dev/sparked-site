import type { Metadata } from "next";
import { PaperPlane } from "@/components/Doodles";
import { RecapCard } from "@/components/RecapCard";
import {
  Band,
  Card,
  Container,
  PageBody,
  PageHeader,
  SectionTitle,
} from "@/components/ui";
import { getMessages, isLocale, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { getRecaps } from "@/lib/recaps";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/recaps">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const m = getMessages(locale).meta;
  return pageMetadata({
    locale,
    path: "recaps",
    title: m.recapsTitle,
    description: m.recapsDescription,
  });
}

export default async function RecapsPage({ params }: PageProps<"/[locale]/recaps">) {
  const { locale: raw } = await params;
  const locale = raw as Locale;
  const m = getMessages(locale).recaps;
  const [latest, ...earlier] = await getRecaps(locale);

  return (
    <>
      <PageHeader
        title={m.title}
        intro={m.intro}
        art={<PaperPlane className="h-28 w-36 -rotate-6" />}
      />
      <PageBody>
        {!latest ? (
          <Container>
            <Card>
              <p>{m.empty}</p>
            </Card>
          </Container>
        ) : (
          <>
            {/* The newest recap, featured on the navy band */}
            <Band tone="navy" labelledBy="latest-title">
              <Container className="py-12 sm:py-16">
                <div className="grid items-center gap-8 lg:grid-cols-[2fr_1fr]">
                  <div>
                    <SectionTitle id="latest-title">{m.latestTitle}</SectionTitle>
                    <div className="mt-6">
                      <RecapCard recap={latest} locale={locale} headingLevel="h3" large />
                    </div>
                  </div>
                  <PaperPlane className="mx-auto hidden h-40 w-52 -rotate-6 lg:block" />
                </div>
              </Container>
            </Band>

            {earlier.length > 0 && (
              <Container>
                <section aria-labelledby="earlier-title">
                  <SectionTitle id="earlier-title">{m.earlierTitle}</SectionTitle>
                  <ul className="mt-8 grid gap-6 md:grid-cols-2">
                    {earlier.map((recap) => (
                      <li key={recap.slug}>
                        <RecapCard recap={recap} locale={locale} headingLevel="h3" />
                      </li>
                    ))}
                  </ul>
                </section>
              </Container>
            )}
          </>
        )}
      </PageBody>
    </>
  );
}
