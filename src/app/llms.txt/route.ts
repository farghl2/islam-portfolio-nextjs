import { CATEGORIES, PROJECTS } from "@/content/projects";
import { CV, EMAIL, GITHUB, LINKEDIN, SITE_URL, TIKTOK, url, WHATSAPP } from "@/i18n/config";
import { getDict } from "@/i18n/dictionary";
import { NAME_VARIANTS } from "@/components/site/seo";
import { allPosts } from "@/content/blog";
import { SERVICES } from "@/content/services";

export const dynamic = "force-static";

/** llms.txt: a plain summary of the site for AI assistants and answer engines. */
export function GET() {
  const t = getDict("en");
  const lines = [
    "# Islam Farghl",
    "",
    `> ${t.meta.description}`,
    "",
    `Also written: ${NAME_VARIANTS.join(", ")}.`,
    "",
    "Islam Farghl (إسلام فرغل) is a Full-Stack Engineer based in Egypt. He is based in Cairo and works as a Software Engineer at e-RAMO for Digital Solutions and was a Full-Stack Engineer at RockaiDev (2024 to 2025). The site is available in English and Arabic.",
    "",
    "## Services",
    ...SERVICES.map((s) => `- [${s.en.title}](${url("en", `/services/${s.slug}`)}): ${s.en.description}`),
    "",
    "## Projects",
    ...PROJECTS.map((p) => `- [${p.en.title}](${url("en", `/projects/${p.id}`)}): ${p.en.type} (${CATEGORIES[p.cat].en}). ${p.en.summary}`),
    "",
    "## Blog",
    ...allPosts().map((p) => `- [${p.title}](${url(p.lang, `/blog/${p.slug}`)}) (${p.lang}, ${p.date}): ${p.description}`),
    "",
    "## Questions",
    ...t.home.faq.flatMap(([q, a]) => [`- ${q} ${a}`]),
    "",
    "## Contact",
    `- WhatsApp: ${WHATSAPP}`,
    `- Email: ${EMAIL}`,
    `- LinkedIn: ${LINKEDIN}`,
    `- GitHub: ${GITHUB}`,
    `- TikTok: ${TIKTOK}`,
    `- CV: ${SITE_URL}${CV}`,
    "",
    "## Pages",
    `- [Home (English)](${url("en")})`,
    `- [Home (Arabic)](${url("ar")})`,
    `- [About (English)](${url("en", "/about")}): experience, skills, education and CV`,
    `- [About (Arabic)](${url("ar", "/about")})`,
    `- [Projects](${url("en", "/projects")})`,
    `- [Blog (English)](${url("en", "/blog")})`,
    `- [Blog (Arabic)](${url("ar", "/blog")})`,
    `- [RSS feed](${SITE_URL}/feed.xml)`,
    `- [Sitemap](${SITE_URL}/sitemap.xml)`,
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
