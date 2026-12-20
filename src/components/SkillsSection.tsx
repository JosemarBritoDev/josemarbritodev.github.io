"use client";

import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import {
  Bot,
  Code,
  Network,
  Server,
  Sparkles,
} from "lucide-react";
import {
  getFocusOption,
  isPriorityForFocus,
  profile,
  sortByFocus,
  type FocusArea,
  type SkillIcon,
} from "@/data/profile";
import { EASE_OUT, cn } from "@/lib/utils";
import { Reveal } from "./Reveal";
import { Container, SectionHeading } from "./ui";

const skillIcons: Record<SkillIcon, LucideIcon> = {
  network: Network,
  server: Server,
  code: Code,
  bot: Bot,
};

export function SkillsSection({ focus }: { focus: FocusArea }) {
  const focusMeta = getFocusOption(focus);
  const sortedGroups = sortByFocus(profile.skillGroups, focus);

  return (
    <section
      id="competencias"
      className="scroll-mt-24 border-t border-border/60 py-12 md:py-16 print:border-0 print:py-2"
    >
      <Container>
        <div className="mb-8 flex flex-col gap-5 md:mb-10 md:flex-row md:items-end md:justify-between print:mb-0">
          <Reveal>
            <SectionHeading
              kicker="Matriz de competências"
              title="Competências técnicas"
              description="Principais domínios e tecnologias que utilizo no dia a dia, priorizados conforme o perfil selecionado."
            />
          </Reveal>

          <AnimatePresence mode="wait" initial={false}>
            {focus !== "overview" ? (
              <motion.p
                key={focus}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="no-print inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-accent/30 bg-accent/10 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-accent md:self-auto"
              >
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Priorizando {focusMeta.shortLabel}
              </motion.p>
            ) : null}
          </AnimatePresence>
        </div>

        <LayoutGroup id="skills-grid">
          <div className="skills-grid grid grid-cols-1 gap-4 md:grid-cols-2 print:mt-3">
            {sortedGroups.map((group, index) => {
              const Icon = skillIcons[group.icon];
              const highlighted = isPriorityForFocus(group, focus);

              return (
                <motion.div
                  key={group.id}
                  layout
                  transition={{
                    layout: { duration: 0.45, ease: EASE_OUT },
                  }}
                  className="h-full"
                >
                  <Reveal delay={index * 0.05} className="h-full">
                    <article
                      className={cn(
                        "relative flex h-full flex-col overflow-hidden rounded-2xl border bg-card p-5 transition-[border-color,box-shadow] duration-300 sm:p-6 print:p-3",
                        highlighted
                          ? "border-accent/45 shadow-glow"
                          : "border-border",
                      )}
                    >
                      {highlighted ? (
                        <span
                          aria-hidden="true"
                          className="no-print absolute inset-x-0 top-0 h-px bg-gradient-to-r from-accent via-accent-secondary to-transparent"
                        />
                      ) : null}

                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-start gap-3">
                          <span
                            className={cn(
                              "inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border",
                              highlighted
                                ? "border-accent/35 bg-accent/10 text-accent"
                                : "border-border bg-surface text-muted-strong",
                            )}
                          >
                            <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                          </span>
                          <div>
                            <h3 className="text-[15px] font-semibold leading-snug tracking-tight text-foreground sm:text-base">
                              {group.title}
                            </h3>
                            <p className="mt-1 text-xs leading-relaxed text-muted">
                              {group.description}
                            </p>
                          </div>
                        </div>

                        {highlighted ? (
                          <span className="no-print inline-flex shrink-0 items-center gap-1 rounded-full border border-accent/30 bg-accent/10 px-2 py-1 font-mono text-[9px] font-medium uppercase tracking-[0.12em] text-accent">
                            <Sparkles className="h-2.5 w-2.5" aria-hidden="true" />
                            Foco
                          </span>
                        ) : (
                          <span
                            aria-hidden="true"
                            className="hidden font-mono text-[10px] tracking-widest text-muted/50 sm:block"
                          >
                            {String(index + 1).padStart(2, "0")}
                          </span>
                        )}
                      </div>

                      <ul className="mt-5 flex flex-wrap gap-2 print:mt-2 print:gap-1">
                        {group.skills.map((skill) => (
                          <li
                            key={skill}
                            className="rounded-lg border border-border bg-surface/70 px-2.5 py-1.5 font-mono text-[11px] leading-snug text-muted-strong print:px-1.5 print:py-0.5 print:text-[8pt]"
                          >
                            {skill}
                          </li>
                        ))}
                      </ul>
                    </article>
                  </Reveal>
                </motion.div>
              );
            })}
          </div>
        </LayoutGroup>
      </Container>
    </section>
  );
}
