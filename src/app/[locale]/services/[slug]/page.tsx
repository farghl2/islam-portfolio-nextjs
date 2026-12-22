import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Crumbs, Frame, Split, Wp } from "@/components/site/bits";
import { ProjectShots, ServiceCards, shotAlt } from "@/components/site/Related";
import { Arrow, Icon } from "@/components/site/icons";
import { JsonLd, serviceLd } from "@/components/site/seo";
import { getProject } from "@/content/projects";
import { getService, SERVICES } from "@/content/services";
import { isLocale, LOCALES, WHATSAPP } from "@/i18n/config";
import { getDict } from "@/i18n/dictionary";
import { clampDescription, HOME_LABEL, KEYWORDS, pageMeta } from "@/i18n/meta";

export const dynamicParams = false;
export function generateStaticParams() {
  return LOCALES.flatMap((locale) => SERVICES.map((s) => ({ locale, slug: s.slug })));
}

const UI = {
  en: { label: "Service", build: "What I build", proof: "Related projects", faq: "Questions", cta: "Start a project", other: "Related services" },
  ar: { label: "خدمة", build: "ببني إيه", proof: "مشاريع في نفس المجال", faq: "أسئلة", cta: "ابدأ مشروع", other: "خدمات مرتبطة" },
};

export async function generateMetadata({ params }: PageProps<"/[locale]/services/[slug]">): Promise<Metadata> {
  const { locale, slug } = await params;
  const s = getService(slug);
  if (!isLocale(locale) || !s) return {};
  const c = s[locale];
  return pageMeta({
    locale,
    path: `/services/${slug}`,
    title: c.metaTitle,
    description: clampDescription(c.description),
    keywords: KEYWORDS[slug]?.[locale],
    card: { eyebrow: "Service · Islam Farghl", title: s.en.title, sub: s.en.metaTitle },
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

export default async function ServicePage({ params }: PageProps<"/[locale]/services/[slug]">) {
  const { locale, slug } = await params;
  const s = getService(slug);
  if (!isLocale(locale) || !s) notFound();
  const t = getDict(locale);
  const u = UI[locale];
  const c = s[locale];
  const projects = s.projects.map(getProject).filter((p) => p !== undefined);
  const lead = projects.find((p) => p.img);
  const base = 1 + (c.sections?.length ?? 0);

  return (
    <>
      <JsonLd data={serviceLd(locale, s)} />
      <section className="wrap case-head">
        <Crumbs home={HOME_LABEL[locale]} homeHref={`/${locale}`} items={[{ name: t.nav.services, href: `/${locale}#services` }, { name: c.title }]} />
        <Split as="h1">{c.h1}</Split>
        <p className="case-sum" data-r="">{c.description}</p>
        <div className="svc-cta" data-r="">
          <a className="btn btn-solid" href={WHATSAPP} target="_blank" rel="noopener">
            <Icon name="whatsapp" />
            {u.cta} <Arrow />
          </a>
        </div>
        {lead?.img && (
          <Frame className="hero-shot frame" bar={lead.domain ?? lead[locale].title} img={lead.img} alt={shotAlt(locale, lead)} priority sizes="(max-width: 1240px) 100vw, 1180px" />
        )}
      </section>

      <div className="wrap">
        <section className="case-sec">
          <Side n="01" icon="wrench" title={u.build} />
          <ol className="built">
            {c.build.map((b, i) => (
              <li data-r="" key={i}>
                <span className="num">0{i + 1}</span>
                {b}
              </li>
            ))}
          </ol>
        </section>

        {c.sections?.map((sec, i) => (
          <section className="case-sec" key={sec.h}>
            <Side n={String(i + 2).padStart(2, "0")} icon={sec.icon ?? "layers"} title={sec.h} />
            <div className="svc-text" data-r="">
              {sec.p?.map((x, j) => <p key={j}>{x}</p>)}
              {sec.list && (
                <ol className="built">
                  {sec.list.map((x, j) => (
                    <li key={j}>
                      <span className="num">0{j + 1}</span>
                      {x}
                    </li>
                  ))}
                </ol>
              )}
            </div>
          </section>
        ))}

        <section className="case-sec">
          <Side n={String(base + 1).padStart(2, "0")} icon="layers" title={u.proof} />
          <ProjectShots lang={locale} projects={projects} />
        </section>

        <section className="case-sec">
          <Side n={String(base + 2).padStart(2, "0")} icon="help" title={u.faq} />
          <div className="faq">
            {c.faq.map(([q, a], i) => (
              <div className="qa" data-r="" key={q}>
                <h3 style={{ margin: 0 }}>
                  <button className="qa-b" type="button" aria-expanded="false" aria-controls={`q${i}`}>
                    <span className="qa-q"><Icon name="help" />{q}</span>
                    <span className="plus" aria-hidden="true" />
                  </button>
                </h3>
                <div className="acc" id={`q${i}`} role="region">
                  <div><p>{a}</p></div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="case-sec">
          <Side n={String(base + 3).padStart(2, "0")} icon="dashboard" title={u.other} />
          <ServiceCards lang={locale} services={SERVICES.filter((x) => x.slug !== slug)} />
        </section>
      </div>
    </>
  );
}
