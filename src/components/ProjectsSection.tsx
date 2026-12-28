"use client";

import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import {
  ArrowUpRight,
  Building2,
  Code,
  Globe,
  Lock,
  Server,
  Sparkles,
} from "lucide-react";
import {
  getFocusOption,
  isPriorityForFocus,
  profile,
  sortByFocus,
  type FocusArea,
} from "@/data/profile";
import { EASE_OUT, cn, getHostname } from "@/lib/utils";
import { Reveal } from "./Reveal";
import { Container, SectionHeading } from "./ui";

export function ProjectsSection({ focus }: { focus: FocusArea }) {
  const focusMeta = getFocusOption(focus);
  const sortedProjects = sortByFocus(profile.projects, focus);

  return (
    <section
      id="projetos"
      className="scroll-mt-24 border-t border-border/60 py-12 md:py-16 print:border-0 print:py-2"
    >
      <Container>
        <div className="mb-8 flex flex-col gap-5 md:mb-10 md:flex-row md:items-end md:justify-between print:mb-0">
          <Reveal>
            <SectionHeading
              kicker="Projetos em destaque"
              title="Soluções SaaS e ERPs em produção"
              description="Sistemas reais em operação, do desenho da arquitetura ao deploy e sustentação."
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
                Foco em {focusMeta.shortLabel}
              </motion.p>
            ) : null}
          </AnimatePresence>
        </div>

        <LayoutGroup id="projects-grid">
          <div className="projects-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 print:grid-cols-3 print:gap-3">
            {sortedProjects.map((project, index) => {
              const highlighted = isPriorityForFocus(project, focus);
              const isPrivate = project.status === "private";
              const CategoryIcon =
                project.category.toLowerCase().includes("infra") ? Server : Code;

              return (
                <motion.div
                  key={project.id}
                  layout
                  transition={{
                    layout: { duration: 0.45, ease: EASE_OUT },
                  }}
                  className="h-full"
                >
                  <Reveal delay={index * 0.05} className="h-full">
                    <article
                      className={cn(
                        "project-card relative flex h-full flex-col justify-between break-inside-avoid overflow-hidden rounded-2xl border bg-card p-4 transition-[border-color,box-shadow] duration-300 md:p-5 print:p-3",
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

                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex min-w-0 items-center gap-1.5 rounded-full border border-border bg-surface px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.08em] text-muted-strong">
                            <CategoryIcon
                              className="h-3 w-3 shrink-0 text-accent"
                              aria-hidden="true"
                            />
                            <span className="truncate">{project.category}</span>
                          </span>

                          {highlighted ? (
                            <span className="no-print inline-flex shrink-0 items-center gap-1 rounded-full border border-accent/30 bg-accent/10 px-2 py-0.5 font-mono text-[9px] font-medium uppercase tracking-[0.1em] text-accent">
                              <Sparkles className="h-2.5 w-2.5" aria-hidden="true" />
                              Foco
                            </span>
                          ) : (
                            <span
                              aria-hidden="true"
                              className="shrink-0 font-mono text-[10px] tracking-widest text-muted/50"
                            >
                              {String(index + 1).padStart(2, "0")}
                            </span>
                          )}
                        </div>

                        <div className="mt-3 flex flex-wrap items-center justify-between gap-x-2 gap-y-1.5">
                          <h3 className="text-base font-semibold tracking-tight text-foreground sm:text-lg">
                            {project.name}
                          </h3>
                          {!isPrivate ? (
                            <span className="inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.08em] text-emerald-700 dark:text-emerald-300">
                              <span
                                className="h-1.5 w-1.5 rounded-full bg-emerald-400"
                                aria-hidden="true"
                              />
                              {project.statusLabel}
                            </span>
                          ) : null}
                        </div>

                        <p className="mt-1.5 text-xs leading-relaxed text-muted-strong">
                          {project.description}
                        </p>

                        <ul
                          aria-label={`Stack do projeto ${project.name}`}
                          className="mt-3 flex flex-wrap gap-1.5 print:mt-2"
                        >
                          {project.stack.map((technology) => (
                            <li
                              key={technology}
                              className="rounded-md border border-border bg-surface/70 px-1.5 py-0.5 font-mono text-[10px] text-muted print:px-1 print:py-0.5 print:text-[7pt]"
                            >
                              {technology}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border/70 pt-3 print:mt-2 print:pt-1.5">
                        {project.url ? (
                          <>
                            <a
                              href={project.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`Abrir o projeto ${project.name} em nova aba`}
                              className="print-url inline-flex items-center gap-1 text-xs font-semibold text-accent transition-colors hover:text-accent/80"
                            >
                              Ver projeto
                              <ArrowUpRight
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                              />
                            </a>
                            <span className="no-print hidden items-center gap-1 font-mono text-[10px] text-muted sm:inline-flex">
                              <Globe className="h-3 w-3" aria-hidden="true" />
                              {getHostname(project.url)}
                            </span>
                          </>
                        ) : (
                          <>
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 font-mono text-[9px] font-medium uppercase tracking-[0.05em] text-amber-700 dark:text-amber-300">
                              <Lock className="h-3 w-3" aria-hidden="true" />
                              {project.statusLabel}
                            </span>
                            <span className="font-mono text-[9px] uppercase tracking-[0.08em] text-muted">
                              Acesso restrito
                            </span>
                          </>
                        )}
                      </div>
                    </article>
                  </Reveal>
                </motion.div>
              );
            })}
          </div>
        </LayoutGroup>

        <Reveal delay={0.1}>
          <a
            href={profile.company.url}
            target="_blank"
            rel="noopener noreferrer"
            className="no-print group mt-6 flex flex-col gap-3 rounded-2xl border border-border bg-surface/50 p-4 transition-colors hover:border-accent/40 sm:flex-row sm:items-center sm:justify-between sm:px-5 print:mt-2 print:p-2"
          >
            <span className="flex items-center gap-3">
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-accent/25 bg-accent/10 text-accent">
                <Building2 className="h-4 w-4" aria-hidden="true" />
              </span>
              <span>
                <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                  {profile.company.label}
                </span>
                <span className="mt-0.5 block text-sm font-medium text-muted-strong sm:text-foreground">
                  {profile.company.bannerText}
                </span>
              </span>
            </span>
            <span className="inline-flex shrink-0 items-center gap-1.5 font-mono text-xs font-medium text-accent">
              britoscode.tech
              <ArrowUpRight
                className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </span>
          </a>
        </Reveal>
      </Container>
    </section>
  );
}
