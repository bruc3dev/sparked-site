import Link from "next/link";
import { formatDate, getMessages, htmlLang, type Locale } from "@/lib/i18n";
import type { Recap } from "@/lib/recaps";
import { href } from "@/lib/site";
import { UnitTag, cx } from "./ui";

export function RecapCard({
  recap,
  locale,
  headingLevel = "h2",
  large = false,
}: {
  recap: Recap;
  locale: Locale;
  headingLevel?: "h2" | "h3";
  large?: boolean;
}) {
  const messages = getMessages(locale);
  const Heading = headingLevel;
  const link = href(locale, `recaps/${recap.slug}`);
  // If this language has no version yet, the text is in the other language.
  const contentLang = recap.isFallback ? htmlLang[recap.contentLocale] : undefined;

  return (
    <article
      className="group relative flex h-full flex-col rounded-3xl border border-navy/10 bg-white p-6 shadow-[0_2px_0_0_rgb(20_33_61/0.06)] transition-shadow focus-within:shadow-[0_0_0_3px_var(--brand-navy)] hover:shadow-[0_6px_0_0_rgb(20_33_61/0.12)] sm:p-8"
    >
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm">
        <UnitTag unit={recap.unit} label={messages.units[recap.unit]} />
        <time dateTime={recap.date} className="font-semibold text-navy/75">
          {formatDate(recap.date, locale)}
        </time>
      </div>
      <Heading
        className={cx("mt-4", large ? "text-2xl sm:text-3xl" : "text-2xl")}
        lang={contentLang}
      >
        <Link
          href={link}
          className="after:absolute after:inset-0 after:rounded-3xl focus-visible:outline-none"
        >
          {recap.title}
        </Link>
      </Heading>
      <p className="mt-1 font-semibold text-orange-ink" lang={contentLang}>
        {recap.topic}
      </p>
      <p className="mt-3 text-navy/80" lang={contentLang}>
        {recap.excerpt}
      </p>
      <p
        className="mt-auto pt-5 font-heading font-semibold text-navy underline decoration-orange decoration-2 underline-offset-4 group-hover:decoration-navy"
        aria-hidden="true"
      >
        {messages.recaps.readRecap} →
      </p>
    </article>
  );
}
