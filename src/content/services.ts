// Service pages: one search intent per page. Capabilities only; no client claims or numbers.
import type { Locale } from "@/i18n/config";

export type ServiceCopy = {
  title: string; // card and breadcrumb
  h1: string; // page heading, carries the main keyword
  metaTitle: string;
  description: string; // meta description and intro
  build: string[]; // what I build
  /** Optional longer sections (H2 + paragraphs or a list) for depth on the main service pages. */
  sections?: { h: string; icon?: string; p?: string[]; list?: string[] }[];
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
    slug: "web-development",
    icon: "code",
    projects: ["done", "itashteeb", "employer", "propai"],
    en: {
      title: "Websites & Web Apps",
      h1: "Website and web application development",
      metaTitle: "Website & Web App Development (Next.js)",
      description:
        "Custom websites and web apps built with Next.js, React and NestJS: fast, SEO-ready, Arabic/English, with admin dashboards. For startups and businesses.",
      build: [
        "Company websites and landing pages that load fast and rank on Google.",
        "Web applications with user accounts, roles and permissions.",
        "Admin dashboards to manage content, users, orders and reports.",
        "REST APIs and backends with NestJS, Node.js and PostgreSQL.",
        "Bilingual sites in Arabic and English with full right-to-left layout.",
        "Integrations: payments, maps, email, WhatsApp and AI assistants.",
      ],
      sections: [
        {
          h: "Who this is for",
          icon: "users",
          p: [
            "Startups, companies and agencies that need a website or web app built with code, not stretched from a template. Typical cases: a company site that has to look professional in Arabic and English, a product that needs user accounts and a dashboard, or an old site that is slow and does not show up on Google.",
            "You work directly with me, the engineer who writes the code, from the first call to launch.",
          ],
        },
        {
          h: "How a project runs",
          icon: "route",
          list: [
            "A short call or WhatsApp chat: what the site must do and who uses it.",
            "A written scope with a fixed quote and a timeline in weekly milestones.",
            "Design: your Figma file, or a design we agree on page by page.",
            "Build with a live preview link you can check every week.",
            "Launch: domain, hosting (Vercel or your server), Google Search Console and analytics.",
            "Handover: you own the code and every account. Support after launch is available.",
          ],
        },
        {
          h: "Speed and SEO built in",
          icon: "trend",
          p: [
            "Pages are rendered on the server with Next.js, so Google and AI search tools read the full content without waiting for JavaScript. Every page gets its own title, description, structured data and social preview, plus a sitemap and hreflang tags when the site is bilingual.",
            "Images are resized and served in modern formats, and layouts are built mobile-first, which is where most visitors in Egypt and the Gulf browse.",
          ],
        },
        {
          h: "Tech stack",
          icon: "cpu",
          p: [
            "TypeScript end to end. Next.js and React on the front end with Tailwind CSS; NestJS or Node.js APIs; PostgreSQL or MySQL with Prisma; Jest and Playwright for tests. The stack is chosen so another developer can maintain the project later.",
          ],
        },
      ],
      faq: [
        ["How much does a website cost?", "It depends on the number of pages, the features and the integrations. After a short call you get a fixed quote, so the price does not change halfway through."],
        ["How long does it take?", "The quote includes a timeline split into weekly milestones, and you see progress on a preview link every week."],
        ["Do you use WordPress?", "No. I build with Next.js and React, which suits sites that need speed, custom features or Arabic and English."],
        ["Who owns the code and hosting?", "You do. The code, the domain and the hosting accounts are in your name."],
        ["Can you redesign or speed up my current site?", "Yes. I can rebuild it in Next.js while keeping your URLs, so existing Google rankings are not lost."],
      ],
    },
    ar: {
      title: "برمجة مواقع وتطبيقات ويب",
      h1: "برمجة وتطوير مواقع الويب",
      metaTitle: "برمجة مواقع وتطبيقات ويب · مبرمج مواقع Next.js",
      description:
        "برمجة وتطوير مواقع الشركات وتطبيقات الويب بـ Next.js و React و NestJS: مواقع سريعة متوافقة مع محركات البحث، بالعربي والإنجليزي، مع لوحة تحكم.",
      build: [
        "مواقع شركات وصفحات هبوط سريعة وبتظهر في جوجل.",
        "تطبيقات ويب فيها حسابات مستخدمين وصلاحيات.",
        "لوحات تحكم لإدارة المحتوى والمستخدمين والطلبات والتقارير.",
        "واجهات برمجية (APIs) وباك إند بـ NestJS و Node.js و PostgreSQL.",
        "مواقع بالعربي والإنجليزي بدعم كامل لاتجاه اليمين للشمال.",
        "ربط مع بوابات الدفع والخرائط والإيميل وواتساب ومساعدين بالذكاء الاصطناعي.",
      ],
      sections: [
        {
          h: "الخدمة دي لمين؟",
          icon: "users",
          p: [
            "للشركات الناشئة والشركات والوكالات اللي محتاجة موقع أو تطبيق ويب مبني بالكود، مش قالب جاهز. زي موقع شركة لازم يبان احترافي بالعربي والإنجليزي، أو منتج محتاج حسابات مستخدمين ولوحة تحكم، أو موقع قديم بطيء ومش بيظهر في جوجل.",
            "بتتعامل معايا مباشرة، المهندس اللي بيكتب الكود، من أول مكالمة لحد الإطلاق.",
          ],
        },
        {
          h: "خطوات تنفيذ المشروع",
          icon: "route",
          list: [
            "مكالمة قصيرة أو رسالة واتساب: الموقع هيعمل إيه ومين هيستخدمه.",
            "نطاق عمل مكتوب بسعر ثابت وجدول زمني مقسّم على مراحل أسبوعية.",
            "التصميم: ملف Figma بتاعك، أو تصميم نتفق عليه صفحة صفحة.",
            "التنفيذ مع رابط معاينة تقدر تتابع عليه كل أسبوع.",
            "الإطلاق: الدومين، والاستضافة (Vercel أو السيرفر بتاعك)، و Google Search Console والتحليلات.",
            "التسليم: الكود وكل الحسابات ملكك، مع دعم بعد الإطلاق.",
          ],
        },
        {
          h: "سرعة و SEO من الأول",
          icon: "trend",
          p: [
            "الصفحات بتتبني على السيرفر بـ Next.js، فجوجل وأدوات البحث بالذكاء الاصطناعي بتقرا المحتوى كامل من غير ما تستنى JavaScript. كل صفحة ليها عنوان ووصف وبيانات منظمة ومعاينة للسوشيال، ومعاها sitemap ووسوم hreflang لو الموقع بلغتين.",
            "الصور بتتصغّر وبتتعرض بصيغ حديثة، والتصميم بيتبني للموبايل الأول، لأن أغلب الزوار في مصر والخليج بيتصفحوا منه.",
          ],
        },
        {
          h: "التقنيات المستخدمة",
          icon: "cpu",
          p: [
            "TypeScript في كل المشروع. Next.js و React في الواجهة مع Tailwind CSS، و APIs بـ NestJS أو Node.js، وقواعد بيانات PostgreSQL أو MySQL مع Prisma، واختبارات بـ Jest و Playwright. التقنيات دي متاختارة عشان أي مطور تاني يقدر يكمّل على المشروع بعدين.",
          ],
        },
      ],
      faq: [
        ["تكلفة برمجة موقع كام؟", "بتعتمد على عدد الصفحات والمميزات والربط مع أنظمة تانية. بعد مكالمة قصيرة بتاخد سعر ثابت، فالسعر مش بيتغير في نص الشغل."],
        ["المشروع بياخد وقت قد إيه؟", "عرض السعر فيه جدول زمني مقسّم على مراحل أسبوعية، وبتشوف التقدم على رابط معاينة كل أسبوع."],
        ["بتستخدم ووردبريس؟", "لا. ببني بـ Next.js و React، ودي مناسبة للمواقع اللي محتاجة سرعة أو مميزات خاصة أو عربي وإنجليزي."],
        ["الكود والاستضافة ملك مين؟", "ملكك. الكود والدومين وحسابات الاستضافة كلها باسمك."],
        ["ينفع تطوّر أو تسرّع موقعي الحالي؟", "أيوه. أقدر أعيد بناءه بـ Next.js مع الحفاظ على نفس الروابط، عشان ترتيبك في جوجل ميضيعش."],
      ],
    },
  },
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
    projects: ["itashteeb", "employer", "yacht", "done", "nourborsa"],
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
    slug: "ecommerce",
    icon: "cart",
    projects: ["kmc", "bariq", "smartsuq"],
    en: {
      title: "E-commerce Stores",
      h1: "Custom e-commerce website development",
      metaTitle: "E-commerce Website Development (Next.js)",
      description:
        "Custom e-commerce development with Next.js and NestJS: storefront, admin dashboard, payments, shipping, Arabic/English. For stores in Egypt and the Gulf.",
      build: [
        "Storefronts with catalogue, search, filters, cart and checkout.",
        "Customer accounts with email and Google sign-in.",
        "Admin dashboards for products, stock, orders and customers, with Excel/CSV export.",
        "Order emails and notifications for customers and staff.",
        "Payment gateway and shipping integration, plus cash on delivery.",
        "Bilingual stores in Arabic and English with full right-to-left layout.",
      ],
      sections: [
        {
          h: "Custom store or Salla, Zid, Shopify?",
          icon: "help",
          p: [
            "A ready platform is the right choice for a small catalogue, a standard checkout and a tight budget. A custom store makes sense when you need your own pricing rules, B2B or wholesale accounts, several sellers, integration with your ERP or warehouse, or full ownership of the code with no platform commission.",
            "If a platform fits better, I will tell you before we start.",
          ],
        },
        {
          h: "How a store is built",
          icon: "route",
          list: [
            "Scope: products, variants, customer types, payment and shipping methods.",
            "Fixed quote and a timeline in weekly milestones.",
            "Storefront in Next.js, admin dashboard in React, backend API in NestJS.",
            "Payments and shipping tested end to end before launch.",
            "Launch with Google Search Console, product structured data and analytics.",
          ],
        },
        {
          h: "Payments, shipping and Arabic",
          icon: "cart",
          p: [
            "I connect the payment gateway and shipping company your market uses in Egypt, Saudi Arabia or the UAE; we choose them together during scoping. Product pages, checkout and invoices work in Arabic and English, with prices, dates and layout right-to-left where needed.",
          ],
        },
        {
          h: "Fast pages that sell",
          icon: "trend",
          p: [
            "Product and category pages are rendered on the server, with their own titles, descriptions, images and Product structured data, so they can rank on Google and show rich previews when shared on WhatsApp or social media.",
          ],
        },
      ],
      faq: [
        ["How much does an online store cost?", "It depends on the number of products, the features and the integrations. You get a fixed quote after a short call."],
        ["Can the store be in Arabic?", "Yes. Arabic and English with full right-to-left support, including checkout and invoices."],
        ["Do you build on Shopify or Salla?", "I build custom stores with code. If a ready platform suits your store better, I will say so."],
        ["Can I manage products myself?", "Yes. The admin dashboard lets you add products, update stock, manage orders and export reports."],
        ["How do we start?", "Send a message on WhatsApp with what you sell and how you sell it today."],
      ],
    },
    ar: {
      title: "متاجر إلكترونية",
      h1: "برمجة وتصميم متجر إلكتروني احترافي",
      metaTitle: "برمجة متجر إلكتروني احترافي · تصميم متاجر مخصصة",
      description:
        "برمجة وتصميم متجر إلكتروني احترافي بكود مخصص: واجهة متجر، ولوحة تحكم، وربط بوابات الدفع والشحن، بالعربي والإنجليزي، لمتاجر في مصر والسعودية والخليج.",
      build: [
        "واجهة متجر فيها كتالوج وبحث وفلاتر وسلة ودفع.",
        "حسابات عملاء بالإيميل أو تسجيل الدخول بجوجل.",
        "لوحة تحكم للمنتجات والمخزون والطلبات والعملاء، مع تصدير Excel و CSV.",
        "إيميلات وإشعارات للطلبات للعميل وللفريق.",
        "ربط بوابات الدفع وشركات الشحن، والدفع عند الاستلام.",
        "متجر بالعربي والإنجليزي بدعم كامل لاتجاه اليمين للشمال.",
      ],
      sections: [
        {
          h: "متجر بكود خاص ولا سلة وزد وShopify؟",
          icon: "help",
          p: [
            "المنصة الجاهزة اختيار مناسب لو المنتجات قليلة وطريقة الدفع عادية والميزانية محدودة. المتجر بكود خاص بيكون أفضل لو محتاج قواعد تسعير خاصة، أو حسابات جملة وشركات، أو أكتر من بائع، أو ربط مع نظام ERP أو المخزن، أو ملكية كاملة للكود من غير عمولة للمنصة.",
            "لو منصة جاهزة هتناسبك أكتر، هقولك ده قبل ما نبدأ.",
          ],
        },
        {
          h: "خطوات تنفيذ المتجر",
          icon: "route",
          list: [
            "تحديد المنتجات والأنواع وأنواع العملاء وطرق الدفع والشحن.",
            "سعر ثابت وجدول زمني مقسّم على مراحل أسبوعية.",
            "واجهة المتجر بـ Next.js، ولوحة التحكم بـ React، والـ API بـ NestJS.",
            "تجربة الدفع والشحن كاملة قبل الإطلاق.",
            "الإطلاق مع Google Search Console وبيانات المنتجات المنظمة والتحليلات.",
          ],
        },
        {
          h: "الدفع والشحن والعربي",
          icon: "cart",
          p: [
            "بربط بوابة الدفع وشركة الشحن المستخدمة في السوق بتاعك في مصر أو السعودية أو الإمارات، وبنختارهم مع بعض في مرحلة التخطيط. صفحات المنتجات والدفع والفواتير بتشتغل بالعربي والإنجليزي، والأسعار والتواريخ والتصميم من اليمين للشمال لما يكون مطلوب.",
          ],
        },
        {
          h: "صفحات سريعة بتبيع",
          icon: "trend",
          p: [
            "صفحات المنتجات والأقسام بتتبني على السيرفر، وكل صفحة ليها عنوان ووصف وصور وبيانات منتج منظمة، عشان تظهر في جوجل وتطلع بمعاينة كويسة لما تتشارك على واتساب والسوشيال.",
          ],
        },
      ],
      faq: [
        ["تكلفة برمجة متجر إلكتروني كام؟", "بتعتمد على عدد المنتجات والمميزات والربط مع أنظمة تانية. بعد مكالمة قصيرة بتاخد سعر ثابت."],
        ["ينفع المتجر يبقى عربي؟", "أيوه. عربي وإنجليزي بدعم كامل لاتجاه اليمين للشمال، حتى في صفحة الدفع والفواتير."],
        ["بتشتغل على Shopify أو سلة؟", "ببني متاجر بكود خاص. ولو منصة جاهزة هتناسب متجرك أكتر، هقولك."],
        ["أقدر أضيف المنتجات بنفسي؟", "أيوه. لوحة التحكم بتخليك تضيف منتجات وتحدّث المخزون وتدير الطلبات وتصدّر التقارير."],
        ["نبدأ إزاي؟", "ابعت رسالة على واتساب فيها بتبيع إيه وبتبيع إزاي النهارده."],
      ],
    },
  },
];

export const getService = (slug: string) => SERVICES.find((s) => s.slug === slug);
export type { Locale };
