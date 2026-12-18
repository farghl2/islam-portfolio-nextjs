# farghl.com: مراجعة UX/UI قبل إعادة التصميم

> المراجعة اتعملت على الموقع الحي (farghl.com) وعلى الكود في `main` بتاريخ 18 ديسمبر 2026.
> كل مشكلة مكتوب جنبها **الأثر** (ليه ده مهم للزائر) و**الحل** في التصميم الجديد.
> الترتيب حسب الخطورة: P0 = بيكسر التجربة أو الثقة، P1 = بيضعف الرسالة، P2 = تحسين.

---

## 1. الرسالة والـ Positioning

| # | المشكلة | الأثر | الحل |
|---|---|---|---|
| P0 | الـ Hero بيقول **"Available for Work"** و **"Hire Me"** مرتين، وإنت شغال حالياً في e-RAMO. | أي HR أو مدير بيشوفها هيستغرب، ولو حد من e-RAMO شافها هتعمل إحراج. الرسالة ما بتتطابقش مع LinkedIn. | "Get in touch" هادية، وسطر واضح: Software Engineer at e-RAMO. |
| P0 | المسمى مختلف في كل مكان: "Fullstack Developer" في الـ Hero، و "Frontend Engineer" في Experience، و "Full-Stack Engineer" في الـ title، و "Fullstack Developer crafting… bleeding-edge" في الفوتر. | الزائر مش فاهم إنت مين بالظبط، ومحركات البحث والـ AI بيلاقوا 4 أوصاف متضاربة. | مسمى واحد في كل حتة: **Software Engineer · Full-Stack**، والاتجاه الجديد (AI Applied Engineering) يتقال مرة واحدة بوضوح. |
| P0 | أرقام الـ Counter (15+ Projects، 8+ Happy Clients، 100% Commitment) مالهاش مصدر، و "100% Commitment" مش رقم أصلاً. | أي CEO أو HR عنده خبرة بيقرأها كحشو، فبتقلل الثقة بدل ما تزودها. | نشيل الـ Counter، والدليل يبقى من المشاريع نفسها: دورك وإيه اللي بنيته. |
| P1 | الـ Typewriter بيقلّب بين "Next.js / ERP & CRM / n8n / Nest.js / React / Angular". | أهم سطر في الصفحة مش مقروء في أي لحظة (في الـ screenshot ظاهر "n8n AI Aut_"). وكمان شكله template. | جملة ثابتة واحدة بتقول إنت بتبني إيه ولمين. |
| P1 | الـ Services مكتوبة كأنها وكالة: "Fintech & AI Commerce"، "High-scale digital marketplaces". | كلام عام ممكن يتقال عن أي حد، ومش مربوط بمشروع حقيقي. | "What I build" مربوطة بمشاريع: Marketplaces → iTashteeb، Recruitment/ATS → Employer Magazine، إلخ. |
| P1 | مفيش أي ذكر للدراسة (Navigation Science & Space Technology) ولا لمشروع التخرج. | دي نقطة مميزة وبتفتح كلام في أي مقابلة. | سطر في About، ومشروع التخرج في الـ Work. |
| P2 | الفوتر فيه "Privacy Policy" و "Terms of Service" كـ span مش لينكات. | عناصر شكلها قابل للضغط ومبتعملش حاجة، وده بيقلل الثقة. | نشيلهم. |

## 2. الـ Information Architecture

