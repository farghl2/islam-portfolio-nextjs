import { ogCard } from "@/lib/og";

/** Per-page Open Graph card: /og?e=<eyebrow>&t=<title>&s=<subtitle>. */
export async function GET(req: Request) {
  const q = new URL(req.url).searchParams;
  const clip = (v: string | null, n: number) => {
    const t = (v ?? "").trim();
    if (t.length <= n) return t;
    const cut = t.slice(0, n - 1);
    return `${cut.slice(0, cut.lastIndexOf(" "))}…`;
  };
  return ogCard({
    eyebrow: clip(q.get("e"), 60) || "Full-Stack Engineer · Egypt",
    title: clip(q.get("t"), 90) || "Islam Farghl",
    sub: clip(q.get("s"), 120) || undefined,
  });
}
