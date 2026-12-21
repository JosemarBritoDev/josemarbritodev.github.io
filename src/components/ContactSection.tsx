import { Fragment, type ReactNode } from "react";
import {
  ArrowUpRight,
  Building2,
  Clock,
  Download,
  Mail,
  MapPin,
} from "lucide-react";
import { profile } from "@/data/profile";
import { CopyEmailButton } from "./CopyEmailButton";
import { Reveal } from "./Reveal";
import { Container } from "./ui";
import {
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
  WhatsAppIcon,
} from "./icons";

/** Permite quebra de linha apenas em separadores naturais (., /, @, -). */
function BreakableText({ text }: { text: string }): ReactNode {
  const parts = text.split(/(?=[./@-])/g);
  return parts.map((part, index) => (
    <Fragment key={index}>
      {index > 0 && <wbr />}
      {part}
    </Fragment>
  ));
}

const channels = [
  {
    label: "WhatsApp / Telefone",
    value: profile.phone.display,
    href: profile.whatsapp,
    icon: <WhatsAppIcon className="h-[17px] w-[17px]" />,
  },
  {
    label: "Instagram",
    value: "instagram.com/josemarbrito.dev",
    href: profile.instagram,
    icon: <InstagramIcon className="h-4 w-4" />,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/josemarbrito",
    href: profile.linkedin,
    icon: <LinkedInIcon className="h-4 w-4" />,
  },
  {
    label: "GitHub",
    value: "github.com/JosemarBritoDev",
    href: profile.github,
    icon: <GitHubIcon className="h-4 w-4" />,
  },
  {
    label: profile.company.label,
    value: "britoscode.tech",
    href: profile.company.url,
    icon: <Building2 className="h-4 w-4" aria-hidden="true" />,
  },
];

export function ContactSection() {
  return (
    <section
      id="contato"
      className="scroll-mt-24 border-t border-border/60 py-12 md:py-16 print:border-0 print:py-2"
    >
      <Container>
        <Reveal>
          <div className="contact-card relative overflow-hidden rounded-3xl border border-border bg-card p-6 sm:p-8 lg:p-10 print:rounded-none print:border-0 print:p-0">
            <div
              aria-hidden="true"
              className="site-decor pointer-events-none absolute inset-0 -z-0"
            >
              <div className="bg-grid absolute inset-0 opacity-40" />
              <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent/15 blur-[90px]" />
              <div className="absolute -bottom-32 left-1/3 h-72 w-72 rounded-full bg-accent-secondary/10 blur-[100px]" />
            </div>

            <div className="contact-layout relative grid grid-cols-1 gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
              <div>
                <p className="flex items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-accent">
                  <span
                    aria-hidden="true"
                    className="h-px w-6 bg-accent/60"
                  />
                  Contato
                </p>

                <h2 className="mt-3 text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl">
                  Vamos conversar sobre o{" "}
                  <span className="text-gradient">próximo desafio?</span>
                </h2>

                <p className="mt-4 max-w-lg text-[15px] leading-7 text-muted-strong">
                  Aberto a oportunidades em infraestrutura de TI, redes e
                  telecomunicações, além de projetos Full Stack e DevOps.
                  Atuação presencial, híbrida ou remota, com início imediato.
                </p>

                <div className="mt-5 flex flex-wrap gap-2 font-mono text-[10.5px] text-muted-strong">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1 uppercase tracking-[0.08em] text-emerald-700 dark:text-emerald-300">
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-emerald-400"
                      aria-hidden="true"
                    />
                    Disponível para novos desafiosssss
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background/60 px-2.5 py-1">
                    <MapPin
                      className="h-3 w-3 text-accent"
                      aria-hidden="true"
                    />
                    {profile.location}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background/60 px-2.5 py-1">
                    <Clock
                      className="h-3 w-3 text-accent"
                      aria-hidden="true"
                    />
                    {profile.availability}
                  </span>
                </div>

                <div className="no-print mt-7 flex flex-wrap items-center gap-3">
                  <a
                    href={profile.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 text-sm font-semibold text-emerald-950 transition-all duration-200 hover:bg-emerald-400 active:scale-[0.98]"
                  >
                    <WhatsAppIcon className="h-[18px] w-[18px]" />
                    Falar no WhatsApp
                  </a>
                  <a
                    href={profile.resumeUrl}
                    download
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-border bg-card px-5 text-sm font-medium text-foreground transition-colors hover:border-accent/45 hover:text-accent"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    Baixar Currículo (PDF)
                  </a>
                </div>
              </div>

              <div className="space-y-2.5">
                <div className="flex items-stretch gap-2.5">
                  <a
                    href={`mailto:${profile.email}`}
                    aria-label={`Enviar e-mail para ${profile.email}`}
                    className="group flex min-h-11 min-w-0 flex-1 items-center gap-3 rounded-xl border border-border bg-card p-3 transition-colors hover:border-accent/40"
                  >
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-surface text-muted-strong transition-colors group-hover:border-accent/30 group-hover:text-accent">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted">
                        E-mail
                      </span>
                      <span className="mt-0.5 block break-words font-mono text-[10px] font-medium leading-snug text-foreground sm:text-[13px]">
                        <BreakableText text={profile.email} />
                      </span>
                    </span>
                    <ArrowUpRight
                      className="hidden h-4 w-4 shrink-0 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent sm:block"
                      aria-hidden="true"
                    />
                  </a>
                  <CopyEmailButton iconOnly className="self-center" />
                </div>

                {channels.map((channel) => (
                  <a
                    key={channel.label}
                    href={channel.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3 rounded-xl border border-border bg-card p-3 transition-colors hover:border-accent/40"
                  >
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-surface text-muted-strong transition-colors group-hover:border-accent/30 group-hover:text-accent">
                      {channel.icon}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted">
                        {channel.label}
                      </span>
                      <span className="mt-0.5 block break-words text-[13px] font-medium leading-snug text-foreground sm:truncate sm:text-sm">
                        <BreakableText text={channel.value} />
                      </span>
                    </span>
                    <ArrowUpRight
                      className="hidden h-4 w-4 shrink-0 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent sm:block"
                      aria-hidden="true"
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
