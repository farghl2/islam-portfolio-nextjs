"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { CategoryId, Project } from "@/content/projects";
import type { Locale } from "@/i18n/config";
import type { Dict } from "@/i18n/dictionary";
import { Flow } from "./Flow";
import { Arrow, CAT_ICON, Icon } from "./icons";
import { logoSrc } from "./logos";

type Props = {
  lang: Locale;
  t: Dict;
  projects: Project[];
  cats: Record<CategoryId, string>;
};

export function ProjectsGrid({ lang, t, projects, cats }: Props) {
  const tp = t.projects;
  // Static HTML lists every project; ?cat= is applied after hydration.
  const [filter, setFilter] = useState<string>("all");
  const [view, setView] = useState<"grid" | "list">("grid");
  const grid = useRef<HTMLDivElement>(null);
  const before = useRef<Map<Element, DOMRect> | null>(null);

  const counts: Record<string, number> = { all: projects.length };
  projects.forEach((p) => (counts[p.cat] = (counts[p.cat] || 0) + 1));
  const visible = (p: Project) => filter === "all" || p.cat === filter;

  // FLIP: remember tile positions before a filter change, animate after it.
  const choose = (k: string) => {
    if (grid.current) before.current = new Map([...grid.current.children].map((el) => [el, el.getBoundingClientRect()]));
    setFilter(k);
    const u = new URL(location.href);
    if (k === "all") u.searchParams.delete("cat");
    else u.searchParams.set("cat", k);
    history.replaceState(history.state, "", u);
  };

  useEffect(() => {
    const c = new URLSearchParams(location.search).get("cat");
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time sync from the URL
    if (c && c in cats) setFilter(c);
  }, [cats]);

  useLayoutEffect(() => {
    const first = before.current;
    before.current = null;
    if (!first || !grid.current || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    [...grid.current.children].forEach((el) => {
      if ((el as HTMLElement).hidden) return;
      el.classList.add("in");
      const a = first.get(el);
      const b = el.getBoundingClientRect();
      if (!a || a.width === 0) {
        el.animate([{ opacity: 0, transform: "scale(.96)" }, { opacity: 1, transform: "none" }], { duration: 450, easing: "cubic-bezier(.2,.7,.1,1)" });
        return;
      }
      const dx = a.left - b.left;
      const dy = a.top - b.top;
      if (dx || dy) el.animate([{ transform: `translate(${dx}px,${dy}px)` }, { transform: "none" }], { duration: 600, easing: "cubic-bezier(.2,.7,.1,1)" });
    });
  }, [filter]);

  // Tiles revealed by a filter change should not wait for the scroll observer.
  useEffect(() => {
    grid.current?.querySelectorAll(".tile:not([hidden])").forEach((el) => {
      if (el.getBoundingClientRect().top < innerHeight) el.classList.add("in");
    });
  }, [filter, view]);

  const switchView = (v: "grid" | "list") => {
    const go = () => setView(v);
    const d = document as Document & { startViewTransition?: (cb: () => void) => void };
    if (d.startViewTransition && !matchMedia("(prefers-reduced-motion: reduce)").matches) d.startViewTransition(go);
    else go();
  };

  const keys = ["all", ...(Object.keys(cats) as CategoryId[])].filter((k) => counts[k]);

  return (
    <>
      <div className="filters" role="toolbar" aria-label="Filter">
        {keys.map((k) => (
          <button type="button" key={k} data-cat={k} aria-pressed={k === filter} onClick={(e) => {
              choose(k);
              e.currentTarget.scrollIntoView({ behavior: "smooth", inline: "nearest", block: "nearest" });
            }}>
            <Icon name={k === "all" ? "layers" : CAT_ICON[k as CategoryId]} />
            {k === "all" ? tp.all : cats[k as CategoryId]} <sup className="num">{counts[k]}</sup>
          </button>
        ))}
        <div className="view-t">
          <button type="button" aria-pressed={view === "grid"} onClick={() => switchView("grid")}>
            <Icon name="dashboard" />
            {tp.grid}
          </button>
          <button type="button" aria-pressed={view === "list"} onClick={() => switchView("list")}>
            <Icon name="layers" />
            {tp.list}
          </button>
        </div>
      </div>
      <div className={view === "list" ? "grid list" : "grid"} id="grid" ref={grid}>
        {projects.map((p, i) => {
          const c = p[lang];
          return (
            <Link className="tile" href={`/${lang}/projects/${p.id}`} key={p.id} data-r="" hidden={!visible(p)} style={{ transitionDelay: `${(i % 2) * 80}ms` }}>
              <span className="l-only num">{String(i + 1).padStart(2, "0")}</span>
              <div className="frame">
                {p.featured && <span className="chip feat">{tp.featured}</span>}
                <div className="frame-bar">
                  <i />
                  <i />
                  <i />
                  <span>{p.domain || tp.schematic}</span>
                </div>
                {p.img ? (
                  <div className="frame-view">
                    <Image src={p.img.src} width={p.img.width} height={p.img.height} alt={`${c.title}: ${c.type}`} title={c.title} sizes="(max-width: 820px) 100vw, 600px" />
                  </div>
                ) : (
                  <div className="schem">
                    <Flow t={t.flow} />
                  </div>
                )}
              </div>
              <div className="tile-info">
                <h2>{c.title}</h2>
                <p className="cat" style={{ display: "flex" }}>
                  <Icon name={CAT_ICON[p.cat]} />
                  <span>
                    {c.type} · <span style={{ color: "var(--faint)" }}>{p.company === "Personal" ? tp.personal : p.company || "—"}</span>
                  </span>
                </p>
                <div className="tile-logos">
                  {p.stack.slice(0, 5).map((n) => {
                    const src = logoSrc(n);
                    // eslint-disable-next-line @next/next/no-img-element
                    return src ? <img key={n} src={src} alt={`${n} logo`} title={n} width={22} height={22} loading="lazy" decoding="async" /> : null;
                  })}
                </div>
                <span className="l-only">{cats[p.cat]}</span>
                <span className="go" aria-hidden="true">
                  <Arrow />
                </span>
              </div>
            </Link>
          );
        })}
      </div>
      {projects.every((p) => !visible(p)) && <p className="empty">{tp.empty}</p>}
    </>
  );
}
