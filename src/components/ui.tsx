import Link from "next/link";
import { Fragment, type ComponentProps, type ReactNode } from "react";
import { splitClauses } from "@/lib/accent";

export function cx(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cx("mx-auto w-full max-w-[78rem] px-5 sm:px-8 lg:px-12", className)}>
      {children}
    </div>
  );
}

/**
 * Shows a headline, with the words between *asterisks* in the accent color.
 * Chinese has no spaces, so each part between commas is kept together when it
 * fits, and <wbr> marks the edges of the accent words as the next best places
 * to start a new line.
 */
export function Accent({ children }: { children: string }) {
  const clauses = splitClauses(children);
  return clauses.map((clause, i) => {
    const parts = clause.map((part, j) => (
      <Fragment key={j}>
        {j > 0 && <wbr />}
        {part.accent ? <em className="accent">{part.text}</em> : part.text}
      </Fragment>
    ));
    return clauses.length > 1 ? (
      <span key={i} className="inline-block">
        {parts}
      </span>
    ) : (
      <Fragment key={i}>{parts}</Fragment>
    );
  });
}

/** Small letterspaced capitals above a headline. */
export function Label({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cx("type-label", className)}>{children}</p>;
}

/** Two-digit number, like 01. Decorative, because the list order already says it. */
export function Numeral({ n, className }: { n: number; className?: string }) {
  return (
    <span className={cx("type-numeral", className)} aria-hidden="true">
      {String(n).padStart(2, "0")}
    </span>
  );
}

const buttonBase =
  "inline-flex min-h-13 items-center justify-center gap-3 border px-7 py-3 text-center font-semibold leading-tight transition-colors duration-200";

const buttonVariants = {
  solid: "border-navy bg-navy text-paper hover:border-accent hover:bg-accent",
  outline: "border-navy text-navy hover:bg-navy hover:text-paper",
};

type ButtonLook = { variant?: keyof typeof buttonVariants; arrow?: "→" | "↗" | "↓" };

function ButtonContent({ arrow, children }: { arrow?: string; children: ReactNode }) {
  return (
    <>
      {children}
      {arrow && <span aria-hidden="true">{arrow}</span>}
    </>
  );
}

export function ButtonLink({
  variant = "solid",
  arrow,
  className,
  children,
  ...props
}: ComponentProps<typeof Link> & ButtonLook) {
  return (
    <Link className={cx(buttonBase, buttonVariants[variant], className)} {...props}>
      <ButtonContent arrow={arrow}>{children}</ButtonContent>
    </Link>
  );
}

/** Same look as ButtonLink, for email links and other non-page links. */
export function ButtonAnchor({
  variant = "solid",
  arrow,
  className,
  children,
  ...props
}: ComponentProps<"a"> & ButtonLook) {
  return (
    <a className={cx(buttonBase, buttonVariants[variant], className)} {...props}>
      <ButtonContent arrow={arrow}>{children}</ButtonContent>
    </a>
  );
}

/** Underline style shared by every text link. */
export const textLinkClass =
  "font-semibold underline decoration-accent decoration-1 underline-offset-[6px] transition-colors hover:text-accent";

export function TextLink({
  arrow = true,
  className,
  children,
  ...props
}: ComponentProps<typeof Link> & { arrow?: boolean }) {
  return (
    <Link className={cx("inline-block py-1", textLinkClass, className)} {...props}>
      {children}
      {arrow && <span aria-hidden="true"> →</span>}
    </Link>
  );
}

/** Title area at the top of each inner page. */
export function PageHeader({
  label,
  title,
  intro,
  children,
}: {
  label: string;
  title: string;
  intro?: string;
  /** Optional extra content under the title, like jump links. */
  children?: ReactNode;
}) {
  return (
    <Container className="pb-14 pt-14 sm:pb-20 sm:pt-20">
      <Label className="text-accent">{label}</Label>
      <div className="mt-6 grid gap-x-12 gap-y-7 lg:grid-cols-12 lg:items-end">
        <h1 className="type-display lg:col-span-8">
          <Accent>{title}</Accent>
        </h1>
        {intro && <p className="max-w-xl text-lg text-navy/80 lg:col-span-4 lg:pb-2">{intro}</p>}
      </div>
      {children}
    </Container>
  );
}

/**
 * One section of a page, with a thin rule above it. The headline sits in a
 * narrow left column and the content on the right. Use `stacked` to put the
 * content under the headline, at full width.
 */
export function Section({
  id,
  titleId,
  label,
  title,
  intro,
  stacked = false,
  children,
}: {
  id?: string;
  titleId: string;
  label?: string;
  title: string;
  intro?: string;
  stacked?: boolean;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={titleId}>
      <Container>
        <div
          className={cx(
            "border-t border-rule py-14 sm:py-20",
            !stacked && "grid gap-x-12 gap-y-9 lg:grid-cols-12",
          )}
        >
          <div className={cx(!stacked && "lg:col-span-4")}>
            {label && <Label className="mb-4 text-navy/75">{label}</Label>}
            <h2 id={titleId} className="type-title">
              <Accent>{title}</Accent>
            </h2>
            {intro && <p className="mt-5 max-w-2xl text-lg text-navy/80">{intro}</p>}
          </div>
          <div className={stacked ? "mt-10 sm:mt-12" : "lg:col-span-8"}>{children}</div>
        </div>
      </Container>
    </section>
  );
}

/** A list with a thin line between items. */
export function RuledList({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className={cx("border-y border-rule", className)}>
      {items.map((item) => (
        <li key={item} className="border-rule py-3.5 not-first:border-t">
          {item}
        </li>
      ))}
    </ul>
  );
}

/** Numbered steps side by side, with thin lines between them. */
export function Steps({ items }: { items: { title?: string; text: string }[] }) {
  // The first step in each row starts flush with the left edge of the page.
  const three = items.length === 3;
  const columns = three ? "md:grid-cols-3" : "sm:grid-cols-2 lg:grid-cols-4";
  const padding = three
    ? "md:not-first:pl-6 md:pr-6"
    : "sm:pr-6 sm:even:pl-6 lg:not-first:pl-6";
  return (
    <ol className={cx("grid gap-px border-y border-rule bg-rule", columns)}>
      {items.map((item, i) => (
        <li key={item.title ?? item.text} className={cx("bg-paper py-7 sm:py-8", padding)}>
          <Numeral n={i + 1} className="block text-3xl leading-none" />
          {item.title && <h3 className="type-subheading mt-5">{item.title}</h3>}
          <p className={cx(item.title ? "mt-2 text-navy/80" : "mt-4")}>{item.text}</p>
        </li>
      ))}
    </ol>
  );
}

/** Section at the end of a page that points to the next step. */
export function ClosingCall({
  id,
  titleId,
  title,
  children,
}: {
  id?: string;
  titleId: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={titleId}>
      <Container>
        <div className="border-t border-navy py-16 sm:py-24">
          <h2 id={titleId} className="type-title max-w-3xl">
            <Accent>{title}</Accent>
          </h2>
          <div className="mt-5 max-w-2xl">{children}</div>
        </div>
      </Container>
    </section>
  );
}
