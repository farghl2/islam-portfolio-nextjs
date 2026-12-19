import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans_Arabic, Outfit } from "next/font/google";
import { notFound } from "next/navigation";
import "../site.css";
import { Contact } from "@/components/site/Contact";
import { Header } from "@/components/site/Header";
import { SiteFx } from "@/components/site/SiteFx";
import { alternates, dirOf, isLocale, LOCALES, SITE_URL } from "@/i18n/config";
import { getDict } from "@/i18n/dictionary";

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
    metadataBase: new URL(SITE_URL),
    title: { default: t.meta.title, template: `%s · ${t.name}` },
    description: t.meta.description,
    applicationName: t.name,
    authors: [{ name: "Islam Farghl", url: SITE_URL }],
    creator: "Islam Farghl",
    alternates: alternates(locale),
    openGraph: {
      type: "website",
      siteName: t.name,
      title: t.meta.title,
      description: t.meta.description,
      url: `${SITE_URL}/${locale}`,
      locale: locale === "ar" ? "ar_EG" : "en_US",
      alternateLocale: locale === "ar" ? ["en_US"] : ["ar_EG"],
    },
    twitter: { card: "summary_large_image", title: t.meta.title, description: t.meta.description },
    icons: {
      icon: [
        { url: "/favicon.svg", type: "image/svg+xml" },
        { url: "/favicon.ico", sizes: "any" },
      ],
      apple: "/apple-touch-icon.png",
    },
    formatDetection: { telephone: false },
  };
}

// Adds .js before paint so reveal styles apply, and .loaded on the next frames
// so the hero entrance runs even before React hydrates.
const BOOT = `(function(d){d.classList.add('js');addEventListener('DOMContentLoaded',function(){requestAnimationFrame(function(){requestAnimationFrame(function(){d.classList.add('loaded')})})})})(document.documentElement)`;

export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDict(locale);
  return (
    <html lang={locale} dir={dirOf(locale)} className={`${outfit.variable} ${plex.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: BOOT }} />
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
