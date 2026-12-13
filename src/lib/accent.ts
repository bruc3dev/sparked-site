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

/**
 * Splits a Chinese headline after each comma, because that is the most natural
 * place to start a new line. Text with no Chinese comma stays in one piece.
 */
export function splitClauses(text: string): { text: string; accent: boolean }[][] {
  const clauses: { text: string; accent: boolean }[][] = [[]];
  for (const { text: part, accent } of splitAccents(text)) {
    for (const piece of part.split(/(?<=，)/)) {
      clauses[clauses.length - 1].push({ text: piece, accent });
      if (piece.endsWith("，")) clauses.push([]);
    }
  }
  return clauses.filter((clause) => clause.length > 0);
}

/** The same text without the asterisks, for link previews and labels. */
export function withoutAccents(text: string): string {
  return text.replace(/\*([^*]+)\*/g, "$1");
}
