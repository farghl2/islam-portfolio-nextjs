#!/usr/bin/env node
// Turns LinkedIn posts into blog drafts.
//
// 1. LinkedIn → Settings → Data privacy → Get a copy of your data → tick "Posts" (or the full archive).
// 2. Unzip it and run:  node scripts/import-linkedin.mjs path/to/Shares.csv
// 3. Each post becomes content/blog/<slug>.md with `draft: true`.
//    Read it, fix the title and description, add headings if you like, then set `draft: false`.
//
// Short posts (under 400 characters) are skipped: they read as thin pages to search engines.
// Files that already exist are never overwritten.
import fs from "node:fs";
import path from "node:path";

const file = process.argv[2];
if (!file) {
  console.error("Usage: node scripts/import-linkedin.mjs path/to/Shares.csv");
  process.exit(1);
}
const MIN = Number(process.env.MIN_CHARS || 400);
const OUT = path.join(process.cwd(), "content", "blog");
fs.mkdirSync(OUT, { recursive: true });

// RFC 4180 CSV parser (quoted fields may contain commas, quotes and new lines).
function parseCsv(text) {
  const rows = [];
  let row = [], field = "", q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) {
      if (c === '"' && text[i + 1] === '"') { field += '"'; i++; }
      else if (c === '"') q = false;
      else field += c;
    } else if (c === '"') q = true;
    else if (c === ",") { row.push(field); field = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(field); rows.push(row); row = []; field = "";
    } else field += c;
  }
  if (field || row.length) { row.push(field); rows.push(row); }
  return rows.filter((r) => r.some((x) => x.trim()));
}

const rows = parseCsv(fs.readFileSync(file, "utf8").replace(/^﻿/, ""));
const head = rows.shift().map((h) => h.trim().toLowerCase());
const col = (name) => head.findIndex((h) => h === name.toLowerCase());
const iDate = col("Date"), iLink = col("ShareLink"), iText = col("ShareCommentary");
if (iText < 0) {
  console.error(`No ShareCommentary column found. Columns: ${head.join(", ")}`);
  process.exit(1);
}

const arabic = (s) => (s.match(/[؀-ۿ]/g) || []).length > (s.match(/[A-Za-z]/g) || []).length;
const slugify = (s) =>
  s.toLowerCase().normalize("NFKD").replace(/[^\p{L}\p{N}\s-]/gu, "").trim().split(/\s+/).slice(0, 8).join("-").slice(0, 70) || "post";
const clip = (s, n) => (s.length <= n ? s : s.slice(0, s.lastIndexOf(" ", n - 1) > 40 ? s.lastIndexOf(" ", n - 1) : n - 1) + "…");
const clean = (s) =>
  s.replace(/""/g, '"')
    .replace(/\{hashtag\|\\#\|([^}]+)\}/g, "#$1") // LinkedIn hashtag markup
    .replace(/[ \t]+\n/g, "\n")
    .trim();

let made = 0, skipped = 0, exists = 0;
for (const r of rows) {
  const text = clean(r[iText] || "");
  if (text.length < MIN) { skipped++; continue; }
  const lines = text.split("\n").map((l) => l.trim()).filter(Boolean);
  const title = clip(lines[0].replace(/^#+\s*/, ""), 90);
  const rest = lines
    .slice(1)
    .map((l) => l.replace(/^[•▪◦·*-]\s*/, ""))
    .map((l) => (/[.!?:،؟…]$/.test(l) ? l : `${l}.`))
    .join(" ");
  const description = clip(rest || title, 155);
  const date = (r[iDate] || "").slice(0, 10) || new Date().toISOString().slice(0, 10);
  const lang = arabic(text) ? "ar" : "en";
  const tags = [...new Set((text.match(/#[\p{L}\p{N}_]+/gu) || []).map((t) => t.slice(1)))].slice(0, 6);
  const slug = slugify(title);
  const fileName = `${slug}${lang === "ar" ? "-ar" : ""}.md`;
  const target = path.join(OUT, fileName);
  if (fs.existsSync(target)) { exists++; continue; }
  // The first line becomes the title, so the body starts after it.
  const body = text
    .slice(text.indexOf(lines[0]) + lines[0].length)
    .trim()
    .split(/\n{2,}/)
    .map((p) => p.split("\n").map((l) => l.replace(/^[•▪◦·*]\s*/, "- ")).join("\n"))
    .join("\n\n");
  const fm = [
    "---",
    `title: ${title.replace(/\n/g, " ")}`,
    `description: ${description.replace(/\n/g, " ")}`,
    `date: ${date}`,
    `lang: ${lang}`,
    `slug: ${slug}`,
    `key: ${slug}`,
    `tags: ${tags.join(", ")}`,
    iLink >= 0 && r[iLink] ? `source: ${r[iLink].trim()}` : null,
    "draft: true",
    "---",
  ].filter(Boolean).join("\n");
  fs.writeFileSync(target, `${fm}\n${body}\n`);
  made++;
}
console.log(`Drafts written: ${made}. Too short: ${skipped}. Already there: ${exists}.`);
console.log(`Review them in content/blog/ and set "draft: false" on the ones to publish.`);
