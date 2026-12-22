import type { Metadata } from "next";
import { alternates as altFor, type Locale, SITE_URL, url } from "./config";
import { getDict } from "./dictionary";

/**
 * Keywords per page and per locale, taken from design/04-seo-keywords.md.
 * Google ignores <meta name="keywords">; Bing, Yandex, Baidu and SEO tools still
 * read it. Keep each list short and matched to what the page actually says.
 */
export const KEYWORDS: Record<string, Record<Locale, string[]>> = {
  home: {
    en: ["Islam Farghl", "Islam Farghal", "full stack developer Egypt", "full-stack engineer Egypt", "freelance web developer Egypt", "hire Next.js developer", "React developer", "NestJS developer"],
    ar: ["إسلام فرغل", "اسلام فرغل", "مبرمج فول ستاك", "مطور مواقع في مصر", "مبرمج فري لانسر", "مطور Next.js", "مطور React"],
  },
  projects: {
    en: ["Islam Farghl projects", "full-stack portfolio", "Next.js projects", "ERP CRM case studies", "marketplace platforms", "n8n automation"],
    ar: ["مشاريع إسلام فرغل", "أعمال مبرمج فول ستاك", "مشاريع Next.js", "أنظمة ERP و CRM", "منصات إلكترونية"],
  },
  blog: {
    en: ["Next.js blog", "NestJS tutorials", "n8n automation", "bilingual RTL website", "Islam Farghl blog"],
    ar: ["مدونة إسلام فرغل", "شرح Next.js", "أتمتة n8n", "موقع عربي وإنجليزي"],
  },
  "erp-crm": {
    en: ["ERP developer Egypt", "custom CRM development", "lead management system", "admin dashboard development", "ERP CRM Next.js NestJS"],
    ar: ["برمجة نظام ERP", "برمجة CRM", "نظام إدارة عملاء", "لوحة تحكم", "مبرمج ERP في مصر"],
  },
  "n8n-ai-automation": {
    en: ["n8n automation expert", "AI automation developer", "workflow automation", "AI agents", "n8n lead qualification"],
    ar: ["أتمتة n8n", "أتمتة بالذكاء الاصطناعي", "AI agents", "أتمتة سير العمل"],
  },
  marketplaces: {
    en: ["marketplace development", "bidding platform development", "job portal development", "multi-vendor platform", "Next.js marketplace"],
    ar: ["برمجة منصة إلكترونية", "منصة مناقصات", "موقع توظيف", "برمجة سوق إلكتروني"],
  },
  ecommerce: {
    en: ["custom e-commerce website development", "online store development", "e-commerce developer", "Next.js e-commerce", "Arabic online store"],
    ar: ["برمجة متجر إلكتروني", "تصميم متجر إلكتروني", "متجر إلكتروني احترافي", "إنشاء متجر إلكتروني", "ربط بوابات الدفع"],
  },
  "web-development": {
    en: ["freelance web developer", "hire Next.js developer", "website development", "web application development", "company website"],
    ar: ["برمجة مواقع", "مبرمج مواقع في مصر", "تطوير مواقع الويب", "تصميم موقع إلكتروني", "برمجة موقع شركة"],
  },
};

const PUBLISHER = "Islam Farghl";

type PageMetaInput = {
  locale: Locale;
  /** Path inside the locale, e.g. "/projects". Empty for the home page. */
  path?: string;
  /** Short title; the layout template adds " · Islam Farghl" to <title>. */
  title?: string;
  /** Use the title as is, without the " · Islam Farghl" suffix (when it already names the person). */
  absoluteTitle?: boolean;
  /** Title for social cards. Defaults to "title · name". */
  socialTitle?: string;
  description: string;
  keywords?: string[];
  type?: "website" | "article";
  images?: { url: string; width?: number; height?: number; alt?: string }[];
  /** Overrides for alternates (e.g. blog posts that exist in one locale only). */
  alternates?: Metadata["alternates"];
  article?: { publishedTime?: string; modifiedTime?: string; tags?: string[] };
  /** Generated branded card (English text) used as og:image when no images are given. */
  card?: { eyebrow: string; title: string; sub?: string };
};

