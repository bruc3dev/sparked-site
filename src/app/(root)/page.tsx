import Link from "next/link";
import { site } from "@config/site";
import { Logo } from "@/components/Logo";
import { getMessages } from "@/lib/i18n";

/** Language picker shown at the bare address, for a moment or without JavaScript. */
export default function LanguagePicker() {
  const en = getMessages("en").langPicker;
  const zh = getMessages("zh").langPicker;

  return (
    <>
      <main className="grid min-h-dvh place-items-center px-4 py-16">
        <div className="w-full max-w-md text-center">
          <div className="flex justify-center">
            <Logo name={site.name.en} size={56} />
          </div>
          <h1 className="mt-8 text-3xl">
            {en.title}
            <span className="mt-1 block" lang="zh-Hans">
              {zh.title}
            </span>
          </h1>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            <Link
              href="/en/"
              hrefLang="en"
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-orange px-6 font-heading text-lg font-semibold text-navy shadow-[0_3px_0_0_var(--brand-navy)]"
            >
              {en.english}
            </Link>
            <Link
              href="/zh/"
              hrefLang="zh-Hans"
              lang="zh-Hans"
              className="inline-flex min-h-12 items-center justify-center rounded-full border-2 border-navy bg-white px-6 font-heading text-lg font-semibold text-navy"
            >
              {zh.chinese}
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}
