"use client";

import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface PrintResumeButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "type" | "onClick"> {
  children: ReactNode;
  onBeforePrint?: () => void;
}

/**
 * Dispara o diálogo de impressão do navegador para gerar o currículo em PDF
 * diretamente a partir do conteúdo atual de src/data/profile.ts.
 */
export function PrintResumeButton({
  children,
  className,
  onBeforePrint,
  ...props
}: PrintResumeButtonProps) {
  function handlePrint() {
    onBeforePrint?.();
    window.print();
  }

  return (
    <button
      type="button"
      onClick={handlePrint}
      className={cn("no-print", className)}
      {...props}
    >
      {children}
    </button>
  );
}
