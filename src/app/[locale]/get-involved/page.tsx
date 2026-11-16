import type { Metadata } from "next";
import type { ReactNode } from "react";
import { site } from "@config/site";
import { Atom, Heart, Rocket, SquiggleArrow } from "@/components/Doodles";
import {
  ButtonAnchor,
  ButtonLink,
  Container,
  Eyebrow,
  PageHeader,
  cx,
} from "@/components/ui";
import { getMessages, isLocale, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { href, makeT } from "@/lib/site";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/get-involved">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const m = getMessages(locale).meta;
  return pageMetadata({
    locale,
    path: "get-involved",
    title: m.getInvolvedTitle,
    description: m.getInvolvedDescription,
  });
}

function Block({
  id,
  eyebrow,
  title,
  art,
  className,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  art?: ReactNode;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={cx(
        "relative overflow-hidden rounded-[2rem] border border-navy/10 bg-white p-6 sm:p-10",
        className,
      )}
    >
      {art && <div className="pointer-events-none absolute right-6 top-6 hidden sm:block">{art}</div>}
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 id={`${id}-title`} className="mt-2 text-3xl sm:text-4xl sm:pr-28">
        {title}
      </h2>
      <div className="mt-5">{children}</div>
    </section>
  );
}

function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <svg viewBox="0 0 24 24" className="mt-1 h-5 w-5 shrink-0" aria-hidden="true" fill="none">
            <circle cx="12" cy="12" r="10" fill="var(--brand-leaf)" stroke="var(--brand-navy)" strokeWidth="2" />
            <path d="M7.5 12.5l3 3 6-6.5" stroke="var(--brand-navy)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default async function GetInvolvedPage({
  params,
}: PageProps<"/[locale]/get-involved">) {
  const { locale: raw } = await params;
  const locale = raw as Locale;
  const m = getMessages(locale).getInvolved;
  const t = makeT(locale);
  const contact = href(locale, "contact");
  const volunteerMail = `mailto:${site.contact.email}?subject=${encodeURIComponent(m.volunteersEmailSubject)}`;

  const jumpLinks = [
    { id: "parents", label: m.parentsTab },
    { id: "schools", label: m.schoolsTab },
    { id: "volunteers", label: m.volunteersTab },
    { id: "donate", label: m.donateTab },
  ];

  return (
    <>
      <PageHeader
        title={m.title}
        intro={t(m.intro)}
        art={<SquiggleArrow className="h-24 w-48 rotate-6" />}
      />

      <Container>
        <nav aria-label={m.jumpLabel}>
          <ul className="flex flex-wrap gap-2">
            {jumpLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className="inline-flex min-h-11 items-center rounded-full border-2 border-navy/20 bg-white px-4 font-semibold hover:border-navy"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-10 space-y-8">
          <Block
            id="parents"
            eyebrow={m.parentsEyebrow}
            title={m.parentsTitle}
            art={<Heart className="h-16 w-16" />}
            className="bg-sky/20"
          >
            <p className="max-w-2xl text-lg text-navy/85">{t(m.parentsText)}</p>
            <ol className="mt-6 grid gap-4 md:grid-cols-3">
              {m.parentsSteps.map((step, i) => (
                <li key={step} className="rounded-2xl border border-navy/10 bg-white p-5">
                  <span
                    className="grid h-9 w-9 place-items-center rounded-full border-2 border-navy bg-orange font-heading font-semibold"
                    aria-hidden="true"
                  >
                    {i + 1}
                  </span>
                  <p className="mt-3">{t(step)}</p>
                </li>
              ))}
            </ol>
            <p className="mt-6 text-navy/85">{m.parentsNote}</p>
            <ButtonLink href={`${contact}?topic=parent`} className="mt-4">
              {m.parentsButton}
            </ButtonLink>
          </Block>

          <Block
            id="schools"
            eyebrow={m.schoolsEyebrow}
            title={m.schoolsTitle}
            art={<Atom className="h-20 w-20" />}
          >
            <div className="grid gap-8 lg:grid-cols-2">
              <p className="text-lg text-navy/85">{m.schoolsText}</p>
              <div>
                <h3 className="text-xl">{m.schoolsListTitle}</h3>
                <div className="mt-4">
                  <CheckList items={m.schoolsList.map((item) => t(item))} />
                </div>
              </div>
            </div>
            <ButtonLink href={`${contact}?topic=school`} className="mt-8">
              {m.schoolsButton}
            </ButtonLink>
          </Block>

          <Block
            id="volunteers"
            eyebrow={m.volunteersEyebrow}
            title={m.volunteersTitle}
            art={<Rocket className="h-20 w-20" />}
            className="bg-leaf/15"
          >
            <div className="grid gap-8 lg:grid-cols-2">
              <p className="text-lg text-navy/85">{m.volunteersText}</p>
              <div>
                <h3 className="text-xl">{m.volunteersListTitle}</h3>
                <div className="mt-4">
                  <CheckList items={m.volunteersList} />
                </div>
              </div>
            </div>
            <p className="mt-8 font-semibold">{t(m.volunteersHowTo)}</p>
            <ButtonAnchor href={volunteerMail} className="mt-4">
              {m.volunteersButton}
            </ButtonAnchor>
          </Block>

          <Block
            id="donate"
            eyebrow={m.donateEyebrow}
            title={m.donateTitle}
            className="border-2 border-dashed border-navy/35 bg-transparent"
          >
            <span className="inline-flex rounded-full bg-navy/10 px-3 py-1 text-sm font-bold">
              {m.donateBadge}
            </span>
            <p className="mt-4 max-w-2xl text-lg text-navy/85">{m.donateText}</p>
          </Block>
        </div>
      </Container>
    </>
  );
}
