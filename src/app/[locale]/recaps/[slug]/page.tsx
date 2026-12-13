import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container, Label, textLinkClass } from "@/components/ui";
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
      <Container className="pb-20 pt-10 sm:pb-28 sm:pt-14">
        <Link href={href(locale, "recaps")} className={`inline-block py-1 ${textLinkClass}`}>
          <span aria-hidden="true">← </span>
          {m.allRecaps}
        </Link>

        <header className="mt-10 sm:mt-14">
          <Label className="text-accent">{messages.units[recap.unit]}</Label>
          <h1 className="type-display mt-5 max-w-4xl" lang={contentLang}>
            {recap.title}
          </h1>
        </header>

        <div className="mt-12 grid gap-x-12 gap-y-10 border-t border-navy pt-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <time dateTime={recap.date} className="block font-semibold">
              {formatDate(recap.date, locale)}
            </time>
            <p className="mt-1 text-navy/80" lang={contentLang}>
              {recap.topic}
            </p>
          </div>

          <div className="max-w-2xl lg:col-span-8">
            {recap.isFallback && (
              <p className="mb-8 border-y border-rule py-4 font-semibold">{m.notTranslated}</p>
            )}
            <div
              className="recap-body text-lg"
              lang={contentLang}
              dangerouslySetInnerHTML={{ __html: recap.html }}
            />

            {recap.photos.length > 0 && (
              <section aria-labelledby="photos-title" className="mt-14">
                <h2 id="photos-title" className="type-heading">
                  {m.photosTitle}
                </h2>
                <ul className="mt-6 grid gap-6">
                  {recap.photos.map((photo) => (
                    <li key={photo.src} className="relative aspect-[4/3] bg-shade">
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        fill
                        sizes="(min-width: 768px) 672px, 100vw"
                        className="object-cover"
                      />
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {recap.askAtHome && (
              <aside aria-labelledby="ask-title" className="mt-14 border-y border-navy py-8">
                <h2 id="ask-title" className="type-label">
                  {m.askAtHome}
                </h2>
                <p className="type-heading mt-4" lang={contentLang}>
                  {recap.askAtHome}
                </p>
              </aside>
            )}
          </div>
        </div>

        {(newer || older) && (
          <nav
            aria-label={m.allRecaps}
            className="mt-20 grid gap-x-12 gap-y-8 border-t border-rule pt-8 sm:grid-cols-2"
          >
            {newer ? (
              <Link href={href(locale, `recaps/${newer.slug}`)} className="group">
                <span className="type-label block text-navy/75">
                  <span aria-hidden="true">← </span>
                  {m.newer}
                </span>
                <span className="type-heading mt-2 block transition-colors group-hover:text-accent">
                  {newer.title}
                </span>
              </Link>
            ) : (
              <span className="hidden sm:block" />
            )}
            {older && (
              <Link href={href(locale, `recaps/${older.slug}`)} className="group sm:text-right">
                <span className="type-label block text-navy/75">
                  {m.older}
                  <span aria-hidden="true"> →</span>
                </span>
                <span className="type-heading mt-2 block transition-colors group-hover:text-accent">
                  {older.title}
                </span>
              </Link>
            )}
          </nav>
        )}
      </Container>
    </article>
  );
}
