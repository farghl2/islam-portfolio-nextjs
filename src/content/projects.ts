// Project content, English and Arabic. Do not add metrics or client claims that are not confirmed.
import type { Locale } from "@/i18n/config";

export type CategoryId = "marketplace" | "recruitment" | "commerce" | "realestate" | "fintech" | "ai";
export type Img = { src: string; width: number; height: number };
export type ProjectCopy = {
  title: string; type: string; summary: string; problem: string;
  actors: [string, string][]; steps: [string, string][]; built: string[];
};
export type Project = {
  id: string; featured: boolean; cat: CategoryId; company?: string;
  img?: Img; img2?: Img; link?: string; domain?: string; stack: string[];
  schematic?: "flow"; en: ProjectCopy; ar: ProjectCopy;
};

export const CATEGORIES: Record<CategoryId, Record<Locale, string>> = {
  "marketplace": {
    "en": "Marketplaces",
    "ar": "منصات وأسواق"
  },
  "recruitment": {
    "en": "Recruitment & HR",
    "ar": "توظيف وموارد بشرية"
  },
  "commerce": {
    "en": "E-commerce",
    "ar": "تجارة إلكترونية"
  },
  "realestate": {
    "en": "Real estate & CRM",
    "ar": "عقارات و CRM"
  },
  "fintech": {
    "en": "Fintech",
    "ar": "تكنولوجيا مالية"
  },
  "ai": {
    "en": "AI & automation",
    "ar": "AI و Automation"
  }
};

