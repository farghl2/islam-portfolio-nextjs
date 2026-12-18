import { CATEGORIES, PROJECTS } from "@/content/projects";
import { CV, EMAIL, GITHUB, LINKEDIN, SITE_URL, TIKTOK, url, WHATSAPP } from "@/i18n/config";
import { getDict } from "@/i18n/dictionary";

export const dynamic = "force-static";

/** llms.txt: a plain summary of the site for AI assistants and answer engines. */
export function GET() {
  const t = getDict("en");
  const lines = [
    "# Islam Farghl",
    "",
    `> ${t.meta.description}`,
    "",
    "Islam Farghl (إسلام فرغل) is a Full-Stack Engineer based in Egypt. He works as a Software Engineer at e-RAMO for Digital Solutions and was a Full-Stack Engineer at RockaiDev (2024 to 2025). The site is available in English and Arabic.",
    "",
    "## Services",
    ...t.home.services.map(([, name, desc]) => `- ${name}: ${desc}`),
    "",
    "## Projects",
    ...PROJECTS.map((p) => `- [${p.en.title}](${url("en", `/projects/${p.id}`)}): ${p.en.type} (${CATEGORIES[p.cat].en}). ${p.en.summary}`),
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
    `- [Projects](${url("en", "/projects")})`,
    `- [Sitemap](${SITE_URL}/sitemap.xml)`,
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
