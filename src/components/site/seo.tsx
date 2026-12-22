import type { Project } from "@/content/projects";
import type { Service } from "@/content/services";
import type { Post } from "@/content/blog";
import { CATEGORIES, PROJECTS } from "@/content/projects";
import { EMAIL, GITHUB, LINKEDIN, TIKTOK, type Locale, SITE_URL, url } from "@/i18n/config";
import { getDict } from "@/i18n/dictionary";
import { HOME_LABEL } from "@/i18n/meta";

type Ld = Record<string, unknown>;

export function JsonLd({ data }: { data: Ld | Ld[] }) {
  // JSON.stringify output with "<" escaped so content can never close the script tag.
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}

/** Every common spelling of the name, so searches for any of them resolve to this person. */
export const NAME_VARIANTS = [
  "Islam Farghal",
  "Eslam Farghl",
  "Eslam Farghal",
  "Islam Fargal",
  "Islam Mohamed Farghl",
  "farghl",
  "إسلام فرغل",
  "اسلام فرغل",
  "إسلام محمد فرغل",
];

const PERSON_ID = `${SITE_URL}/#person`;
const SITE_ID = `${SITE_URL}/#website`;
const SERVICE_ID = `${SITE_URL}/#service`;

export function person(l: Locale): Ld {
  const t = getDict(l);
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: "Islam Farghl",
    alternateName: NAME_VARIANTS,
    givenName: "Islam",
    familyName: "Farghl",
    jobTitle: ["Full-Stack Engineer", "Full-Stack Developer", "Software Engineer"],
    description: t.meta.description,
    url: url(l),
    image: `${SITE_URL}/hero-bg.webp`,
    email: `mailto:${EMAIL}`,
    address: { "@type": "PostalAddress", addressLocality: "Cairo", addressCountry: "EG" },
    alumniOf: { "@type": "CollegeOrUniversity", name: "Beni-Suef University" },
    hasOccupation: { "@type": "Occupation", name: "Full-Stack Software Engineer", occupationLocation: { "@type": "Country", name: "Egypt" } },
    worksFor: { "@type": "Organization", name: "e-RAMO for Digital Solutions" },
    knowsLanguage: ["ar", "en"],
    knowsAbout: ["Next.js", "React", "NestJS", "Node.js", "TypeScript", "PostgreSQL", "Prisma", "n8n", "ERP", "CRM", "E-commerce", "Marketplaces", "AI automation"],
    sameAs: [LINKEDIN, GITHUB, TIKTOK],
  };
}

export function homeLd(l: Locale): Ld {
  const t = getDict(l);
  return {
    "@context": "https://schema.org",
    "@graph": [
      person(l),
      {
        "@type": "WebSite",
        "@id": SITE_ID,
        url: SITE_URL,
        name: "Islam Farghl",
        alternateName: ["farghl.com", "إسلام فرغل"],
        description: t.meta.description,
        inLanguage: ["en", "ar"],
        publisher: { "@id": PERSON_ID },
      },
      {
        "@type": "ProfilePage",
        url: url(l),
        name: t.meta.title,
        inLanguage: l,
        isPartOf: { "@id": SITE_ID },
        mainEntity: { "@id": PERSON_ID },
        about: { "@id": PERSON_ID },
        publisher: { "@id": PERSON_ID },
      },
      {
        "@type": "ProfessionalService",
        "@id": SERVICE_ID,
        name: "Islam Farghl",
        description: t.meta.description,
        email: EMAIL,
        logo: `${SITE_URL}/logo-512.png`,
        image: `${SITE_URL}/logo-512.png`,
        url: url(l),
        founder: { "@id": PERSON_ID },
        areaServed: ["EG", "SA", "AE", "Worldwide"],
        availableLanguage: ["ar", "en"],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: t.home.servT,
          itemListElement: t.home.services.map(([, name, description]) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name, description },
          })),
        },
      },
      {
        "@type": "FAQPage",
        inLanguage: l,
        mainEntity: t.home.faq.map(([q, a]) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: a },
        })),
      },
    ],
  };
}

/** BreadcrumbList that always starts with Home. */
export function crumbLd(l: Locale, items: { name: string; item: string }[]): Ld {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: HOME_LABEL[l], item: url(l) }, ...items].map((x, i) => ({ "@type": "ListItem", position: i + 1, ...x })),
  };
}

