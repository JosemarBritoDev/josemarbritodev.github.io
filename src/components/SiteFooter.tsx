import { ArrowUp } from "lucide-react";
import { profile } from "@/data/profile";
import { Container } from "./ui";
import {
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
  WhatsAppIcon,
} from "./icons";

export function SiteFooter() {
  return (
    <footer className="no-print border-t border-border/60 py-8">
      <Container>
        <div className="flex flex-col items-center justify-between gap-5 text-center sm:flex-row sm:text-left">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-accent/30 bg-surface font-mono text-xs font-bold">
              <span className="text-gradient">{profile.monogram}</span>
            </span>
            <div>
              <p className="text-sm font-medium text-foreground">
                {profile.name}
              </p>
              <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                Infraestrutura · Redes · Full Stack
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3">
            <div className="flex items-center gap-2">
              <a
                href={profile.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp de Josemar Brito"
                title="WhatsApp"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-card text-muted transition-colors hover:border-accent/40 hover:text-accent"
              >
                <WhatsAppIcon className="h-3.5 w-3.5" />
              </a>
              <a
                href={profile.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Instagram de Josemar Brito (${profile.instagramHandle})`}
                title={`Instagram ${profile.instagramHandle}`}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-card text-muted transition-colors hover:border-pink-500/45 hover:text-pink-500"
              >
                <InstagramIcon className="h-3.5 w-3.5" />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn de Josemar Brito"
                title="LinkedIn"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-card text-muted transition-colors hover:border-accent/40 hover:text-accent"
              >
                <LinkedInIcon className="h-3.5 w-3.5" />
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub de Josemar Brito"
                title="GitHub"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-card text-muted transition-colors hover:border-accent/40 hover:text-accent"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
              </a>
            </div>

            <span
              aria-hidden="true"
              className="hidden h-3 w-px bg-border sm:block"
            />

            <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
              © 2026 Josemar Brito
            </p>

            <a
              href="#sobre"
              className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted transition-colors hover:text-accent"
            >
              Voltar ao topo
              <ArrowUp className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
