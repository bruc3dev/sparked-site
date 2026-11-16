/**
 * The preview image shown when someone shares a link to the site
 * (in iMessage, Slack, Facebook, and so on). Built once at build time
 * from the name, tagline, and colors in config/site.ts.
 */

import { ImageResponse } from "next/og";
import { site } from "@config/site";
import { course } from "@data/course";
import { getMessages, isLocale, locales, pick, type Locale } from "@/lib/i18n";
import { makeT } from "@/lib/site";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

/**
 * Downloads just the letters we need from Google Fonts while building.
 * If that fails (for example, no internet), the image uses a default font.
 */
async function loadFont(family: string, weight: number, text: string) {
  try {
    const url = `https://fonts.googleapis.com/css2?family=${family}:wght@${weight}&text=${encodeURIComponent(text)}`;
    const css = await (await fetch(url)).text();
    const match = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/);
    if (!match) return null;
    const response = await fetch(match[1]);
    return response.ok ? await response.arrayBuffer() : null;
  } catch {
    return null;
  }
}

export async function GET(
  _request: Request,
  { params }: RouteContext<"/[locale]/og.png">,
) {
  const { locale: raw } = await params;
  const requested: Locale = isLocale(raw) ? raw : "en";
  const { navy, orange, cream, sky, leaf } = site.colors;

  const textFor = (l: Locale) => {
    const t = makeT(l);
    return {
      name: pick(site.name, l),
      tagline: pick(site.tagline, l),
      subtitle: `${t(getMessages(l).home.eyebrow)} · ${pick(course.schedule, l)}`,
    };
  };
  const fontsFor = (l: Locale, text: string) =>
    Promise.all([
      loadFont(l === "zh" ? "Noto+Sans+SC" : "Fredoka", l === "zh" ? 700 : 600, text),
      loadFont(l === "zh" ? "Noto+Sans+SC" : "Nunito+Sans", l === "zh" ? 500 : 700, text),
    ]);

  let locale = requested;
  let { name, tagline, subtitle } = textFor(locale);
  let [headingFont, bodyFont] = await fontsFor(locale, `${name}${tagline}${subtitle}`);
  // The default font has no Chinese characters. If the Chinese font could not
  // be downloaded, use the English text so the image never shows empty boxes.
  if (locale === "zh" && (!headingFont || !bodyFont)) {
    locale = "en";
    ({ name, tagline, subtitle } = textFor(locale));
    [headingFont, bodyFont] = await fontsFor(locale, `${name}${tagline}${subtitle}`);
  }
  const isChinese = locale === "zh";
  const fonts = [
    headingFont && { name: "Heading", data: headingFont, weight: 600 as const },
    bodyFont && { name: "Body", data: bodyFont, weight: 700 as const },
  ].filter(Boolean) as { name: string; data: ArrayBuffer; weight: 600 | 700 }[];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: cream,
          padding: "64px 72px",
          position: "relative",
          fontFamily: "Body",
          color: navy,
        }}
      >
        {/* decorative circles */}
        <div style={{ position: "absolute", right: -80, top: -80, width: 360, height: 360, borderRadius: 999, backgroundColor: sky, opacity: 0.6, display: "flex" }} />
        <div style={{ position: "absolute", right: 150, bottom: -60, width: 180, height: 180, borderRadius: 999, backgroundColor: leaf, opacity: 0.6, display: "flex" }} />

        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 76,
              height: 76,
              borderRadius: 22,
              border: `5px solid ${navy}`,
              backgroundColor: orange,
              display: "flex",
            }}
          />
          <div style={{ fontFamily: "Heading", fontSize: 56, fontWeight: 600, display: "flex" }}>
            {name}
          </div>
        </div>

        <div
          style={{
            fontFamily: "Heading",
            fontSize: isChinese ? 64 : 76,
            fontWeight: 600,
            lineHeight: 1.15,
            maxWidth: 900,
            display: "flex",
            flexDirection: isChinese ? "column" : "row",
          }}
        >
          {/* In Chinese, start a new line after the comma so the line breaks look natural. */}
          {(isChinese ? tagline.split(/(?<=，)/) : [tagline]).map((part) => (
            <div key={part} style={{ display: "flex" }}>
              {part}
            </div>
          ))}
        </div>

        <div
          style={{
            display: "flex",
            alignSelf: "flex-start",
            backgroundColor: navy,
            color: cream,
            fontSize: 30,
            fontWeight: 700,
            padding: "14px 28px",
            borderRadius: 999,
          }}
        >
          {subtitle}
        </div>
      </div>
    ),
    { width: 1200, height: 630, fonts: fonts.length ? fonts : undefined },
  );
}
