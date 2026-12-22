// Fixed blog strings and date formatting, shared by the blog pages.
export const BLOG_UI = {
  en: {
    nav: "Blog",
    title: "Blog",
    lead: "Notes on building ERP, CRM, marketplaces and n8n automation with Next.js and NestJS.",
    metaTitle: "Blog: Next.js, NestJS and n8n notes",
    metaDescription: "Notes by Islam Farghl, a full-stack developer in Egypt, on building ERP, CRM, marketplaces and n8n AI automation with Next.js, React and NestJS.",
    empty: "No posts yet.",
    min: "min read",
    back: "All posts",
    source: "Originally posted on LinkedIn",
    other: "Read in Arabic",
  },
  ar: {
    nav: "المدونة",
    title: "المدونة",
    lead: "ملاحظات عن بناء أنظمة ERP و CRM والمنصات و Automation بـ n8n، بـ Next.js و NestJS.",
    metaTitle: "المدونة: Next.js و NestJS و n8n",
    metaDescription: "مقالات إسلام فرغل، مطور Full-Stack في مصر، عن بناء أنظمة ERP و CRM والمنصات الإلكترونية و Automation بالـ AI على n8n بـ Next.js و React و NestJS.",
    empty: "مفيش مقالات لسه.",
    min: "دقايق قراية",
    back: "كل المقالات",
    source: "اتنشر الأول على LinkedIn",
    other: "اقرأ بالإنجليزي",
  },
};

export const fmtDate = (l: string, d: string) =>
  new Date(`${d}T00:00:00Z`).toLocaleDateString(l === "ar" ? "ar-EG" : "en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });


/** "1 min read" / "دقيقة قراية", "دقيقتين قراية", "5 دقايق قراية". */
export const readTime = (l: string, n: number) =>
  l === "ar" ? (n === 1 ? "دقيقة قراية" : n === 2 ? "دقيقتين قراية" : `${n} دقايق قراية`) : `${n} min read`;
