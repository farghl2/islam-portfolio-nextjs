import type { MetadataRoute } from "next";
import { PROJECTS } from "@/content/projects";
import { LOCALES, url } from "@/i18n/config";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/projects", ...PROJECTS.map((p) => `/projects/${p.id}`)];
  return paths.flatMap((path) =>
    LOCALES.map((l) => ({
      url: url(l, path),
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : path === "/projects" ? 0.8 : 0.6,
      alternates: { languages: { en: url("en", path), ar: url("ar", path), "x-default": url("en", path) } },
    })),
  );
}
