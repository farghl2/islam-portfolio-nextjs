import Link from "next/link";

// Rendered inside the locale layout; the text is bilingual because
// not-found pages do not receive route params.
export default function NotFound() {
  return (
    <section className="wrap page-head" style={{ paddingBottom: 120 }}>
      <h1>404</h1>
      <p>Page not found · الصفحة مش موجودة</p>
      <p style={{ display: "flex", gap: 10, marginTop: 24 }}>
        <Link className="btn btn-solid" href="/en">Home</Link>
        <Link className="btn btn-ghost" href="/ar">الرئيسية</Link>
      </p>
    </section>
  );
}
