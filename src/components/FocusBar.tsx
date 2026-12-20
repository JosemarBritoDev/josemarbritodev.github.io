"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDown,
  Code,
  Layers,
  Network,
  SlidersHorizontal,
} from "lucide-react";
import {
  getFocusOption,
  profile,
  type FocusArea,
  type FocusAreaOption,
} from "@/data/profile";
import { cn } from "@/lib/utils";
import { Container } from "./ui";

const focusIcons: Record<
  FocusAreaOption["icon"],
  typeof Layers
> = {
  layers: Layers,
  network: Network,
  code: Code,
};

export function FocusBar({
  focus,
  onChange,
}: {
  focus: FocusArea;
  onChange: (focus: FocusArea) => void;
}) {
  const focusMeta = getFocusOption(focus);

  return (
    <section
      aria-label="Perfil de foco"
      className="no-print relative z-10 -mt-3 pb-2 sm:-mt-4"
    >
      <Container>
        <div className="rounded-2xl border border-border bg-card/80 p-3 shadow-card backdrop-blur-xl sm:p-4">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-2.5 px-1">
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-accent/25 bg-accent/10 text-accent">
                <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-muted-strong sm:text-[11px]">
                  Ver perfil como
                </p>
                <p className="mt-0.5 hidden text-xs text-muted sm:block lg:hidden xl:block">
                  Priorize competências e projetos conforme o seu foco de contratação.
                </p>
              </div>
            </div>

            <div
              role="group"
              aria-label="Selecionar foco do perfil"
              className="grid grid-cols-3 gap-1 rounded-xl border border-border bg-background/70 p-1 lg:w-[560px] lg:shrink-0"
            >
              {profile.focusAreas.map((area) => {
                const Icon = focusIcons[area.icon];
                const isActive = focus === area.id;

                return (
                  <button
                    key={area.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => onChange(area.id)}
                    className={cn(
                      "relative flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg px-1.5 py-2 text-center text-[10.5px] font-medium leading-tight transition-colors sm:px-3 sm:text-xs md:text-[13px]",
                      isActive
                        ? "text-foreground"
                        : "text-muted hover:text-muted-strong",
                    )}
                  >
                    {isActive ? (
                      <motion.span
                        layoutId="focus-active-pill"
                        className="absolute inset-0 rounded-lg border border-accent/40 bg-accent/10 shadow-sm"
                        transition={{
                          type: "spring",
                          stiffness: 360,
                          damping: 32,
                        }}
                      />
                    ) : null}
                    <Icon
                      className={cn(
                        "relative hidden h-3.5 w-3.5 shrink-0 sm:block",
                        isActive ? "text-accent" : "text-muted",
                      )}
                      aria-hidden="true"
                    />
                    <span className="relative">{area.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-3 flex flex-col gap-2 border-t border-border/70 px-1 pt-3 sm:flex-row sm:items-center sm:justify-between">
            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={focus}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2 }}
                className="text-xs leading-relaxed text-muted-strong sm:text-[13px]"
              >
                <span className="mr-2 font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
                  {focusMeta.label}
                </span>
                {focusMeta.description}
              </motion.p>
            </AnimatePresence>
            <p className="inline-flex shrink-0 items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
              <ArrowDown className="h-3 w-3 text-accent" aria-hidden="true" />
              Ordem priorizada abaixo
            </p>
          </div>

          <p className="sr-only" aria-live="polite">
            Perfil de foco selecionado: {focusMeta.label}
          </p>
        </div>
      </Container>
    </section>
  );
}
