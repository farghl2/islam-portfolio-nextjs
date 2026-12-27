import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { Crumbs } from "@/components/site/bits";
import { PRIVACY, PRIVACY_UPDATED } from "@/content/privacy";
import { isLocale } from "@/i18n/config";
import { HOME_LABEL, pageMeta } from "@/i18n/meta";

export async function generateMetadata({ params }: PageProps<"/[locale]/privacy">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = PRIVACY[locale];
  return pageMeta({
    locale,
    path: "/privacy",
    title: t.title,
    description: t.description,
    card: { eyebrow: "Privacy", title: "Privacy Policy", sub: "farghl.com" },
  });
}

/** Turn the URLs and the email address in a sentence into links. */
function linkify(text: string): ReactNode[] {
  return text.split(/(https?:\/\/\S+|[\w.+-]+@[\w-]+\.[\w.]+)/g).map((part, i) => {
    if (/^https?:\/\//.test(part)) return <a key={i} href={part} target="_blank" rel="noopener" dir="ltr">{part.replace(/^https?:\/\//, "")}</a>;
    if (/@/.test(part) && /^[\w.+-]+@/.test(part)) return <a key={i} href={`mailto:${part}`} dir="ltr">{part}</a>;
    return part;
  });
}

export default async function PrivacyPage({ params }: PageProps<"/[locale]/privacy">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = PRIVACY[locale];
  return (
    <article className="wrap post">
      <Crumbs home={HOME_LABEL[locale]} homeHref={`/${locale}`} items={[{ name: t.label }]} />
      <header>
        <h1>{t.title}</h1>
        <p className="post-meta">
          <time dateTime={PRIVACY_UPDATED}>{t.updated}</time>
        </p>
      </header>
      <div className="post-body">
        <p>{t.intro}</p>
        {t.blocks.map((b) => (
          <section key={b.h}>
            <h2>{b.h}</h2>
            {b.p?.map((x, i) => <p key={i}>{linkify(x)}</p>)}
            {b.ul && <ul>{b.ul.map((x, i) => <li key={i}>{linkify(x)}</li>)}</ul>}
          </section>
        ))}
      </div>
    </article>
  );
}
