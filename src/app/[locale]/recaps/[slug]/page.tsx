import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Spark } from "@/components/Doodles";
import { Band, Card, Container, UnitTag } from "@/components/ui";
import { formatDate, getMessages, htmlLang, isLocale, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { getAllRecapSlugs, getRecap } from "@/lib/recaps";
import { href } from "@/lib/site";

// One page per recap, in both languages.
export async function generateStaticParams() {
  const slugs = await getAllRecapSlugs();
  // A static site needs at least one page here, even before the first recap exists.
  if (slugs.length === 0) return [{ slug: "none-yet" }];
  return slugs.map((slug) => ({ slug }));
}
export const dynamicParams = false;

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/recaps/[slug]">): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const found = await getRecap(locale, slug);
  if (!found) return {};
  return pageMetadata({
    locale,
    path: `recaps/${slug}`,
    title: found.recap.title,
    description: found.recap.excerpt,
    type: "article",
  });
}

export default async function RecapPage({ params }: PageProps<"/[locale]/recaps/[slug]">) {
  const { locale: raw, slug } = await params;
  const locale = raw as Locale;
  const found = await getRecap(locale, slug);
  if (!found) notFound();

  const { recap, newer, older } = found;
  const messages = getMessages(locale);
  const m = messages.recaps;
  const contentLang = recap.isFallback ? htmlLang[recap.contentLocale] : undefined;

  return (
    <article>
      {/* Title area, on the light blue band */}
      <Band tone="sky" as="div" className="border-b-2 border-line">
        <Container className="py-10 sm:py-14">
          <div className="mx-auto max-w-3xl">
            <Link
              href={href(locale, "recaps")}
              className="inline-flex items-center gap-2 font-semibold underline decoration-orange decoration-2 underline-offset-4 hover:decoration-navy"
            >
              <span aria-hidden="true">←</span> {m.allRecaps}
            </Link>

            <header className="mt-8">
              <div className="flex flex-wrap items-center gap-3">
                <UnitTag unit={recap.unit} label={messages.units[recap.unit]} />
                <time dateTime={recap.date} className="font-semibold text-navy/80">
                  {formatDate(recap.date, locale)}
                </time>
              </div>
              <h1 className="mt-4 text-4xl sm:text-5xl" lang={contentLang}>
                {recap.title}
              </h1>
              <p className="mt-3 text-xl font-semibold text-orange-ink" lang={contentLang}>
                {recap.topic}
              </p>
            </header>
          </div>
        </Container>
      </Band>

      <Container className="pb-14 pt-10 sm:pb-16 sm:pt-12">
        <div className="mx-auto max-w-3xl">
          <Card>
            {recap.isFallback && (
              <p className="mb-6 rounded-2xl border-2 border-dashed border-navy/30 bg-cream px-4 py-3 font-semibold">
                {m.notTranslated}
              </p>
            )}
            <div
              className="recap-body text-lg leading-relaxed text-navy/90"
              lang={contentLang}
              dangerouslySetInnerHTML={{ __html: recap.html }}
            />
          </Card>

          {recap.photos.length > 0 && (
            <section aria-labelledby="photos-title" className="mt-10">
              <h2 id="photos-title" className="text-2xl">
                {m.photosTitle}
              </h2>
              <ul className="mt-4 grid gap-4 sm:grid-cols-2">
                {recap.photos.map((photo) => (
                  <li key={photo.src}>
                    <figure className="overflow-hidden rounded-3xl border-2 border-line bg-white shadow-card">
                      <div className="relative aspect-[4/3]">
                        <Image
                          src={photo.src}
                          alt={photo.alt}
                          fill
                          sizes="(min-width: 640px) 380px, 100vw"
                          className="object-cover"
                        />
                      </div>
                    </figure>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {recap.askAtHome && (
            <aside
              aria-labelledby="ask-title"
              className="relative mt-10 rounded-3xl border-2 border-navy bg-tint-sky p-6 shadow-card sm:p-8"
            >
              <Spark className="absolute -top-4 right-6 h-8 w-8" />
              <h2 id="ask-title" className="text-2xl">
                {m.askAtHome}
              </h2>
              <p className="mt-2 text-lg" lang={contentLang}>
                {recap.askAtHome}
              </p>
            </aside>
          )}

          {(newer || older) && (
            <nav
              aria-label={m.allRecaps}
              className="mt-12 grid gap-4 border-t-2 border-navy/10 pt-8 sm:grid-cols-2"
            >
              {newer ? (
                <Link
                  href={href(locale, `recaps/${newer.slug}`)}
                  className="rounded-2xl border-2 border-line bg-white p-5 shadow-card hover:border-navy/40"
                >
                  <span className="block text-sm font-bold text-orange-ink">← {m.newer}</span>
                  <span className="mt-1 block font-heading text-lg font-semibold">{newer.title}</span>
                </Link>
              ) : (
                <span className="hidden sm:block" />
              )}
              {older && (
                <Link
                  href={href(locale, `recaps/${older.slug}`)}
                  className="rounded-2xl border-2 border-line bg-white p-5 text-right shadow-card hover:border-navy/40"
                >
                  <span className="block text-sm font-bold text-orange-ink">{m.older} →</span>
                  <span className="mt-1 block font-heading text-lg font-semibold">{older.title}</span>
                </Link>
              )}
            </nav>
          )}
        </div>
      </Container>
    </article>
  );
}
