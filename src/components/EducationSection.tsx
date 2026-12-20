import {
  Award,
  BadgeCheck,
  Building2,
  CalendarDays,
  CircleCheck,
  GraduationCap,
  Languages,
} from "lucide-react";
import { profile } from "@/data/profile";
import { Reveal } from "./Reveal";
import { Container, SectionHeading } from "./ui";

export function EducationSection() {
  return (
    <section
      id="formacao"
      className="scroll-mt-24 border-t border-border/60 py-12 md:py-16 print:border-0 print:py-2"
    >
      <Container>
        <Reveal>
          <SectionHeading
            className="mb-8 md:mb-10"
            kicker="Formação & certificações"
            title="Base acadêmica e atualização contínua"
            description="Quatro formações concluídas e certificações recentes em Inteligência Artificial, redes, Python e desenvolvimento."
          />
        </Reveal>

        <div className="edu-layout grid grid-cols-1 gap-6 lg:grid-cols-[1.08fr_0.92fr] print:mt-3 print:gap-4">
          <div>
            <div className="flex items-center justify-between gap-3">
              <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.12em] text-foreground">
                <GraduationCap
                  className="h-4 w-4 text-accent"
                  aria-hidden="true"
                />
                Formação acadêmica
              </h3>
              <span className="hidden font-mono text-[10px] text-muted sm:inline">
                4 formações · concluídas
              </span>
            </div>

            <div className="mt-4 space-y-3">
              {profile.education.map((item, index) => (
                <Reveal key={item.id} delay={index * 0.05}>
                  <article className="rounded-2xl border border-border bg-card p-4 sm:p-5 print:p-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-md border border-accent/25 bg-accent/10 px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-accent">
                        {item.kind}
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-[10px] font-medium uppercase tracking-[0.1em] text-emerald-700 dark:text-emerald-300">
                        <CircleCheck
                          className="h-3.5 w-3.5"
                          aria-hidden="true"
                        />
                        {item.status}
                      </span>
                    </div>

                    <h4 className="mt-3 text-[15px] font-semibold leading-snug tracking-tight text-foreground">
                      {item.title}
                    </h4>

                    <div className="mt-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-xs text-muted">
                      <span className="inline-flex items-center gap-1.5">
                        <Building2
                          className="h-3.5 w-3.5"
                          aria-hidden="true"
                        />
                        {item.institution}
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px]">
                        <CalendarDays
                          className="h-3.5 w-3.5"
                          aria-hidden="true"
                        />
                        {item.period}
                      </span>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <Reveal delay={0.08}>
              <div className="rounded-2xl border border-border bg-card p-5 sm:p-6 print:p-3">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.12em] text-foreground">
                    <Award
                      className="h-4 w-4 text-accent"
                      aria-hidden="true"
                    />
                    Cursos e certificações
                  </h3>
                  <span className="rounded-full border border-border bg-surface px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                    2026
                  </span>
                </div>

                <ul className="mt-4 divide-y divide-border/70">
                  {profile.certifications.map((certification) => (
                    <li
                      key={certification.id}
                      className="flex items-start gap-3 py-3 first:pt-0 last:pb-0"
                    >
                      <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-border bg-surface text-accent">
                        <BadgeCheck
                          className="h-3.5 w-3.5"
                          aria-hidden="true"
                        />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-medium leading-snug text-foreground">
                          {certification.title}
                        </p>
                        <p className="mt-1 flex flex-wrap items-center justify-between gap-x-3 gap-y-0.5 font-mono text-[10.5px] text-muted">
                          <span>{certification.issuer}</span>
                          <span>{certification.date}</span>
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="rounded-2xl border border-border bg-card p-5 sm:p-6 print:p-3">
                <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.12em] text-foreground">
                  <Languages
                    className="h-4 w-4 text-accent"
                    aria-hidden="true"
                  />
                  Idiomas
                </h3>
                <ul className="mt-4 space-y-3">
                  {profile.languages.map((language) => (
                    <li
                      key={language.name}
                      className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                    >
                      <span className="text-sm font-medium text-foreground">
                        {language.name}
                      </span>
                      <span className="text-xs leading-relaxed text-muted sm:text-right">
                        {language.level}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
