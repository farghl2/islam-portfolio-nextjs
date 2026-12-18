import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { LOCALES } from "@/i18n/config";

export const alt = "Islam Farghl · Full-Stack Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

// English-only text: the bundled OG font has no Arabic glyphs.
export default async function OgImage() {
  const photo = await readFile(join(process.cwd(), "public/islam.png"));
  const src = `data:image/png;base64,${photo.toString("base64")}`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#F8FAFC", padding: 64, alignItems: "center", gap: 56 }}>
        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
          <div style={{ fontSize: 26, color: "#2563EB", letterSpacing: 2, textTransform: "uppercase" }}>Full-Stack Engineer · Egypt</div>
          <div style={{ fontSize: 92, fontWeight: 700, color: "#172554", lineHeight: 1, marginTop: 20 }}>Islam Farghl</div>
          <div style={{ fontSize: 34, color: "#475569", marginTop: 28, lineHeight: 1.35 }}>
            ERP & CRM systems, marketplaces and AI automation for businesses.
          </div>
          <div style={{ display: "flex", marginTop: 40, fontSize: 26, color: "#0F1729" }}>farghl.com</div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} width={380} height={380} alt="" style={{ borderRadius: 32, border: "1px solid #E2E8F0", objectFit: "cover" }} />
      </div>
    ),
    size,
  );
}
