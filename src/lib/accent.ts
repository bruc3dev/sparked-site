/**
 * Headlines can mark key words with asterisks, like "who *love it.*".
 * The Accent component in src/components/ui.tsx shows those words in the
 * accent color. These helpers split the marks out, or remove them.
 */

export function splitAccents(text: string): { text: string; accent: boolean }[] {
  return text
    .split(/\*([^*]+)\*/)
    .map((part, i) => ({ text: part, accent: i % 2 === 1 }))
    .filter((part) => part.text.length > 0);
}

/** The same text without the asterisks, for link previews and labels. */
export function withoutAccents(text: string): string {
  return text.replace(/\*([^*]+)\*/g, "$1");
}
