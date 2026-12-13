#!/usr/bin/env node
/**
 * Checks site text against our writing rules.
 * Run it with:  npm run check
 *
 * It looks at the translation files, recaps, data, and config, and reports:
 *   ERRORS (must fix): long dashes, banned words, double exclamation points
 *   NOTES (reminders): placeholders that still need your real info
 */

import fs from "node:fs";
import path from "node:path";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");

const folders = ["messages", "content/recaps", "data", "config"];
const extensions = [".json", ".md", ".ts"];

// Each rule: a pattern to look for, and a message explaining the fix.
const rules = [
  { pattern: /[–—―]/g, message: "Long dash (em dash, en dash, or ——). Use a comma, period, colon, or the word \"to\"." },
  { pattern: /\blabs?\b|\blaborator(?:y|ies)\b/gi, message: "Say activity, challenge, demonstration, simulation, or build instead of \"lab\"." },
  { pattern: /\bexperiment\w*/gi, message: "Say activity, challenge, demonstration, simulation, or build instead of \"experiment\"." },
  { pattern: /实验/g, message: "请不要用“实验”。可以用 活动、挑战、演示、模拟 或 搭建。" },
  { pattern: /\bchemicals\b|\bchemical (?:substances?|products?)\b/gi, message: "Do not mention chemicals. Chemistry is taught with online simulations." },
  { pattern: /化学品|化学物质|化学药品/g, message: "请不要提到化学品。化学课使用在线模拟。" },
  { pattern: /\bsafety\b|安全规则|安全须知/gi, message: "Do not mention safety rules." },
  { pattern: /[!！]{2,}/g, message: "Too many exclamation points in a row." },
];

function listFiles(dir) {
  const full = path.join(root, dir);
  if (!fs.existsSync(full)) return [];
  return fs.readdirSync(full, { withFileTypes: true }).flatMap((entry) => {
    const rel = path.join(dir, entry.name);
    if (entry.isDirectory()) return listFiles(rel);
    return extensions.includes(path.extname(entry.name)) ? [rel] : [];
  });
}

let errorCount = 0;

for (const file of folders.flatMap(listFiles)) {
  const lines = fs.readFileSync(path.join(root, file), "utf8").split("\n");
  lines.forEach((line, i) => {
    for (const rule of rules) {
      for (const match of line.matchAll(rule.pattern)) {
        errorCount++;
        console.log(`✗ ${file}:${i + 1}  "${match[0]}"  ${rule.message}`);
      }
    }
  });
}

// Count exclamation points per file. A few are fine; many feel like hype.
for (const file of folders.flatMap(listFiles)) {
  const text = fs.readFileSync(path.join(root, file), "utf8");
  const count = (text.match(/[!！]/g) ?? []).length;
  if (count > 3) {
    console.log(`• ${file} has ${count} exclamation points. Consider using fewer.`);
  }
}

// Reminders about placeholders that still need real info.
const config = fs.readFileSync(path.join(root, "config/site.ts"), "utf8");
const impact = fs.readFileSync(path.join(root, "data/impact.ts"), "utf8");
const photos = fs.readFileSync(path.join(root, "data/photos.ts"), "utf8");
const team = fs.readFileSync(path.join(root, "data/team.ts"), "utf8");
const reminders = [
  [config.includes("hello@example.org"), "config/site.ts: email is still the placeholder hello@example.org"],
  [/instagram:\s*""/.test(config), "config/site.ts: no Instagram handle yet, so Instagram is not shown on the site"],
  [config.includes("[Chinese School Name]"), "config/site.ts: the Chinese school name is still a placeholder"],
  [/formspreeId:\s*""/.test(config), "config/site.ts: formspreeId is empty, so the contact form is turned off"],
  [/chapterApplicationUrl:\s*""/.test(config), "config/site.ts: chapterApplicationUrl is empty, so the chapter Apply button is turned off"],
  [config.includes("logo: { src: null }"), "config/site.ts: no logo file yet (the name is shown as plain text)"],
  [config.includes("sparked-site.vercel.app"), "config/site.ts: url is still the default. Update it after you connect your domain."],
  [/placeholder:\s*true/.test(impact), "data/impact.ts: impact numbers are still samples, so the impact band on the home page is hidden"],
  [/^\s*src:\s*null/m.test(photos), "data/photos.ts: no home page photo yet (a \"Photo coming soon\" frame is shown)"],
  [/^\s*photo:\s*null/m.test(team), "data/team.ts: at least one founder has no photo yet (a \"Photo coming soon\" frame is shown)"],
];

// Text you still need to write is marked [FILL IN ...] in English and [待填写 ...] in Chinese.
for (const file of folders.flatMap(listFiles)) {
  if (file.endsWith("TRANSLATION_NOTES.md")) continue;
  const lines = fs.readFileSync(path.join(root, file), "utf8").split("\n");
  lines.forEach((line, i) => {
    if (/\[FILL IN|\[待填写/.test(line)) {
      reminders.push([true, `${file}:${i + 1}: has text marked [FILL IN] or [待填写] that you still need to write`]);
    }
  });
}

const open = reminders.filter(([isOpen]) => isOpen);
if (open.length) {
  console.log("\nReminders (these do not block anything):");
  for (const [, text] of open) console.log(`• ${text}`);
}

if (errorCount > 0) {
  console.log(`\n${errorCount} problem${errorCount === 1 ? "" : "s"} found. Fix the lines marked ✗ above.`);
  process.exit(1);
} else {
  console.log("\n✓ All site text follows the writing rules.");
}
