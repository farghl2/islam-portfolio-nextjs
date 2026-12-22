import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Crumbs, Split, Wp } from "@/components/site/bits";
import { ProjectsGrid } from "@/components/site/ProjectsGrid";
import { JsonLd, projectsLd } from "@/components/site/seo";
import { CATEGORIES, type CategoryId, PROJECTS } from "@/content/projects";
import { isLocale } from "@/i18n/config";
import { getDict } from "@/i18n/dictionary";
import { HOME_LABEL, KEYWORDS, pageMeta } from "@/i18n/meta";

export async function generateMetadata({ params }: PageProps<"/[locale]/projects">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getDict(locale);
  return pageMeta({ locale, path: "/projects", title: t.meta.projectsTitle, description: t.meta.projectsDescription, keywords: KEYWORDS.projects[locale], card: { eyebrow: "Portfolio", title: "Projects", sub: "Platforms, dashboards and automation built for companies." } });
}

export default async function ProjectsPage({ params }: PageProps<"/[locale]/projects">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDict(locale);
  const cats = Object.fromEntries(Object.entries(CATEGORIES).map(([k, v]) => [k, v[locale]])) as Record<CategoryId, string>;
  return (
    <>
      <JsonLd data={projectsLd(locale)} />
      <section className="wrap page-head">
        <Crumbs home={HOME_LABEL[locale]} homeHref={`/${locale}`} items={[{ name: t.meta.projectsTitle }]} />
        <Wp label={t.projects.label} />
        <h1 data-split="">
          <span className="ln">
            <span>
              {t.projects.title}
              <sup className="num">({PROJECTS.length})</sup>
            </span>
          </span>
        </h1>
        <p data-r="">{t.projects.intro}</p>
      </section>
      <section className="wrap" style={{ paddingBottom: 120 }}>
        <ProjectsGrid lang={locale} t={t} projects={PROJECTS} cats={cats} />
      </section>
    </>
  );
}
