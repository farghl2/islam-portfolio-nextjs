import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/content/projects";
import { CATEGORIES } from "@/content/projects";
import { SERVICES, type Service } from "@/content/services";
import type { Locale } from "@/i18n/config";
import { getDict } from "@/i18n/dictionary";
import { Arrow, CAT_ICON, Icon } from "./icons";

/** Localized alt text for a project screenshot. */
export function shotAlt(l: Locale, p: Project, extra?: string): string {
  const c = p[l];
  const what = extra ?? (l === "ar" ? "صورة من المشروع" : "screenshot");
  return `${c.title}: ${c.type} (${what})`;
}

/** Which project category belongs to which service, for projects not listed on a service. */
const CAT_SERVICE: Record<string, string> = {
  marketplace: "marketplaces",
  recruitment: "marketplaces",
  commerce: "ecommerce",
  fintech: "marketplaces",
  realestate: "erp-crm",
  ai: "n8n-ai-automation",
};

/** Services that list this project as proof, plus the one that matches its category. */
export function servicesFor(p: Project): Service[] {
  return SERVICES.filter((s) => s.projects.includes(p.id) || CAT_SERVICE[p.cat] === s.slug);
}

/** Cards linking to service pages: icon, title (H3), short description. */
export function ServiceCards({ lang, services }: { lang: Locale; services: Service[] }) {
  // Short card blurb from the home services grid (same order as SERVICES); the meta description is too long for a card.
  const blurbs = getDict(lang).home.services;
  const blurb = (s: Service) => blurbs[SERVICES.indexOf(s)]?.[2] ?? s[lang].description;
  return (
    <ul className="rel-svc">
      {services.map((s) => (
        <li data-r="" key={s.slug}>
          <Link href={`/${lang}/services/${s.slug}`}>
            <span className="svc-ico"><Icon name={s.icon} /></span>
            <span className="rel-svc-body">
              <h3>{s[lang].title}</h3>
              <p>{blurb(s)}</p>
            </span>
            <span className="rel-go" aria-hidden="true"><Arrow /></span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Project cards with their real screenshot, used as visual proof on service pages. */
export function ProjectShots({ lang, projects }: { lang: Locale; projects: Project[] }) {
  return (
    <ul className="rel-proj">
      {projects.map((p) => (
        <li data-r="" key={p.id}>
          <Link href={`/${lang}/projects/${p.id}`}>
            <span className="rel-img">
              {p.img ? (
                <Image src={p.img.src} width={p.img.width} height={p.img.height} alt={shotAlt(lang, p)} title={p[lang].title} sizes="(max-width: 720px) 100vw, 420px" loading="lazy" />
              ) : (
                <span className="rel-ph" aria-hidden="true"><Icon name={CAT_ICON[p.cat]} /></span>
              )}
            </span>
            <span className="rel-body">
              <h3>{p[lang].title}</h3>
              <span className="rel-type">{p[lang].type}</span>
              <span className="chip cat"><Icon name={CAT_ICON[p.cat]} />{CATEGORIES[p.cat][lang]}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
