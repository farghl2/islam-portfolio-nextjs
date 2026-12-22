import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const OG_SIZE = { width: 1200, height: 630 };

/**
 * Branded 1200×630 Open Graph card: logo, eyebrow, title, subtitle, photo.
 * English text only: the bundled OG font has no Arabic glyphs.
 */
export async function ogCard({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  const photo = await readFile(join(process.cwd(), "public/islam.png"));
  const src = `data:image/png;base64,${photo.toString("base64")}`;
  const big = title.length <= 22 ? 92 : title.length <= 40 ? 70 : 56;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#F8FAFC", padding: 64, alignItems: "center", gap: 56 }}>
        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
          <svg width="72" height="72" viewBox="0 0 64 64" style={{ marginBottom: 28 }}>
            <circle cx="32" cy="32" r="32" fill="#172554" />
            <path d="M19 46V18h26M19 33h12" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="39" cy="33" r="6" fill="none" stroke="#38BDF8" strokeWidth="5" />
            <circle cx="45" cy="46" r="3.6" fill="#38BDF8" />
          </svg>
          <div style={{ fontSize: 26, color: "#2563EB", letterSpacing: 2, textTransform: "uppercase" }}>{eyebrow}</div>
          <div style={{ fontSize: big, fontWeight: 700, color: "#172554", lineHeight: 1.05, marginTop: 20 }}>{title}</div>
          {sub && <div style={{ fontSize: 32, color: "#475569", marginTop: 28, lineHeight: 1.35 }}>{sub}</div>}
          <div style={{ display: "flex", marginTop: 40, fontSize: 26, color: "#0F1729" }}>farghl.com · Islam Farghl</div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} width={340} height={340} alt="Islam Farghl" style={{ borderRadius: 32, border: "1px solid #E2E8F0", objectFit: "cover" }} />
      </div>
    ),
    { ...OG_SIZE, headers: { "Cache-Control": "public, max-age=86400, s-maxage=31536000, immutable" } },
  );
}
