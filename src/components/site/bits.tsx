import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Img } from "@/content/projects";
import { Icon } from "./icons";

/** Waypoint label: dot, small caps label, growing bar. */
export function Wp({ label, num }: { label: string; num?: boolean }) {
  return (
    <div className="wp">
      <i />
      <span className={num ? "label num" : "label"}>{label}</span>
      <span className="bar" />
    </div>
  );
}

/** Heading whose lines slide up when revealed. */
export function Split({ as: Tag = "h2", className, children }: { as?: "h1" | "h2"; className?: string; children: string }) {
  return (
    <Tag className={className} data-split="">
      {children.split("\n").map((l, i) => (
        <span className="ln" key={i}>
          <span>{l}</span>
        </span>
      ))}
    </Tag>
  );
}

export function SecTop({ label, title, children }: { label: string; title: string; children?: ReactNode }) {
  return (
    <div className="sec-top">
      <div>
        <Wp label={label} />
        <Split className="h2">{title}</Split>
      </div>
      {children}
    </div>
  );
}

/** Browser-style frame around a screenshot or a schematic. */
export function Frame({
  bar,
  img,
  alt,
  sizes,
  priority,
  children,
  className = "frame",
  badge,
}: {
  bar: string;
  img?: Img;
  alt?: string;
  sizes?: string;
  priority?: boolean;
  children?: ReactNode;
  className?: string;
  badge?: ReactNode;
}) {
  return (
    <div className={className}>
      {badge}
      <div className="frame-bar">
        <i />
        <i />
        <i />
        <span>{bar}</span>
      </div>
      {img ? (
        <div className="frame-view">
          <Image src={img.src} width={img.width} height={img.height} alt={alt ?? bar} title={alt ?? bar} sizes={sizes ?? "(max-width: 920px) 100vw, 640px"} priority={priority} />
        </div>
      ) : (
        children
      )}
    </div>
  );
}

export type Crumb = { name: string; href?: string };

/** Visible breadcrumb that always starts with "Home" (matches BreadcrumbList JSON-LD). */
export function Crumbs({ home, homeHref, items }: { home: string; homeHref: string; items: Crumb[] }) {
  return (
    <nav className="crumb" aria-label="Breadcrumb" data-r="">
      <ol>
        <li>
          <Link href={homeHref}>
            <Icon name="home" />
            {home}
          </Link>
        </li>
        {items.map((c, i) => (
          <li key={i}>
            <span className="crumb-sep" aria-hidden="true">/</span>
            {c.href && i < items.length - 1 ? <Link href={c.href}>{c.name}</Link> : <span aria-current="page">{c.name}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
