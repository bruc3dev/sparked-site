"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useState } from "react";
import { LANGUAGE_KEY } from "@/lib/language-key";

type NavItem = { href: string; label: string };

type Props = {
  items: NavItem[];
  labels: {
    mainLabel: string;
    openMenu: string;
    closeMenu: string;
    menu: string;
    getInvolved: string;
    switchLanguage: string;
    switchLanguageLabel: string;
  };
  locale: "en" | "zh";
  getInvolvedHref: string;
  otherLocale: "en" | "zh";
  otherLang: string;
};

function normalize(path: string) {
  return path.endsWith("/") ? path : `${path}/`;
}

/** Same page, other language: /en/classes/ becomes /zh/classes/. */
function switchLocalePath(pathname: string, from: string, to: string) {
  const parts = normalize(pathname).split("/");
  if (parts[1] === from) parts[1] = to;
  else return `/${to}/`;
  return parts.join("/");
}

/** The small italic 01, 02, 03 before each page name. */
function NavNumber({ index, className }: { index: number; className: string }) {
  return (
    <span className={`type-numeral ${className}`} aria-hidden="true">
      {String(index + 1).padStart(2, "0")}
    </span>
  );
}

export function HeaderNav({
  items,
  labels,
  locale,
  getInvolvedHref,
  otherLocale,
  otherLang,
}: Props) {
  const pathname = usePathname() ?? `/${locale}/`;
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const current = normalize(pathname);
  const isActive = (href: string) =>
    href === `/${locale}/` ? current === href : current.startsWith(href);

  // Close the mobile menu with the Escape key.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const rememberLanguage = () => {
    try {
      localStorage.setItem(LANGUAGE_KEY, otherLocale);
    } catch {
      // Private browsing can block storage. The link still works.
    }
  };

  const languageToggle = (
    <Link
      href={switchLocalePath(pathname, locale, otherLocale)}
      hrefLang={otherLang}
      lang={otherLang}
      onClick={rememberLanguage}
      aria-label={labels.switchLanguageLabel}
      className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center whitespace-nowrap px-2 text-base font-semibold underline-offset-[6px] hover:text-accent hover:underline"
    >
      {labels.switchLanguage}
    </Link>
  );

  return (
    <>
      <nav aria-label={labels.mainLabel} className="hidden lg:flex">
        <ul className="flex divide-x divide-navy/20 border-x border-navy/20">
          {items.map((item, i) => (
            <li key={item.href} className="flex">
              <Link
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className="group type-label flex items-center gap-2 whitespace-nowrap px-3 tracking-[0.1em] hover:text-accent xl:px-4"
              >
                <NavNumber index={i} className="text-[1.0625rem] leading-none" />
                <span className="border-b border-transparent pb-0.5 group-aria-[current=page]:border-accent">
                  {item.label}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="flex shrink-0 items-center gap-1 sm:gap-3 lg:pl-2">
        {languageToggle}
        <Link
          href={getInvolvedHref}
          className="hidden min-h-11 items-center whitespace-nowrap border-l border-navy/20 pl-5 font-serif text-[1.3rem] font-semibold hover:text-accent xl:flex"
        >
          {labels.getInvolved}
          <span aria-hidden="true">&nbsp;→</span>
        </Link>
        <button
          type="button"
          className="type-label -mr-2 inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center gap-2.5 whitespace-nowrap px-2 hover:text-accent lg:hidden"
          aria-expanded={open}
          aria-controls={menuId}
          aria-label={open ? labels.closeMenu : labels.openMenu}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="hidden sm:inline">{labels.menu}</span>
          <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true" fill="none">
            <path
              d={open ? "M5 5l14 14M19 5L5 19" : "M2 8h20M2 16h20"}
              stroke="currentColor"
              strokeWidth="1.5"
            />
          </svg>
        </button>
      </div>

      <div
        id={menuId}
        hidden={!open}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-navy/30 bg-paper lg:hidden"
      >
        <nav aria-label={labels.mainLabel} className="px-5 pb-8 sm:px-8">
          <ul className="divide-y divide-rule">
            {items.map((item, i) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className="type-heading flex min-h-16 items-center gap-4 aria-[current=page]:text-accent"
                >
                  <NavNumber index={i} className="w-7 text-xl" />
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </>
  );
}
