"use client";

import { useState } from "react";
import {
  CalendarDays,
  ChevronDown,
  MapPin,
  Rocket,
  Users,
} from "lucide-react";
import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";
import { Container, SectionHeading } from "./ui";

export function ExperienceSection() {
  const [openId, setOpenId] = useState<string | null>(
    profile.experiences[0]?.id ?? null,
  );

  function toggleExperience(id: string) {
    setOpenId((current) => (current === id ? null : id));
  }

  return (
    <section
      id="experiencia"
      className="scroll-mt-24 border-t border-border/60 py-12 md:py-16 print:border-0 print:py-2"
    >
      <Container>
        <Reveal>
          <SectionHeading
            className="mb-8 md:mb-10"
            kicker="Trajetória profissional"
            title="Experiência em campo e em liderança"
            description="Mais de 10 anos atuando em infraestrutura, telecomunicações e operações críticas, com foco em diagnóstico, estabilidade e cumprimento de SLAs."
          />
        </Reveal>

        <ol className="relative space-y-4 before:absolute before:left-[7px] before:top-4 before:h-[calc(100%-2rem)] before:w-px before:bg-border print:mt-3 print:before:hidden">
          {profile.experiences.map((experience, index) => {
            const isOpen = openId === experience.id;
            const panelId = `experience-panel-${experience.id}`;
            const TagIcon =
              experience.tag === "Fundador & SaaS" ? Rocket : Users;

            return (
              <li
                key={experience.id}
                className="relative pl-8 sm:pl-10"
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute left-0 top-6 flex h-4 w-4 items-center justify-center rounded-full border bg-background print:hidden",
                    experience.current
                      ? "border-emerald-400/60"
                      : "border-border",
                  )}
                >
                  <span
                    className={cn(
                      "h-1.5 w-1.5 rounded-full",
                      experience.current
                        ? "bg-emerald-400"
                        : "bg-accent/80",
                    )}
                  />
                </span>

                <Reveal delay={index * 0.05}>
                  <article
                    className={cn(
                      "overflow-hidden rounded-2xl border bg-card transition-colors duration-300",
                      isOpen ? "border-accent/35" : "border-border",
                    )}
                  >
                    <button
                      type="button"
                      onClick={() => toggleExperience(experience.id)}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      className="flex w-full items-start justify-between gap-4 p-5 text-left sm:p-6 print:p-3"
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-base font-semibold tracking-tight text-foreground sm:text-lg">
                            {experience.company}
                          </h3>
                          {experience.current ? (
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-[9.5px] font-medium uppercase tracking-[0.12em] text-emerald-700 dark:text-emerald-300">
                              <span
                                className="h-1.5 w-1.5 rounded-full bg-emerald-400"
                                aria-hidden="true"
                              />
                              Atual
                            </span>
                          ) : null}
                          {experience.tag ? (
                            <span className="inline-flex items-center gap-1 rounded-full border border-accent/30 bg-accent/10 px-2 py-0.5 font-mono text-[9.5px] font-medium uppercase tracking-[0.1em] text-accent">
                              <TagIcon
                                className="h-2.5 w-2.5"
                                aria-hidden="true"
                              />
                              {experience.tag}
                            </span>
                          ) : null}
                        </div>

                        <p className="mt-1.5 text-sm font-medium text-accent sm:text-[15px]">
                          {experience.role}
                        </p>

                        <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px] text-muted">
                          <span className="inline-flex items-center gap-1.5">
                            <CalendarDays
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                            {experience.period}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                            {experience.location}
                          </span>
                        </p>
                      </div>

                      <span className="no-print mt-0.5 flex shrink-0 items-center gap-3">
                        <span className="hidden font-mono text-[10px] uppercase tracking-[0.12em] text-muted md:block">
                          {isOpen ? "Recolher" : "Atribuições"}
                        </span>
                        <span
                          className={cn(
                            "inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-surface text-muted transition-all duration-300",
                            isOpen &&
                              "rotate-180 border-accent/35 text-accent",
                          )}
                        >
                          <ChevronDown
                            className="h-4 w-4"
                            aria-hidden="true"
                          />
                        </span>
                      </span>
                    </button>

                    <div
                      id={panelId}
                      data-open={isOpen}
                      aria-hidden={!isOpen}
                      className="accordion-panel"
                    >
                      <div>
                        <ul className="space-y-2.5 border-t border-border/70 px-5 pb-5 pt-4 sm:px-6 sm:pb-6 print:border-t-0 print:px-0 print:pb-0 print:pt-1">
                          {experience.bullets.map((bullet) => (
                            <li
                              key={bullet}
                              className="flex gap-2.5 text-sm leading-relaxed text-muted-strong"
                            >
                              <span
                                className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-accent"
                                aria-hidden="true"
                              />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
