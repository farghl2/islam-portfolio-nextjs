import { allPosts, translationOf } from "@/content/blog";
import { getProject, PROJECTS } from "@/content/projects";
import { SERVICES } from "@/content/services";
import { LOCALES, SITE_URL, url } from "@/i18n/config";

type Entry = {
  loc: string;
  lastmod?: string;
  changefreq?: string;
  priority?: number;
  alternates?: Record<string, string>;
  images?: { loc: string; title?: string }[];
};

export const SITEMAPS = ["home", "services", "projects", "blog"] as const;
export type SitemapName = (typeof SITEMAPS)[number];

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** One entry per locale for a path that exists in every locale, with hreflang links. */
function shared(path: string, priority: number, img?: (l: (typeof LOCALES)[number]) => Entry["images"]): Entry[] {
  const alternates = { en: url("en", path), ar: url("ar", path), "x-default": url("en", path) };
  return LOCALES.map((l) => ({ loc: url(l, path), changefreq: "monthly", priority, alternates, images: img?.(l) }));
}

function entries(name: SitemapName): Entry[] {
  switch (name) {
    case "home":
      return [
        ...shared("", 1, () => [{ loc: `${SITE_URL}/hero-bg.webp`, title: "Islam Farghl" }]),
        ...shared("/about", 0.8, () => [{ loc: `${SITE_URL}/hero-bg.webp`, title: "Islam Farghl, Full-Stack Software Engineer" }]),
        ...shared("/privacy", 0.3),
      ];
    case "services":
      return SERVICES.flatMap((s) =>
        shared(`/services/${s.slug}`, 0.9, (l) =>
          s.projects
            .map(getProject)
            .filter((p) => p?.img)
            .map((p) => ({ loc: `${SITE_URL}${p!.img!.src}`, title: `${p![l].title}: ${p![l].type}` })),
        ),
      );
    case "projects":
      return [
        ...shared("/projects", 0.8),
        ...PROJECTS.flatMap((p) =>
          shared(`/projects/${p.id}`, 0.7, (l) =>
            [p.img, p.img2].filter(Boolean).map((i) => ({ loc: `${SITE_URL}${i!.src}`, title: p[l].title })),
          ),
        ),
      ];
    case "blog": {
      const posts = allPosts();
      const newest = posts.map((p) => p.date).sort().at(-1);
      return [
        ...shared("/blog", 0.7).map((e) => ({ ...e, changefreq: "weekly", lastmod: newest })),
        ...posts.map((p) => {
          const tr = translationOf(p);
          const alternates: Record<string, string> = { [p.lang]: url(p.lang, `/blog/${p.slug}`) };
          if (tr) alternates[tr.lang] = url(tr.lang, `/blog/${tr.slug}`);
          return { loc: url(p.lang, `/blog/${p.slug}`), lastmod: p.date, changefreq: "yearly", priority: 0.6, alternates };
        }),
      ];
    }
  }
}

const XML_HEAD = '<?xml version="1.0" encoding="UTF-8"?>\n';

export function sitemapXml(name: SitemapName): string {
  const body = entries(name)
    .map((e) =>
      [
        "<url>",
        `<loc>${esc(e.loc)}</loc>`,
        ...Object.entries(e.alternates ?? {}).map(([hl, href]) => `<xhtml:link rel="alternate" hreflang="${hl}" href="${esc(href)}"/>`),
        e.lastmod ? `<lastmod>${e.lastmod}</lastmod>` : "",
        e.changefreq ? `<changefreq>${e.changefreq}</changefreq>` : "",
        e.priority !== undefined ? `<priority>${e.priority}</priority>` : "",
        ...(e.images ?? []).map((i) => `<image:image><image:loc>${esc(i.loc)}</image:loc>${i.title ? `<image:title>${esc(i.title)}</image:title>` : ""}</image:image>`),
        "</url>",
      ]
        .filter(Boolean)
        .join(""),
    )
    .join("\n");
  return `${XML_HEAD}<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${body}\n</urlset>\n`;
}

export function sitemapIndexXml(): string {
  const newest = allPosts().map((p) => p.date).sort().at(-1);
  const items = SITEMAPS.map(
    (n) => `<sitemap><loc>${SITE_URL}/sitemap-${n}.xml</loc>${n === "blog" && newest ? `<lastmod>${newest}</lastmod>` : ""}</sitemap>`,
  ).join("\n");
  return `${XML_HEAD}<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${items}\n</sitemapindex>\n`;
}

export const xmlResponse = (xml: string) => new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
