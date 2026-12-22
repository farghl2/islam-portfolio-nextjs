import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Crumbs, Split, Wp } from "@/components/site/bits";
import { Arrow } from "@/components/site/icons";
import { blogLd, JsonLd } from "@/components/site/seo";
import { postsIn, readMinutes } from "@/content/blog";
import { alternates, isLocale } from "@/i18n/config";
import { BLOG_UI, fmtDate, readTime } from "@/content/blog-ui";
import { HOME_LABEL, KEYWORDS, pageMeta } from "@/i18n/meta";

export async function generateMetadata({ params }: PageProps<"/[locale]/blog">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const u = BLOG_UI[locale];
  return pageMeta({
    locale,
    path: "/blog",
    title: u.metaTitle,
    description: u.metaDescription,
    keywords: KEYWORDS.blog[locale],
    card: { eyebrow: "Blog", title: "Notes on Next.js, NestJS and n8n", sub: "Building ERP, CRM, marketplaces and AI automation." },
    alternates: { ...alternates(locale, "/blog"), types: { "application/rss+xml": "/feed.xml" } },
  });
}

export default async function BlogPage({ params }: PageProps<"/[locale]/blog">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const u = BLOG_UI[locale];
  const posts = postsIn(locale);
  return (
    <section className="wrap case-head blog">
      <JsonLd data={blogLd(locale, posts)} />
      <Crumbs home={HOME_LABEL[locale]} homeHref={`/${locale}`} items={[{ name: u.nav }]} />
      <Wp label={u.nav} />
      <Split as="h1">{u.title}</Split>
      <p className="case-sum" data-r="">{u.lead}</p>
      {posts.length === 0 ? (
        <p className="blog-empty">{u.empty}</p>
      ) : (
        <ul className="post-list">
          {posts.map((p) => (
            <li data-r="" key={p.slug}>
              <Link href={`/${locale}/blog/${p.slug}`}>
                <time dateTime={p.date}>{fmtDate(locale, p.date)}</time>
                <h2>{p.title}</h2>
                <p>{p.description}</p>
                <span className="post-meta">
                  {readTime(locale, readMinutes(p))} <Arrow />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
