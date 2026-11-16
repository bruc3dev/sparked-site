"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useState } from "react";
import { LANGUAGE_KEY } from "@/lib/language-key";

type NavItem = { href: string; label: string };

type Props = {
  items: NavItem[];
  labels: {
    home: string;
    mainLabel: string;
    openMenu: string;
    closeMenu: string;
    menu: string;
    switchLanguage: string;
    switchLanguageLabel: string;
  };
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

export function HeaderNav({ items, labels, locale, otherLocale, otherLang }: Props) {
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
      className="inline-flex min-h-11 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border-2 border-navy bg-white px-3 font-heading text-base font-semibold hover:bg-navy hover:text-cream sm:px-4"
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true" fill="none">
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" />
        <path
          d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>
      {labels.switchLanguage}
    </Link>
  );

  return (
    <>
      <nav aria-label={labels.mainLabel} className="hidden lg:block">
        <ul className="flex items-center gap-1">
          {items.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className="rounded-full px-3.5 py-2 font-semibold hover:bg-navy/5 aria-[current=page]:bg-orange/25"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="flex shrink-0 items-center gap-2">
        {languageToggle}
        <button
          type="button"
          className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-navy px-3 font-heading font-semibold text-cream sm:px-4 lg:hidden"
          aria-expanded={open}
          aria-controls={menuId}
          aria-label={open ? labels.closeMenu : labels.openMenu}
          onClick={() => setOpen((v) => !v)}
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true" fill="none">
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
            )}
          </svg>
          <span className="hidden sm:inline">{labels.menu}</span>
        </button>
      </div>

      <div
        id={menuId}
        hidden={!open}
        className="absolute inset-x-0 top-full border-b border-navy/10 bg-cream shadow-lg lg:hidden"
      >
        <nav aria-label={labels.mainLabel}>
          <ul className="mx-auto max-w-6xl px-4 py-3 sm:px-6">
            {[{ href: `/${locale}/`, label: labels.home }, ...items].map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className="flex min-h-12 items-center rounded-2xl px-4 text-lg font-semibold hover:bg-navy/5 aria-[current=page]:bg-orange/25"
                >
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
