import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import type { RecapUnit } from "@/lib/recaps";
import { Atom, Spark } from "./Doodles";

function cx(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

export function Container({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cx("mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8", className)}>
      {children}
    </div>
  );
}

const buttonBase =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-center font-heading text-base font-semibold leading-tight transition-colors duration-150";

const buttonVariants = {
  primary:
    "bg-orange text-navy shadow-[0_3px_0_0_var(--brand-navy)] hover:bg-[color-mix(in_srgb,var(--brand-orange)_85%,white)] active:translate-y-0.5 active:shadow-none",
  secondary:
    "border-2 border-navy bg-white text-navy hover:bg-navy hover:text-cream",
  light: "bg-cream text-navy hover:bg-white",
};

type ButtonVariant = keyof typeof buttonVariants;

export function ButtonLink({
  variant = "primary",
  className,
  ...props
}: ComponentProps<typeof Link> & { variant?: ButtonVariant }) {
  return (
    <Link className={cx(buttonBase, buttonVariants[variant], className)} {...props} />
  );
}

/** Same look as ButtonLink, for email links and other non-page links. */
export function ButtonAnchor({
  variant = "primary",
  className,
  ...props
}: ComponentProps<"a"> & { variant?: ButtonVariant }) {
  return <a className={cx(buttonBase, buttonVariants[variant], className)} {...props} />;
}

export function TextLink({ className, ...props }: ComponentProps<typeof Link>) {
  return (
    <Link
      className={cx(
        "font-semibold text-navy underline decoration-orange decoration-2 underline-offset-4 hover:decoration-navy",
        className,
      )}
      {...props}
    />
  );
}

export function Eyebrow({
  children,
  className,
  onDark = false,
}: {
  children: ReactNode;
  className?: string;
  /** Use on navy bands, where the brighter orange is easier to read. */
  onDark?: boolean;
}) {
  return (
    <p
      className={cx(
        "text-sm font-bold uppercase tracking-wider",
        onDark ? "text-orange" : "text-orange-ink",
        className,
      )}
    >
      {children}
    </p>
  );
}

/** Card background colors. "white" is the default; the others are light tints. */
export const cardTints = {
  white: "bg-white",
  sky: "bg-tint-sky",
  leaf: "bg-tint-leaf",
  orange: "bg-tint-orange",
};
export type CardTint = keyof typeof cardTints;

export function Card({
  children,
  className,
  tint = "white",
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  tint?: CardTint;
  as?: "div" | "article" | "section" | "li";
}) {
  return (
    <Tag
      className={cx(
        "rounded-3xl border-2 border-line p-6 text-navy shadow-card sm:p-8",
        cardTints[tint],
        className,
      )}
    >
      {children}
    </Tag>
  );
}

const unitStyles: Record<RecapUnit, string> = {
  physics: "bg-tint-orange",
  chemistry: "bg-tint-sky",
  biology: "bg-tint-leaf",
  general: "bg-cream",
};

export function UnitTag({ unit, label }: { unit: RecapUnit; label: string }) {
  return (
    <span
      className={cx(
        "inline-flex items-center rounded-full border border-navy/20 px-3 py-1 text-sm font-bold text-navy",
        unitStyles[unit],
      )}
    >
      {label}
    </span>
  );
}

type BandTone = "sky" | "navy" | "leaf";

const bandTones: Record<BandTone, string> = {
  sky: "bg-band-sky dots [--dots:var(--band-sky-dots)]",
  navy: "surface-dark bg-band-navy text-cream dots [--dots:var(--band-navy-dots)]",
  leaf: "bg-band-leaf dots [--dots:var(--band-sky-dots)]",
};

/** A few faint doodles scattered near the edges of a band. Decorative only. */
function BandDoodles({ tone }: { tone: BandTone }) {
  const onNavy = tone === "navy";
  return (
    <div
      aria-hidden="true"
      className={cx("pointer-events-none absolute inset-0", onNavy ? "opacity-30" : "opacity-35")}
    >
      <Spark className="absolute right-4 top-4 h-4 w-4" color={onNavy ? "sky" : "orange"} />
      <Spark className="absolute bottom-5 left-[2%] hidden h-5 w-5 lg:block" color="leaf" />
      <Spark className="absolute bottom-4 right-[32%] hidden h-3 w-3 sm:block" />
      <Atom
        className={cx(
          "absolute -left-12 -top-12 hidden h-36 w-36 rotate-12 xl:block",
          onNavy && "[&_*]:stroke-cream",
        )}
      />
    </div>
  );
}

/**
 * A full-width section with its own background color.
 * sky: page titles. navy: one featured section per page. leaf: small callouts.
 */
export function Band({
  tone,
  as: Tag = "section",
  id,
  labelledBy,
  className,
  doodles = true,
  children,
}: {
  tone: BandTone;
  as?: "section" | "div" | "aside";
  id?: string;
  labelledBy?: string;
  className?: string;
  doodles?: boolean;
  children: ReactNode;
}) {
  return (
    <Tag
      id={id}
      aria-labelledby={labelledBy}
      className={cx("relative overflow-hidden", bandTones[tone], className)}
    >
      {doodles && <BandDoodles tone={tone} />}
      <div className="relative">{children}</div>
    </Tag>
  );
}

/** Title block at the top of each inner page, on a light blue band. */
export function PageHeader({
  title,
  intro,
  art,
  children,
}: {
  title: string;
  intro?: string;
  art?: ReactNode;
  /** Optional extra content under the intro, like jump links. */
  children?: ReactNode;
}) {
  return (
    <Band tone="sky" as="div" className="border-b-2 border-line">
      <Container className="relative py-12 sm:py-16">
        <div className="max-w-2xl">
          <h1 className="text-4xl sm:text-5xl">{title}</h1>
          {intro && <p className="mt-4 text-lg text-navy/80 sm:text-xl">{intro}</p>}
          {children && <div className="mt-8">{children}</div>}
        </div>
        {art && (
          <div className="pointer-events-none absolute right-4 top-1/2 hidden -translate-y-1/2 md:block lg:right-8">
            {art}
          </div>
        )}
      </Container>
    </Band>
  );
}

/** Holds the sections under a PageHeader, with even spacing between them and before the footer. */
export function PageBody({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cx("space-y-16 pb-14 pt-12 sm:space-y-20 sm:pb-16 sm:pt-16", className)}>
      {children}
    </div>
  );
}

export function SectionTitle({
  children,
  className,
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <h2 id={id} className={cx("text-3xl sm:text-4xl", className)}>
      {children}
    </h2>
  );
}

/** A list with a green check mark before each item. */
export function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <CheckIcon />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function CheckIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={cx("mt-1 h-5 w-5 shrink-0", className)} aria-hidden="true" fill="none">
      <circle cx="12" cy="12" r="10" fill="var(--brand-leaf)" stroke="var(--brand-navy)" strokeWidth="2" />
      <path d="M7.5 12.5l3 3 6-6.5" stroke="var(--brand-navy)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export { cx };
