"use client";

import { useState } from "react";
import { CheckIcon, CopyIcon } from "./icons";

export default function CopyEmail({ email, lang }: { email: string; lang: "es" | "en" }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked: the mailto link still works */
    }
  };
  const label = copied ? (lang === "es" ? "Copiado" : "Copied") : lang === "es" ? "Copiar correo" : "Copy email";
  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex h-10 items-center gap-2 rounded-full border border-line px-4 text-sm text-muted transition-colors hover:border-faint hover:text-ink"
      aria-live="polite"
    >
      {copied ? <CheckIcon /> : <CopyIcon />}
      {label}
    </button>
  );
}
