import type { MetadataRoute } from "next";
import { allPosts, translationOf } from "@/content/blog";
import { PROJECTS } from "@/content/projects";
import { SERVICES } from "@/content/services";
import { LOCALES, url } from "@/i18n/config";

export default function sitemap(): MetadataRoute.Sitemap {
  const priority = (path: string) => (path === "" ? 1 : path.startsWith("/services") ? 0.9 : path === "/projects" ? 0.8 : 0.6);
  const paths = ["", "/projects", "/blog", ...SERVICES.map((s) => `/services/${s.slug}`), ...PROJECTS.map((p) => `/projects/${p.id}`)];
  const shared = paths.flatMap((path) =>
    LOCALES.map((l) => ({
      url: url(l, path),
      changeFrequency: "monthly" as const,
      priority: priority(path),
      alternates: { languages: { en: url("en", path), ar: url("ar", path), "x-default": url("en", path) } },
    })),
  );
  const posts = allPosts().map((p) => {
    const tr = translationOf(p);
    const languages: Record<string, string> = { [p.lang]: url(p.lang, `/blog/${p.slug}`) };
    if (tr) languages[tr.lang] = url(tr.lang, `/blog/${tr.slug}`);
    return { url: url(p.lang, `/blog/${p.slug}`), lastModified: p.date, changeFrequency: "yearly" as const, priority: 0.7, alternates: { languages } };
  });
  return [...shared, ...posts];
}
