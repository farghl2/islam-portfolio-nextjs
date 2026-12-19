// Service pages: one search intent per page. Capabilities only; no client claims or numbers.
import type { Locale } from "@/i18n/config";

export type ServiceCopy = {
  title: string; // card and breadcrumb
  h1: string; // page heading, carries the main keyword
  metaTitle: string;
  description: string; // meta description and intro
  build: string[]; // what I build
  faq: [string, string][];
};

export type Service = {
  slug: string;
  icon: string;
  projects: string[]; // related project ids, proof
  en: ServiceCopy;
  ar: ServiceCopy;
};

export const SERVICES: Service[] = [
  {
    slug: "erp-crm",
    icon: "building",
    projects: ["propai", "employer", "kmc", "done"],
    en: {
      title: "ERP & CRM Systems",
      h1: "ERP & CRM system development",
      metaTitle: "ERP & CRM Developer in Egypt",
      description:
        "Custom ERP and CRM systems built with Next.js, React and NestJS: lead tracking, sales pipelines, role-based dashboards and admin panels, in Arabic and English.",
      build: [
        "CRM platforms with lead tracking, pipelines and follow-ups.",
        "Admin and operations dashboards with role-based access control.",
        "ERP modules for products, orders, inventory and billing.",
        "Bilingual interfaces (Arabic and English) with full RTL support.",
        "Backends and APIs with NestJS, PostgreSQL or MySQL.",
      ],
      faq: [
        ["Do you build custom CRM systems?", "Yes. CRM platforms with lead tracking, pipelines, roles and dashboards, built with Next.js, React and NestJS."],
        ["Can the system be in Arabic and English?", "Yes. Both languages with full right-to-left support."],
        ["How do we start?", "Send a message on WhatsApp with what the system should do, and we agree on the first version."],
      ],
    },
    ar: {
      title: "أنظمة ERP و CRM",
      h1: "برمجة أنظمة ERP و CRM للشركات",
      metaTitle: "برمجة أنظمة ERP و CRM في مصر",
      description:
        "أنظمة ERP و CRM مخصصة بـ Next.js و React و NestJS: تتبّع العملاء المحتملين، ومراحل البيع، ولوحات تحكم بصلاحيات، بالعربي والإنجليزي.",
      build: [
        "منصات CRM لتتبّع العملاء المحتملين ومراحل البيع والمتابعة.",
        "لوحات تحكم للإدارة والتشغيل بصلاحيات لكل دور.",
        "موديولات ERP للمنتجات والطلبات والمخزون والفواتير.",
        "واجهات بالعربي والإنجليزي بدعم كامل للـ RTL.",
        "Backend و APIs بـ NestJS و PostgreSQL أو MySQL.",
      ],
      faq: [
        ["بتعمل أنظمة CRM مخصصة؟", "أيوه. منصات CRM فيها تتبّع العملاء ومراحل البيع والصلاحيات ولوحات التحكم، بـ Next.js و React و NestJS."],
        ["ينفع النظام يبقى عربي وإنجليزي؟", "أيوه. باللغتين ودعم كامل للكتابة من اليمين للشمال."],
        ["نبدأ إزاي؟", "ابعت رسالة على واتساب فيها النظام المفروض يعمل إيه، ونتفق على أول نسخة."],
      ],
    },
  },
  {
    slug: "n8n-ai-automation",
    icon: "workflow",
    projects: ["n8n", "reyada", "propai"],
    en: {
      title: "n8n & AI Automation",
      h1: "n8n & AI automation for businesses",
      metaTitle: "n8n & AI Automation Developer in Egypt",
      description:
        "Workflow automation with n8n and AI: lead qualification, webhook pipelines, custom AI agents and integrations between the tools a business already uses.",
      build: [
        "n8n workflows that connect forms, CRMs, sheets and messaging.",
        "AI steps that score, classify or summarise incoming data, with a human review path.",
        "Custom AI agents for internal tasks.",
        "Webhook pipelines and API integrations.",
      ],
      faq: [
        ["What can be automated with n8n?", "Repeated work between tools: new leads, form submissions, notifications, reports and syncing data between systems."],
        ["Is AI used for every decision?", "No. AI handles scoring or sorting, and unclear cases go to a person for review."],
        ["How do we start?", "Send a message on WhatsApp describing the task you repeat today."],
      ],
    },
    ar: {
      title: "n8n و Automation بالـ AI",
      h1: "أتمتة الشغل بـ n8n والذكاء الاصطناعي",
      metaTitle: "أتمتة n8n والذكاء الاصطناعي للشركات",
      description:
        "أتمتة الـ workflows بـ n8n والـ AI: تأهيل العملاء المحتملين، و webhooks، و AI agents مخصصة، وربط الأدوات اللي الشركة بتستخدمها.",
      build: [
        "Workflows على n8n بتربط الفورمز والـ CRM والشيتات والرسايل.",
        "خطوات AI بتقيّم أو تصنّف أو تلخّص البيانات، ومعاها مراجعة بشرية.",
        "AI agents مخصصة للمهام الداخلية.",
        "Webhooks وربط بين الأنظمة عن طريق الـ APIs.",
      ],
      faq: [
        ["إيه اللي ينفع يتأتمت بـ n8n؟", "الشغل المتكرر بين الأدوات: العملاء الجداد، والفورمز، والتنبيهات، والتقارير، ونقل البيانات بين الأنظمة."],
        ["الـ AI بياخد كل القرارات؟", "لأ. الـ AI بيقيّم أو يصنّف، والحالات المش واضحة بتروح لشخص يراجعها."],
        ["نبدأ إزاي؟", "ابعت رسالة على واتساب فيها المهمة اللي بتكررها كل يوم."],
      ],
    },
  },
  {
    slug: "marketplaces",
    icon: "store",
    projects: ["itashteeb", "employer", "yacht", "done"],
    en: {
      title: "Marketplaces & Portals",
      h1: "Marketplace and web portal development",
      metaTitle: "Marketplace & Portal Development (Next.js)",
      description:
        "Marketplaces, bidding platforms, job portals and booking sites built with Next.js and React: public site, user accounts and the dashboards that run them.",
      build: [
        "Two-sided marketplaces with listings, offers and messaging.",
        "Tender and bidding flows for contractors and service providers.",
        "Job portals and applicant tracking dashboards.",
        "Booking flows and provider dashboards.",
        "Fast, search-friendly public pages with Next.js.",
      ],
      faq: [
        ["Do you build the dashboards too?", "Yes. The public site and the dashboards for providers and admins."],
        ["Is it good for SEO?", "Yes. Public pages are rendered with Next.js, with metadata, structured data and a sitemap."],
        ["How do we start?", "Send a message on WhatsApp with who uses the platform and what they need to do."],
      ],
    },
    ar: {
      title: "منصات وبوابات",
      h1: "برمجة منصات وأسواق إلكترونية",
      metaTitle: "برمجة منصات وأسواق إلكترونية بـ Next.js",
      description:
        "أسواق إلكترونية، ومنصات مناقصات، ومواقع توظيف وحجز بـ Next.js و React: الموقع العام، وحسابات المستخدمين، ولوحات التحكم اللي بتشغّلها.",
      build: [
        "أسواق إلكترونية فيها عروض ورسايل بين الطرفين.",
        "خطوات مناقصات وعروض أسعار للمقاولين ومقدّمي الخدمات.",
        "مواقع توظيف ولوحات متابعة المتقدمين.",
        "خطوات حجز ولوحات تحكم لمقدّمي الخدمة.",
        "صفحات عامة سريعة ومناسبة لمحركات البحث بـ Next.js.",
      ],
      faq: [
        ["بتعمل لوحات التحكم كمان؟", "أيوه. الموقع العام ولوحات التحكم لمقدّمي الخدمة والإدارة."],
        ["الموقع بيبقى مناسب للـ SEO؟", "أيوه. الصفحات العامة بتتعمل بـ Next.js ومعاها metadata وبيانات منظمة و sitemap."],
        ["نبدأ إزاي؟", "ابعت رسالة على واتساب فيها مين هيستخدم المنصة وهيعمل عليها إيه."],
      ],
    },
  },
  {
    slug: "fintech-commerce",
    icon: "trend",
    projects: ["nourborsa", "kmc", "bariq", "smartsuq"],
    en: {
      title: "Fintech & AI Commerce",
      h1: "Fintech and e-commerce development",
      metaTitle: "Fintech & E-commerce Developer in Egypt",
      description:
        "Fintech platforms and e-commerce stores built with Next.js, React and NestJS: product catalogues, checkout flows, admin dashboards and bilingual storefronts.",
      build: [
        "E-commerce storefronts with catalogues, cart and checkout.",
        "Admin dashboards for products, orders and customers.",
        "Fintech and trading platform interfaces.",
        "Bilingual storefronts (Arabic and English) with RTL.",
      ],
      faq: [
        ["Do you build online stores?", "Yes. Storefront, admin dashboard and backend, with Next.js and NestJS."],
        ["Can the store be in Arabic?", "Yes. Arabic and English with full RTL support."],
        ["How do we start?", "Send a message on WhatsApp with what you sell and how you sell it today."],
      ],
    },
    ar: {
      title: "Fintech وتجارة بالـ AI",
      h1: "برمجة متاجر إلكترونية ومنصات مالية",
      metaTitle: "برمجة متجر إلكتروني ومنصات Fintech",
      description:
        "منصات مالية ومتاجر إلكترونية بـ Next.js و React و NestJS: كتالوج منتجات، وخطوات دفع، ولوحات تحكم، وواجهات بالعربي والإنجليزي.",
      build: [
        "متاجر إلكترونية فيها كتالوج وسلة ودفع.",
        "لوحات تحكم للمنتجات والطلبات والعملاء.",
        "واجهات لمنصات مالية وتداول.",
        "متاجر بالعربي والإنجليزي بدعم الـ RTL.",
      ],
      faq: [
        ["بتعمل متاجر إلكترونية؟", "أيوه. واجهة المتجر ولوحة التحكم والـ Backend، بـ Next.js و NestJS."],
        ["ينفع المتجر يبقى عربي؟", "أيوه. عربي وإنجليزي بدعم كامل للـ RTL."],
        ["نبدأ إزاي؟", "ابعت رسالة على واتساب فيها بتبيع إيه وبتبيع إزاي النهارده."],
      ],
    },
  },
];

export const getService = (slug: string) => SERVICES.find((s) => s.slug === slug);
export type { Locale };
