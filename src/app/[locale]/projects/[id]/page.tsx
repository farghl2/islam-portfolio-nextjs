import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Crumbs, Frame, Split, Wp } from "@/components/site/bits";
import { Flow } from "@/components/site/Flow";
import { Arrow, CAT_ICON, Icon, Out } from "@/components/site/icons";
import { Logo } from "@/components/site/logos";
import { ServiceCards, servicesFor, shotAlt } from "@/components/site/Related";
import { JsonLd, projectLd } from "@/components/site/seo";
import { CATEGORIES, getProject, PROJECTS } from "@/content/projects";
import { isLocale, LOCALES, SITE_URL } from "@/i18n/config";
import { getDict } from "@/i18n/dictionary";
import { HOME_LABEL, pageMeta, projectDescription } from "@/i18n/meta";

export const dynamicParams = false;
export function generateStaticParams() {
  return LOCALES.flatMap((locale) => PROJECTS.map((p) => ({ locale, id: p.id })));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/projects/[id]">): Promise<Metadata> {
  const { locale, id } = await params;
  const p = getProject(id);
  if (!isLocale(locale) || !p) return {};
  const c = p[locale];
  const t = getDict(locale);
  return pageMeta({
    locale,
    path: `/projects/${id}`,
    title: `${c.title}: ${c.type}`,
    socialTitle: `${c.title} · ${t.name}`,
    description: projectDescription(locale, c, p.stack),
    type: "article",
    keywords: [c.title, c.type, CATEGORIES[p.cat][locale], ...p.stack.slice(0, 5), t.name],
    ...(p.img ? { images: [{ url: `${SITE_URL}${p.img.src}`, width: p.img.width, height: p.img.height, alt: c.title }] } : {}),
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

export default async function ProjectPage({ params }: PageProps<"/[locale]/projects/[id]">) {
  const { locale, id } = await params;
  const idx = PROJECTS.findIndex((x) => x.id === id);
  if (!isLocale(locale) || idx < 0) notFound();
  const t = getDict(locale);
  const tp = t.project;
  const p = PROJECTS[idx];
  const c = p[locale];
  const nx = PROJECTS[(idx + 1) % PROJECTS.length];
  const actorIx = (name: string) => {
    const i = c.actors.findIndex((a) => a[0] === name);
    return i < 0 ? 3 : i;
  };

  return (
    <>
      <JsonLd data={projectLd(locale, p)} />
      <section className="wrap case-head">
        <Crumbs home={HOME_LABEL[locale]} homeHref={`/${locale}`} items={[{ name: t.nav.work, href: `/${locale}/projects` }, { name: c.title }]} />
        <Split as="h1">{c.title}</Split>
        <p className="case-type" data-r="">{c.type}</p>
        <p className="case-sum" data-r="">{c.summary}</p>
        <dl className="facts" data-r="">
          <div>
            <dt><Icon name="building" />{tp.company}</dt>
            <dd>{p.company === "Personal" ? tp.personal : p.company || "—"}</dd>
          </div>
          <div>
            <dt><Icon name={CAT_ICON[p.cat]} />{tp.cat}</dt>
            <dd>{CATEGORIES[p.cat][locale]}</dd>
          </div>
          <div>
            <dt><Icon name="cpu" />{tp.stack}</dt>
            <dd><span className="logos">{p.stack.slice(0, 3).map((n) => <Logo key={n} name={n} sm />)}</span></dd>
          </div>
          <div>
            <dt><Icon name="globe" />{tp.site}</dt>
            <dd>
              {p.link ? (
                <a className="ulink" href={p.link} target="_blank" rel="noopener" style={{ color: "var(--primary)" }}>
                  {p.domain} <Out />
                </a>
              ) : (
                tp.none
              )}
            </dd>
          </div>
        </dl>
        {p.img ? (
          <Frame className="hero-shot frame" bar={p.domain ?? ""} img={p.img} alt={shotAlt(locale, p)} priority sizes="(max-width: 1240px) 100vw, 1180px" />
        ) : (
          <Frame className="hero-shot frame" bar={t.projects.schematic}>
            <div className="schem" style={{ aspectRatio: "16/8.4" }}>
              <Flow t={t.flow} />
            </div>
          </Frame>
        )}
      </section>

      <div className="wrap">
        <section className="case-sec">
          <Side n="01" icon="alert" title={tp.problem} />
          <p className="problem" data-r="">{c.problem}</p>
        </section>

        <section className="case-sec">
          <Side n="02" icon="users" title={tp.actors} />
          <div className="actors">
            {c.actors.map((a, i) => (
              <div className="actor" data-r="" style={{ transitionDelay: `${i * 80}ms` }} key={a[0]}>
                <div className={`av a${i}`}><Icon name="user" /></div>
                <h3>{a[0]}</h3>
                <span>{a[1]}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="case-sec">
          <Side n="03" icon="route" title={tp.uc} />
          <ol className="flow-steps" id="steps">
            <span className="flow-fill" aria-hidden="true" />
            {c.steps.map((s, i) => (
              <li className="step" key={i}>
                <span className="step-dot num">{i + 1}</span>
                <div className="step-card">
                  <span className="who">
                    <i className={`av a${actorIx(s[0])}`} style={{ width: 9, height: 9, margin: 0 }} />
                    {s[0]}
                  </span>
                  <p>{s[1]}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="case-sec">
          <Side n="04" icon="wrench" title={tp.built} />
          <ol className="built">
            {c.built.map((b, i) => (
              <li data-r="" key={i}>
                <span className="num">0{i + 1}</span>
                {b}
              </li>
            ))}
          </ol>
        </section>

        <section className="case-sec">
          <Side n="05" icon="cpu" title={tp.stackT} />
          <div className="logos" data-r="">{p.stack.map((s) => <Logo key={s} name={s} />)}</div>
        </section>

        {p.img2 && (
          <section className="case-sec">
            <Side n="06" icon="image" title={tp.more} />
            <div className="gallery">
              <div data-r="">
                <Frame bar="dashboard" img={p.img2} alt={shotAlt(locale, p, locale === "ar" ? "لوحة التحكم" : "dashboard")} sizes="(max-width: 880px) 100vw, 800px" />
              </div>
            </div>
          </section>
        )}

        {servicesFor(p).length > 0 && (
          <section className="case-sec">
            <Side n={p.img2 ? "07" : "06"} icon="dashboard" title={locale === "ar" ? "خدمات مرتبطة" : "Related services"} />
            <ServiceCards lang={locale} services={servicesFor(p)} />
          </section>
        )}

        <Link className="next-p" href={`/${locale}/projects/${nx.id}`}>
          <span className="label">{tp.next}</span>
          <strong>
            {nx[locale].title} <Arrow size="0.6em" />
          </strong>
          {nx.img && (
            <Image className="np-img frame" src={nx.img.src} width={nx.img.width} height={nx.img.height} alt={shotAlt(locale, nx)} title={nx[locale].title} sizes="400px" />
          )}
        </Link>
      </div>
    </>
  );
}
