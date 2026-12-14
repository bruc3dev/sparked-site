import {
  CalendarDays,
  Cake,
  ClipboardList,
  GraduationCap,
  HandHeart,
  Heart,
  Mail,
  School,
  Users,
} from "lucide-react";
import type { Metadata } from "next";
import { site } from "@config/site";
import { PhotoSlot } from "@/components/PhotoSlot";
import {
  Accent,
  Band,
  ButtonAnchor,
  ButtonLink,
  CheckList,
  IconTile,
  PageHeader,
  SectionHead,
  Steps,
  cardClass,
  cx,
} from "@/components/ui";
import { getMessages, isLocale, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { getPhoto } from "@/lib/photos";
import { href, makeT } from "@/lib/site";

// One icon for each step in getInvolved.parentsSteps, in the same order.
const parentIcons = [Cake, ClipboardList, CalendarDays];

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
    { id: "parents", label: m.parentsTab, icon: Users },
    { id: "schools", label: m.schoolsTab, icon: School },
    { id: "volunteers", label: m.volunteersTab, icon: HandHeart },
    { id: "chapter", label: m.chapterTab, icon: GraduationCap },
    { id: "donate", label: m.donateTab, icon: Heart },
  ];

  return (
    <>
      <PageHeader label={m.label} title={m.title} intro={t(m.intro)} icon={HandHeart}>
        <nav aria-label={m.jumpLabel} className="mt-9">
          <ul className="flex flex-wrap gap-2.5">
            {jumpLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-navy-soft px-4.5 font-semibold text-white transition-colors hover:bg-sky hover:text-navy"
                >
                  <link.icon className="size-4.5 shrink-0" aria-hidden="true" />
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHeader>

      {/* Parents */}
      <Band id="parents" tone="paper" curve="bowl" labelledBy="parents-title">
        <SectionHead
          titleId="parents-title"
          label={m.parentsEyebrow}
          title={m.parentsTitle}
          intro={t(m.parentsText)}
        />
        <Steps
          items={m.parentsSteps.map((step, i) => ({
            text: t(step),
            icon: parentIcons[i % parentIcons.length],
          }))}
          className="mt-9"
        />
        <div className="mt-9 flex flex-col items-start gap-x-8 gap-y-5 md:flex-row md:items-center">
          <ButtonLink href={`${contact}?topic=parent`} className="shrink-0">
            {m.parentsButton}
          </ButtonLink>
          <p>{m.parentsNote}</p>
        </div>
      </Band>

      {/* Schools and groups */}
      <Band id="schools" tone="navy" curve="wave" labelledBy="schools-title">
        <div className="grid items-center gap-x-16 gap-y-12 lg:grid-cols-2">
          <div>
            <SectionHead
              titleId="schools-title"
              label={m.schoolsEyebrow}
              title={m.schoolsTitle}
              intro={m.schoolsText}
            />
            <h3 className="type-subheading mt-8">{m.schoolsListTitle}</h3>
            <CheckList items={m.schoolsList.map((item) => t(item))} className="mt-4" />
            <ButtonLink href={`${contact}?topic=school`} className="mt-9">
              {m.schoolsButton}
            </ButtonLink>
          </div>
          <PhotoSlot
            photo={getPhoto("schools", locale)}
            locale={locale}
            sizes="(min-width: 1024px) 560px, 100vw"
            border="sky"
          />
        </div>
      </Band>

      {/* Teen volunteers */}
      <Band id="volunteers" tone="paper" curve="hill" words="sky" labelledBy="volunteers-title">
        <div className="grid gap-x-16 gap-y-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <SectionHead
              titleId="volunteers-title"
              label={m.volunteersEyebrow}
              title={m.volunteersTitle}
              intro={m.volunteersText}
            />
            <p className="mt-6 max-w-3xl [overflow-wrap:anywhere]">{t(m.volunteersHowTo)}</p>
            <ButtonAnchor href={volunteerMail} icon={Mail} className="mt-7">
              {m.volunteersButton}
            </ButtonAnchor>
          </div>
          <div className={cx(cardClass, "p-7 sm:p-9 lg:col-span-5")}>
            <IconTile icon={HandHeart} tone="sky" />
            <h3 className="type-subheading mt-5">{m.volunteersListTitle}</h3>
            <CheckList items={m.volunteersList} className="mt-4" />
          </div>
        </div>
      </Band>

      {/* Start a chapter */}
      <Band id="chapter" tone="orange" curve="wave" labelledBy="chapter-title">
        <div className="grid gap-x-16 gap-y-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="font-semibold">{m.chapterEyebrow}</p>
            <h2 id="chapter-title" className="type-title mt-2">
              <Accent>{m.chapterTitle}</Accent>
            </h2>
            <p className="mt-4 text-lg">{t(m.chapterText)}</p>
            <ButtonLink href={href(locale, "chapters")} variant="white" className="mt-8">
              {m.chapterButton}
            </ButtonLink>
          </div>
          <div className={cx(cardClass, "p-7 sm:p-9 lg:col-span-5")}>
            <IconTile icon={GraduationCap} tone="orange" />
            <h3 className="type-subheading mt-5">{m.chapterListTitle}</h3>
            <CheckList items={m.chapterList} className="mt-4" />
          </div>
        </div>
      </Band>

      {/* Donate */}
      <Band id="donate" tone="paper" labelledBy="donate-title">
        <div className="flex flex-col gap-6 sm:flex-row sm:gap-8">
          <IconTile icon={Heart} tone="sky" className="size-16 rounded-2xl [&>svg]:size-8" />
          <SectionHead
            titleId="donate-title"
            label={m.donateBadge}
            title={m.donateTitle}
            intro={m.donateText}
          />
        </div>
      </Band>
    </>
  );
}
