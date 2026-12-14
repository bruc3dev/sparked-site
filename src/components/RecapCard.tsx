import { ArrowRight, CalendarDays } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { formatDate, getMessages, htmlLang, type Locale } from "@/lib/i18n";
import { subjects } from "@/lib/icons";
import type { Recap, RecapUnit } from "@/lib/recaps";
import { href } from "@/lib/site";
import { cardClass, cx, textLinkClass } from "./ui";

/** A small colored tag with the subject's icon and name. */
export function SubjectTag({ unit, locale }: { unit: RecapUnit; locale: Locale }) {
  const { icon: Icon, tint } = subjects[unit];
  return (
    <span
      className={cx(
        "inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-sm font-semibold text-navy",
        tint,
      )}
    >
      <Icon className="size-4 shrink-0" aria-hidden="true" />
      {getMessages(locale).units[unit]}
    </span>
  );
}

/**
 * One weekly recap: subject, date, title, and summary. The whole card is a
 * link. `featured` adds a colored panel with the first photo from the recap,
 * or the subject's icon if it has no photos.
 */
export function RecapCard({
  recap,
  locale,
  featured = false,
  className,
}: {
  recap: Recap;
  locale: Locale;
  featured?: boolean;
  className?: string;
}) {
  const messages = getMessages(locale);
  const { icon: Icon, tint } = subjects[recap.unit];
  const photo = recap.photos[0];
  // If this language has no version yet, the text is in the other language.
  const contentLang = recap.isFallback ? htmlLang[recap.contentLocale] : undefined;

  return (
    <article
      className={cx(
        cardClass,
        "group relative transition duration-200 hover:shadow-lift motion-safe:hover:-translate-y-1",
        featured && "grid overflow-hidden md:grid-cols-[2fr_3fr]",
        className,
      )}
    >
      {featured && (
        <div className={cx("relative grid min-h-44 place-items-center sm:min-h-56", tint)}>
          {photo ? (
            // The recap page describes this photo, so it is decorative here.
            <Image src={photo.src} alt="" fill sizes="(min-width: 768px) 460px, 100vw" className="object-cover" />
          ) : (
            <Icon className="size-24 text-navy" strokeWidth={1.25} aria-hidden="true" />
          )}
        </div>
      )}
      <div className={cx("flex h-full flex-col items-start p-6 sm:p-8", featured && "lg:p-10")}>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
          <SubjectTag unit={recap.unit} locale={locale} />
          <time dateTime={recap.date} className="flex items-center gap-2 text-base text-navy/80">
            <CalendarDays className="size-4.5 shrink-0 text-sky-deep" aria-hidden="true" />
            {formatDate(recap.date, locale)}
          </time>
        </div>
        <h3 className="type-heading mt-5" lang={contentLang}>
          <Link
            href={href(locale, `recaps/${recap.slug}`)}
            className="after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none focus-visible:after:outline-3 focus-visible:after:-outline-offset-3 focus-visible:after:outline-navy"
          >
            {recap.title}
          </Link>
        </h3>
        <p className="mt-1 font-semibold text-navy/80" lang={contentLang}>
          {recap.topic}
        </p>
        <p className="mb-6 mt-3 text-navy/80" lang={contentLang}>
          {recap.excerpt}
        </p>
        <p className={cx("mt-auto flex items-center gap-2", textLinkClass)} aria-hidden="true">
          {messages.recaps.readRecap}
          <ArrowRight
            className="size-4.5 transition-transform motion-safe:group-hover:translate-x-1"
            strokeWidth={2.5}
          />
        </p>
      </div>
    </article>
  );
}
