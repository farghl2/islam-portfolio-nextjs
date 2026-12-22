// About page: facts from the CV (public/Islam_mohamed_farghl_CV.pdf) and the dictionary. No unconfirmed claims.
import type { Locale } from "@/i18n/config";

export const EDUCATION = {
  school: { en: "Beni-Suef University", ar: "جامعة بني سويف" },
  degree: { en: "B.Sc. in Navigation Science and Space Technology", ar: "بكالوريوس علوم الملاحة وتكنولوجيا الفضاء" },
  when: "2020 — 2025",
};

export const SKILLS: { en: string; ar: string; items: string[] }[] = [
  { en: "Languages", ar: "لغات البرمجة", items: ["TypeScript", "JavaScript", "SQL", "HTML", "CSS"] },
  { en: "Front end", ar: "الواجهة الأمامية", items: ["Next.js", "React", "Tailwind CSS", "Zustand", "shadcn/ui", "Framer Motion"] },
  { en: "Back end", ar: "الباك إند", items: ["NestJS", "Node.js", "REST APIs", "JWT auth & RBAC"] },
  { en: "Databases", ar: "قواعد البيانات", items: ["PostgreSQL", "MySQL", "Prisma", "MongoDB", "Firebase"] },
  { en: "Automation & AI", ar: "الأتمتة والذكاء الاصطناعي", items: ["n8n", "AI assistants", "Webhooks"] },
  { en: "Tools & testing", ar: "الأدوات والاختبارات", items: ["Git", "Jest", "Playwright", "Docker", "Figma", "Vercel"] },
];

export const ABOUT: Record<
  Locale,
  {
    metaTitle: string;
    description: string;
    label: string;
    h1: string;
    intro: string[];
    facts: [string, string][];
    xpT: string;
    xpProjects: string;
    skillsT: string;
    workT: string;
    eduT: string;
    openT: string;
    open: string[];
    cv: string;
    hire: string;
  }
> = {
  en: {
    metaTitle: "About Islam Farghl · Full-Stack Software Engineer",
    description:
      "Islam Mohamed Farghl, full-stack software engineer in Egypt: experience, stack (Next.js, React, NestJS, PostgreSQL), projects and CV. Open to remote work.",
    label: "About",
    h1: "About Islam Farghl",
    intro: [
      "I'm Islam Mohamed Farghl, a full-stack software engineer based in Cairo, Egypt. I build web applications, e-commerce stores, CRM and ERP systems, and AI automation with Next.js, React, NestJS and TypeScript.",
      "I work across the whole stack: the interface people use, the API behind it, the database, and the tests and deployment that keep it running. Most of my projects are bilingual, in Arabic and English with full right-to-left support.",
    ],
    facts: [
      ["Role", "Full-Stack Software Engineer"],
      ["Based in", "Cairo, Egypt"],
      ["Focus", "Next.js · NestJS · TypeScript"],
      ["Languages", "Arabic (native) · English"],
    ],
    xpT: "Experience",
    xpProjects: "Projects",
    skillsT: "Skills and tech stack",
    workT: "Selected work",
    eduT: "Education",
    openT: "Open to",
    open: [
      "Full-time software engineering roles: on-site in Cairo, or remote for companies in the Gulf and Europe.",
      "Freelance projects: websites and web apps, e-commerce stores, ERP and CRM systems, and n8n automation.",
    ],
    cv: "Download CV (PDF)",
    hire: "Contact me",
  },
  ar: {
    metaTitle: "عن إسلام فرغل · مهندس برمجيات Full-Stack",
    description:
      "إسلام محمد فرغل، مهندس برمجيات Full-Stack في مصر: الخبرات، والتقنيات (Next.js و React و NestJS و PostgreSQL)، والمشاريع، والسيرة الذاتية.",
    label: "عنّي",
    h1: "عن إسلام فرغل",
    intro: [
      "أنا إسلام محمد فرغل، مهندس برمجيات Full-Stack من القاهرة، مصر. ببني تطبيقات ويب ومتاجر إلكترونية وأنظمة CRM و ERP و Automation بالذكاء الاصطناعي بـ Next.js و React و NestJS و TypeScript.",
      "بشتغل على المشروع كله: الواجهة اللي الناس بتستخدمها، والـ API اللي وراها، وقاعدة البيانات، والاختبارات والنشر اللي بيخلّوه شغال. أغلب مشاريعي بلغتين، عربي وإنجليزي، بدعم كامل لاتجاه اليمين للشمال.",
    ],
    facts: [
      ["الدور", "مهندس برمجيات Full-Stack"],
      ["المكان", "القاهرة، مصر"],
      ["التخصص", "Next.js · NestJS · TypeScript"],
      ["اللغات", "العربية (اللغة الأم) · الإنجليزية"],
    ],
    xpT: "الخبرات",
    xpProjects: "المشاريع",
    skillsT: "المهارات والتقنيات",
    workT: "أعمال مختارة",
    eduT: "التعليم",
    openT: "متاح لـ",
    open: [
      "وظائف هندسة برمجيات بدوام كامل: من القاهرة، أو عن بُعد لشركات في الخليج وأوروبا.",
      "مشاريع فري لانس: مواقع وتطبيقات ويب، ومتاجر إلكترونية، وأنظمة ERP و CRM، و Automation بـ n8n.",
    ],
    cv: "تحميل السيرة الذاتية (PDF)",
    hire: "تواصل معايا",
  },
};
