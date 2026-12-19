import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Split, Wp } from "@/components/site/bits";
import { Arrow, CAT_ICON, Icon } from "@/components/site/icons";
import { JsonLd, serviceLd } from "@/components/site/seo";
import { CATEGORIES, getProject } from "@/content/projects";
import { getService, SERVICES } from "@/content/services";
import { alternates, isLocale, LOCALES, WHATSAPP } from "@/i18n/config";
import { getDict } from "@/i18n/dictionary";

export const dynamicParams = false;
export function generateStaticParams() {
  return LOCALES.flatMap((locale) => SERVICES.map((s) => ({ locale, slug: s.slug })));
}

const UI = {
  en: { label: "Service", build: "What I build", proof: "Related projects", faq: "Questions", cta: "Start a project", other: "Other services" },
  ar: { label: "خدمة", build: "ببني إيه", proof: "مشاريع في نفس المجال", faq: "أسئلة", cta: "ابدأ مشروع", other: "خدمات تانية" },
};

export async function generateMetadata({ params }: PageProps<"/[locale]/services/[slug]">): Promise<Metadata> {
  const { locale, slug } = await params;
  const s = getService(slug);
  if (!isLocale(locale) || !s) return {};
  const c = s[locale];
  return {
    title: c.metaTitle,
    description: c.description,
    alternates: alternates(locale, `/services/${slug}`),
    openGraph: { title: `${c.metaTitle} · ${getDict(locale).name}`, description: c.description, url: `/${locale}/services/${slug}` },
  };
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

  return (
    <>
      <JsonLd data={serviceLd(locale, s)} />
      <section className="wrap case-head">
        <nav className="crumb" aria-label="Breadcrumb" data-r="">
          <Link href={`/${locale}#services`} style={{ display: "inline-flex", gap: 6, alignItems: "center" }}>
            <Icon name={s.icon} />
            {t.nav.services}
          </Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{c.title}</span>
        </nav>
        <Split as="h1">{c.h1}</Split>
        <p className="case-sum" data-r="">{c.description}</p>
        <div className="svc-cta" data-r="">
          <a className="btn btn-solid" href={WHATSAPP} target="_blank" rel="noopener">
            <Icon name="whatsapp" />
            {u.cta} <Arrow />
          </a>
        </div>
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

        <section className="case-sec">
          <Side n="02" icon="layers" title={u.proof} />
          <ul className="svc-proj">
            {projects.map((p) => (
              <li data-r="" key={p.id}>
                <Link href={`/${locale}/projects/${p.id}`}>
                  <Icon name={CAT_ICON[p.cat]} />
                  <span>
                    <b>{p[locale].title}</b>
                    <small>{p[locale].type} · {CATEGORIES[p.cat][locale]}</small>
                  </span>
                  <Arrow />
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="case-sec">
          <Side n="03" icon="help" title={u.faq} />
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
          <Side n="04" icon="dashboard" title={u.other} />
          <ul className="svc-proj">
            {SERVICES.filter((x) => x.slug !== slug).map((x) => (
              <li data-r="" key={x.slug}>
                <Link href={`/${locale}/services/${x.slug}`}>
                  <Icon name={x.icon} />
                  <span><b>{x[locale].title}</b></span>
                  <Arrow />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
