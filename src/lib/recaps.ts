/**
 * Reads the weekly recap Markdown files in /content/recaps.
 *
 * File names look like:  2026-11-08-forces-and-bridges.en.md
 *                        2026-11-08-forces-and-bridges.zh.md
 * The date at the start is the class date. The Chinese file is optional:
 * any field it leaves out is copied from the English file, and if the whole
 * file is missing, the Chinese site shows the English recap with a note.
 */

import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { remark } from "remark";
import remarkHtml from "remark-html";
import { z } from "zod";
import { locales, otherLocale, type Locale } from "./i18n";

const RECAPS_DIR = path.join(process.cwd(), "content", "recaps");
const PUBLIC_DIR = path.join(process.cwd(), "public");
const FILE_NAME = /^(\d{4}-\d{2}-\d{2})-([a-z0-9]+(?:-[a-z0-9]+)*)\.(en|zh)\.md$/;

export const units = ["physics", "chemistry", "biology", "general"] as const;
export type RecapUnit = (typeof units)[number];

const frontmatterSchema = z
  .object({
    title: z.string().trim().min(1, { error: "title cannot be empty" }).optional(),
    topic: z.string().trim().min(1, { error: "topic cannot be empty" }).optional(),
    unit: z
      .enum(units, { error: `unit must be one of: ${units.join(", ")}` })
      .optional(),
    askAtHome: z.string().trim().optional(),
    photos: z
      .array(
        z.object({
          src: z.string().trim().min(1, { error: "each photo needs a src" }),
          alt: z
            .string()
            .trim()
            .min(1, { error: "each photo needs alt text that describes it" }),
        }),
      )
      .optional(),
    draft: z.boolean().optional(),
  })
  .strict();

type Frontmatter = z.infer<typeof frontmatterSchema>;

type RecapFile = {
  fileName: string;
  data: Frontmatter;
  body: string;
};

export type Photo = { src: string; alt: string };

export type Recap = {
  slug: string;
  date: string;
  title: string;
  topic: string;
  unit: RecapUnit;
  askAtHome?: string;
  photos: Photo[];
  html: string;
  excerpt: string;
  /** True when this language has no file and we are showing the other one. */
  isFallback: boolean;
  /** Language the text is written in. */
  contentLocale: Locale;
};

class RecapError extends Error {
  constructor(fileName: string, problems: string[]) {
    super(
      `\n\nProblem in content/recaps/${fileName}:\n` +
        problems.map((p) => `  - ${p}`).join("\n") +
        "\n\nSee the README section \"Add a weekly recap\" for an example.\n",
    );
    this.name = "RecapError";
  }
}

function readRecapFiles(): Map<string, Partial<Record<Locale, RecapFile>>> {
  const bySlug = new Map<string, Partial<Record<Locale, RecapFile>>>();
  if (!fs.existsSync(RECAPS_DIR)) return bySlug;

  for (const fileName of fs.readdirSync(RECAPS_DIR).sort()) {
    // Skip templates, notes, and hidden files.
    if (fileName.startsWith("_") || fileName.startsWith(".")) continue;
    if (!fileName.endsWith(".md")) continue;

    const match = FILE_NAME.exec(fileName);
    if (!match) {
      throw new RecapError(fileName, [
        "The file name should look like 2026-11-08-forces-and-bridges.en.md",
        "Use the class date, then a few lowercase words joined by dashes, then .en.md or .zh.md",
      ]);
    }
    const [, date, , lang] = match;
    if (Number.isNaN(new Date(`${date}T12:00:00Z`).getTime())) {
      throw new RecapError(fileName, [`${date} is not a real date.`]);
    }

    const raw = fs.readFileSync(path.join(RECAPS_DIR, fileName), "utf8");
    let parsed: matter.GrayMatterFile<string>;
    try {
      parsed = matter(raw);
    } catch (err) {
      throw new RecapError(fileName, [
        "The section between the two --- lines could not be read.",
        String((err as Error).message),
      ]);
    }

    const result = frontmatterSchema.safeParse(parsed.data);
    if (!result.success) {
      throw new RecapError(
        fileName,
        result.error.issues.map((issue) => {
          if (issue.code === "unrecognized_keys") {
            return `Unknown field: ${issue.keys.join(", ")}. Allowed fields: title, topic, unit, askAtHome, photos, draft.`;
          }
          const field = issue.path.join(".");
          // Our own messages already start with the field name.
          if (!field || issue.message.startsWith(String(issue.path[0]))) return issue.message;
          return `${field}: ${issue.message}`;
        }),
      );
    }

    const slug = fileName.replace(/\.(en|zh)\.md$/, "");
    const entry = bySlug.get(slug) ?? {};
    entry[lang as Locale] = { fileName, data: result.data, body: parsed.content };
    bySlug.set(slug, entry);
  }
  return bySlug;
}

