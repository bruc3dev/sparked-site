/**
 * The preview image shown when someone shares a link to the site
 * (in iMessage, Slack, Facebook, and so on). Built once at build time
 * from the name and tagline in config/site.ts and the colors in config/theme.ts.
 */

import { ImageResponse } from "next/og";
import { site } from "@config/site";
import { theme } from "@config/theme";
import { course } from "@data/course";
import { splitAccents, withoutAccents } from "@/lib/accent";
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
async function loadFont(family: string, weight: number, text: string, italic = false) {
  try {
    const url = `https://fonts.googleapis.com/css2?family=${family}:${italic ? `ital,wght@1,${weight}` : `wght@${weight}`}&text=${encodeURIComponent(text)}`;
    const css = await (await fetch(url)).text();
    const match = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/);
    if (!match) return null;
    const response = await fetch(match[1]);
    return response.ok ? await response.arrayBuffer() : null;
  } catch {
    return null;
  }
}

/**
 * Splits the headline into lines, and each line into pieces that are either
 * plain or accented. English wraps between words. Chinese starts a new line
 * after each comma so the line breaks look natural.
 */
function headlineLines(tagline: string, isChinese: boolean) {
  const pieces = splitAccents(tagline).flatMap(({ text, accent }) =>
    text
      .split(isChinese ? /(?<=，)/ : /\s+/)
      .filter(Boolean)
      .map((piece) => ({ piece, accent })),
  );
  if (!isChinese) return [pieces];
  const lines: (typeof pieces)[] = [[]];
  for (const item of pieces) {
    lines[lines.length - 1].push(item);
    if (item.piece.endsWith("，")) lines.push([]);
  }
  return lines.filter((line) => line.length > 0);
}

export async function GET(
  _request: Request,
  { params }: RouteContext<"/[locale]/og.png">,
) {
  const { locale: raw } = await params;
  const requested: Locale = isLocale(raw) ? raw : "en";

  const textFor = (l: Locale) => ({
    name: pick(site.name, l),
    tagline: pick(site.tagline, l),
    details: [makeT(l)(getMessages(l).home.eyebrow), pick(course.schedule, l)],
  });
  const fontsFor = async (l: Locale) => {
    const { name, tagline, details } = textFor(l);
    const text = `${name}${withoutAccents(tagline)}${details.join("")}`;
    const zh = l === "zh";
    const [heading, italic, body] = await Promise.all([
      loadFont(zh ? "Noto+Serif+SC" : "Cormorant+Garamond", 600, text),
      // Chinese has no italics, so it only changes color.
      zh ? null : loadFont("Cormorant+Garamond", 600, text, true),
      loadFont(zh ? "Noto+Sans+SC" : "Source+Sans+3", 600, text),
    ]);
    return { heading, italic, body };
  };

  let locale = requested;
  let { heading, italic, body } = await fontsFor(locale);
  // The default font has no Chinese characters. If the Chinese font could not
  // be downloaded, use the English text so the image never shows empty boxes.
  if (locale === "zh" && (!heading || !body)) {
    locale = "en";
    ({ heading, italic, body } = await fontsFor(locale));
  }
  const { name, tagline, details } = textFor(locale);
  const isChinese = locale === "zh";

  const fonts = [
    heading && { name: "Heading", data: heading, weight: 600 as const, style: "normal" as const },
    italic && { name: "Heading", data: italic, weight: 600 as const, style: "italic" as const },
    body && { name: "Body", data: body, weight: 600 as const, style: "normal" as const },
  ].filter((font) => font !== null);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: theme.paper,
          padding: "56px 72px",
          fontFamily: "Body",
          fontWeight: 600,
          color: theme.navy,
        }}
      >
        <div
          style={{
            display: "flex",
            fontFamily: "Heading",
            fontSize: 52,
            borderBottom: `2px solid ${theme.navy}`,
            paddingBottom: 22,
          }}
        >
          {name}
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontFamily: "Heading",
            fontSize: isChinese ? 74 : 116,
            lineHeight: isChinese ? 1.4 : 1,
            letterSpacing: isChinese ? 0 : -2,
          }}
        >
          {headlineLines(tagline, isChinese).map((line, i) => (
            <div key={i} style={{ display: "flex", flexWrap: "wrap" }}>
              {line.map(({ piece, accent }, j) => (
                <div
                  key={j}
                  style={{
                    display: "flex",
                    marginRight: isChinese ? 0 : 26,
                    color: accent ? theme.accent : theme.navy,
                    fontStyle: accent && !isChinese ? "italic" : "normal",
                  }}
                >
                  {piece}
                </div>
              ))}
            </div>
          ))}
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 28,
            borderTop: `2px solid ${theme.rule}`,
            paddingTop: 22,
          }}
        >
          {details.map((detail) => (
            <div key={detail} style={{ display: "flex" }}>
              {detail}
            </div>
          ))}
        </div>
      </div>
    ),
    { width: 1200, height: 630, fonts: fonts.length ? fonts : undefined },
  );
}