export function aboutLd(l: Locale): Ld[] {
  const t = getDict(l);
  return [
    crumbLd(l, [{ name: l === "ar" ? "عنّي" : "About", item: url(l, "/about") }]),
    {
      "@context": "https://schema.org",
      "@type": "ProfilePage",
      url: url(l, "/about"),
      name: l === "ar" ? "عن إسلام فرغل" : "About Islam Farghl",
      inLanguage: l,
      isPartOf: { "@id": SITE_ID },
      about: { "@id": PERSON_ID },
      mainEntity: { ...person(l), description: t.meta.description },
    },
  ];
}

export function projectsLd(l: Locale): Ld[] {
  const t = getDict(l);
  return [crumbLd(l, [{ name: t.meta.projectsTitle, item: url(l, "/projects") }]), {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: t.meta.projectsTitle,
    description: t.meta.projectsDescription,
    url: url(l, "/projects"),
    inLanguage: l,
    author: { "@id": PERSON_ID },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: PROJECTS.length,
      itemListElement: PROJECTS.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: url(l, `/projects/${p.id}`),
        name: p[l].title,
      })),
    },
  }];
}

export function projectLd(l: Locale, p: Project): Ld {
  const t = getDict(l);
  const c = p[l];
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        name: c.title,
        headline: `${c.title}: ${c.type}`,
        description: c.summary,
        url: url(l, `/projects/${p.id}`),
        inLanguage: l,
        genre: CATEGORIES[p.cat][l],
        keywords: p.stack.join(", "),
        ...(p.img ? { image: `${SITE_URL}${p.img.src}` } : {}),
        ...(p.link ? { sameAs: p.link } : {}),
        creator: { "@type": "Person", "@id": PERSON_ID, name: "Islam Farghl" },
        ...(p.company && p.company !== "Personal" ? { sourceOrganization: { "@type": "Organization", name: p.company } } : {}),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: HOME_LABEL[l], item: url(l) },
          { "@type": "ListItem", position: 2, name: t.meta.projectsTitle, item: url(l, "/projects") },
          { "@type": "ListItem", position: 3, name: c.title, item: url(l, `/projects/${p.id}`) },
        ],
      },
    ],
  };
}

export function serviceLd(l: Locale, sv: Service): Ld {
  const t = getDict(l);
  const c = sv[l];
  const u = url(l, `/services/${sv.slug}`);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: c.title,
        serviceType: c.title,
        description: c.description,
        url: u,
        inLanguage: l,
        areaServed: [{ "@type": "Country", name: "Egypt" }, "Worldwide"],
        availableLanguage: ["ar", "en"],
        provider: { "@type": "Person", "@id": PERSON_ID, name: "Islam Farghl" },
      },
      {
        "@type": "FAQPage",
        mainEntity: c.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: HOME_LABEL[l], item: url(l) },
          { "@type": "ListItem", position: 2, name: t.nav.services, item: `${url(l)}#services` },
          { "@type": "ListItem", position: 3, name: c.title, item: u },
        ],
      },
    ],
  };
}

export function blogLd(l: Locale, posts: Post[]): Ld[] {
  return [crumbLd(l, [{ name: l === "ar" ? "المدونة" : "Blog", item: url(l, "/blog") }]), {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: l === "ar" ? "مدونة إسلام فرغل" : "Islam Farghl · Blog",
    url: url(l, "/blog"),
    inLanguage: l,
    author: { "@id": PERSON_ID },
    blogPost: posts.map((p) => ({ "@type": "BlogPosting", headline: p.title, url: url(p.lang, `/blog/${p.slug}`), datePublished: p.date })),
  }];
}

export function postLd(p: Post): Ld {
  const u = url(p.lang, `/blog/${p.slug}`);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: p.title,
        description: p.description,
        url: u,
        mainEntityOfPage: u,
        inLanguage: p.lang,
        datePublished: p.date,
        dateModified: p.date,
        wordCount: p.words,
        image: `${SITE_URL}/${p.lang}/opengraph-image`,
        keywords: p.tags.join(", "),
        author: { "@type": "Person", "@id": PERSON_ID, name: "Islam Farghl", url: SITE_URL },
        publisher: { "@type": "Person", "@id": PERSON_ID, name: "Islam Farghl" },
        ...(p.source ? { isBasedOn: p.source } : {}),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: HOME_LABEL[p.lang], item: url(p.lang) },
          { "@type": "ListItem", position: 2, name: p.lang === "ar" ? "المدونة" : "Blog", item: url(p.lang, "/blog") },
          { "@type": "ListItem", position: 3, name: p.title, item: u },
        ],
      },
    ],
  };
}
