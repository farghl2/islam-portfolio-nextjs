import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans_Arabic, Outfit } from "next/font/google";
import { notFound } from "next/navigation";
import "../site.css";
import { Contact } from "@/components/site/Contact";
import { Header } from "@/components/site/Header";
import { SiteFx } from "@/components/site/SiteFx";
import { dirOf, isLocale, LOCALES, SITE_URL } from "@/i18n/config";
import { getDict } from "@/i18n/dictionary";
import { KEYWORDS, pageMeta } from "@/i18n/meta";

const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit", display: "swap" });
const plex = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plex-ar",
  display: "swap",
});

export const dynamicParams = false;
export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export const viewport: Viewport = { themeColor: "#F8FAFC", colorScheme: "light" };

export async function generateMetadata({ params }: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getDict(locale);
  return {
    ...pageMeta({ locale, description: t.meta.description, keywords: KEYWORDS.home[locale] }),
    metadataBase: new URL(SITE_URL),
    title: { default: t.meta.title, template: `%s · ${t.name}` },
    applicationName: t.name,
    authors: [{ name: "Islam Farghl", url: SITE_URL }],
    creator: "Islam Farghl",
    category: "technology",
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
    icons: {
      icon: [
        { url: "/favicon.svg", type: "image/svg+xml" },
        { url: "/favicon.ico", sizes: "any" },
      ],
      apple: "/apple-touch-icon.png",
    },
    formatDetection: { telephone: false },
    other: { "google-adsense-account": "ca-pub-3229869387551168" },
  };
}

// Adds .js before paint so reveal styles apply, and .loaded on the next frames
// so the hero entrance runs even before React hydrates.
const BOOT = `(function(d){d.classList.add('js');addEventListener('DOMContentLoaded',function(){requestAnimationFrame(function(){requestAnimationFrame(function(){d.classList.add('loaded')})})})})(document.documentElement)`;

// Google Analytics 4: page views and the site's default events. Not loaded on localhost, so local testing is not counted.
const GA = `if(!/^(localhost|127\\.0\\.0\\.1)$/.test(location.hostname)){window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','G-ZVBLLPVJKV')}`;

export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDict(locale);
  return (
    <html lang={locale} dir={dirOf(locale)} className={`${outfit.variable} ${plex.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: BOOT }} />
        {/* Google Analytics 4 (property "Islam Farghl Portfolio", stream www.farghl.com) */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-ZVBLLPVJKV" />
        <script dangerouslySetInnerHTML={{ __html: GA }} />
        {/* Google AdSense */}
        <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3229869387551168" crossOrigin="anonymous" />
      </head>
      <body>
        <Header lang={locale} t={t} />
        <main id="main">{children}</main>
        <Contact t={t} lang={locale} />
        <SiteFx />
      </body>
    </html>
  );
}
