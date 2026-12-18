"use client";

import { useState } from "react";
import { EMAIL } from "@/i18n/config";
import { Icon } from "./icons";

export function CopyEmail({ label, done }: { label: string; done: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      className={copied ? "copy done" : "copy"}
      type="button"
      aria-label={label}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(EMAIL);
        } catch {
          /* clipboard blocked: the mailto link is still there */
        }
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
      }}
    >
      <span aria-live="polite">{copied ? done : label}</span>
      <Icon name={copied ? "check" : "copy"} />
    </button>
  );
}
