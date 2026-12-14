import { ArrowLeft, ArrowRight, CalendarDays, MessageCircle } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SubjectTag } from "@/components/RecapCard";
import { Band, IconTile, Orbits, cardClass, cx } from "@/components/ui";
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
      <Band
        tone="navy"
        className="pt-8 sm:pt-12"
        decor={<Orbits className="-right-60 -top-60 w-[26rem] sm:-right-40 sm:-top-52 sm:w-[30rem] lg:-right-10 lg:-top-24" />}
      >
        <Link
          href={href(locale, "recaps")}
          className="inline-flex items-center gap-2 py-1 font-semibold text-sky underline-offset-[6px] hover:underline"
        >
          <ArrowLeft className="size-4.5 shrink-0" strokeWidth={2.5} aria-hidden="true" />
          {m.allRecaps}
        </Link>
        <header className="mt-8 max-w-4xl sm:mt-12">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <SubjectTag unit={recap.unit} locale={locale} />
            <time dateTime={recap.date} className="flex items-center gap-2 text-white/90">
              <CalendarDays className="size-5 shrink-0 text-sky" aria-hidden="true" />
              {formatDate(recap.date, locale)}
            </time>
          </div>
          <h1 className="type-display mt-5" lang={contentLang}>
            {recap.title}
          </h1>
          <p className="mt-4 text-lg font-semibold text-white/90" lang={contentLang}>
            {recap.topic}
          </p>
        </header>
      </Band>

      <Band tone="paper" curve="bowl">
        <div className="mx-auto max-w-3xl">
          {recap.isFallback && (
            <p className="mb-6 rounded-2xl bg-sky-tint p-5 font-semibold">{m.notTranslated}</p>
          )}
          <div className={cx(cardClass, "p-6 sm:p-10")}>
            <div
              className="recap-body text-lg"
              lang={contentLang}
              dangerouslySetInnerHTML={{ __html: recap.html }}
            />

            {recap.photos.length > 0 && (
              <section aria-labelledby="photos-title" className="mt-10">
                <h2 id="photos-title" className="type-heading">
                  {m.photosTitle}
                </h2>
                <ul className="mt-5 grid gap-5">
                  {recap.photos.map((photo) => (
                    <li
                      key={photo.src}
                      className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-sky-tint"
                    >
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        fill
                        sizes="(min-width: 768px) 688px, 100vw"
                        className="object-cover"
                      />
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>

          {recap.askAtHome && (
            <aside
              aria-labelledby="ask-title"
              className="mt-6 flex flex-col gap-5 rounded-2xl bg-orange-tint p-6 sm:flex-row sm:p-8"
            >
              <IconTile icon={MessageCircle} tone="orange" />
              <div>
                <h2 id="ask-title" className="type-heading">
                  {m.askAtHome}
                </h2>
                <p className="mt-2 text-lg" lang={contentLang}>
                  {recap.askAtHome}
                </p>
              </div>
            </aside>
          )}

          {(newer || older) && (
            <nav aria-label={m.allRecaps} className="mt-12 grid gap-5 sm:grid-cols-2">
              {newer ? (
                <Link
                  href={href(locale, `recaps/${newer.slug}`)}
                  className={cx(cardClass, "p-6 transition duration-200 hover:shadow-lift")}
                >
                  <span className="flex items-center gap-2 font-semibold text-sky-deep">
                    <ArrowLeft className="size-4.5 shrink-0" strokeWidth={2.5} aria-hidden="true" />
                    {m.newer}
                  </span>
                  <span className="type-subheading mt-2 block">{newer.title}</span>
                </Link>
              ) : (
                <span className="hidden sm:block" />
              )}
              {older && (
                <Link
                  href={href(locale, `recaps/${older.slug}`)}
                  className={cx(
                    cardClass,
                    "p-6 transition duration-200 hover:shadow-lift sm:text-right",
                  )}
                >
                  <span className="flex items-center gap-2 font-semibold text-sky-deep sm:justify-end">
                    {m.older}
                    <ArrowRight className="size-4.5 shrink-0" strokeWidth={2.5} aria-hidden="true" />
                  </span>
                  <span className="type-subheading mt-2 block">{older.title}</span>
                </Link>
              )}
            </nav>
          )}
        </div>
      </Band>
    </article>
  );
}
