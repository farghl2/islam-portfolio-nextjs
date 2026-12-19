import Link from "next/link";
import { CV, EMAIL, GITHUB, LINKEDIN, TIKTOK, WHATSAPP } from "@/i18n/config";
import type { Dict } from "@/i18n/dictionary";
import { CopyEmail } from "./CopyEmail";
import { Icon } from "./icons";
import { LogoMark } from "./LogoMark";

export function Contact({ t, lang }: { t: Dict; lang: "en" | "ar" }) {
  const c = t.contact;
  return (
    <footer className="contact" id="contact">
      <div className="grid-sheet" aria-hidden="true" />
      <div className="wrap">
        <p className="label" data-r>{c.label}</p>
        <h2 data-r>
          {c.title[0]}
          <br />
          {c.title[1]}
        </h2>
        <p className="sub" data-r>{c.sub}</p>
        <div className="c-acts" data-r>
          <a className="btn c-wa" href={WHATSAPP} target="_blank" rel="noopener">
            <Icon name="whatsapp" />
            {c.wa}
          </a>
          <a className="btn c-mail" href={`mailto:${EMAIL}`}>
            <Icon name="mail" />
            <span className="ltr">{EMAIL}</span>
          </a>
          <CopyEmail label={c.copy} done={c.copied} />
        </div>
        <div className="foot">
          <span className="foot-brand">
            <LogoMark size={28} light />
            © 2026 {t.name} · {c.place}
          </span>
          <nav className="soc" aria-label="Links">
            <Link href={`/${lang}/blog`}>
              <Icon name="code" />
              {lang === "ar" ? "المدونة" : "Blog"}
            </Link>
            <a href={LINKEDIN} target="_blank" rel="noopener me">
              <Icon name="linkedin" />
              LinkedIn
            </a>
            <a href={GITHUB} target="_blank" rel="noopener me">
              <Icon name="github" />
              GitHub
            </a>
            <a href={TIKTOK} target="_blank" rel="noopener me">
              <Icon name="tiktok" />
              TikTok
            </a>
            <a href={CV} download>
              <Icon name="download" />
              {c.cv}
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
