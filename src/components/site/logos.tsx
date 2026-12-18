import { Icon } from "./icons";

const LP = "/tools-images/";
const LOGOS: [RegExp, string][] = [
  [/^next/i, "nextjslogo.png"],
  [/^react(?! \+)/i, "reactjs.png"],
  [/nest/i, "nestjs.png"],
  [/typescript|^ts$/i, "typescript.png"],
  [/tailwind/i, "Tailwind.png"],
  [/zustand/i, "zustand.jpeg"],
  [/angular material/i, "angmat.jpg"],
  [/^angular/i, "ang.jpg"],
  [/n8n/i, "n8n.svg"],
  [/postgres/i, "postgresql.png"],
  [/mysql/i, "mySql.png"],
  [/redux/i, "Redux.png"],
  [/rxjs/i, "rxjs.svg"],
  [/figma/i, "figma.png"],
  [/shadcn/i, "shadcn.png"],
  [/^mui/i, "mui.png"],
  [/react \+ vite/i, "reactjs.png"],
];

export const logoSrc = (name: string) => {
  const m = LOGOS.find(([r]) => r.test(name));
  return m ? LP + m[1] : null;
};

/* Small decorative logos: plain <img> keeps them out of the image optimizer. */
/* eslint-disable @next/next/no-img-element */
export function Logo({ name, sm }: { name: string; sm?: boolean }) {
  const src = logoSrc(name);
  return (
    <span className={sm ? "lg sm" : "lg"}>
      {src ? (
        <img src={src} alt="" width={18} height={18} loading="lazy" decoding="async" />
      ) : (
        <Icon name={/api|webhook|jwt|rbac/i.test(name) ? "server" : "code"} />
      )}
      {name}
    </span>
  );
}

export function LogoImg({ name, title }: { name: string; title?: boolean }) {
  const src = logoSrc(name);
  if (!src) return null;
  return <img src={src} alt={title ? name : ""} title={title ? name : undefined} width={28} height={28} loading="lazy" decoding="async" />;
}
