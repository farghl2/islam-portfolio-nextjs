import { ogCard } from "@/lib/og";
import { LOCALES } from "@/i18n/config";

export const alt = "Islam Farghl · Full-Stack Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export default function OgImage() {
  return ogCard({
    eyebrow: "Full-Stack Engineer · Egypt",
    title: "Islam Farghl",
    sub: "ERP & CRM systems, marketplaces and AI automation for businesses.",
  });
}
