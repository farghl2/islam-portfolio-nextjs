import Link from "next/link";
import { PROJECTS } from "@/content/projects";
import { SERVICES } from "@/content/services";
import { CV, EMAIL, GITHUB, LINKEDIN, other, TIKTOK, WHATSAPP } from "@/i18n/config";
import { HOME_LABEL } from "@/i18n/meta";
import type { Dict } from "@/i18n/dictionary";
import { CopyEmail } from "./CopyEmail";
import { Icon } from "./icons";
import { LogoMark } from "./LogoMark";

const F = {
  en: { pages: "Pages", about: "About", blog: "Blog", allProjects: "All projects", email: "Email", privacy: "Privacy Policy", rights: "All rights reserved.", made: "Built with Next.js · Arabic & English" },
  ar: { pages: "الصفحات", about: "عنّي", blog: "المدونة", allProjects: "كل المشاريع", email: "الإيميل", privacy: "سياسة الخصوصية", rights: "جميع الحقوق محفوظة.", made: "مبني بـ Next.js · عربي وإنجليزي" },
};

export function Contact({ t, lang }: { t: Dict; lang: "en" | "ar" }) {
  const c = t.contact;
  return (
    <footer className="contact" id="contact">
      <div className="grid-sheet" aria-hidden="true" />
      <div className="wrap">
        <p className="label" data-r>{c.label}</p>
        <h2 data-r>
          {c.title[0]}
          <br />
          {c.title[1]}
        </h2>
        <p className="sub" data-r>{c.sub}</p>
        <div className="c-acts" data-r>
          <a className="btn c-wa" href={WHATSAPP} target="_blank" rel="noopener">
            <Icon name="whatsapp" />
            {c.wa}
          </a>
          <a className="btn c-mail" href={`mailto:${EMAIL}`}>
            <Icon name="mail" />
            <span className="ltr">{EMAIL}</span>
          </a>
          <CopyEmail label={c.copy} done={c.copied} />
        </div>
        <div className="foot-grid">
          <div className="foot-col foot-about">
            <Link className="foot-brand" href={`/${lang}`}>
              <LogoMark size={32} light />
              <span>
                <b>{t.name}</b>
                <small>{t.role} · {c.place}</small>
              </span>
            </Link>
            <p>{t.meta.description}</p>
          </div>
          <nav className="foot-col" aria-labelledby="f-svc">
            <h3 id="f-svc">{t.nav.services}</h3>
            <ul>
              {SERVICES.map((s) => (
                <li key={s.slug}><Link href={`/${lang}/services/${s.slug}`}>{s[lang].title}</Link></li>
              ))}
            </ul>
          </nav>
          <nav className="foot-col" aria-labelledby="f-work">
            <h3 id="f-work">{t.nav.work}</h3>
            <ul>
              {PROJECTS.filter((p) => p.featured).slice(0, 5).map((p) => (
                <li key={p.id}><Link href={`/${lang}/projects/${p.id}`}>{p[lang].title}</Link></li>
              ))}
              <li><Link href={`/${lang}/projects`}>{F[lang].allProjects}</Link></li>
            </ul>
          </nav>
          <nav className="foot-col" aria-labelledby="f-pages">
            <h3 id="f-pages">{F[lang].pages}</h3>
            <ul>
              <li><Link href={`/${lang}`}>{HOME_LABEL[lang]}</Link></li>
              <li><Link href={`/${lang}/about`}>{F[lang].about}</Link></li>
              <li><Link href={`/${lang}/blog`}>{F[lang].blog}</Link></li>
              <li><Link href={`/${lang}/privacy`}>{F[lang].privacy}</Link></li>
              <li><Link href={`/${lang}#faq`}>{t.nav.faq}</Link></li>
              <li><a href={CV} download>{c.cv}</a></li>
              <li><Link href={`/${other(lang)}`} hrefLang={other(lang)} lang={other(lang)}>{t.langBtn}</Link></li>
            </ul>
          </nav>
          <nav className="foot-col" aria-labelledby="f-contact">
            <h3 id="f-contact">{c.label}</h3>
            <ul className="soc">
              <li><a href={WHATSAPP} target="_blank" rel="noopener"><Icon name="whatsapp" />{c.wa}</a></li>
              <li><a href={`mailto:${EMAIL}`}><Icon name="mail" />{F[lang].email}</a></li>
              <li><a href={LINKEDIN} target="_blank" rel="noopener me"><Icon name="linkedin" />LinkedIn</a></li>
              <li><a href={GITHUB} target="_blank" rel="noopener me"><Icon name="github" />GitHub</a></li>
              <li><a href={TIKTOK} target="_blank" rel="noopener me"><Icon name="tiktok" />TikTok</a></li>
            </ul>
          </nav>
        </div>
        <div className="foot">
          <span>© {new Date().getFullYear()} {t.name}. {F[lang].rights}</span>
          <span>{F[lang].made}</span>
        </div>
      </div>
    </footer>
  );
}
