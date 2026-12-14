"use client";

import { Languages, Menu, X } from "lucide-react";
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
    switchLanguage: string;
    switchLanguageLabel: string;
  };
  joinLabel: string;
  joinHref: string;
  locale: "en" | "zh";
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

const joinClass =
  "min-h-11 items-center justify-center whitespace-nowrap rounded-full bg-orange px-5 font-semibold text-navy transition duration-200 hover:brightness-105 hover:shadow-card";

export function HeaderNav({
  items,
  labels,
  joinLabel,
  joinHref,
  locale,
  otherLocale,
  otherLang,
}: Props) {
  const pathname = usePathname() ?? `/${locale}/`;
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const current = normalize(pathname);
  const isActive = (href: string) => current.startsWith(href);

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

  const MenuIcon = open ? X : Menu;

  return (
    <>
      <nav aria-label={labels.mainLabel} className="hidden lg:block">
        <ul className="flex gap-1">
          {items.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className="flex min-h-11 items-center whitespace-nowrap rounded-full px-3.5 text-base font-medium transition-colors hover:bg-sky-tint aria-[current=page]:bg-sky-tint aria-[current=page]:font-semibold xl:px-4"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="flex shrink-0 items-center gap-1 sm:gap-3">
        <Link
          href={switchLocalePath(pathname, locale, otherLocale)}
          hrefLang={otherLang}
          lang={otherLang}
          onClick={rememberLanguage}
          aria-label={labels.switchLanguageLabel}
          className="inline-flex min-h-11 shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-3 text-base font-semibold transition-colors hover:bg-sky-tint"
        >
          <Languages className="size-5 text-sky-deep" aria-hidden="true" />
          {labels.switchLanguage}
        </Link>
        <Link href={joinHref} className={`hidden sm:inline-flex ${joinClass}`}>
          {joinLabel}
        </Link>
        <button
          type="button"
          className="-mr-2 inline-flex size-11 shrink-0 items-center justify-center rounded-full transition-colors hover:bg-sky-tint lg:hidden"
          aria-expanded={open}
          aria-controls={menuId}
          aria-label={open ? labels.closeMenu : labels.openMenu}
          onClick={() => setOpen((v) => !v)}
        >
          <MenuIcon className="size-7" aria-hidden="true" />
        </button>
      </div>

      <div
        id={menuId}
        hidden={!open}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-4.25rem)] overflow-y-auto border-t border-rule bg-white shadow-lift lg:hidden"
      >
        <nav aria-label={labels.mainLabel} className="px-5 pb-6 pt-3 sm:px-8">
          <ul>
            {items.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className="flex min-h-13 items-center rounded-xl px-3 text-lg font-semibold hover:bg-sky-tint aria-[current=page]:bg-sky-tint"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href={joinHref}
            onClick={() => setOpen(false)}
            className={`mt-3 flex w-full text-lg sm:hidden ${joinClass}`}
          >
            {joinLabel}
          </Link>
        </nav>
      </div>
    </>
  );
}
