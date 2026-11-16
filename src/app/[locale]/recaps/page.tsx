import type { Metadata } from "next";
import { PaperPlane } from "@/components/Doodles";
import { RecapCard } from "@/components/RecapCard";
import { Card, Container, PageHeader } from "@/components/ui";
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
  const recaps = await getRecaps(locale);

  return (
    <>
      <PageHeader
        title={m.title}
        intro={m.intro}
        art={<PaperPlane className="h-28 w-36 -rotate-6" />}
      />
      <Container>
        {recaps.length === 0 ? (
          <Card>
            <p>{m.empty}</p>
          </Card>
        ) : (
          <ul className="grid gap-6 md:grid-cols-2">
            {recaps.map((recap) => (
              <li key={recap.slug}>
                <RecapCard recap={recap} locale={locale} />
              </li>
            ))}
          </ul>
        )}
      </Container>
    </>
  );
}
