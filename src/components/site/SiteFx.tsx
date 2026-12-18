"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Page behaviour ported from the prototype: scroll reveals, FAQ accordion,
 * hero crosshair, section rail, stacked project cards and the case-page
 * timeline. Everything is progressive: without JS the content is visible.
 */
export function SiteFx() {
  const pathname = usePathname();

  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const off: (() => void)[] = [];
    const on = <K extends keyof WindowEventMap>(t: K, fn: (e: WindowEventMap[K]) => void, o?: AddEventListenerOptions) => {
      window.addEventListener(t, fn, o);
      off.push(() => window.removeEventListener(t, fn));
    };
    document.documentElement.classList.add("loaded");

    // Reveals
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -10% 0px", threshold: 0.06 },
    );
    document.querySelectorAll("[data-r]:not(.in),[data-split]:not(.in),.wp:not(.in),.schem:not(.in)").forEach((el) => io.observe(el));
    off.push(() => io.disconnect());

    // FAQ accordion
    const onClick = (e: MouseEvent) => {
      const b = (e.target as Element).closest?.(".qa-b");
      if (!b) return;
      const q = b.closest(".qa");
      if (!q) return;
      const open = !q.hasAttribute("open");
      q.toggleAttribute("open", open);
      b.setAttribute("aria-expanded", String(open));
    };
    document.addEventListener("click", onClick);
    off.push(() => document.removeEventListener("click", onClick));

    // Hero crosshair
    const hero = document.querySelector<HTMLElement>(".hero");
    const cross = document.querySelector<HTMLElement>(".cross");
    if (hero && cross) {
      const cx = cross.querySelector<HTMLElement>(".cx")!;
      const cy = cross.querySelector<HTMLElement>(".cy")!;
      const lb = cross.querySelector<HTMLElement>("b")!;
      const move = (e: PointerEvent) => {
        if (e.pointerType !== "mouse") return;
        const r = hero.getBoundingClientRect();
        const x = e.clientX - r.left;
        const y = e.clientY - r.top;
        cx.style.left = `${x}px`;
        cy.style.top = `${y}px`;
        lb.style.left = `${x}px`;
        lb.style.top = `${y}px`;
        lb.textContent = `X ${String(Math.round(x)).padStart(4, "0")} · Y ${String(Math.round(y)).padStart(4, "0")}`;
      };
      hero.addEventListener("pointermove", move);
      off.push(() => hero.removeEventListener("pointermove", move));
    }

    // Home: section observer drives the rail and the header pill
    const ids = ["top", "services", "work", "with", "faq", "contact"];
    const rail = document.getElementById("rail");
    if (hero && rail) {
      const secIO = new IntersectionObserver(
        (es) =>
          es.forEach((e) => {
            if (!e.isIntersecting) return;
            const id = e.target.id;
            const k = ids.indexOf(id);
            rail.querySelectorAll("a").forEach((a, i) => {
              a.classList.toggle("active", i === k);
              a.classList.toggle("passed", i < k);
            });
            const key = ["services", "work", "with", "faq"].includes(id) ? id : null;
            window.dispatchEvent(new CustomEvent("navkey", { detail: key }));
          }),
        { rootMargin: "-45% 0px -50% 0px" },
      );
      ids.forEach((id) => {
        const el = document.getElementById(id);
        if (el) secIO.observe(el);
      });
      off.push(() => secIO.disconnect());
    }

    const steps = document.getElementById("steps");
    const shot = document.querySelector<HTMLImageElement>(".hero-shot .frame-view img");
    const onScroll = () => {
      if (rail) {
        const h = document.documentElement.scrollHeight - innerHeight;
        const p = h > 0 ? scrollY / h : 0;
        const line = rail.querySelector<HTMLElement>(".rail-line");
        const fill = rail.querySelector<HTMLElement>(".rail-fill");
        if (line && fill) fill.style.height = `${line.offsetHeight * p}px`;
      }
      // Stacked cards shrink as the next one slides over
      if (innerWidth > 920 && !reduce) {
        const cards = [...document.querySelectorAll<HTMLElement>(".deck .card")];
        cards.forEach((c, i) => {
          const n = cards[i + 1];
          if (!n) {
            c.style.transform = "";
            return;
          }
          const d = n.getBoundingClientRect().top - c.getBoundingClientRect().top;
          const k = Math.min(Math.max(1 - d / c.offsetHeight, 0), 1);
          c.style.transform = `scale(${1 - k * 0.06})`;
          c.style.filter = `saturate(${1 - k * 0.6})`;
        });
      }
      // Case page: screenshot parallax and the use-case timeline
      if (shot && !reduce) {
        const r = shot.parentElement!.getBoundingClientRect();
        const k = Math.min(Math.max((innerHeight - r.top) / (innerHeight + r.height), 0), 1);
        shot.style.transform = `translateY(${-k * 15}%)`;
      }
      if (steps) {
        const fill = steps.querySelector<HTMLElement>(".flow-fill");
        const lr = steps.getBoundingClientRect();
        const mid = innerHeight * 0.6;
        if (fill) fill.style.height = `${Math.min(Math.max(mid - lr.top - 22, 0), lr.height - 44)}px`;
        steps.querySelectorAll(".step").forEach((s) => {
          s.classList.toggle("on", s.getBoundingClientRect().top + 22 < mid);
        });
      }
    };
    on("scroll", onScroll, { passive: true });
    on("resize", onScroll);
    onScroll();

    return () => off.forEach((f) => f());
  }, [pathname]);

  return null;
}