export const PROJECTS: Project[] = [
  {
    "id": "itashteeb",
    "featured": true,
    "cat": "marketplace",
    "company": "e-RAMO",
    "img": {
      "src": "/projects/itashteeb-home.png",
      "width": 1920,
      "height": 922
    },
    "img2": {
      "src": "/projects/itashteeb-dashboard.png",
      "width": 1920,
      "height": 922
    },
    "link": "https://itashteeb.com",
    "domain": "itashteeb.com",
    "stack": [
      "Next.js",
      "React",
      "TypeScript",
      "next-intl",
      "Zustand",
      "Tailwind CSS",
      "React + Vite"
    ],
    "en": {
      "title": "iTashteeb",
      "type": "Construction & finishing marketplace",
      "summary": "An Egypt-wide marketplace that connects people who want to build or finish a home with architects, finishing companies and contractors, plus the dashboard contractors and admins use to run it.",
      "problem": "Finding a trustworthy contractor in Egypt usually happens through word of mouth. There is no single place to see professionals, compare offers and keep the conversation in one thread.",
      "actors": [
        [
          "Client",
          "Wants ideas, and offers from trusted professionals to compare."
        ],
        [
          "Contractor / finishing company",
          "Wants qualified jobs and a simple way to send quotations."
        ],
        [
          "Admin team",
          "Keeps tenders, proposals and quotations moving."
        ]
      ],
      "steps": [
        [
          "Client",
          "Browses idea books and professionals by specialty, and saves what they like."
        ],
        [
          "Client",
          "Posts a tender describing the job."
        ],
        [
          "Contractor",
          "Sees the tender in the contractor dashboard and submits a proposal with a quotation."
        ],
        [
          "Client",
          "Compares the proposals side by side and chooses a contractor."
        ],
        [
          "Admin team",
          "Follows tenders, proposals and quotations from the admin dashboard."
        ]
      ],
      "built": [
        "Public marketplace in Next.js, fully bilingual with next-intl and right-to-left layout.",
        "Multi-step tender and proposal flows.",
        "Contractor and admin dashboard (React + Vite) with live quotation management."
      ]
    },
    "ar": {
      "title": "iTashteeb (إي تشطيب)",
      "type": "منصة مقاولات وتشطيبات",
      "summary": "منصة على مستوى مصر بتوصّل اللي عايز يبني أو يشطّب بيته بالمهندسين وشركات التشطيب والمقاولين، ومعاها لوحة التحكم اللي المقاولين والإدارة بيشغّلوا بيها المنصة.",
      "problem": "في مصر الواحد غالباً بيلاقي المقاول عن طريق المعارف. مفيش مكان واحد تشوف فيه المحترفين وتقارن العروض وتفضل المتابعة كلها في مكان واحد.",
      "actors": [
        [
          "العميل",
          "عايز أفكار، وعروض من محترفين موثوقين يقارن بينها."
        ],
        [
          "المقاول / شركة التشطيب",
          "عايز شغل جاد وطريقة سهلة يبعت بيها عرض السعر."
        ],
        [
          "فريق الإدارة",
          "بيتابع المناقصات والعروض والأسعار."
        ]
      ],
      "steps": [
        [
          "العميل",
          "بيتصفّح كتب الأفكار والمحترفين حسب التخصص، وبيحفظ اللي عجبه."
        ],
        [
          "العميل",
          "بينزّل مناقصة فيها وصف الشغل."
        ],
        [
          "المقاول",
          "بيشوف المناقصة في لوحة المقاولين وبيقدّم عرض فيه السعر."
        ],
        [
          "العميل",
          "بيقارن العروض جنب بعض وبيختار المقاول."
        ],
        [
          "فريق الإدارة",
          "بيتابع المناقصات والعروض والأسعار من لوحة الإدارة."
        ]
      ],
      "built": [
        "المنصة العامة بـ Next.js، بالعربي والإنجليزي بالكامل بـ next-intl ودعم كامل للـ RTL.",
        "خطوات المناقصة وتقديم العروض على مراحل.",
        "لوحة تحكم للمقاولين والإدارة (React + Vite) بإدارة لحظية لعروض الأسعار."
      ]
    }
  },
  {
    "id": "employer",
    "featured": true,
    "cat": "recruitment",
    "company": "e-RAMO",
    "img": {
      "src": "/projects/employermagazine.png",
      "width": 1920,
      "height": 922
    },
    "img2": {
      "src": "/projects/employer-dashboard.png",
      "width": 1920,
      "height": 922
    },
    "link": "https://employermagazine.com",
    "domain": "employermagazine.com",
    "stack": [
      "Next.js",
      "React",
      "Vite",
      "TypeScript",
      "Zustand",
      "RBAC",
      "Tailwind CSS"
    ],
    "en": {
      "title": "Employer Magazine",
      "type": "Job portal & applicant tracking system",
      "summary": "A job and freelance platform for Egypt, and the ATS dashboard hiring teams use to manage vacancies and applicants with role-based permissions.",
      "problem": "Job seekers jump between sites to find roles in their city; hiring teams track applicants in spreadsheets where everyone sees everything.",
      "actors": [
        [
          "Job seeker",
          "Wants relevant jobs near them and a decent CV."
        ],
        [
          "Recruiter",
          "Wants every applicant for a vacancy in one pipeline."
        ],
        [
          "Company admin",
          "Decides who on the team can see and do what."
        ]
      ],
      "steps": [
        [
          "Job seeker",
          "Searches jobs by city and role, and browses company profiles."
        ],
        [
          "Job seeker",
          "Builds a CV with the CV builder, exports it, and applies."
        ],
        [
          "Recruiter",
          "Reviews applicants in the ATS and moves them through the vacancy workflow."
        ],
        [
          "Company admin",
          "Assigns roles and permissions to teammates and manages billing."
        ]
      ],
      "built": [
        "Job discovery portal with search by city and role, company directory and an interactive CV builder with exportable templates.",
        "ATS dashboard with vacancy workflows and billing.",
        "Role-based access control: permission stores that decide what each user can see and do."
      ]
    },
    "ar": {
      "title": "Employer Magazine",
      "type": "بوابة وظايف ونظام متابعة متقدمين (ATS)",
      "summary": "منصة وظايف وعمل حر في مصر، ومعاها لوحة ATS بتستخدمها فرق التوظيف لإدارة الوظايف والمتقدمين بصلاحيات حسب الدور.",
      "problem": "الباحث عن شغل بيتنقّل بين مواقع كتير عشان يلاقي وظيفة في مدينته، وفرق التوظيف بتتابع المتقدمين على شيتات الكل شايف فيها كل حاجة.",
      "actors": [
        [
          "الباحث عن شغل",
          "عايز وظايف مناسبة قريبة منه و CV محترم."
        ],
        [
          "مسؤول التوظيف",
          "عايز كل المتقدمين للوظيفة في مسار واحد."
        ],
        [
          "أدمن الشركة",
          "بيحدد مين في الفريق يشوف إيه ويعمل إيه."
        ]
      ],
      "steps": [
        [
          "الباحث عن شغل",
          "بيدوّر على وظايف بالمدينة والمسمى، وبيتصفّح صفحات الشركات."
        ],
        [
          "الباحث عن شغل",
          "بيعمل الـ CV بأداة الـ CV builder، وبيحمّله، وبيقدّم."
        ],
        [
          "مسؤول التوظيف",
          "بيراجع المتقدمين في الـ ATS وبيحرّكهم بين مراحل الوظيفة."
        ],
        [
          "أدمن الشركة",
          "بيوزّع الأدوار والصلاحيات على الفريق وبيدير الفواتير."
        ]
      ],
      "built": [
        "بوابة وظايف فيها بحث بالمدينة والمسمى، ودليل شركات، و CV builder تفاعلي بقوالب قابلة للتحميل.",
        "لوحة ATS فيها مراحل الوظايف والفواتير.",
        "نظام صلاحيات حسب الدور (RBAC) بيحدد كل مستخدم يشوف ويعمل إيه."
      ]
    }
  },
  {
    "id": "kmc",
    "featured": true,
    "cat": "commerce",
    "company": "RockaiDev",
    "img": {
      "src": "/projects/kmc.jpg",
      "width": 1024,
      "height": 572
    },
    "link": "https://kandilmedicalortho.com",
    "domain": "kandilmedicalortho.com",
    "stack": [
      "Next.js",
      "React",
      "NestJS",
      "TypeScript",
      "JWT",
      "SendGrid"
    ],
    "en": {
      "title": "KMC Medical",
      "type": "Dental supplies store: storefront, admin, backend",
      "summary": "A full-stack store for dental and orthodontic supplies, built as three parts: the storefront, the admin dashboard and the NestJS backend behind both.",
      "problem": "A dental and orthodontic supplier needed to take orders online, with a team managing products and orders behind the scenes.",
      "actors": [
        [
          "Dentist / clinic",
          "Wants to find the right supplies and order them quickly."
        ],
        [
          "Store admin",
          "Manages products, prices and incoming orders."
        ]
      ],
      "steps": [
        [
          "Dentist / clinic",
          "Browses supplies by category and adds items to the cart."
        ],
        [
          "Dentist / clinic",
          "Signs in, places the order and pays."
        ],
        [
          "Dentist / clinic",
          "Receives order emails along the way."
        ],
        [
          "Store admin",
          "Sees the order in the dashboard, and keeps products and stock up to date."
        ]
      ],
      "built": [
        "Storefront in Next.js.",
        "Admin dashboard for products and orders.",
        "NestJS backend: JWT authentication, payments and transactional email with SendGrid."
      ]
    },
    "ar": {
      "title": "KMC Medical",
      "type": "متجر مستلزمات أسنان: واجهة، ولوحة تحكم، وباك إند",
      "summary": "متجر Full-stack لمستلزمات الأسنان والتقويم، معمول من تلات أجزاء: واجهة المتجر، ولوحة التحكم، وباك إند NestJS ورا الاتنين.",
      "problem": "مورّد مستلزمات أسنان وتقويم كان محتاج ياخد طلبات أونلاين، ووراه فريق بيدير المنتجات والطلبات.",
      "actors": [
        [
          "دكتور / عيادة",
          "عايز يلاقي المستلزمات الصح ويطلبها بسرعة."
        ],
        [
          "أدمن المتجر",
          "بيدير المنتجات والأسعار والطلبات اللي داخلة."
        ]
      ],
      "steps": [
        [
          "دكتور / عيادة",
          "بيتصفّح المستلزمات حسب القسم وبيضيف للسلة."
        ],
        [
          "دكتور / عيادة",
          "بيسجّل دخول، وبيأكد الطلب، وبيدفع."
        ],
        [
          "دكتور / عيادة",
          "بيوصله إيميل في كل مرحلة من الطلب."
        ],
        [
          "أدمن المتجر",
          "بيشوف الطلب في لوحة التحكم، وبيحدّث المنتجات والمخزون."
        ]
      ],
      "built": [
        "واجهة المتجر بـ Next.js.",
        "لوحة تحكم للمنتجات والطلبات.",
        "باك إند NestJS: تسجيل دخول بـ JWT، ودفع، وإيميلات الطلبات بـ SendGrid."
      ]
    }
  },
  {
    "id": "n8n",
    "featured": true,
    "cat": "ai",
    "company": "Personal",
    "stack": [
      "n8n",
      "LLM API",
      "Webhooks",
      "CRM"
    ],
    "schematic": "flow",
    "en": {
      "title": "AI lead qualification",
      "type": "Automation with n8n",
      "summary": "A personal n8n workflow that scores incoming leads with AI, sends the good ones straight to the CRM, and hands the unclear ones to a human instead of guessing.",
      "problem": "Sales teams lose hours on leads that will never buy, and answer the good ones too late.",
      "actors": [
        [
          "Lead",
          "Fills in a form and expects a quick reply."
        ],
        [
          "Sales team",
          "Wants only qualified leads, with the reason they qualified."
        ]
      ],
      "steps": [
        [
          "Lead",
          "Submits a form; a webhook starts the workflow."
        ],
        [
          "Workflow",
          "An AI step scores the lead against written criteria and explains its score."
        ],
        [
          "Workflow",
          "If the score is high and the model is confident, the lead goes to the CRM and the team is notified."
        ],
        [
          "Sales team",
          "Leads the model is unsure about land in a review list for a person to decide."
        ]
      ],
      "built": [
        "Webhook intake and data cleanup.",
        "AI scoring step with a fixed output format and a written reason.",
        "Confidence threshold and human-review branch as a guardrail."
      ]
    },
    "ar": {
      "title": "تأهيل العملاء المحتملين بالـ AI",
      "type": "Automation بـ n8n",
      "summary": "Workflow شخصي على n8n بيقيّم العملاء المحتملين بالـ AI، والكويس منهم بيروح للـ CRM على طول، واللي مش واضح بيروح لإنسان يقرر بدل ما الـ AI يخمّن.",
      "problem": "فرق المبيعات بتضيّع ساعات مع عملاء مش هيشتروا، وبترد متأخر على العملاء الكويسين.",
      "actors": [
        [
          "العميل المحتمل",
          "بيملا فورم ومستني رد سريع."
        ],
        [
          "فريق المبيعات",
          "عايز العملاء المؤهَّلين بس، ومعاهم سبب التأهيل."
        ]
      ],
      "steps": [
        [
          "العميل المحتمل",
          "بيبعت الفورم، فالـ webhook بيشغّل الـ workflow."
        ],
        [
          "الـ Workflow",
          "خطوة AI بتقيّم العميل على معايير مكتوبة وبتشرح سبب الدرجة."
        ],
        [
          "الـ Workflow",
          "لو الدرجة عالية والنموذج واثق، العميل بيروح للـ CRM والفريق بيوصله تنبيه."
        ],
        [
          "فريق المبيعات",
          "العملاء اللي النموذج مش متأكد منهم بيروحوا لقائمة مراجعة، وإنسان هو اللي يقرر."
        ]
      ],
      "built": [
        "استقبال البيانات بـ webhook وتنظيفها.",
        "خطوة تقييم بالـ AI بصيغة ثابتة للنتيجة ومعاها السبب.",
        "حد أدنى للثقة، وفرع مراجعة بشرية كـ guardrail."
      ]
    }
  },
  {
    "id": "propai",
    "featured": false,
    "cat": "realestate",
    "company": "RockaiDev",
    "img": {
      "src": "/projects/propai.jpg",
      "width": 800,
      "height": 667
    },
    "link": "https://propaicrm.com",
    "domain": "propaicrm.com",
    "stack": [
      "React 19",
      "TypeScript",
      "Vite",
      "TanStack Query",
      "Zustand",
      "NestJS"
    ],
    "en": {
      "title": "PropAI CRM",
      "type": "CRM for real-estate teams",
      "summary": "A role-based CRM for real-estate sales teams, with lead management, analytics dashboards and AI-driven insights.",
      "problem": "Real-estate teams juggle leads across phones and spreadsheets, and managers cannot see the pipeline.",
      "actors": [
        [
          "Sales agent",
          "Wants a clear list of leads and what to do next."
        ],
        [
          "Sales manager",
          "Wants to see the team's pipeline and performance."
        ]
      ],
      "steps": [
        [
          "Sales agent",
          "Opens the leads assigned to them and updates each lead's stage."
        ],
        [
          "Sales agent",
          "Uses AI insights to decide which leads to follow up first."
        ],
        [
          "Sales manager",
          "Follows the pipeline and KPIs on the analytics dashboards."
        ],
        [
          "Sales manager",
          "Controls what each role can access."
        ]
      ],
      "built": [
        "Role-based CRM frontend in React and TypeScript.",
        "Lead management and analytics dashboards.",
        "Server state with TanStack Query; AI insight views."
      ]
    },
    "ar": {
      "title": "PropAI CRM",
      "type": "CRM لفرق العقارات",
      "summary": "CRM بصلاحيات حسب الدور لفرق مبيعات العقارات، فيه إدارة العملاء المحتملين، ولوحات تحليل، ورؤى بالـ AI.",
      "problem": "فرق العقارات بتتابع العملاء على الموبايل والشيتات، والمدير مش شايف الصورة كاملة.",
      "actors": [
        [
          "مندوب المبيعات",
          "عايز قائمة واضحة بالعملاء والخطوة الجاية."
        ],
        [
          "مدير المبيعات",
          "عايز يشوف مسار المبيعات وأداء الفريق."
        ]
      ],
      "steps": [
        [
          "مندوب المبيعات",
          "بيفتح العملاء المتوزعين عليه وبيحدّث مرحلة كل واحد."
        ],
        [
          "مندوب المبيعات",
          "بيستخدم رؤى الـ AI يحدد يتابع مين الأول."
        ],
        [
          "مدير المبيعات",
          "بيتابع المسار والمؤشرات من لوحات التحليل."
        ],
        [
          "مدير المبيعات",
          "بيتحكم في صلاحيات كل دور."
        ]
      ],
      "built": [
        "واجهة CRM بصلاحيات حسب الدور بـ React و TypeScript.",
        "إدارة العملاء المحتملين ولوحات التحليل.",
        "إدارة بيانات السيرفر بـ TanStack Query، وشاشات رؤى الـ AI."
      ]
    }
  },
  {
    "id": "done",
    "featured": false,
    "cat": "realestate",
    "company": "RockaiDev",
    "img": {
      "src": "/projects/done.jpg",
      "width": 1024,
      "height": 572
    },
    "link": "https://doneeg.com",
    "domain": "doneeg.com",
    "stack": [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "NestJS",
      "Mapbox",
      "Leaflet"
    ],
    "en": {
      "title": "Done Egypt",
      "type": "Multilingual real-estate platform",
      "summary": "A production real-estate platform with advanced search, map exploration and an AI assistant, in multiple languages.",
      "problem": "Property seekers want to filter precisely and see where a property really is before they call anyone.",
      "actors": [
        [
          "Buyer / renter",
          "Wants the right property in the right area."
        ]
      ],
      "steps": [
        [
          "Buyer / renter",
          "Searches with detailed filters."
        ],
        [
          "Buyer / renter",
          "Explores results on the map to judge the location."
        ],
        [
          "Buyer / renter",
          "Asks the AI assistant questions while browsing."
        ],
        [
          "Buyer / renter",
          "Opens a listing in their language and contacts the seller."
        ]
      ],
      "built": [
        "Multilingual Next.js platform.",
        "Map exploration with Mapbox and Leaflet.",
        "Advanced search and AI assistant integration."
      ]
    },
    "ar": {
      "title": "Done Egypt",
      "type": "منصة عقارات متعددة اللغات",
      "summary": "منصة عقارات شغالة على الإنتاج، فيها بحث متقدم، واستكشاف على الخريطة، ومساعد AI، وبأكتر من لغة.",
      "problem": "اللي بيدوّر على عقار عايز يفلتر بدقة ويشوف مكان العقار الحقيقي قبل ما يكلم حد.",
      "actors": [
        [
          "المشتري / المستأجر",
          "عايز العقار المناسب في المنطقة المناسبة."
        ]
      ],
      "steps": [
        [
          "المشتري / المستأجر",
          "بيدوّر بفلاتر تفصيلية."
        ],
        [
          "المشتري / المستأجر",
          "بيستكشف النتايج على الخريطة عشان يحكم على المكان."
        ],
        [
          "المشتري / المستأجر",
          "بيسأل مساعد الـ AI وهو بيتصفّح."
        ],
        [
          "المشتري / المستأجر",
          "بيفتح الإعلان بلغته وبيتواصل مع البايع."
        ]
      ],
      "built": [
        "منصة Next.js متعددة اللغات.",
        "استكشاف على الخريطة بـ Mapbox و Leaflet.",
        "بحث متقدم وربط بمساعد AI."
      ]
    }
  },
  {
    "id": "yacht",
    "featured": false,
    "cat": "marketplace",
    "img": {
      "src": "/projects/yacht.jpg",
      "width": 1024,
      "height": 492
    },
    "link": "https://yacht-pi.vercel.app",
    "domain": "yacht-pi.vercel.app",
    "stack": [
      "Next.js",
      "NestJS",
      "Stripe",
      "AI"
    ],
    "en": {
      "title": "Yacht Booking",
      "type": "Yacht charter marketplace",
      "summary": "A yacht chartering marketplace with smart matching, instant booking and itinerary planning.",
      "problem": "Chartering a yacht usually means messages back and forth to check availability and price.",
      "actors": [
        [
          "Traveller",
          "Wants a suitable yacht for a date and group size."
        ]
      ],
      "steps": [
        [
          "Traveller",
          "Searches by date and number of guests."
        ],
        [
          "Traveller",
          "Gets matched yachts and compares them."
        ],
        [
          "Traveller",
          "Books instantly and pays with Stripe."
        ],
        [
          "Traveller",
          "Plans the trip itinerary."
        ]
      ],
      "built": [
        "Next.js marketplace with a NestJS backend.",
        "Instant booking with Stripe payments.",
        "AI-driven pricing and matching features."
      ]
    },
    "ar": {
      "title": "حجز اليخوت",
      "type": "منصة لتأجير اليخوت",
      "summary": "منصة لتأجير اليخوت فيها ترشيح ذكي، وحجز فوري، وتخطيط لخط سير الرحلة.",
      "problem": "تأجير يخت غالباً معناه رسايل كتير رايحة جاية عشان تعرف المتاح والسعر.",
      "actors": [
        [
          "المسافر",
          "عايز يخت مناسب لتاريخ وعدد أشخاص معيّن."
        ]
      ],
      "steps": [
        [
          "المسافر",
          "بيدوّر بالتاريخ وعدد الضيوف."
        ],
        [
          "المسافر",
          "بتظهر له يخوت مناسبة وبيقارن بينها."
        ],
        [
          "المسافر",
          "بيحجز على طول وبيدفع بـ Stripe."
        ],
        [
          "المسافر",
          "بيخطط خط سير الرحلة."
        ]
      ],
      "built": [
        "منصة Next.js بباك إند NestJS.",
        "حجز فوري ودفع بـ Stripe.",
        "تسعير وترشيح بالـ AI."
      ]
    }
  },
  {
    "id": "nourborsa",
    "featured": false,
    "cat": "fintech",
    "img": {
      "src": "/projects/nourborsa.jpg",
      "width": 1024,
      "height": 572
    },
    "link": "https://nourborsa.com",
    "domain": "nourborsa.com",
    "stack": [
      "Next.js",
      "React",
      "NestJS",
      "Node.js",
      "TypeScript"
    ],
    "en": {
      "title": "Nourborsa",
      "type": "Stock market analysis platform",
      "summary": "A stock market analysis platform with real-time data, dynamic charts and backend processing.",
      "problem": "Investors need live prices and readable charts in one place to make decisions.",
      "actors": [
        [
          "Investor / trader",
          "Wants live data and charts to analyse a stock."
        ]
      ],
      "steps": [
        [
          "Investor",
          "Opens a stock and sees real-time data."
        ],
        [
          "Investor",
          "Explores interactive charts across time ranges."
        ],
        [
          "Investor",
          "Uses the analysis to decide the next move."
        ]
      ],
      "built": [
        "Next.js frontend with dynamic financial charts.",
        "NestJS / Node.js backend for data processing.",
        "Real-time data updates."
      ]
    },
    "ar": {
      "title": "Nourborsa",
      "type": "منصة تحليل البورصة",
      "summary": "منصة لتحليل البورصة فيها بيانات لحظية، ورسوم بيانية تفاعلية، ومعالجة على السيرفر.",
      "problem": "المستثمر محتاج الأسعار اللحظية والرسوم الواضحة في مكان واحد عشان ياخد قراره.",
      "actors": [
        [
          "المستثمر / المتداول",
          "عايز بيانات لحظية ورسوم عشان يحلل السهم."
        ]
      ],
      "steps": [
        [
          "المستثمر",
          "بيفتح السهم وبيشوف البيانات اللحظية."
        ],
        [
          "المستثمر",
          "بيستكشف الرسوم التفاعلية على فترات مختلفة."
        ],
        [
          "المستثمر",
          "بيستخدم التحليل يقرر خطوته الجاية."
        ]
      ],
      "built": [
        "واجهة Next.js برسوم مالية تفاعلية.",
        "باك إند NestJS / Node.js لمعالجة البيانات.",
        "تحديث لحظي للبيانات."
      ]
    }
  },
  {
    "id": "bariq",
    "featured": false,
    "cat": "commerce",
    "img": {
      "src": "/projects/bariq.jpg",
      "width": 1023,
      "height": 551
    },
    "link": "https://bariqealtamyoz.com",
    "domain": "bariqealtamyoz.com",
    "stack": [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "next-intl",
      "React Leaflet",
      "Zustand"
    ],
    "en": {
      "title": "Bariqe Al-Tamyoz",
      "type": "Bilingual corporate e-commerce (Saudi Arabia)",
      "summary": "A bilingual Saudi corporate e-commerce platform with Arabic/English layouts, product workflows, authentication and map-enabled forms.",
      "problem": "A Saudi company needed to sell online to Arabic and English speakers with the same quality in both.",
      "actors": [
        [
          "Customer",
          "Wants to browse products in their language and order easily."
        ]
      ],
      "steps": [
        [
          "Customer",
          "Switches between Arabic and English and browses products."
        ],
        [
          "Customer",
          "Signs in to their account."
        ],
        [
          "Customer",
          "Fills in an order form and picks the location on a map."
        ]
      ],
      "built": [
        "Next.js storefront with next-intl and full RTL/LTR.",
        "Product workflows and authentication.",
        "Map-enabled forms with React Leaflet."
      ]
    },
    "ar": {
      "title": "بريق التميّز",
      "type": "متجر شركات بلغتين (السعودية)",
      "summary": "منصة تجارة إلكترونية لشركة سعودية بالعربي والإنجليزي، فيها مسارات المنتجات، وتسجيل الدخول، وفورمات بالخريطة.",
      "problem": "شركة سعودية كانت محتاجة تبيع أونلاين لعملاء بيتكلموا عربي وإنجليزي، وبنفس الجودة في اللغتين.",
      "actors": [
        [
          "العميل",
          "عايز يتصفّح المنتجات بلغته ويطلب بسهولة."
        ]
      ],
      "steps": [
        [
          "العميل",
          "بيبدّل بين العربي والإنجليزي وبيتصفّح المنتجات."
        ],
        [
          "العميل",
          "بيسجّل دخول لحسابه."
        ],
        [
          "العميل",
          "بيملا فورم الطلب وبيحدد المكان على الخريطة."
        ]
      ],
      "built": [
        "واجهة Next.js بـ next-intl ودعم كامل لـ RTL/LTR.",
        "مسارات المنتجات وتسجيل الدخول.",
        "فورمات بالخريطة بـ React Leaflet."
      ]
    }
  },
  {
    "id": "reyada",
    "featured": false,
    "cat": "ai",
    "img": {
      "src": "/projects/ryada.png",
      "width": 726,
      "height": 826
    },
    "link": "https://reyada.vercel.app",
    "domain": "reyada.vercel.app",
    "stack": [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "TanStack Query",
      "Zustand",
      "Tailwind CSS"
    ],
    "en": {
      "title": "ReyadaAI",
      "type": "AI entrepreneurship platform (frontend)",
      "summary": "The frontend of an AI entrepreneurship platform, with Arabic/English support, interactive modules and UI animation.",
      "problem": "Early founders need guided, interactive help in their own language.",
      "actors": [
        [
          "Entrepreneur",
          "Wants guided steps to shape a business idea."
        ]
      ],
      "steps": [
        [
          "Entrepreneur",
          "Chooses Arabic or English."
        ],
        [
          "Entrepreneur",
          "Works through interactive modules."
        ],
        [
          "Entrepreneur",
          "Uses the AI features inside the modules along the way."
        ]
      ],
      "built": [
        "Next.js frontend with RTL/LTR support.",
        "Interactive modules and UI animations.",
        "Data fetching with TanStack Query."
      ]
    },
    "ar": {
      "title": "ReyadaAI",
      "type": "منصة ريادة أعمال بالـ AI (الواجهة)",
      "summary": "واجهة منصة لريادة الأعمال بالـ AI، بالعربي والإنجليزي، وفيها وحدات تفاعلية وحركة في الواجهة.",
      "problem": "رائد الأعمال في البداية محتاج مساعدة تفاعلية خطوة بخطوة، وبلغته.",
      "actors": [
        [
          "رائد الأعمال",
          "عايز خطوات واضحة يبلور بيها فكرته."
        ]
      ],
      "steps": [
        [
          "رائد الأعمال",
          "بيختار عربي أو إنجليزي."
        ],
        [
          "رائد الأعمال",
          "بيمشي في الوحدات التفاعلية."
        ],
        [
          "رائد الأعمال",
          "بيستخدم مزايا الـ AI جوه الوحدات وهو ماشي."
        ]
      ],
      "built": [
        "واجهة Next.js بدعم RTL/LTR.",
        "وحدات تفاعلية وحركة في الواجهة.",
        "جلب البيانات بـ TanStack Query."
      ]
    }
  },
  {
    "id": "ramsa",
    "featured": false,
    "cat": "commerce",
    "img": {
      "src": "/projects/ramsa.jpg",
      "width": 1024,
      "height": 585
    },
    "link": "https://ramsa.vercel.app",
    "domain": "ramsa.vercel.app",
    "stack": [
      "Next.js",
      "React",
      "TypeScript",
      "Zustand",
      "Tailwind CSS"
    ],
    "en": {
      "title": "Ramsa",
      "type": "Arabic-first e-commerce",
      "summary": "An Arabic-first e-commerce platform with advanced cart logic, tracking integrations and a responsive product experience.",
      "problem": "Arabic-speaking shoppers deserve a store designed for Arabic first, not translated later.",
      "actors": [
        [
          "Shopper",
          "Wants a smooth Arabic shopping experience on mobile."
        ],
        [
          "Store owner",
          "Wants to measure what campaigns bring sales."
        ]
      ],
      "steps": [
        [
          "Shopper",
          "Browses products on a mobile-first Arabic layout."
        ],
        [
          "Shopper",
          "Adds items; the cart applies its rules as the order changes."
        ],
        [
          "Shopper",
          "Checks out."
        ],
        [
          "Store owner",
          "Measures visits and orders through the tracking integrations."
        ]
      ],
      "built": [
        "Arabic-first Next.js storefront.",
        "Advanced cart logic with Zustand.",
        "Tracking integrations."
      ]
    },
    "ar": {
      "title": "Ramsa",
      "type": "متجر إلكتروني عربي أولاً",
      "summary": "منصة تجارة إلكترونية معمولة للعربي من الأول، فيها منطق سلة متقدم، وربط بأدوات التتبع، وتجربة منتجات مريحة على كل الشاشات.",
      "problem": "المشتري العربي يستاهل متجر متصمّم للعربي من الأول، مش مترجم بعدين.",
      "actors": [
        [
          "المشتري",
          "عايز تجربة شراء مريحة بالعربي على الموبايل."
        ],
        [
          "صاحب المتجر",
          "عايز يعرف أنهي حملة بتجيب مبيعات."
        ]
      ],
      "steps": [
        [
          "المشتري",
          "بيتصفّح المنتجات على تصميم عربي معمول للموبايل الأول."
        ],
        [
          "المشتري",
          "بيضيف منتجات، والسلة بتطبّق قواعدها مع كل تغيير."
        ],
        [
          "المشتري",
          "بيكمّل الطلب."
        ],
        [
          "صاحب المتجر",
          "بيقيس الزيارات والطلبات عن طريق أدوات التتبع."
        ]
      ],
      "built": [
        "واجهة متجر Next.js عربية أولاً.",
        "منطق سلة متقدم بـ Zustand.",
        "ربط بأدوات التتبع."
      ]
    }
  },
  {
    "id": "smartsuq",
    "featured": false,
    "cat": "commerce",
    "img": {
      "src": "/projects/smartsuq.jpg",
      "width": 480,
      "height": 238
    },
    "link": "https://angular-smart-suq-app-gday.vercel.app",
    "domain": "smartsuq (demo)",
    "stack": [
      "Angular",
      "Firebase",
      "Firestore",
      "Angular Material",
      "Telegram Bot API"
    ],
    "en": {
      "title": "SmartSuq",
      "type": "Grocery & local commerce",
      "summary": "An Angular grocery storefront: browse and filter products, keep a persistent cart, place delivery orders, and notify the store on Telegram in real time.",
      "problem": "A local grocery needs to take delivery orders online and know about them the moment they arrive.",
      "actors": [
        [
          "Shopper",
          "Wants to order groceries for delivery quickly."
        ],
        [
          "Store owner",
          "Wants to know about every order immediately."
        ]
      ],
      "steps": [
        [
          "Shopper",
          "Browses products and filters by category."
        ],
        [
          "Shopper",
          "Builds a cart that persists between visits."
        ],
        [
          "Shopper",
          "Places a delivery order."
        ],
        [
          "Store owner",
          "Gets a Telegram message with the order in real time."
        ]
      ],
      "built": [
        "Angular storefront with Angular Material.",
        "Persistent cart and orders in Firebase / Firestore.",
        "Real-time order notifications through the Telegram Bot API."
      ]
    },
    "ar": {
      "title": "SmartSuq",
      "type": "بقالة وتجارة محلية",
      "summary": "متجر بقالة بـ Angular: تصفّح وفلترة المنتجات، وسلة بتفضل محفوظة، وطلبات توصيل، وتنبيه لحظي للمحل على تيليجرام.",
      "problem": "محل بقالة محلي محتاج ياخد طلبات التوصيل أونلاين ويعرف بيها أول ما توصل.",
      "actors": [
        [
          "المشتري",
          "عايز يطلب البقالة توصيل بسرعة."
        ],
        [
          "صاحب المحل",
          "عايز يعرف بكل طلب فوراً."
        ]
      ],
      "steps": [
        [
          "المشتري",
          "بيتصفّح المنتجات وبيفلتر بالقسم."
        ],
        [
          "المشتري",
          "بيعمل سلة بتفضل محفوظة بين الزيارات."
        ],
        [
          "المشتري",
          "بيطلب توصيل."
        ],
        [
          "صاحب المحل",
          "بتوصله رسالة على تيليجرام بالطلب في نفس اللحظة."
        ]
      ],
      "built": [
        "واجهة Angular بـ Angular Material.",
        "سلة محفوظة وطلبات على Firebase / Firestore.",
        "تنبيهات لحظية بالطلبات عن طريق Telegram Bot API."
      ]
    }
  }
];

export const getProject = (id: string) => PROJECTS.find((p) => p.id === id);
