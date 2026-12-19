import { allPosts } from "@/content/blog";
import { SITE_URL, url } from "@/i18n/config";

export const dynamic = "force-static";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** RSS feed of every post, both languages. */
export function GET() {
  const items = allPosts()
    .map((p) => {
      const link = url(p.lang, `/blog/${p.slug}`);
      return `<item><title>${esc(p.title)}</title><link>${link}</link><guid>${link}</guid><pubDate>${new Date(`${p.date}T00:00:00Z`).toUTCString()}</pubDate><description>${esc(p.description)}</description></item>`;
    })
    .join("");
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>Islam Farghl · Blog</title><link>${SITE_URL}</link><description>Notes on Next.js, NestJS, ERP, CRM and n8n automation.</description>${items}</channel></rss>`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
