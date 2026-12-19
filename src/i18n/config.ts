export const LOCALES = ["en", "ar"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "en";

export const isLocale = (v: string): v is Locale =>
  (LOCALES as readonly string[]).includes(v);

export const dirOf = (l: Locale) => (l === "ar" ? "rtl" : "ltr");
export const other = (l: Locale): Locale => (l === "ar" ? "en" : "ar");

export const SITE_URL = "https://www.farghl.com";
export const EMAIL = "islamfarghl2020@gmail.com";
export const WHATSAPP = "https://wa.me/201122882154";
export const LINKEDIN = "https://www.linkedin.com/in/farghl2";
export const GITHUB = "https://github.com/farghl2";
export const TIKTOK = "https://www.tiktok.com/@farghl.com1";
export const CV = "/Islam_mohamed_farghl_CV.pdf";

/** Absolute URL for a path inside a locale, e.g. url("ar", "/projects"). */
export const url = (l: Locale, path = "") => `${SITE_URL}/${l}${path}`;

/** hreflang alternates for Metadata, for a path that exists in every locale. */
export const alternates = (l: Locale, path = "") => ({
  canonical: url(l, path),
  languages: {
    en: url("en", path),
    ar: url("ar", path),
    "x-default": url("en", path),
  },
});
