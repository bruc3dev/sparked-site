import { NotebookPen } from "lucide-react";
import type { Metadata } from "next";
import { RecapCard } from "@/components/RecapCard";
import { Band, PageHeader, SectionHead } from "@/components/ui";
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
      <PageHeader label={m.label} title={m.title} intro={m.intro} icon={NotebookPen} />

      {latest ? (
        <Band tone="paper" curve="bowl" labelledBy="latest-title">
          <SectionHead titleId="latest-title" title={m.latestTitle} />
          <RecapCard recap={latest} locale={locale} featured className="mt-8" />
        </Band>
      ) : (
        <Band tone="paper" curve="bowl">
          <p className="text-lg">{m.empty}</p>
        </Band>
      )}

      {earlier.length > 0 && (
        <Band tone="sky" words="sky" labelledBy="earlier-title">
          <SectionHead titleId="earlier-title" title={m.earlierTitle} />
          <ul className="mt-8 grid gap-6 lg:grid-cols-2">
            {earlier.map((recap) => (
              <li key={recap.slug} className="flex">
                <RecapCard recap={recap} locale={locale} className="w-full" />
              </li>
            ))}
          </ul>
        </Band>
      )}
    </>
  );
}
