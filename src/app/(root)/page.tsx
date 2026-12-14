import { site } from "@config/site";
import { Logo } from "@/components/Logo";
import { ButtonLink, Orbits } from "@/components/ui";
import { getMessages } from "@/lib/i18n";

/** Language picker shown at the bare address, for a moment or without JavaScript. */
export default function LanguagePicker() {
  const en = getMessages("en").langPicker;
  const zh = getMessages("zh").langPicker;

  return (
    <main className="relative grid min-h-dvh place-items-center overflow-hidden px-5 py-16">
      <div aria-hidden="true">
        <Orbits className="-right-40 -top-32 w-[34rem]" />
        <Orbits className="-bottom-52 -left-52 w-[34rem]" />
      </div>
      <div className="relative w-full max-w-md text-center">
        <Logo name={site.name.en} size={60} />
        <h1 className="mt-10">
          <span className="type-title block">{en.title}</span>
          <span className="type-heading mt-2 block" lang="zh-Hans">
            {zh.title}
          </span>
        </h1>
        <div className="mt-9 grid gap-3.5 sm:grid-cols-2">
          <ButtonLink href="/en/" hrefLang="en" icon={null}>
            {en.english}
          </ButtonLink>
          <ButtonLink
            href="/zh/"
            hrefLang="zh-Hans"
            lang="zh-Hans"
            variant="outlineWhite"
            icon={null}
          >
            {zh.chinese}
          </ButtonLink>
        </div>
      </div>
    </main>
  );
}
