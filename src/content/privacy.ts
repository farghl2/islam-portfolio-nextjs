import type { Locale } from "@/i18n/config";
import { EMAIL } from "@/i18n/config";

/** Privacy policy for farghl.com and its subdomains (e.g. nouri.farghl.com, the interactive lessons). */
export const PRIVACY_UPDATED = "2026-12-27";

type Block = { h: string; p?: string[]; ul?: string[] };
type Privacy = { label: string; title: string; description: string; updated: string; intro: string; blocks: Block[] };

export const PRIVACY: Record<Locale, Privacy> = {
  en: {
    label: "Privacy",
    title: "Privacy Policy",
    description: "How farghl.com and its subdomains use cookies, Google AdSense advertising and Google Analytics, and the choices you have.",
    updated: "Last updated: 27 December 2026",
    intro:
      "This policy explains what information is collected when you visit farghl.com, the personal website of Islam Farghl, and its subdomains, such as nouri.farghl.com (free interactive lessons for secondary-school students). We keep it short and plain.",
    blocks: [
      {
        h: "Information we collect",
        p: [
          "You can use this website without an account and without giving us your name or email. We do not sell personal information.",
          "If you contact us by email or WhatsApp, we receive what you send (for example your name, number and message) and use it only to reply to you.",
        ],
      },
      {
        h: "Advertising (Google AdSense)",
        p: [
          "This website uses Google AdSense to show ads. Third-party vendors, including Google, use cookies to serve ads based on your previous visits to this website and to other websites.",
          "Google's use of advertising cookies enables it and its partners to serve ads to you based on your visits to this site and/or other sites on the Internet.",
        ],
        ul: [
          "You can turn off personalised advertising in Google's Ads Settings: https://adssettings.google.com",
          "You can also opt out of some third-party vendors' use of cookies for personalised advertising at https://www.aboutads.info",
          "How Google uses information from sites that use its services: https://policies.google.com/technologies/partner-sites",
        ],
      },
      {
        h: "Analytics (Google Analytics)",
        p: [
          "farghl.com uses Google Analytics to count visits and to see which pages are read, so we know what is useful.",
          "The interactive lessons on nouri.farghl.com also use Google Analytics to see which lessons and levels are opened and finished, so we can make the lessons easier to learn from.",
          "For the lessons we only send the subject, the lesson number and the level number, never names, emails or answers. Google Analytics uses cookies and processes data as described in Google's Privacy Policy: https://policies.google.com/privacy",
        ],
      },
      {
        h: "Data stored on your device",
        p: [
          "The lessons save your progress (levels finished, points, the last lesson you opened and your light or dark theme) in your browser's local storage. It stays on your device and is not sent to us. Clearing your browser's site data removes it.",
        ],
      },
      {
        h: "Children",
        p: [
          "The lessons are made for secondary-school students. We do not knowingly collect personal information from children under 13. If you believe a child has sent us personal information, contact us and we will delete it.",
        ],
      },
      {
        h: "Your choices",
        ul: [
          "Block or delete cookies in your browser settings.",
          "Turn off personalised ads in Google's Ads Settings.",
          "Clear this site's data in your browser to remove saved lesson progress.",
        ],
      },
      {
        h: "Changes and contact",
        p: [
          "If this policy changes, we will update this page and the date at the top.",
          `Questions about privacy: ${EMAIL}`,
        ],
      },
    ],
  },
  ar: {
    label: "الخصوصية",
    title: "سياسة الخصوصية",
    description: "كيف يستخدم farghl.com والمواقع التابعة له الكوكيز وإعلانات Google AdSense وGoogle Analytics، والخيارات المتاحة لك.",
    updated: "آخر تحديث: ٢٧ ديسمبر ٢٠٢٦",
    intro:
      "توضّح هذه السياسة المعلومات التي تُجمَع عند زيارتك لموقع farghl.com، الموقع الشخصي لإسلام فرغل، والمواقع الفرعية التابعة له مثل nouri.farghl.com (دروس تفاعلية مجانية لطلاب المرحلة الثانوية).",
    blocks: [
      {
        h: "المعلومات التي نجمعها",
        p: [
          "يمكنك استخدام الموقع من غير حساب ومن غير ما تعطينا اسمك أو بريدك الإلكتروني. نحن لا نبيع أي معلومات شخصية.",
          "إذا تواصلت معنا عبر البريد الإلكتروني أو واتساب، نستلم ما ترسله (مثل اسمك ورقمك ورسالتك) ونستخدمه فقط للرد عليك.",
        ],
      },
      {
        h: "الإعلانات (Google AdSense)",
        p: [
          "يستخدم هذا الموقع Google AdSense لعرض الإعلانات. تستخدم جهات خارجية، منها Google، ملفات تعريف الارتباط (الكوكيز) لعرض إعلانات بناءً على زياراتك السابقة لهذا الموقع ولمواقع أخرى.",
          "يتيح استخدام Google لملفات تعريف الارتباط الإعلانية لها ولشركائها عرض إعلانات لك بناءً على زياراتك لهذا الموقع و/أو مواقع أخرى على الإنترنت.",
        ],
        ul: [
          "يمكنك إيقاف الإعلانات المخصّصة من إعدادات الإعلانات في Google: https://adssettings.google.com",
          "ويمكنك أيضًا إيقاف استخدام بعض الجهات الخارجية للكوكيز في الإعلانات المخصّصة من: https://www.aboutads.info",
          "كيف تستخدم Google المعلومات من المواقع التي تستخدم خدماتها: https://policies.google.com/technologies/partner-sites",
        ],
      },
      {
        h: "الإحصائيات (Google Analytics)",
        p: [
          "يستخدم farghl.com خدمة Google Analytics لمعرفة عدد الزيارات وأي الصفحات تُقرأ، حتى نعرف ما المفيد.",
          "وتستخدم الدروس التفاعلية على nouri.farghl.com أيضًا Google Analytics لمعرفة أي الدروس والمستويات تُفتح وتُكمَل، حتى نجعل الدروس أسهل في التعلّم.",
          "في الدروس نرسل المادة ورقم الدرس ورقم المستوى فقط، ولا نرسل أي أسماء أو بريد إلكتروني أو إجابات. يستخدم Google Analytics الكوكيز ويعالج البيانات كما هو موضّح في سياسة خصوصية Google: https://policies.google.com/privacy",
        ],
      },
      {
        h: "البيانات المحفوظة على جهازك",
        p: [
          "تحفظ الدروس تقدّمك (المستويات التي أنهيتها، والنقاط، وآخر درس فتحته، والوضع الفاتح أو الداكن) في التخزين المحلي للمتصفح. تبقى هذه البيانات على جهازك ولا تُرسَل إلينا، وتُحذَف عند مسح بيانات الموقع من المتصفح.",
        ],
      },
      {
        h: "الأطفال",
        p: [
          "الدروس مصمّمة لطلاب المرحلة الثانوية. نحن لا نجمع عن قصد أي معلومات شخصية من أطفال أقل من ١٣ سنة. إذا كنت تعتقد أن طفلًا أرسل لنا معلومات شخصية، تواصل معنا وسنحذفها.",
        ],
      },
      {
        h: "اختياراتك",
        ul: [
          "منع الكوكيز أو حذفها من إعدادات المتصفح.",
          "إيقاف الإعلانات المخصّصة من إعدادات الإعلانات في Google.",
          "مسح بيانات هذا الموقع من المتصفح لحذف تقدّم الدروس المحفوظ.",
        ],
      },
      {
        h: "التغييرات والتواصل",
        p: [
          "إذا تغيّرت هذه السياسة، سنحدّث هذه الصفحة والتاريخ المكتوب في أعلاها.",
          `لأي سؤال عن الخصوصية: ${EMAIL}`,
        ],
      },
    ],
  },
};
