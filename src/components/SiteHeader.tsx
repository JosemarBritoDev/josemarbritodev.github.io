"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight, Download, Menu, X } from "lucide-react";
import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";
import { Container } from "./ui";
import { ThemeToggle } from "./ThemeToggle";

const navItems = [
  { label: "Sobre", href: "#sobre", id: "sobre" },
  { label: "Competências", href: "#competencias", id: "competencias" },
  { label: "Projetos", href: "#projetos", id: "projetos" },
  { label: "Experiência", href: "#experiencia", id: "experiencia" },
  { label: "Formação", href: "#formacao", id: "formacao" },
  { label: "Contato", href: "#contato", id: "contato" },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("sobre");
  const { scrollYProgress } = useScroll();
  const progressScale = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((section): section is HTMLElement => section !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-42% 0px -52% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setMenuOpen(false);
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  return (
    <header className="no-print fixed inset-x-0 top-0 z-50 border-b border-border/70 bg-background/80 backdrop-blur-xl">
      <Container className="flex h-16 items-center justify-between gap-3">
        <a
          href="#sobre"
          className="group flex shrink-0 items-center gap-2.5"
          aria-label={`${profile.name} — voltar ao início`}
          onClick={() => setMenuOpen(false)}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-accent/30 bg-surface font-mono text-xs font-bold tracking-tight shadow-sm transition-colors group-hover:border-accent/60">
            <span className="text-gradient">{profile.monogram}</span>
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-sm font-semibold tracking-tight text-foreground">
              Josemar Brito
            </span>
            <span className="mt-1 hidden font-mono text-[9px] uppercase tracking-[0.17em] text-muted xl:block">
              Infra · Redes · Full Stack
            </span>
          </span>
        </a>

        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-0.5 lg:flex"
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                aria-current={isActive ? "location" : undefined}
                className={cn(
                  "relative rounded-lg px-2.5 py-2 text-[13px] font-medium transition-colors",
                  isActive
                    ? "bg-surface text-foreground"
                    : "text-muted hover:bg-surface/70 hover:text-foreground",
                )}
              >
                {item.label}
                {isActive ? (
                  <motion.span
                    layoutId="nav-active-dot"
                    className="absolute -bottom-[1px] left-1/2 h-[2px] w-4 -translate-x-1/2 rounded-full bg-accent"
                    transition={{ duration: 0.25 }}
                  />
                ) : null}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a
            href={profile.resumeUrl}
            download
            className="hidden h-9 items-center justify-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 text-xs font-semibold text-accent transition-colors hover:bg-accent/20 sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            Currículo
          </a>
          <button
            type="button"
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card/70 text-muted-strong transition-colors hover:border-accent/40 hover:text-accent lg:hidden"
          >
            {menuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </Container>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="absolute inset-x-0 top-full border-b border-border bg-background shadow-2xl lg:hidden"
          >
            <Container className="py-4">
              <nav aria-label="Navegação mobile" className="flex flex-col gap-1">
                {navItems.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <a
                      key={item.id}
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      aria-current={isActive ? "location" : undefined}
                      className={cn(
                        "flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                        isActive
                          ? "bg-surface text-foreground"
                          : "text-muted-strong hover:bg-surface/70 hover:text-foreground",
                      )}
                    >
                      {item.label}
                      <ArrowUpRight
                        className={cn(
                          "h-4 w-4",
                          isActive ? "text-accent" : "text-muted/70",
                        )}
                        aria-hidden="true"
                      />
                    </a>
                  );
                })}
              </nav>

              <a
                href={profile.resumeUrl}
                download
                onClick={() => setMenuOpen(false)}
                className="mt-4 flex h-11 items-center justify-center gap-2 rounded-xl bg-accent px-4 text-sm font-semibold text-white dark:text-slate-950"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Baixar Currículo (PDF)
              </a>
            </Container>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <motion.div
        aria-hidden="true"
        style={{ scaleX: progressScale }}
        className="absolute inset-x-0 bottom-0 h-px origin-left bg-gradient-to-r from-accent via-accent-secondary to-accent"
      />
    </header>
  );
}
