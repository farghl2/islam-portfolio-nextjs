import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Crumbs, Split, Wp } from "@/components/site/bits";
import { Arrow, Icon } from "@/components/site/icons";
import { ProjectShots } from "@/components/site/Related";
import { aboutLd, JsonLd } from "@/components/site/seo";
import { ABOUT, EDUCATION, SKILLS } from "@/content/about";
import { PROJECTS } from "@/content/projects";
import { CV, GITHUB, isLocale, LINKEDIN, WHATSAPP } from "@/i18n/config";
import { getDict } from "@/i18n/dictionary";
import { HOME_LABEL, pageMeta } from "@/i18n/meta";

export async function generateMetadata({ params }: PageProps<"/[locale]/about">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const a = ABOUT[locale];
  return pageMeta({
    locale,
    path: "/about",
    title: a.metaTitle,
    absoluteTitle: true,
    socialTitle: a.metaTitle,
    description: a.description,
    keywords:
      locale === "ar"
        ? ["إسلام فرغل", "مهندس برمجيات", "مطور برمجيات", "مطور Full-Stack", "مبرمج Next.js", "مطور Backend"]
        : ["Islam Farghl", "Islam Mohamed Farghl", "software engineer", "full-stack engineer", "Next.js developer", "NestJS developer"],
    card: { eyebrow: "About", title: "Islam Farghl", sub: "Full-Stack Software Engineer · Cairo, Egypt" },
  });
}

function Side({ n, icon, title }: { n: string; icon: string; title: string }) {
  return (
    <div className="side">
      <span className="sec-ico"><Icon name={icon} /></span>
      <Wp label={n} num />
      <h2>{title}</h2>
    </div>
  );
}

export default async function AboutPage({ params }: PageProps<"/[locale]/about">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDict(locale);
  const a = ABOUT[locale];
  const byCompany = (co: string) => PROJECTS.filter((p) => p.company && co.toLowerCase().startsWith(p.company.toLowerCase()));

  return (
    <>
      <JsonLd data={aboutLd(locale)} />
      <section className="wrap case-head about-head">
        <div>
          <Crumbs home={HOME_LABEL[locale]} homeHref={`/${locale}`} items={[{ name: a.label }]} />
          <Split as="h1">{a.h1}</Split>
          {a.intro.map((p, i) => (
            <p className="case-sum" data-r="" key={i}>{p}</p>
          ))}
          <div className="svc-cta" data-r="">
            <a className="btn btn-solid" href={CV} download>
              <Icon name="download" />
              {a.cv}
            </a>
            <a className="btn btn-ghost" href={WHATSAPP} target="_blank" rel="noopener">
              <Icon name="whatsapp" />
              {a.hire}
            </a>
          </div>
        </div>
        <figure className="about-photo">
          <Image src="/hero-bg.webp" width={1024} height={952} alt={`${t.name} · ${t.role}`} title={t.name} priority sizes="(max-width: 900px) 100vw, 420px" />
        </figure>
        <dl className="facts" data-r="">
          {a.facts.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <div className="wrap">
        <section className="case-sec">
          <Side n="01" icon="briefcase" title={a.xpT} />
          <div className="xp-list">
            {t.home.xp.map((r) => (
              <article className="xp-item" data-r="" key={r.co}>
                <header>
                  <h3>{r.role}</h3>
                  <span className="num">{r.when}</span>
                </header>
                <p className="xp-co">{r.co}</p>
                {byCompany(r.co).length > 0 && (
                  <p className="xp-proj">
                    <span>{a.xpProjects}:</span>{" "}
                    {byCompany(r.co).map((p, i) => (
                      <span key={p.id}>
                        {i > 0 && " · "}
                        <Link href={`/${locale}/projects/${p.id}`}>{p[locale].title}</Link>
                      </span>
                    ))}
                  </p>
                )}
              </article>
            ))}
          </div>
        </section>

        <section className="case-sec">
          <Side n="02" icon="cpu" title={a.skillsT} />
          <div className="skill-groups">
            {SKILLS.map((g) => (
              <div data-r="" key={g.en}>
                <h3>{g[locale]}</h3>
                <ul>{g.items.map((x) => <li key={x}>{x}</li>)}</ul>
              </div>
            ))}
          </div>
        </section>

        <section className="case-sec">
          <Side n="03" icon="layers" title={a.workT} />
          <div>
            <ProjectShots lang={locale} projects={PROJECTS.filter((p) => p.featured)} />
            <p style={{ marginTop: 20 }}>
              <Link className="btn btn-ghost" href={`/${locale}/projects`}>
                {t.home.all} <Arrow />
              </Link>
            </p>
          </div>
        </section>

        <section className="case-sec">
          <Side n="04" icon="building" title={a.eduT} />
          <div className="xp-item" data-r="">
            <header>
              <h3>{EDUCATION.degree[locale]}</h3>
              <span className="num">{EDUCATION.when}</span>
            </header>
            <p className="xp-co">{EDUCATION.school[locale]}</p>
          </div>
        </section>

        <section className="case-sec">
          <Side n="05" icon="check" title={a.openT} />
          <div>
            <ul className="open-list">{a.open.map((x) => <li data-r="" key={x}>{x}</li>)}</ul>
            <p className="soc-row">
              <a href={LINKEDIN} target="_blank" rel="noopener me"><Icon name="linkedin" />LinkedIn</a>
              <a href={GITHUB} target="_blank" rel="noopener me"><Icon name="github" />GitHub</a>
              <a href={CV} download><Icon name="download" />{a.cv}</a>
            </p>
          </div>
        </section>
      </div>
    </>
  );
}
