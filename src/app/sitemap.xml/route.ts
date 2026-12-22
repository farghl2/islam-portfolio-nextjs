import { sitemapIndexXml, xmlResponse } from "@/lib/sitemaps";

export const dynamic = "force-static";

/** Sitemap index: one child sitemap each for home, services, projects and blog. */
export function GET() {
  return xmlResponse(sitemapIndexXml());
}
