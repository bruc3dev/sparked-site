import { ArrowRight, CircleCheck, type LucideIcon } from "lucide-react";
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
 * Shows a headline, with the words between *asterisks* in orange or sky blue.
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
        {part.accent ? <span className="accent">{part.text}</span> : part.text}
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

/* ---------- Full-width sections ---------- */

const bandTones = {
  navy: { surface: "on-navy bg-navy text-white", curve: "text-navy" },
  paper: { surface: "on-light bg-paper text-navy", curve: "text-paper" },
  sky: { surface: "on-light bg-sky-tint text-navy", curve: "text-sky-tint" },
  orange: { surface: "on-orange bg-orange text-navy", curve: "text-orange" },
};

const curveShapes = {
  // Rises in the middle, like a hill.
  hill: "M0 80C360 -24 1080 -24 1440 80V81H0Z",
  // Dips in the middle, like a bowl.
  bowl: "M0 0C360 104 1080 104 1440 0V81H0Z",
  wave: "M0 46C220 92 440 84 720 44C1000 4 1220 -6 1440 34V81H0Z",
};

export type BandTone = keyof typeof bandTones;
export type CurveShape = keyof typeof curveShapes;

/** The curved top edge of a section. It covers the bottom of the section above. */
export function Curve({ shape, tone }: { shape: CurveShape; tone: BandTone }) {
  return (
    <svg
      className={cx("curve", bandTones[tone].curve)}
      viewBox="0 0 1440 80"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path d={curveShapes[shape]} fill="currentColor" />
    </svg>
  );
}

/**
 * One full-width section with a background color. `curve` gives it a curved
 * top edge. `words` picks the color of the key words in its headlines.
 */
export function Band({
  as,
  id,
  tone,
  curve,
  words = "orange",
  labelledBy,
  decor,
  className,
  children,
}: {
  as?: "section" | "div" | "footer";
  id?: string;
  tone: BandTone;
  curve?: CurveShape;
  words?: "orange" | "sky";
  labelledBy?: string;
  /** Background shapes, drawn behind the content. */
  decor?: ReactNode;
  className?: string;
  children: ReactNode;
}) {
  const Tag = as ?? (labelledBy ? "section" : "div");
  return (
    <Tag
      id={id}
      aria-labelledby={labelledBy}
      className={cx(
        "band",
        bandTones[tone].surface,
        words === "sky" && "accent-sky",
        // The footer fills any space left on short pages.
        Tag === "footer" && "flex-1",
      )}
    >
      {curve && <Curve shape={curve} tone={tone} />}
      {decor && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          {decor}
        </div>
      )}
      <Container className={cx("band-inner relative", className)}>{children}</Container>
    </Tag>
  );
}

/**
 * Thin rings behind the navy areas at the top of each page. On phones they
 * stay in the corner and have no dots, so nothing sits behind the text.
 */
export function Orbits({ className, dots = true }: { className?: string; dots?: boolean }) {
  return (
    <svg viewBox="0 0 600 600" fill="none" className={cx("absolute", className)}>
      <g className="stroke-sky" strokeWidth="1.5">
        <circle cx="300" cy="300" r="130" strokeOpacity="0.28" />
        <circle cx="300" cy="300" r="210" strokeOpacity="0.2" strokeDasharray="4 10" />
        <circle cx="300" cy="300" r="290" strokeOpacity="0.14" />
      </g>
      {dots && (
        <g className="hidden lg:block">
          <circle cx="413" cy="235" r="9" className="fill-orange" />
          <circle cx="112" cy="391" r="7" className="fill-sky" />
        </g>
      )}
    </svg>
  );
}

/* ---------- Headings ---------- */

/** Small label above a headline, with a short blue line in front. */
export function Label({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cx("type-label", className)}>{children}</p>;
}

/** The headline of a section, with an optional label above and intro below. */
export function SectionHead({
  titleId,
  label,
  title,
  intro,
  className,
}: {
  titleId: string;
  label?: string;
  title: string;
  intro?: string;
  className?: string;
}) {
  return (
    <div className={cx("max-w-3xl", className)}>
      {label && <Label className="mb-4">{label}</Label>}
      <h2 id={titleId} className="type-title">
        <Accent>{title}</Accent>
      </h2>
      {intro && <p className="mt-4 text-lg">{intro}</p>}
    </div>
  );
}

/** Navy title area at the top of each inner page. */
export function PageHeader({
  label,
  title,
  intro,
  icon: Icon,
  children,
}: {
  label: string;
  title: string;
  intro?: string;
  icon: LucideIcon;
  /** Optional extra content under the intro, like a button or jump links. */
  children?: ReactNode;
}) {
  return (
    <Band
      tone="navy"
      decor={
        // On wide screens, the rings are centered on the icon.
        <div className="relative mx-auto h-full max-w-[78rem]">
          <Orbits className="-right-60 -top-60 w-[26rem] sm:-right-40 sm:-top-52 sm:w-[30rem] lg:-right-24 lg:top-[calc(50%-var(--curve-height)*0.4)] lg:w-[34rem] lg:-translate-y-1/2" />
        </div>
      }
    >
      <div className="grid items-center gap-x-12 lg:grid-cols-[1fr_auto]">
        <div className="max-w-3xl">
          <Label>{label}</Label>
          <h1 className="type-display mt-5">
            <Accent>{title}</Accent>
          </h1>
          {intro && <p className="mt-6 max-w-2xl text-lg text-white/90 [&:lang(en)]:text-balance">{intro}</p>}
          {children}
        </div>
        <div className="hidden w-[16rem] justify-center lg:flex" aria-hidden="true">
          <span className="grid size-36 place-items-center rounded-[2.25rem] bg-sky text-navy shadow-lift">
            <Icon className="size-18" strokeWidth={1.6} />
          </span>
        </div>
      </div>
    </Band>
  );
}

