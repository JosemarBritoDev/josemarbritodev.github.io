"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";

type CopyState = "idle" | "copied" | "error";

async function copyToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // segue para o fallback
  }

  try {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.top = "-9999px";
    document.body.appendChild(textarea);
    textarea.select();
    const succeeded = document.execCommand("copy");
    document.body.removeChild(textarea);
    return succeeded;
  } catch {
    return false;
  }
}

export function CopyEmailButton({
  className,
  label = "Copiar e-mail",
  iconOnly = false,
}: {
  className?: string;
  label?: string;
  iconOnly?: boolean;
}) {
  const [state, setState] = useState<CopyState>("idle");
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  async function handleCopy() {
    const succeeded = await copyToClipboard(profile.email);
    setState(succeeded ? "copied" : "error");

    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setState("idle"), 2200);
  }

  const isCopied = state === "copied";
  const isError = state === "error";
  const feedbackText = isCopied ? "Copiado!" : "Copie manualmente";

  return (
    <button
      type="button"
      onClick={handleCopy}
      title={isCopied ? "Copiado!" : "Copiar e-mail"}
      aria-label={
        isCopied ? "E-mail copiado" : `Copiar e-mail ${profile.email}`
      }
      className={cn(
        "no-print relative inline-flex h-11 items-center justify-center gap-2 rounded-xl border text-sm font-medium transition-all duration-200",
        iconOnly ? "w-11 shrink-0 px-0" : "px-4",
        isCopied || isError
          ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
          : "border-border bg-card text-muted-strong hover:border-accent/50 hover:text-accent",
        className,
      )}
    >
      {isCopied ? (
        <Check className="h-4 w-4" aria-hidden="true" />
      ) : (
        <Copy className="h-4 w-4" aria-hidden="true" />
      )}

      {!iconOnly ? (
        <span aria-live="polite">{isCopied || isError ? feedbackText : label}</span>
      ) : (
        <span
          role="status"
          aria-live="polite"
          className={cn(
            "pointer-events-none absolute right-[calc(100%+0.5rem)] top-1/2 z-30 -translate-y-1/2 whitespace-nowrap rounded-lg border bg-card px-2.5 py-1 font-mono text-[10px] font-medium shadow-lg transition-all duration-200",
            isCopied
              ? "border-emerald-500/35 text-emerald-700 dark:text-emerald-300"
              : "border-amber-500/35 text-amber-700 dark:text-amber-300",
            isCopied || isError
              ? "translate-x-0 opacity-100"
              : "translate-x-1 opacity-0",
          )}
        >
          {feedbackText}
        </span>
      )}
    </button>
  );
}
