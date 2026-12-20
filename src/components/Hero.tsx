import Image from "next/image";
import type { LucideIcon } from "lucide-react";
import {
  Clock,
  Download,
  GraduationCap,
  Languages,
  Layers,
  MapPin,
  Network,
  Terminal,
  Users,
} from "lucide-react";
import { profile, type StatIcon } from "@/data/profile";
import { CopyEmailButton } from "./CopyEmailButton";
import { Reveal } from "./Reveal";
import { Container } from "./ui";
import {
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
  WhatsAppIcon,
} from "./icons";

const statIcons: Record<StatIcon, LucideIcon> = {
  infra: Network,
  leadership: Users,
  products: Layers,
  education: GraduationCap,
};

export function Hero() {
  return (
    <section
      id="sobre"
      className="relative overflow-hidden pb-9 pt-28 sm:pt-32 lg:pb-12 lg:pt-36 print:overflow-visible print:pb-1 print:pt-0"
    >
      <div
        aria-hidden="true"
        className="site-decor pointer-events-none absolute inset-0 -z-10"
      >
        <div className="bg-grid mask-hero absolute inset-0 opacity-70" />
        <div className="absolute -top-36 left-[6%] h-[420px] w-[420px] rounded-full bg-accent/10 blur-[120px]" />
        <div className="absolute right-[2%] top-12 h-[360px] w-[360px] rounded-full bg-accent-secondary/10 blur-[120px]" />
      </div>

      <Container>
        <div className="hero-layout grid grid-cols-1 gap-y-0 lg:grid-cols-[minmax(0,1.12fr)_minmax(0,0.88fr)] lg:items-center lg:gap-14">
          <div className="contents lg:block print:block">
            <Reveal className="order-1">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-emerald-700 dark:text-emerald-300 sm:text-[11px]">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  </span>
                  Disponível para novos desafios
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted sm:text-[11px]">
                  Itaquaquecetuba · SP
                </span>
              </div>
            </Reveal>

            <Reveal delay={0.05} className="order-2">
              <h1 className="mt-5 text-4xl font-semibold leading-[1.04] tracking-tight text-foreground sm:text-5xl lg:text-6xl xl:text-[4.15rem]">
                Josemar <span className="text-gradient">Brito</span>
              </h1>
              <p className="mt-4 max-w-2xl font-mono text-[11.5px] font-medium uppercase leading-relaxed tracking-[0.11em] text-muted-strong sm:text-[13px]">
                {profile.role}
              </p>
            </Reveal>

            <Reveal delay={0.1} className="order-4 lg:order-none">
              <p className="mt-5 max-w-2xl text-sm leading-6 text-muted-strong sm:text-base sm:leading-[1.8] print:text-[10pt] print:leading-normal">
                {profile.summary}
              </p>
            </Reveal>

            <Reveal delay={0.15} className="order-5 lg:order-none">
              <div className="no-print mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={profile.resumeUrl}
                  download
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-accent px-5 text-sm font-semibold text-white shadow-glow transition-all duration-200 hover:bg-accent/90 active:scale-[0.98] dark:text-slate-950"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Baixar Currículo (PDF)
                </a>

                <CopyEmailButton />

                <div className="flex items-center gap-2">
                  <a
                    href={profile.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Falar com Josemar Brito no WhatsApp"
                    title="WhatsApp"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-card text-muted-strong transition-colors hover:border-emerald-500/40 hover:text-emerald-500"
                  >
                    <WhatsAppIcon className="h-[18px] w-[18px]" />
                  </a>
                  <a
                    href={profile.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Perfil de ${profile.name} no Instagram (${profile.instagramHandle})`}
                    title={`Instagram ${profile.instagramHandle}`}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-card text-muted-strong transition-colors hover:border-pink-500/45 hover:text-pink-500"
                  >
                    <InstagramIcon className="h-[18px] w-[18px]" />
                  </a>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Perfil de Josemar Brito no LinkedIn"
                    title="LinkedIn"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-card text-muted-strong transition-colors hover:border-accent/45 hover:text-accent"
                  >
                    <LinkedInIcon className="h-4 w-4" />
                  </a>
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Perfil de Josemar Brito no GitHub"
                    title="GitHub"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-card text-muted-strong transition-colors hover:border-accent/45 hover:text-accent"
                  >
                    <GitHubIcon className="h-[17px] w-[17px]" />
                  </a>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.2} className="order-6 lg:order-none">
              <ul className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted sm:mt-6 sm:text-[13px]">
                <li className="inline-flex items-center gap-1.5">
                  <MapPin
                    className="h-3.5 w-3.5 shrink-0 text-accent"
                    aria-hidden="true"
                  />
                  {profile.location}
                </li>
                <li className="inline-flex items-center gap-1.5">
                  <Clock
                    className="h-3.5 w-3.5 shrink-0 text-accent"
                    aria-hidden="true"
                  />
                  {profile.availability}
                </li>
                <li className="inline-flex items-center gap-1.5">
                  <Languages
                    className="h-3.5 w-3.5 shrink-0 text-accent"
                    aria-hidden="true"
                  />
                  {profile.languages
                    .map((language) => `${language.name} (${language.shortLevel})`)
                    .join(" · ")}
                </li>
              </ul>
            </Reveal>
          </div>

          <Reveal
            delay={0.12}
            className="hero-avatar relative order-3 mx-auto mb-2 mt-3 w-full max-w-[300px] sm:max-w-[330px] lg:order-none lg:mb-0 lg:mt-0 lg:max-w-[360px] print:order-none print:mb-0 print:mt-0"
          >
            <div className="relative">
              <div
                aria-hidden="true"
                className="site-decor absolute -inset-3 -z-10 rounded-[2rem] bg-gradient-to-br from-accent/25 via-accent-secondary/15 to-transparent blur-2xl"
              />

              <div className="hero-photo-card relative overflow-hidden rounded-[1.75rem] border border-border bg-card p-2 shadow-card">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[1.35rem] bg-surface">
                  <Image
                    src={profile.avatarUrl}
                    alt={`Foto profissional de ${profile.name}`}
                    width={492}
                    height={656}
                    priority
                    sizes="(max-width: 640px) 300px, 360px"
                    className="h-full w-full object-cover object-top"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/25 via-transparent to-transparent"
                  />
                </div>
              </div>

              <div
                aria-hidden="true"
                className="site-decor absolute -left-3 -top-3 h-10 w-10 rounded-tl-2xl border-l-2 border-t-2 border-accent/60"
              />
              <div
                aria-hidden="true"
                className="site-decor absolute -bottom-3 -right-3 h-10 w-10 rounded-br-2xl border-b-2 border-r-2 border-accent-secondary/60"
              />

              <div className="no-print absolute -left-3 top-6 hidden rounded-xl border border-border bg-card/95 px-3 py-2 shadow-lg backdrop-blur sm:block lg:-left-7">
                <div className="flex items-center gap-2">
                  <Terminal
                    className="h-3.5 w-3.5 text-accent"
                    aria-hidden="true"
                  />
                  <span className="font-mono text-[10px] font-medium text-muted-strong">
                    Linux · Docker · MikroTik
                  </span>
                </div>
              </div>

              <div className="no-print absolute -right-2 bottom-8 hidden rounded-xl border border-border bg-card/95 px-3 py-2 shadow-lg backdrop-blur sm:block lg:-right-6">
                <div className="flex items-center gap-2">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                  </span>
                  <span className="font-mono text-[10px] font-medium text-muted-strong">
                    Disponível · Início imediato
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="stats-grid mt-14 grid grid-cols-2 gap-3 sm:mt-16 sm:gap-4 lg:grid-cols-4 print:mt-3">
          {profile.stats.map((stat, index) => {
            const Icon = statIcons[stat.icon];
            return (
              <Reveal
                key={`${stat.value}-${stat.suffix}`}
                delay={0.08 + index * 0.05}
                className="h-full"
              >
                <div className="group relative h-full overflow-hidden rounded-2xl border border-border bg-card/80 p-4 transition-colors hover:border-accent/35 sm:p-5">
                  <div className="flex items-start justify-between gap-3">
                    <p className="flex flex-wrap items-baseline gap-x-1.5">
                      <span className="font-mono text-2xl font-bold tracking-tight text-foreground sm:text-[1.75rem]">
                        {stat.value}
                      </span>
                      <span className="font-mono text-[11px] font-medium uppercase tracking-wide text-accent">
                        {stat.suffix}
                      </span>
                    </p>
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border bg-surface text-accent">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-muted sm:text-[13px]">
                    {stat.label}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
