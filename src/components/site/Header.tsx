"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { type Locale, other, WHATSAPP } from "@/i18n/config";
import type { Dict } from "@/i18n/dictionary";
import { Icon } from "./icons";
import { LogoMark } from "./LogoMark";

type Key = "services" | "work" | "with" | "faq";

export function Header({ lang, t }: { lang: Locale; t: Dict }) {
  const pathname = usePathname() || `/${lang}`;
  const headerRef = useRef<HTMLElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);
  const home = `/${lang}`;
  const onProjects = pathname.startsWith(`/${lang}/projects`);

  // Same page in the other language.
  const switchHref = `/${other(lang)}${pathname.replace(/^\/(en|ar)(?=\/|$)/, "")}`;

  // Hide on scroll down, shadow once scrolled.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      const h = headerRef.current;
      if (!h) return;
      h.classList.toggle("scrolled", y > 10);
      h.classList.toggle("hide", y > last && y > 500);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Sliding pill under the active / hovered nav link.
  useEffect(() => {
    const nav = navRef.current;
    const pill = pillRef.current;
    if (!nav || !pill) return;
    const links = [...nav.querySelectorAll<HTMLAnchorElement>("a")];
    let current: HTMLAnchorElement | undefined = onProjects ? links.find((l) => l.dataset.k === "work") : undefined;
    const place = (a?: HTMLAnchorElement) => {
      if (!a) {
        pill.style.opacity = "0";
        return;
      }
      pill.style.opacity = "1";
      pill.style.left = `${a.offsetLeft}px`;
      pill.style.width = `${a.offsetWidth}px`;
    };
    const setKey = (k: Key | null) => {
      current = links.find((l) => l.dataset.k === k);
      links.forEach((l) => l.classList.toggle("active", l === current));
      place(current);
    };
    const enters = links.map((l) => {
      const fn = () => place(l);
      l.addEventListener("mouseenter", fn);
      return [l, fn] as const;
    });
    const leave = () => place(current);
    nav.addEventListener("mouseleave", leave);
    const onKey = (e: Event) => setKey((e as CustomEvent<Key | null>).detail);
    window.addEventListener("navkey", onKey);
    setKey(onProjects ? "work" : null);
    return () => {
      enters.forEach(([l, fn]) => l.removeEventListener("mouseenter", fn));
      nav.removeEventListener("mouseleave", leave);
      window.removeEventListener("navkey", onKey);
    };
  }, [onProjects, lang]);

  return (
    <>
      <a className="skip" href="#main">
        {t.skip}
      </a>
      <header className="header" ref={headerRef}>
        <div className="wrap">
          <div className="header-in">
            <Link className="brand" href={home}>
              <LogoMark size={30} />
              <span>{t.name}</span>
            </Link>
            <nav className="nav" aria-label="Primary" ref={navRef}>
              <span className="nav-pill" aria-hidden="true" ref={pillRef} />
              <a href={`${home}#services`} data-k="services">{t.nav.services}</a>
              <Link href={`${home}/projects`} data-k="work">{t.nav.work}</Link>
              <a href={`${home}#with`} data-k="with">{t.nav.with}</a>
              <a href={`${home}#faq`} data-k="faq">{t.nav.faq}</a>
              <Link href={`${home}/blog`} data-k="blog">{lang === "ar" ? "المدونة" : "Blog"}</Link>
              <Link href={`${home}/about`} data-k="about">{lang === "ar" ? "عنّي" : "About"}</Link>
            </nav>
            <div className="head-r">
              <Link className="lang" href={switchHref} hrefLang={other(lang)} lang={other(lang)} style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
                <Icon name="globe" />
                {t.langBtn}
              </Link>
              <a className="btn btn-solid" href={WHATSAPP} target="_blank" rel="noopener">
                <Icon name="whatsapp" />
                {t.cta}
              </a>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
