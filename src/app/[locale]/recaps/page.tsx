import type { Metadata } from "next";
import { RecapEntry } from "@/components/RecapEntry";
import { Container, PageHeader, Section } from "@/components/ui";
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
      <PageHeader label={m.label} title={m.title} intro={m.intro} />

      {!latest && (
        <Container className="pb-24">
          <p className="border-t border-rule pt-8 text-lg">{m.empty}</p>
        </Container>
      )}

      {latest && (
        <Section titleId="latest-title" title={m.latestTitle}>
          <RecapEntry recap={latest} locale={locale} />
        </Section>
      )}

      {earlier.length > 0 && (
        <Section titleId="earlier-title" title={m.earlierTitle}>
          <ul className="space-y-12">
            {earlier.map((recap) => (
              <li key={recap.slug}>
                <RecapEntry recap={recap} locale={locale} />
              </li>
            ))}
          </ul>
        </Section>
      )}
    </>
  );
}
