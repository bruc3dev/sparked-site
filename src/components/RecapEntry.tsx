import Link from "next/link";
import { formatDate, getMessages, htmlLang, type Locale } from "@/lib/i18n";
import type { Recap } from "@/lib/recaps";
import { href } from "@/lib/site";
import { Label, textLinkClass } from "./ui";

/** One recap in a list: date and subject on the left, title and summary on the right. */
export function RecapEntry({ recap, locale }: { recap: Recap; locale: Locale }) {
  const messages = getMessages(locale);
  // If this language has no version yet, the text is in the other language.
  const contentLang = recap.isFallback ? htmlLang[recap.contentLocale] : undefined;

  return (
    <article className="group relative grid gap-x-8 gap-y-4 border-t border-navy pt-6 sm:grid-cols-[10rem_1fr]">
      <div>
        <time dateTime={recap.date} className="block font-semibold">
          {formatDate(recap.date, locale)}
        </time>
        <Label className="mt-1 text-navy/75">{messages.units[recap.unit]}</Label>
      </div>
      <div className="max-w-2xl">
        <h3 className="type-heading" lang={contentLang}>
          <Link
            href={href(locale, `recaps/${recap.slug}`)}
            className="transition-colors after:absolute after:inset-0 group-hover:text-accent"
          >
            {recap.title}
          </Link>
        </h3>
        <p className="mt-1 font-semibold" lang={contentLang}>
          {recap.topic}
        </p>
        <p className="mt-3 text-navy/80" lang={contentLang}>
          {recap.excerpt}
        </p>
        <p className={`mt-4 ${textLinkClass} group-hover:text-accent`} aria-hidden="true">
          {messages.recaps.readRecap} →
        </p>
      </div>
    </article>
  );
}
