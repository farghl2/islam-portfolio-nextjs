import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Icon } from "@/components/site/icons";
import { JsonLd, postLd } from "@/components/site/seo";
import { allPosts, getPost, readMinutes, translationOf } from "@/content/blog";
import { isLocale, url, WHATSAPP } from "@/i18n/config";
import { getDict } from "@/i18n/dictionary";
import { BLOG_UI, fmtDate, readTime } from "@/content/blog-ui";
import { HOME_LABEL, pageMeta } from "@/i18n/meta";
import { Crumbs } from "@/components/site/bits";
import { ServiceCards } from "@/components/site/Related";
import { SERVICES } from "@/content/services";

export const dynamicParams = false;
export function generateStaticParams() {
  // A placeholder keeps the route valid while a language has no posts yet; it renders a 404.
  const ps = allPosts().map((p) => ({ locale: p.lang, slug: p.slug }));
  return ps.length ? ps : [{ locale: "en", slug: "_" }];
}

export async function generateMetadata({ params }: PageProps<"/[locale]/blog/[slug]">): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const p = getPost(locale, slug);
  if (!p) return {};
  const tr = translationOf(p);
  const languages: Record<string, string> = { [p.lang]: url(p.lang, `/blog/${p.slug}`) };
  if (tr) languages[tr.lang] = url(tr.lang, `/blog/${tr.slug}`);
  languages["x-default"] = languages.en ?? languages[p.lang];
  return pageMeta({
    locale,
    path: `/blog/${slug}`,
    title: p.title,
    socialTitle: p.title,
    description: p.description,
    type: "article",
    keywords: p.tags,
    card: { eyebrow: `Blog · ${p.date}`, title: (p.lang === "en" ? p : tr?.lang === "en" ? tr : null)?.title ?? "Islam Farghl · Blog" },
    alternates: { canonical: url(locale, `/blog/${slug}`), languages },
    article: { publishedTime: p.date, tags: p.tags },
  });
}

export default async function PostPage({ params }: PageProps<"/[locale]/blog/[slug]">) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const p = getPost(locale, slug);
  if (!p) notFound();
  const u = BLOG_UI[locale];
  const t = getDict(locale);
  const tr = translationOf(p);
  return (
    <article className="wrap post">
      <JsonLd data={postLd(p)} />
      <Crumbs home={HOME_LABEL[locale]} homeHref={`/${locale}`} items={[{ name: u.nav, href: `/${locale}/blog` }, { name: p.title }]} />
      <header>
        <h1>{p.title}</h1>
        <p className="post-meta">
          <time dateTime={p.date}>{fmtDate(locale, p.date)}</time> · {readTime(locale, readMinutes(p))} · {t.name}
        </p>
      </header>
      <div className="post-body">
        {p.blocks.map((b, i) =>
          b.type === "h2" ? (
            <h2 key={i}>{b.text}</h2>
          ) : b.type === "ul" ? (
            <ul key={i}>{b.items.map((x, j) => <li key={j}>{x}</li>)}</ul>
          ) : (
            <p key={i}>{b.text}</p>
          ),
        )}
      </div>
      <footer className="post-foot">
        {p.tags.length > 0 && <p className="post-tags">{p.tags.map((x) => <span key={x}>{x}</span>)}</p>}
        <p className="post-links">
          {tr && <Link href={`/${tr.lang}/blog/${tr.slug}`} hrefLang={tr.lang} lang={tr.lang}>{u.other}</Link>}
          {p.source && <a href={p.source} target="_blank" rel="noopener"><Icon name="linkedin" />{u.source}</a>}
        </p>
        <a className="btn btn-solid" href={WHATSAPP} target="_blank" rel="noopener"><Icon name="whatsapp" />{t.cta}</a>
      </footer>
      <section className="post-rel" aria-labelledby="rel-svc">
        <h2 id="rel-svc">{locale === "ar" ? "خدمات مرتبطة" : "Related services"}</h2>
        <ServiceCards lang={locale} services={SERVICES} />
      </section>
    </article>
  );
}
