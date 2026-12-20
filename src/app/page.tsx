import { ContactSection } from "@/components/ContactSection";
import { EducationSection } from "@/components/EducationSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { Hero } from "@/components/Hero";
import { ProfileExplorer } from "@/components/ProfileExplorer";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { profile } from "@/data/profile";

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  url: "https://josemarbritodev.github.io/",
  image: "https://josemarbritodev.github.io/minhafoto.jpg",
  jobTitle:
    "Analista de Infraestrutura de TI, Redes & Telecom | Full Stack & DevOps",
  email: `mailto:${profile.email}`,
  telephone: "+55 11 97264-6617",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Itaquaquecetuba",
    addressRegion: "SP",
    addressCountry: "BR",
  },
  sameAs: [
    profile.linkedin,
    profile.github,
    profile.instagram,
    profile.company.url,
  ],
  knowsAbout: [
    "Infraestrutura de TI",
    "Redes Ópticas (FTTH)",
    "MikroTik RouterOS",
    "Redes e Telecomunicações",
    "Linux e Docker",
    "Desenvolvimento Full Stack",
    "Next.js e TypeScript",
    "Python e Django",
    "PostgreSQL e Prisma",
    "DevOps e CI/CD",
    "Automação com IA",
  ],
};

export default function HomePage() {
  return (
    <>
      <a
        href="#conteudo"
        className="no-print sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white dark:focus:text-slate-950"
      >
        Pular para o conteúdo
      </a>

      <SiteHeader />

      <main id="conteudo">
        <Hero />
        <ProfileExplorer />
        <ExperienceSection />
        <EducationSection />
        <ContactSection />
      </main>

      <SiteFooter />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
    </>
  );
}