| # | المشكلة | الأثر | الحل |
|---|---|---|---|
| P0 | 13 مشروع بنفس الوزن ونفس الكارت، والمشاريع الأهم (iTashteeb، Employer Magazine) واخدة كارتين لكل واحد. | الزائر بيشوف شبكة صور شبه بعض ومش عارف يبدأ منين. | **Selected work**: 5 مشاريع بس، كل مشروع صف واحد فيه دورك والمشكلة واللي بنيته. والباقي في قائمة "Other work" مختصرة. |
| P1 | مفيش صفحة لكل مشروع. الكارت بيودّي على الموقع الخارجي على طول. | الزائر بيخرج من موقعك من أول ضغطة، وجوجل مش لاقي محتوى يعمله index عن شغلك. | كل مشروع ليه صفحة case study (`/en/work/itashteeb`)، واللينك الخارجي جواها. |
| P1 | ترتيب الأقسام: Hero ثم Counter ثم Services ثم Projects ثم Experience ثم Tools. | الـ Experience (أكتر حاجة الـ HR عايزها) جاية متأخرة، والـ Tools (أقل حاجة مهمة) واخدة قسم كامل. | Hero، ثم Selected work، ثم What I build، ثم Experience، ثم About + Education، ثم FAQ، ثم Contact. والـ stack يبقى سطر جوه كل مشروع. |
| P1 | لينك "Home" في الـ Nav، والـ Nav مفيهوش Contact كقسم. | لينك ملوش لازمة، والهدف الأساسي مش في الـ Nav. | Work · Experience · About · Contact، وزرار اللغة. |
| P2 | قسم "My Arsenal" فيه 18 logo بنفس الوزن (HTML و CSS و Figma جنب NestJS). | بيوصل إحساس "junior بيعدّ أدوات". | قائمة نصية مقسّمة: Frontend / Backend / Automation & AI. |

## 3. الـ Visual Design