/* ---------- Buttons and links ---------- */

const buttonBase =
  "inline-flex min-h-13 items-center justify-center gap-2.5 rounded-full px-7 py-3 text-center font-semibold leading-tight transition duration-200 motion-safe:hover:-translate-y-0.5";

const buttonVariants = {
  orange: "bg-orange text-navy shadow-card hover:shadow-lift hover:brightness-105",
  white: "bg-white text-navy shadow-card hover:shadow-lift",
  // For navy backgrounds.
  outlineWhite: "border-2 border-white/55 text-white hover:border-white hover:bg-white/10",
  // For light backgrounds.
  outlineNavy: "border-2 border-navy/35 text-navy hover:border-navy hover:bg-navy/5",
};

type ButtonLook = { variant?: keyof typeof buttonVariants; icon?: LucideIcon | null };

function ButtonContent({ icon: Icon, children }: { icon: LucideIcon | null; children: ReactNode }) {
  return (
    <>
      {children}
      {Icon && <Icon className="size-5 shrink-0" strokeWidth={2.25} aria-hidden="true" />}
    </>
  );
}

export function ButtonLink({
  variant = "orange",
  icon = ArrowRight,
  className,
  children,
  ...props
}: ComponentProps<typeof Link> & ButtonLook) {
  return (
    <Link className={cx(buttonBase, buttonVariants[variant], className)} {...props}>
      <ButtonContent icon={icon}>{children}</ButtonContent>
    </Link>
  );
}

/** Same look as ButtonLink, for email links and other non-page links. */
export function ButtonAnchor({
  variant = "orange",
  icon = ArrowRight,
  className,
  children,
  ...props
}: ComponentProps<"a"> & ButtonLook) {
  return (
    <a className={cx(buttonBase, buttonVariants[variant], className)} {...props}>
      <ButtonContent icon={icon}>{children}</ButtonContent>
    </a>
  );
}

/** Underline style shared by every text link on light sections. */
export const textLinkClass =
  "font-semibold text-sky-deep underline decoration-sky decoration-2 underline-offset-[6px] transition-colors hover:text-navy hover:decoration-orange";

export function TextLink({ className, children, ...props }: ComponentProps<typeof Link>) {
  return (
    <Link className={cx("group/link inline-flex items-center gap-2 py-1", textLinkClass, className)} {...props}>
      {children}
      <ArrowRight
        className="size-4.5 shrink-0 transition-transform motion-safe:group-hover/link:translate-x-1"
        strokeWidth={2.5}
        aria-hidden="true"
      />
    </Link>
  );
}

/* ---------- Cards, icons, and lists ---------- */

/** White card. It always uses the colors for light backgrounds. */
export const cardClass = "on-light rounded-2xl bg-white text-navy shadow-card";

const tileTones = {
  sky: "bg-sky text-navy",
  orange: "bg-orange text-navy",
  navy: "bg-navy text-sky",
  skyTint: "bg-sky-tint text-navy",
};

/** An icon in a rounded color square. Decorative, so screen readers skip it. */
export function IconTile({
  icon: Icon,
  tone = "sky",
  className,
}: {
  icon: LucideIcon;
  tone?: keyof typeof tileTones;
  className?: string;
}) {
  return (
    <span
      className={cx(
        "grid size-12 shrink-0 place-items-center rounded-xl",
        tileTones[tone],
        className,
      )}
      aria-hidden="true"
    >
      <Icon className="size-6" />
    </span>
  );
}

/** A list with a check mark in front of each item. */
export function CheckList({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className={cx("space-y-3.5", className)}>
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <CircleCheck
            className="mt-[0.2em] size-5.5 shrink-0 text-[var(--word-sky)]"
            aria-hidden="true"
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/** Numbered steps, each in a white card. */
export function Steps({
  items,
  className,
}: {
  items: { title?: string; text: string; icon?: LucideIcon }[];
  className?: string;
}) {
  return (
    <ol
      className={cx(
        "grid gap-5",
        items.length === 3 ? "md:grid-cols-3" : "sm:grid-cols-2 lg:grid-cols-4",
        className,
      )}
    >
      {items.map((item, i) => (
        <li key={item.title ?? item.text} className={cx(cardClass, "p-6")}>
          <div className="flex items-center justify-between">
            <span
              className="grid size-10 place-items-center rounded-full bg-orange font-heading text-lg font-extrabold"
              aria-hidden="true"
            >
              {i + 1}
            </span>
            {item.icon && <item.icon className="size-7 text-sky-deep" aria-hidden="true" />}
          </div>
          {item.title && <h3 className="type-subheading mt-5">{item.title}</h3>}
          <p className={item.title ? "mt-2 text-navy/80" : "mt-5"}>{item.text}</p>
        </li>
      ))}
    </ol>
  );
}
