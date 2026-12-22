import { type NextRequest, NextResponse } from "next/server";

const LOCALES = ["en", "ar"];

/** Picks /ar for Arabic browsers, /en for everyone else. */
function pick(req: NextRequest) {
  const al = req.headers.get("accept-language") || "";
  const langs = al
    .split(",")
    .map((p) => {
      const [tag, q] = p.trim().split(";q=");
      return { tag: tag.toLowerCase(), q: q ? Number(q) : 1 };
    })
    .sort((a, b) => b.q - a.q);
  for (const { tag } of langs) {
    const base = tag.split("-")[0];
    if (LOCALES.includes(base)) return base;
  }
  return "en";
}

export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (LOCALES.some((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`))) return;
  const url = req.nextUrl.clone();
  url.pathname = `/${pick(req)}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url, 307);
}

export const config = {
  // Skip Next internals, metadata routes and any file with an extension.
  matcher: ["/((?!_next|api|og|sitemap.xml|robots.txt|llms.txt|feed.xml|.*\\..*).*)"],
};
