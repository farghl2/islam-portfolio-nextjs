import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Flow } from "@/components/site/Flow";
import { Arrow, CAT_ICON, Icon } from "@/components/site/icons";
import { Frame, SecTop, Split, Wp } from "@/components/site/bits";
import { Logo, logoSrc } from "@/components/site/logos";
import { SERVICES } from "@/content/services";
import { JsonLd, homeLd } from "@/components/site/seo";
import { CATEGORIES, getProject, PROJECTS } from "@/content/projects";
import { isLocale, WHATSAPP } from "@/i18n/config";
import { getDict } from "@/i18n/dictionary";

const CLIENTS = ["itashteeb", "employer", "kmc", "propai", "done", "nourborsa", "bariq", "yacht", "reyada", "smartsuq"];
const STACK = ["Next.js", "React", "TypeScript", "NestJS", "Tailwind CSS", "PostgreSQL", "MySQL", "n8n", "Zustand", "Redux", "Angular", "Figma"];
const HERO_LOGOS = ["Next.js", "React", "NestJS", "TypeScript", "PostgreSQL", "n8n"];

export default async function Home({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDict(locale);
  const h = t.home;
  const feat = PROJECTS.filter((p) => p.featured);

  return (
    <>
      <JsonLd data={homeLd(locale)} />
      <nav className="rail" id="rail" aria-label="Sections">
        <span className="rail-line" />
        <span className="rail-fill" />
        {(["top", "services", "work", "with", "faq", "contact"] as const).map((id) => (
          <a key={id} href={`#${id}`}>
            <span>{t.rail[id]}</span>
          </a>
        ))}
      </nav>

      <section className="hero" id="top">
        <div className="grid-sheet" aria-hidden="true" />
        <div className="cross" aria-hidden="true">
          <i className="cx" />
          <i className="cy" />
          <b>X 0000 · Y 0000</b>
        </div>
        <div className="hud">
          <div className="wrap">
            <span className="hud-i"><Icon name="code" />{t.role}</span>
            <span className="hud-i"><Icon name="pin" />{h.hudR}</span>
          </div>
        </div>
        <div className="wrap hero-grid">
          <div>
            <h1 className="name">
              <span className="w"><span>{t.first}</span></span>{" "}
              <span className="w"><span>{t.last}</span></span>
            </h1>
            <div className="hero-low">
              <p className="statement">{h.statement}</p>
              <div className="logos">{HERO_LOGOS.map((n) => <Logo key={n} name={n} />)}</div>
              <div className="hero-actions">
                <a className="btn btn-solid" href={WHATSAPP} target="_blank" rel="noopener">
                  <Icon name="whatsapp" />
                  {t.cta} <Arrow />
                </a>
                <a className="btn btn-ghost" href="#work">
                  <Icon name="layers" />
                  {h.seeWork}
                </a>
              </div>
            </div>
          </div>
          <figure className="portrait" style={{ margin: 0 }}>
            <div className="portrait-box">
              <Image src="/hero-bg.webp" alt={`${t.name} · ${t.role}`} title={`${t.name} · ${t.role}`} width={1024} height={952} priority sizes="(max-width: 900px) 100vw, 460px" />
              <span className="portrait-tag">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/tools-images/nextjslogo.png" alt="Next.js logo" title="Next.js" width={18} height={18} />
                {t.role}
              </span>
            </div>
          </figure>
        </div>
      </section>

      <div className="strip" aria-hidden="true">
        <div className="strip-track">
          {[0, 1].map((k) => (
            <ul key={k}>{h.strip.map((s) => <li key={s}>{s}</li>)}</ul>
          ))}
        </div>
      </div>

      <section className="section" id="services">
        <div className="wrap">
          <SecTop label={h.servL} title={h.servT} />
          <div className="svc-grid">
            {h.services.map(([ic, title, desc], i) => (
              <Link className="svc" href={`/${locale}/services/${SERVICES[i].slug}`} data-r="" style={{ transitionDelay: `${i * 70}ms` }} key={title}>
                <span className="svc-ico"><Icon name={ic} /></span>
                <h3>{title}</h3>
                <p>{desc}</p>
                <span className="svc-more">{locale === "ar" ? "التفاصيل" : "Details"} <Arrow /></span>
                <span className="svc-line" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="work" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <SecTop label={h.workL} title={h.workT}>
            <Link className="btn btn-solid" href={`/${locale}/projects`} data-r="">
              <Icon name="dashboard" />
              {h.all} <Arrow />
            </Link>
          </SecTop>
          <div className="deck">
            {feat.map((p, i) => {
              const c = p[locale];
              return (
                <article className="card" style={{ top: 96 + i * 14 }} key={p.id}>
                  <div className="card-body">
                    <div className="card-n">
                      <span className="num">{String(i + 1).padStart(2, "0")}</span>
                      <span className="chip cat"><Icon name={CAT_ICON[p.cat]} />{CATEGORIES[p.cat][locale]}</span>
                    </div>
                    <h3>{c.title}</h3>
                    <p className="type">{c.type}</p>
                    <p className="sum clamp">{c.summary}</p>
                    <div className="logos">{p.stack.slice(0, 4).map((n) => <Logo key={n} name={n} sm />)}</div>
                    <div className="card-actions">
                      <Link className="btn btn-solid" href={`/${locale}/projects/${p.id}`}>
                        {h.view} <Arrow />
                      </Link>
                      {p.link && (
                        <a className="btn btn-ghost" href={p.link} target="_blank" rel="noopener">
                          <Icon name="link" />
                          {p.domain}
                        </a>
                      )}
                    </div>
                  </div>
                  {p.schematic ? (
                    <Frame bar="n8n">
                      <div className="schem"><Flow t={t.flow} /></div>
                    </Frame>
                  ) : (
                    <Frame bar={p.domain ?? ""} img={p.img} alt={c.title} />
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section" id="with" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <SecTop label={h.withL} title={h.withT} />
          <div className="xp-cards">
            {h.xp.map((r) => (
              <div className="xp-card" data-r="" key={r.co}>
                <span className={r.m === "R" ? "co-mark alt" : "co-mark"}>{r.m}</span>
                <div>
                  <h3>{r.co}</h3>
                  <span>{r.role}</span>
                </div>
                <em className="num">{r.when}</em>
              </div>
            ))}
          </div>
          <div className="clients" data-r="">
            {CLIENTS.map((id) => {
              const p = getProject(id);
              if (!p) return null;
              return (
                <Link className="client" href={`/${locale}/projects/${id}`} key={id}>
                  <Icon name={CAT_ICON[p.cat]} />
                  <span>{p.en.title}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section" id="stack" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <SecTop label={h.stackL} title={h.stackT} />
          <div className="logo-wall" data-r="">
            {STACK.map((n) => (
              <div className="logo-tile" key={n}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={logoSrc(n) ?? ""} alt={`${n} logo`} title={n} width={34} height={34} loading="lazy" decoding="async" />
                {n}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="faq" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="about">
            <div>
              <Wp label={h.faqL} />
              <Split className="h2">{h.faqT}</Split>
            </div>
            <div className="faq">
              {h.faq.map(([q, a], i) => (
                <div className="qa" data-r="" key={q}>
                  <h3 style={{ margin: 0 }}>
                    <button className="qa-b" type="button" aria-expanded="false" aria-controls={`q${i}`}>
                      <span className="qa-q"><Icon name="help" />{q}</span>
                      <span className="plus" aria-hidden="true" />
                    </button>
                  </h3>
                  <div className="acc" id={`q${i}`} role="region">
                    <div>
                      <p>{a}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
