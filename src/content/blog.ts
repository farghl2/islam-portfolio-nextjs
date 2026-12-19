// Blog posts live in /content/blog/*.md: a small front matter block, then the body.
// Body format: blank line between paragraphs, "## " for a heading, "- " for a list item.
import fs from "node:fs";
import path from "node:path";
import type { Locale } from "@/i18n/config";

export type Block = { type: "p" | "h2"; text: string } | { type: "ul"; items: string[] };

export type Post = {
  slug: string;
  lang: Locale;
  key: string; // same key on the English and Arabic version of one post
  title: string;
  description: string;
  date: string; // YYYY-MM-DD
  tags: string[];
  source?: string; // original LinkedIn post
  draft: boolean;
  blocks: Block[];
  words: number;
};

const DIR = path.join(process.cwd(), "content", "blog");

function parse(file: string): Post {
  const raw = fs.readFileSync(path.join(DIR, file), "utf8").replace(/\r\n/g, "\n");
  const m = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!m) throw new Error(`Missing front matter in content/blog/${file}`);
  const meta: Record<string, string> = {};
  for (const line of m[1].split("\n")) {
    const i = line.indexOf(":");
    if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim().replace(/^"(.*)"$/, "$1");
  }
  const blocks: Block[] = [];
  for (const chunk of m[2].trim().split(/\n{2,}/)) {
    const lines = chunk.split("\n").map((l) => l.trim()).filter(Boolean);
    if (lines[0]?.startsWith("## ")) blocks.push({ type: "h2", text: lines.shift()!.slice(3) });
    if (!lines.length) continue;
    if (lines.every((l) => l.startsWith("- "))) blocks.push({ type: "ul", items: lines.map((l) => l.slice(2)) });
    else blocks.push({ type: "p", text: lines.join(" ") });
  }
  const slug = meta.slug || file.replace(/\.md$/, "");
  const lang = meta.lang === "ar" ? "ar" : "en";
  return {
    slug,
    lang,
    key: meta.key || slug,
    title: meta.title || slug,
    description: meta.description || "",
    date: meta.date || "1970-01-01",
    tags: (meta.tags || "").split(",").map((t) => t.trim()).filter(Boolean),
    source: meta.source || undefined,
    draft: meta.draft === "true",
    blocks,
    words: m[2].split(/\s+/).filter(Boolean).length,
  };
}

let cache: Post[] | null = null;
export function allPosts(): Post[] {
  if (!cache) {
    const files = fs.existsSync(DIR) ? fs.readdirSync(DIR).filter((f) => f.endsWith(".md")) : [];
    cache = files.map(parse).filter((p) => !p.draft).sort((a, b) => b.date.localeCompare(a.date));
  }
  return cache;
}

export const postsIn = (l: Locale) => allPosts().filter((p) => p.lang === l);
export const getPost = (l: Locale, slug: string) => allPosts().find((p) => p.lang === l && p.slug === slug);
/** The same post in the other language, if it exists. */
export const translationOf = (p: Post) => allPosts().find((x) => x.key === p.key && x.lang !== p.lang);
export const readMinutes = (p: Post) => Math.max(1, Math.round(p.words / 200));
