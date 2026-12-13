import { site } from "@config/site";
import { Logo } from "@/components/Logo";
import { ButtonLink } from "@/components/ui";
import { getMessages } from "@/lib/i18n";

/** Language picker shown at the bare address, for a moment or without JavaScript. */
export default function LanguagePicker() {
  const en = getMessages("en").langPicker;
  const zh = getMessages("zh").langPicker;

  return (
    <main className="grid min-h-dvh place-items-center px-5 py-16">
      <div className="w-full max-w-md text-center">
        <Logo name={site.name.en} size={56} />
        <h1 className="mt-8 border-t border-navy/30 pt-8">
          <span className="type-heading block">{en.title}</span>
          <span className="type-heading mt-2 block" lang="zh-Hans">
            {zh.title}
          </span>
        </h1>
        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          <ButtonLink href="/en/" hrefLang="en">
            {en.english}
          </ButtonLink>
          <ButtonLink href="/zh/" hrefLang="zh-Hans" lang="zh-Hans" variant="outline">
            {zh.chinese}
          </ButtonLink>
        </div>
      </div>
    </main>
  );
}