| # | المشكلة | الأثر | الحل |
|---|---|---|---|
| P0 | Blobs بـ blur، و glow، و `animate-pulse` على الخلفيات، و gradient text في عناوين الـ Services، و footer غامق فيه glow. | ده بالظبط الشكل اللي بيقول "AI template". وكمان بيتعارض مع الـ light theme. | الألوان المسطحة بتاعة الـ design system زي ما هي: خلفية #F8FAFC، ونص #0F1729، وأزرق #2563EB للـ actions، و sky #38BDF8 للتفاصيل الصغيرة بس. فواصل بخط 1px. |
| P1 | ستايلات الكروت كتير: `rounded-3xl`، و `rounded-[2rem]`، و glass، و backdrop-blur، وظلال hover بالأزرق. | مفيش نظام واحد، وكل قسم شكله من موقع مختلف. | radius واحد (8px)، وborder واحد (#E2E8F0)، وبدون blur. |
| P1 | الصورة مايلة (`rotate-3`)، وحواليها logos لـ Next و Nest طايرة. | زخرفة مالهاش معنى وبتاخد العين من الاسم. | صورة مستقيمة بحجم معقول، وفيه caption صغير (الاسم · مصر). |
| P1 | الـ logo مكتوب "I**s**lam" والـ s بينطّ للأبد (`animate-bounce`). | حركة لا نهائية مشتتة، والاسم بيتقرأ غلط. | "Islam Farghl" نص عادي بـ Outfit. |
| P2 | الـ Dark mode موجود، والـ design system بتاعك light. | ضعف الشغل على QA، والـ dark متعملش بعناية. | Light بس. |
| P2 | موسيقى خلفية (`background.mp3`) وزرار صوت ثابت. | الموسيقى في موقع احترافي غير متوقعة ومزعجة. | نشيلها. |

## 4. الـ Typography والقراءة

| # | المشكلة | الأثر | الحل |
|---|---|---|---|
| P1 | نص الـ Services متوسّط في كروت ضيقة، 4 أعمدة، وكل سطر 3 أو 4 كلمات. | صعب القراءة، والعين بتقفز. | نص start-aligned، وطول السطر 60 إلى 75 حرف. |
| P1 | العناوين: "MY  Portfolio" (مسافتين)، و "My Arsenal"، و "Let's Talk for your Next Projects". | كلام متكرر في كل portfolio وفيه أخطاء صغيرة. | عناوين وصفية قصيرة: "Selected work"، "Experience". |
| P2 | `text-[11px] uppercase` في الـ tags. | صغير جداً، وبيضعف الـ contrast. | 13px على الأقل. |

## 5. الـ Motion

| # | المشكلة | الأثر | الحل |
|---|---|---|---|
| P0 | كل الأقسام بتبدأ `opacity: 0` ومستنية `whileInView`. في الـ screenshots فيه **شاشات كاملة فاضية** أثناء الـ scroll، والمحتوى باهت نصه. | الزائر بيفتكر الصفحة بايظة. ولو الـ JS اتأخر أو الـ bot مش بيعمل scroll، المحتوى مش ظاهر. | المحتوى ظاهر by default، والـ animation تحسين بس (progressive enhancement). حركة قصيرة (300 إلى 500ms)، ومرة واحدة. |
| P1 | حركات لا نهائية كتير: pulse، و bounce، و logos طايرة، والسهم بينطّ. | تشتيت، واستهلاك battery، ومش بتحترم `prefers-reduced-motion`. | الحركة بتحصل مرة واحدة ولسبب (دخول، أو hover، أو feedback). نحترم reduced-motion. |
| P2 | `staggerChildren` و spring على كل عنصر. | الـ Hero بياخد حوالي ثانية عشان يظهر كله. | الـ Hero يظهر في أقل من 600ms. |

## 6. الـ Accessibility والـ Semantics

| # | المشكلة | الأثر | الحل |
|---|---|---|---|
| P0 | الـ `<h1>` هو الـ logo "Islam" في كل صفحة. اسمك في الـ Hero هو `<h2>`، وعناوين الأقسام `<h3>`، والعنوان الكبير `<p>`. | جوجل وقارئات الشاشة مش فاهمين هيكل الصفحة. | `h1` واحد بس (الاسم والدور)، و `h2` لكل قسم. |
| P1 | `<Link><button>` متداخلين (Contact Me)، والكارت كله `<a>` وجواه `<h2>` و `<p>`. | HTML غلط، والـ keyboard focus بيقف مرتين. | عنصر تفاعلي واحد لكل action. |
| P1 | مفيش focus styles واضحة، وفيه نص رمادي فاتح على أبيض (`text-slate-400`). | الـ keyboard users تايهين، والـ contrast أقل من 4.5:1. | focus ring بالأزرق، و muted text بلون #475569. |
| P2 | اللينكات الخارجية مكتوب فيها `target="_blank"` من غير `rel`، ومن غير ما الزائر يعرف إنها هتفتح tab جديدة. | | `rel="noopener"` وأيقونة ↗ صغيرة. |

## 7. الـ Performance

| # | المشكلة | الأثر | الحل |
|---|---|---|---|
| P1 | صور المشاريع PNG مقاسها 1920×922 بتتعرض في كارت عرضه حوالي 380px. | تحميل تقيل، خصوصاً على الموبايل. | `next/image` بـ `sizes` مظبوطة، و WebP/AVIF. |
| P1 | مكتبات مش محتاجينها في الصفحة الأولى: motion و react-awesome-reveal و typewriter و zustand (للـ chatbot الواقف) وموسيقى mp3. | JS كتير والـ LCP أبطأ. | CSS transitions و IntersectionObserver صغير. نشيل الـ chatbot والموسيقى. |
| P2 | الـ chatbot بيكلم `/api/chat`، والـ route ده مش موجود في الريبو. | لو حد فتحه هيلاقي رسالة error. | نشيله دلوقتي. |

## 8. اللغة العربية والـ RTL

| # | المشكلة | الأثر | الحل |
|---|---|---|---|
| P0 | الموقع إنجليزي بس، رغم إن واحدة من أهم نقاط قوتك هي إنك بتبني منتجات Arabic/English RTL. | الادعاء مالوش دليل في موقعك نفسه، وجمهور الخليج ومصر العربي مش متخدم. | `/en` و `/ar`، وتصميم معمول لـ RTL من الأول (logical properties)، وخط IBM Plex Sans Arabic. |
| P1 | الكود مليان `mr-` و `left-` و `-translate-x` و `text-left`. | لو ضفنا العربي بشكلها الحالي هيبقى كل حاجة مقلوبة. | `ms-`/`me-`، و `start`/`end`، والأيقونات الاتجاهية بتتقلب في RTL. |

## 9. الـ SEO والـ AEO

| # | المشكلة | الأثر | الحل |
|---|---|---|---|
| P0 | مفيش sitemap ولا robots ولا JSON-LD، وصورة الـ OG مقاسها مربع 800×800 مكتوب عليه 1200×630. | المشاركة على LinkedIn شكلها مقصوص، ومحركات الإجابة مش لاقية بيانات منظمة. | Person و ProfilePage و WebSite و CreativeWork و FAQPage، و OG image لكل صفحة ولكل لغة، و `llms.txt`. |
| P1 | مفيش نص بيجاوب على "مين إسلام فرغل؟" في جملة واحدة واضحة. | ChatGPT و Perplexity ما عندهمش جملة يقتبسوها. | فقرة تعريف أول الصفحة، وقسم FAQ. |
