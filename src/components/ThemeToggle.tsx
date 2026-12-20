"use client";

import { Moon, Sun } from "lucide-react";

/**
 * Alterna o tema entre Dark Mode (padrão) e Light Mode.
 * O tema inicial é aplicado antes da hidratação pelo script em layout.tsx.
 */
export function ThemeToggle() {
  function toggleTheme() {
    const root = document.documentElement;
    const isDark = root.classList.toggle("dark");
    root.style.colorScheme = isDark ? "dark" : "light";
    try {
      localStorage.setItem("theme", isDark ? "dark" : "light");
    } catch {
      // localStorage indisponível (ex.: navegação privada restrita)
    }
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Alternar entre tema escuro e claro"
      title="Alternar tema"
      className="no-print inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card/70 text-muted-strong transition-colors hover:border-accent/40 hover:text-accent"
    >
      <Sun className="hidden h-4 w-4 dark:block" aria-hidden="true" />
      <Moon className="h-4 w-4 dark:hidden" aria-hidden="true" />
    </button>
  );
}
