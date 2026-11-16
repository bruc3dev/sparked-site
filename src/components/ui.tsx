import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import type { RecapUnit } from "@/lib/recaps";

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

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p
      className={cx(
        "text-sm font-bold uppercase tracking-wider text-orange-ink",
        className,
      )}
    >
      {children}
    </p>
  );
}

export function Card({
  children,
  className,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "article" | "section" | "li";
}) {
  return (
    <Tag
      className={cx(
        "rounded-3xl border border-navy/10 bg-white p-6 shadow-[0_2px_0_0_rgb(20_33_61/0.06)] sm:p-8",
        className,
      )}
    >
      {children}
    </Tag>
  );
}

const unitStyles: Record<RecapUnit, string> = {
  physics: "bg-orange/20",
  chemistry: "bg-sky/45",
  biology: "bg-leaf/40",
  general: "bg-navy/10",
};

export function UnitTag({ unit, label }: { unit: RecapUnit; label: string }) {
  return (
    <span
      className={cx(
        "inline-flex items-center rounded-full px-3 py-1 text-sm font-bold text-navy",
        unitStyles[unit],
      )}
    >
      {label}
    </span>
  );
}

/** Title block at the top of each inner page. */
export function PageHeader({
  title,
  intro,
  art,
}: {
  title: string;
  intro?: string;
  art?: ReactNode;
}) {
  return (
    <div className="relative overflow-hidden">
      <Container className="relative py-12 sm:py-16">
        <div className="max-w-2xl">
          <h1 className="text-4xl sm:text-5xl">{title}</h1>
          {intro && <p className="mt-4 text-lg text-navy/80 sm:text-xl">{intro}</p>}
        </div>
        {art && (
          <div className="pointer-events-none absolute right-4 top-1/2 hidden -translate-y-1/2 md:block lg:right-8">
            {art}
          </div>
        )}
      </Container>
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

export { cx };