const imageType = (u: string) =>
  /\.jpe?g($|\?)/i.test(u) ? "image/jpeg" : /\.webp($|\?)/i.test(u) ? "image/webp" : "image/png";

/** URL of the generated Open Graph card for a page. */
export function ogCardUrl(c: { eyebrow: string; title: string; sub?: string }): string {
  const q = new URLSearchParams({ e: c.eyebrow, t: c.title, ...(c.sub ? { s: c.sub } : {}) });
  return `${SITE_URL}/og?${q.toString()}`;
}

/**
 * Page metadata with complete Open Graph and Twitter tags.
 * Next.js replaces `openGraph` and `twitter` wholesale per route segment, so
 * every page must set all fields itself or it inherits the home page values.
 */
export function pageMeta(m: PageMetaInput): Metadata {
  const t = getDict(m.locale);
  const path = m.path ?? "";
  const social = m.socialTitle ?? (m.title ? `${m.title} · ${t.name}` : t.meta.title);
  const images = (
    m.images ??
    (m.card
      ? [{ url: ogCardUrl(m.card), width: 1200, height: 630, alt: `${m.card.title} · ${t.name}` }]
      : [{ url: `${SITE_URL}/${m.locale}/opengraph-image`, width: 1200, height: 630, alt: `${t.name} · ${t.role}` }])
  ).map((i) => ({ type: imageType(i.url), alt: m.title ?? t.name, ...i, secureUrl: i.url }));
  return {
    ...(m.title ? { title: m.absoluteTitle ? { absolute: m.title } : m.title } : {}),
    description: m.description,
    keywords: m.keywords,
    publisher: PUBLISHER,
    alternates: m.alternates ?? altFor(m.locale, path),
    openGraph: {
      type: m.type ?? "website",
      siteName: t.name,
      title: social,
      description: m.description,
      url: url(m.locale, path),
      locale: m.locale === "ar" ? "ar_EG" : "en_US",
      alternateLocale: m.locale === "ar" ? ["en_US"] : ["ar_EG"],
      images,
      ...(m.type === "article" && m.article
        ? { publishedTime: m.article.publishedTime, modifiedTime: m.article.modifiedTime ?? m.article.publishedTime, authors: [SITE_URL], tags: m.article.tags }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: social,
      description: m.description,
      images: images.map((i) => ({ url: i.url, alt: i.alt })),
    },
  };
}

/** "Home" label used first in every breadcrumb, visible and in JSON-LD. */
export const HOME_LABEL: Record<Locale, string> = { en: "Home", ar: "الرئيسية" };

const DESC_MIN = 110;
const DESC_MAX = 160;

/** Cut at a word boundary so the description stays under DESC_MAX characters. */
export function clampDescription(text: string): string {
  if (text.length <= DESC_MAX) return text;
  const cut = text.slice(0, DESC_MAX - 1);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[,،:;.\s]+$/, "")}…`;
}

/**
 * Meta description for a project page: the summary (or its shorter override),
 * extended with the builder and stack when it is short, kept under DESC_MAX.
 */
export function projectDescription(l: Locale, c: { summary: string; metaDescription?: string }, stack: string[]): string {
  const base = c.metaDescription ?? c.summary;
  if (base.length >= DESC_MIN) return clampDescription(base);
  const [a, b] = stack;
  const tail = l === "ar" ? ` من تطوير إسلام فرغل بـ ${b ? `${a} و ${b}` : a}.` : ` Built by Islam Farghl with ${b ? `${a} and ${b}` : a}.`;
  const out = `${base}${tail}`;
  return out.length <= DESC_MAX ? out : clampDescription(base);
}
