/**
 * The preview image shown when someone shares a link to the site
 * (in iMessage, Slack, Facebook, and so on). Built once at build time
 * from the name and tagline in config/site.ts and the colors in config/theme.ts.
 */

import { ImageResponse } from "next/og";
import { site } from "@config/site";
import { theme } from "@config/theme";
import { course } from "@data/course";
import { splitAccents, splitClauses, withoutAccents } from "@/lib/accent";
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

/**
 * Splits the headline into lines, and each line into pieces that are either
 * plain or accented. English wraps between words. Chinese starts a new line
 * after each comma.
 */
function headlineLines(tagline: string, isChinese: boolean) {
  if (isChinese) return splitClauses(tagline);
  return [
    splitAccents(tagline).flatMap(({ text, accent }) =>
      text
        .split(/\s+/)
        .filter(Boolean)
        .map((word) => ({ text: word, accent })),
    ),
  ];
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
    const [heading, body] = await Promise.all([
      loadFont(zh ? "Noto+Sans+SC" : "Plus+Jakarta+Sans", 800, text),
      loadFont(zh ? "Noto+Sans+SC" : "Inter", 600, text),
    ]);
    return { heading, body };
  };

  let locale = requested;
  let { heading, body } = await fontsFor(locale);
  // The default font has no Chinese characters. If the Chinese font could not
  // be downloaded, use the English text so the image never shows empty boxes.
  if (locale === "zh" && (!heading || !body)) {
    locale = "en";
    ({ heading, body } = await fontsFor(locale));
  }
  const { name, tagline, details } = textFor(locale);
  const isChinese = locale === "zh";

  const fonts = [
    heading && { name: "Heading", data: heading, weight: 800 as const, style: "normal" as const },
    body && { name: "Body", data: body, weight: 600 as const, style: "normal" as const },
  ].filter((font) => font !== null);

  return new ImageResponse(
    (
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: theme.navy,
          padding: "60px 72px",
          fontFamily: "Body",
          fontWeight: 600,
          color: "white",
        }}
      >
        {/* The same thin rings as the top of the home page. */}
        {[300, 480, 660].map((size) => (
          <div
            key={size}
            style={{
              position: "absolute",
              top: 60 - size / 2,
              left: 1130 - size / 2,
              width: size,
              height: size,
              borderRadius: "50%",
              border: `2px solid ${theme.sky}`,
              opacity: 0.35,
            }}
          />
        ))}

        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 68,
              height: 68,
              borderRadius: 19,
              backgroundColor: theme.orange,
            }}
          >
            <svg width="42" height="42" viewBox="0 0 24 24" fill={theme.navy}>
              <path d="M12 1.5Q13.6 10.4 22.5 12Q13.6 13.6 12 22.5Q10.4 13.6 1.5 12Q10.4 10.4 12 1.5Z" />
            </svg>
          </div>
          <div style={{ fontFamily: "Heading", fontWeight: 800, fontSize: 46, letterSpacing: -1.5 }}>
            {name}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontFamily: "Heading",
            fontWeight: 800,
            fontSize: isChinese ? 76 : 90,
            lineHeight: isChinese ? 1.35 : 1.08,
            letterSpacing: isChinese ? 0 : -3,
            maxWidth: 1000,
          }}
        >
          {headlineLines(tagline, isChinese).map((line, i) => (
            <div key={i} style={{ display: "flex", flexWrap: "wrap" }}>
              {line.map(({ text, accent }, j) => (
                <div
                  key={j}
                  style={{
                    display: "flex",
                    marginRight: isChinese ? 0 : 24,
                    color: accent ? theme.orange : "white",
                  }}
                >
                  {text}
                </div>
              ))}
            </div>
          ))}
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 30,
            color: theme.sky,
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