function resolvePhoto(slug: string, photo: Photo, fileName: string): Photo {
  const src = /^(https?:)?\/\//.test(photo.src) || photo.src.startsWith("/")
    ? photo.src
    : `/recaps/${slug}/${photo.src}`;
  if (src.startsWith("/") && !src.startsWith("//")) {
    const onDisk = path.join(PUBLIC_DIR, decodeURI(src));
    if (!fs.existsSync(onDisk)) {
      throw new RecapError(fileName, [
        `Photo not found: public${src}`,
        `Put the photo in public/recaps/${slug}/ and write just its file name.`,
      ]);
    }
  }
  return { src, alt: photo.alt };
}

/** First two sentences of the first paragraph, as plain text. */
function makeExcerpt(markdown: string): string {
  const firstParagraph = markdown.trim().split(/\n\s*\n/)[0] ?? "";
  const plain = firstParagraph
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[*_`#>]/g, "")
    .replace(/\s+/g, " ")
    .trim();
  const sentences = plain.match(/[^.!?。！？]+[.!?。！？]+["”’)）]?\s*/g);
  if (!sentences) return plain;
  return sentences.slice(0, 2).join("").trim();
}

async function toHtml(markdown: string): Promise<string> {
  const file = await remark().use(remarkHtml).process(markdown);
  return String(file);
}

async function buildRecaps(locale: Locale): Promise<Recap[]> {
  const recaps: Recap[] = [];

  for (const [slug, files] of readRecapFiles()) {
    const own = files[locale];
    const other = files[otherLocale(locale)];
    const source = own ?? other;
    if (!source) continue;

    // Fields missing from this language's file come from the other language.
    const data: Frontmatter = { ...(other?.data ?? {}), ...(own?.data ?? {}) };
    if (data.draft) continue;

    const missing = (["title", "topic", "unit"] as const).filter((key) => !data[key]);
    if (missing.length) {
      throw new RecapError(source.fileName, [
        `Missing required field${missing.length > 1 ? "s" : ""}: ${missing.join(", ")}`,
      ]);
    }

    const body = (own ?? other)!.body;
    const photos = (data.photos ?? []).map((photo) =>
      resolvePhoto(slug, photo, source.fileName),
    );

    recaps.push({
      slug,
      date: slug.slice(0, 10),
      title: data.title!,
      topic: data.topic!,
      unit: data.unit!,
      askAtHome: data.askAtHome || undefined,
      photos,
      html: await toHtml(body),
      excerpt: makeExcerpt(body),
      isFallback: !own,
      contentLocale: own ? locale : otherLocale(locale),
    });
  }

  // Newest first.
  return recaps.sort((a, b) => (a.slug < b.slug ? 1 : -1));
}

const cache = new Map<Locale, Promise<Recap[]>>();

/** All published recaps for a language, newest first. */
export function getRecaps(locale: Locale): Promise<Recap[]> {
  // Re-read files on every request while developing so edits show up right away.
  if (process.env.NODE_ENV !== "production") return buildRecaps(locale);
  if (!cache.has(locale)) cache.set(locale, buildRecaps(locale));
  return cache.get(locale)!;
}

export async function getRecap(locale: Locale, slug: string) {
  const all = await getRecaps(locale);
  const index = all.findIndex((r) => r.slug === slug);
  if (index === -1) return null;
  return {
    recap: all[index],
    newer: index > 0 ? all[index - 1] : null,
    older: index < all.length - 1 ? all[index + 1] : null,
  };
}

/** Every recap slug, for building one page per recap in each language. */
export async function getAllRecapSlugs(): Promise<string[]> {
  const slugs = new Set<string>();
  for (const locale of locales) {
    for (const recap of await getRecaps(locale)) slugs.add(recap.slug);
  }
  return [...slugs];
}
