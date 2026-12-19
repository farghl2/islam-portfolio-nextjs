---
title: How to build a bilingual Next.js site (Arabic and English) that search engines understand
description: The setup I use for Arabic and English sites in Next.js: one route per language, right-to-left layout, hreflang, and structured data.
date: 2026-12-19
lang: en
key: bilingual-nextjs-site
tags: Next.js, RTL, SEO, i18n
---
A bilingual site is two sites that share one codebase. Search engines need to see each language as its own page, and Arabic readers need a layout that reads from right to left. This is the setup I use.

## One URL per language
Every page lives under /en or /ar. A visitor who opens the bare domain is sent to the language their browser asks for. The language button opens the same page in the other language, not the home page.

## Right-to-left done once
The html element gets lang="ar" and dir="rtl" on Arabic pages. Layout uses logical CSS properties (margin-inline, padding-inline-start) so nothing needs a separate Arabic stylesheet. Arrows and icons that point somewhere are flipped with one CSS variable.

## A font for each script
Latin text uses one font and Arabic text uses a font made for Arabic. Both load through next/font, so there is no layout shift and no flash of the wrong font.

## Tell search engines about both versions
- A canonical link on every page.
- hreflang links for en, ar and x-default.
- A sitemap that lists both versions of each page.
- JSON-LD that describes the person, the services and each project.

## Answers for AI assistants
Short questions and direct answers on the page, marked up as FAQPage, plus an llms.txt file that lists the services, projects and contact links in plain text.

If you need an Arabic and English site or dashboard built this way, send me a message on WhatsApp.
