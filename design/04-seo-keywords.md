# farghl.com: keyword map (SEO, AEO, GEO)

Goal: farghl.com comes first for Islam's name in every common spelling, and ranks as high as possible for job keywords in English and Arabic.

Ground rules (Google penalises the opposite):
- Every keyword lives in **visible, useful content**: titles, headings, page copy, FAQ answers, blog posts.
- No hidden text, no keyword lists, no fake reviews or numbers.
- One page per search intent, so pages do not compete with each other.

## 1. Name and spellings (target: position 1)
People type the name in many ways. Each spelling below is covered by the `alternateName` field in the Person JSON-LD, by the FAQ answer "How is the name written?", and by the `llms.txt` intro.

| Spelling | Script |
|---|---|
| Islam Farghl | Latin (main) |
| Islam Farghal · Eslam Farghl · Eslam Farghal · Islam Fargal | Latin variants |
| Islam Mohamed Farghl | Full name (as on the CV) |
| farghl | Handle / domain |
| إسلام فرغل · اسلام فرغل · إسلام محمد فرغل | Arabic |

Also important for the name: the same links everywhere (LinkedIn, GitHub, TikTok, CV) so Google joins them into one person (`sameAs`).

## 2. Job keywords → page

| Search intent | English keywords | Arabic keywords | Page |
|---|---|---|---|
| Who to hire | full stack developer Egypt, full-stack engineer Egypt, freelance web developer Egypt, hire Next.js developer | مبرمج فول ستاك، مطور مواقع في مصر، مبرمج فري لانسر | Home `/en`, `/ar` |
| ERP / CRM | ERP developer Egypt, custom CRM development, lead management system | برمجة نظام ERP، برمجة CRM، نظام إدارة عملاء | `/services/erp-crm` |
| Automation | n8n automation expert, AI automation developer, workflow automation | أتمتة n8n، أتمتة بالذكاء الاصطناعي، AI agents | `/services/n8n-ai-automation` |
| Marketplaces | marketplace development, bidding platform, job portal development | برمجة منصة إلكترونية، منصة مناقصات، موقع توظيف | `/services/marketplaces` |
| E-commerce | custom e-commerce website development, online store development | برمجة متجر إلكتروني، تصميم متجر إلكتروني | `/services/ecommerce` |
| Web development | freelance web developer, hire Next.js developer | برمجة مواقع، مبرمج مواقع في مصر | `/services/web-development` |
| Recruitment | software engineer, full-stack engineer | مهندس برمجيات، مطور برمجيات | `/about` |
| Tech skills | Next.js developer, React developer, NestJS developer, bilingual RTL website | مطور Next.js، موقع عربي وإنجليزي | Home stack + blog posts |
| Proof | iTashteeb, Employer Magazine, KMC Medical… | | `/projects/*` |
| Long tail questions | "how to build a bilingual Next.js site", "n8n lead qualification" | | Blog |

## 3. AEO / GEO (AI answers: ChatGPT, Gemini, Perplexity, Google AI Overviews)
- Short, direct answers in FAQ blocks with `FAQPage` JSON-LD (home and each service page).
- `llms.txt` lists the name spellings, services, projects and posts in plain text.
- Every page states facts plainly: who, what, where (Egypt), languages, links.
- Blog posts answer one question each, with the answer in the first paragraph.

## 4. Blog
- `/en/blog` and `/ar/blog`; each post at `/[locale]/blog/[slug]`.
- Sources: Islam's LinkedIn posts (import from the LinkedIn data export, `Shares.csv`) and new posts that target the long-tail questions above.
- `BlogPosting` JSON-LD, RSS feed (`/feed.xml`), sitemap and `llms.txt` entries.

## 5. Outside the code (Islam's side, needed to rank)
1. Google Search Console: verify farghl.com, submit `https://www.farghl.com/sitemap.xml`, request indexing for `/en` and `/ar`.
2. Bing Webmaster Tools: same (Bing feeds ChatGPT search and Copilot).
3. Put `https://www.farghl.com` in the LinkedIn profile, GitHub profile, TikTok bio, and the CV.
4. Ask companies/products he built (iTashteeb, Employer Magazine, KMC…) for a credit link if they allow it.
5. Post on LinkedIn regularly and link back to the blog post version.
