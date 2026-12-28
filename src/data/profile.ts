/**
 * Fonte única de verdade do portfólio.
 * Edite este arquivo para atualizar textos, experiências, competências,
 * projetos, formação e certificações sem precisar mexer nos componentes.
 */

export type FocusArea = "overview" | "infra" | "fullstack";

export type FocusRanks = Record<FocusArea, number>;

export type StatIcon = "infra" | "leadership" | "products" | "education";

export type SkillIcon = "network" | "server" | "code" | "bot";

export type EducationKind = "MBA" | "Pós-graduação" | "Tecnólogo";

export interface Language {
  name: string;
  level: string;
  shortLevel: string;
}

export interface Stat {
  value: string;
  suffix: string;
  label: string;
  icon: StatIcon;
}

export interface FocusAreaOption {
  id: FocusArea;
  label: string;
  shortLabel: string;
  description: string;
  icon: "layers" | "network" | "code";
}

export interface SkillGroup {
  id: string;
  title: string;
  description: string;
  icon: SkillIcon;
  skills: string[];
  focusRank: FocusRanks;
}

export interface Experience {
  id: string;
  company: string;
  location: string;
  period: string;
  role: string;
  current?: boolean;
  tag?: string;
  bullets: string[];
}

export interface Project {
  id: string;
  name: string;
  category: string;
  description: string;
  stack: string[];
  url: string | null;
  status: "live" | "private";
  statusLabel: string;
  focusRank: FocusRanks;
}

export interface Education {
  id: string;
  kind: EducationKind;
  title: string;
  institution: string;
  period: string;
  status: string;
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
}

export interface Profile {
  name: string;
  monogram: string;
  role: string;
  location: string;
  summary: string;
  availability: string;
  availabilityShort: string;
  languages: Language[];
  email: string;
  phone: {
    display: string;
    href: string;
    tel: string;
  };
  whatsapp: string;
  linkedin: string;
  github: string;
  instagram: string;
  instagramHandle: string;
  company: {
    name: string;
    label: string;
    url: string;
    bannerText: string;
  };
  resumeUrl: string;
  avatarUrl: string;
  stats: Stat[];
  focusAreas: FocusAreaOption[];
  skillGroups: SkillGroup[];
  experiences: Experience[];
  projects: Project[];
  education: Education[];
  certifications: Certification[];
}

export const profile: Profile = {
  name: "Josemar Brito",
  monogram: "JB",
  role: "Analista de Infraestrutura de TI, Redes & Telecom | Full Stack & DevOps",
  location: "Itaquaquecetuba, São Paulo, SP",
  summary:
    "Profissional de Tecnologia da Informação e Telecomunicações com mais de 10 anos de experiência sólida em infraestrutura de redes, suporte técnico operacional, conectividade e gestão de equipes, aliado à atuação prática em Desenvolvimento Full Stack e DevOps. Forte domínio em diagnóstico e resolução de falhas (troubleshooting), ativos de rede (MikroTik RouterOS, switches, roteadores), redes ópticas (FTTH) e servidores Linux com Docker. Experiência comprovada no desenvolvimento de sistemas web SaaS/ERP completos (Next.js, Django, PostgreSQL, TypeScript) e automações com IA.",
  availability: "Início imediato | Presencial, híbrida ou remota",
  availabilityShort: "Início imediato",
  languages: [
    {
      name: "Português",
      level: "Nativo",
      shortLevel: "Nativo",
    },
    {
      name: "Inglês",
      level: "Básico A2 - leitura e interpretação de documentação técnica",
      shortLevel: "Básico A2",
    },
  ],
  email: "ti.josemarbrito@gmail.com",
  phone: {
    display: "(11) 97264-6617",
    href: "https://wa.me/5511972646617",
    tel: "tel:+5511972646617",
  },
  whatsapp: "https://wa.me/5511972646617",
  linkedin: "https://www.linkedin.com/in/josemarbrito",
  github: "https://github.com/JosemarBritoDev",
  instagram: "https://www.instagram.com/josemarbrito.dev/",
  instagramHandle: "@josemarbrito.dev",
  company: {
    name: "BritosCode.tech",
    label: "Empresa / Portfólio SaaS",
    url: "https://britoscode.tech",
    bannerText: "Ver todos os produtos e soluções em BritosCode.tech",
  },
  resumeUrl: "/Curriculo_Atualizado.pdf",
  avatarUrl: "/minhafoto.jpg",
  stats: [
    {
      value: "10+",
      suffix: "anos",
      label: "Infraestrutura, Redes e Telecom",
      icon: "infra",
    },
    {
      value: "4+",
      suffix: "anos",
      label: "Liderança e Supervisão de Equipes",
      icon: "leadership",
    },
    {
      value: "6",
      suffix: "SaaS/ERPs",
      label: "Em produção e evolução",
      icon: "products",
    },
    {
      value: "4",
      suffix: "Formações",
      label: "Graduação, Pós e MBA",
      icon: "education",
    },
  ],
  focusAreas: [
    {
      id: "overview",
      label: "Visão Geral",
      shortLabel: "Visão Geral",
      description:
        "Perfil completo: infraestrutura, desenvolvimento Full Stack, automação e liderança técnica.",
      icon: "layers",
    },
    {
      id: "infra",
      label: "Infra & Redes",
      shortLabel: "Infra & Redes",
      description:
        "Ênfase em redes ópticas (FTTH), MikroTik RouterOS, Linux, Docker, operação de telecom e troubleshooting.",
      icon: "network",
    },
    {
      id: "fullstack",
      label: "Full Stack & DevOps",
      shortLabel: "Full Stack & DevOps",
      description:
        "Ênfase em SaaS/ERP, Next.js, React, TypeScript, Django, PostgreSQL, Docker, CI/CD e automações com IA.",
      icon: "code",
    },
  ],
  skillGroups: [
    {
      id: "infra",
      title: "Infraestrutura, Redes & Telecom",
      description:
        "Conectividade, roteamento e diagnóstico de falhas em ambientes críticos.",
      icon: "network",
      skills: [
        "Redes Ópticas (FTTH) e Metálicas",
        "Wi-Fi e Hotspot",
        "MikroTik RouterOS (Firewall, NAT, Routing, Torch, Bridges)",
        "Análise de Tráfego",
        "Troubleshooting",
        "Virtualização de Redes (EVE-NG, KVM)",
      ],
      focusRank: { overview: 1, infra: 1, fullstack: 4 },
    },
    {
      id: "devops",
      title: "Sistemas Operacionais, Cloud & DevOps",
      description:
        "Servidores Linux, containers, cloud e entrega contínua com observabilidade.",
      icon: "server",
      skills: [
        "Linux (Ubuntu Server/Desktop)",
        "Docker e Docker Compose",
        "Oracle Cloud Infrastructure (OCI)",
        "Render",
        "Vercel",
        "Git/GitHub",
        "CI/CD",
        "Monitoramento e Logs",
      ],
      focusRank: { overview: 2, infra: 2, fullstack: 2 },
    },
    {
      id: "fullstack",
      title: "Desenvolvimento Full Stack & Bancos de Dados",
      description:
        "Aplicações SaaS/ERP de ponta a ponta, do banco de dados à interface.",
      icon: "code",
      skills: [
        "Next.js",
        "React",
        "TypeScript",
        "JavaScript",
        "Python",
        "Django",
        "HTML5",
        "Tailwind CSS",
        "Prisma ORM",
        "PostgreSQL",
        "Supabase",
      ],
      focusRank: { overview: 3, infra: 4, fullstack: 1 },
    },
    {
      id: "automation",
      title: "Automação, IA & Gestão",
      description:
        "IA aplicada a processos, integrações estratégicas e liderança de equipes técnicas.",
      icon: "bot",
      skills: [
        "Automação de Processos com IA (Agentes e APIs LLM)",
        "Pagamentos (Asaas) & WhatsApp (WPPConnect)",
        "Gestão de Equipes Técnicas",
        "Processos Administrativos e SLA",
      ],
      focusRank: { overview: 4, infra: 3, fullstack: 3 },
    },
  ],
  experiences: [
    {
      id: "britoscode",
      company: "BritosCode.Tech",
      location: "Itaquaquecetuba - SP (Remoto / Híbrido)",
      period: "08/2026 – Atual",
      role: "Fundador, Desenvolvedor Full Stack & Infraestrutura Cloud",
      current: true,
      tag: "Fundador & SaaS",
      bullets: [
        "Arquitetura, desenvolvimento e operação de plataformas SaaS/ERP multi-tenant em produção e evolução (BritosCode.Tech, AtosOffice, MatCom, BC Health, MyCondo e MyDega) utilizando Next.js, TypeScript, Python/Django, Prisma e PostgreSQL/Supabase.",
        "Gestão completa de infraestrutura em nuvem e DevOps: deploy containerizado com Docker Compose e Nginx em VPS Oracle Cloud (OCI), pipelines de CI/CD, Vercel, Render e Cloudflare.",
        "Implementação de segurança e controle de acesso granular (RBAC), integrações de pagamento (Asaas), automações via WhatsApp (WPPConnect) e fluxos com Inteligência Artificial.",
        "Gestão de ponta a ponta do ciclo de produto: levantamento de requisitos, UI/UX mobile-first, suporte técnico, documentação e administração do negócio.",
      ],
    },
    {
      id: "flash-fibra",
      company: "Flash Fibra",
      location: "São Paulo - SP",
      period: "12/2025 – Atual",
      role: "Analista de Infraestrutura de TI e Telecom",
      current: true,
      bullets: [
        "Implantação, manutenção preventiva e suporte técnico especializado em redes ópticas (FTTH) e serviços de telecomunicações de alta disponibilidade.",
        "Provisionamento e configuração avançada de roteadores, modems, switches e estações de trabalho conforme padrões técnicos de projeto.",
        "Diagnóstico avançado de tráfego e latência de rede para eliminação proativa de gargalos, garantindo estabilidade e qualidade de entrega.",
      ],
    },
    {
      id: "icomon-2020",
      company: "Icomon Tecnologia",
      location: "São Paulo - SP",
      period: "12/2020 – 06/2025",
      role: "Analista de Infraestrutura de TI e Telecom",
      bullets: [
        "Suporte técnico operacional e manutenção de infraestrutura em redes ópticas e metálicas corporativas e residenciais.",
        "Configuração, testes de conectividade e resolução de falhas (troubleshooting) em switches, roteadores, modems e redes locais.",
        "Execução de rotinas de manutenção corretiva e preventiva, reduzindo reincidências técnicas e assegurando cumprimento rigoroso dos SLAs.",
      ],
    },
    {
      id: "globallvox",
      company: "GloballVox Telecomunicações e Tecnologia",
      location: "São Paulo - SP",
      period: "03/2019 – 12/2020",
      role: "Analista de Infraestrutura de TI e Telecom",
      bullets: [
        "Instalação e manutenção em rede de Internet e TV, suporte e configuração de modems e roteadores, atendimento e suporte ao cliente.",
        "Configuração de equipamentos de telecomunicações conforme especificações de projeto, visando estabilidade das redes de transmissão.",
      ],
    },
    {
      id: "icomon-2013",
      company: "Icomon Tecnologia Ltda",
      location: "São Paulo - SP",
      period: "07/2013 – 10/2018",
      role: "Supervisor de Infraestrutura de TI e Telecom",
      tag: "Liderança & Gestão",
      bullets: [
        "Gestão de equipe, treinamento motivacional, liderança assistida, suporte técnico ao cliente e operacional.",
        "Colaboração com outros gestores e executivos para direcionar o fluxo de trabalho e dar suporte às operações.",
        "Coordenação de cronogramas e análise de desempenho da equipe.",
      ],
    },
  ],
  projects: [
    {
      id: "britoscode",
      name: "BritosCode.Tech",
      category: "INFRA/DEVOPS & FULL STACK",
      description:
        "Portal oficial e hub interno da BritosCode.Tech (gestão financeira, parceiros, monitoramento e vitrine SaaS), com rotas protegidas e Cloudflare.",
      stack: [
        "Next.js",
        "TypeScript",
        "Prisma",
        "PostgreSQL",
        "Cloudflare",
      ],
      url: "https://britoscode.tech",
      status: "live",
      statusLabel: "EM PRODUÇÃO",
      focusRank: { overview: 1, infra: 1, fullstack: 4 },
    },
    {
      id: "atosoffice",
      name: "AtosOffice",
      category: "FULL STACK",
      description:
        "SaaS multi-tenant de gestão eclesiástica (PWA) com RBAC, credencial digital com QR Code, tesouraria, escalas e validação de CPF/CNPJ.",
      stack: [
        "Next.js",
        "TypeScript",
        "Prisma",
        "PostgreSQL",
        "Tailwind CSS",
      ],
      url: "https://atosoffice.com/",
      status: "live",
      statusLabel: "EM PRODUÇÃO",
      focusRank: { overview: 2, infra: 4, fullstack: 1 },
    },
    {
      id: "matcom",
      name: "MatCom",
      category: "FULL STACK",
      description:
        "ERP e PDV para materiais de construção com estoque dinâmico, curva ABC, cálculos fiscais, XML de NF-e e testes em Jest.",
      stack: [
        "Next.js 15",
        "Prisma",
        "PostgreSQL",
        "Tailwind CSS",
        "Jest",
      ],
      url: "https://matcom-britoscode.vercel.app",
      status: "live",
      statusLabel: "EM PRODUÇÃO",
      focusRank: { overview: 3, infra: 2, fullstack: 2 },
    },
    {
      id: "bc-health",
      name: "BC Health",
      category: "FULL STACK",
      description:
        "SaaS multi-tenant para gestão de clínicas com cobranças recorrentes via Asaas e lembretes automáticos via WhatsApp (WPPConnect).",
      stack: [
        "Next.js",
        "Prisma",
        "PostgreSQL",
        "Asaas",
        "WPPConnect",
      ],
      url: "https://clinica-saas-5isy.onrender.com",
      status: "live",
      statusLabel: "EM PRODUÇÃO",
      focusRank: { overview: 4, infra: 3, fullstack: 3 },
    },
    {
      id: "mycondo",
      name: "MyCondo",
      category: "FULL STACK",
      description:
        "SaaS multi-tenant para gestão de condomínios com controle de portaria, rastreamento de encomendas e comunicação com moradores.",
      stack: [
        "Next.js",
        "TypeScript",
        "Prisma",
        "PostgreSQL",
        "Tailwind CSS",
      ],
      url: null,
      status: "private",
      statusLabel: "EM DESENVOLVIMENTO",
      focusRank: { overview: 5, infra: 5, fullstack: 5 },
    },
    {
      id: "mydega",
      name: "MyDega",
      category: "FULL STACK",
      description:
        "SaaS/ERP para gestão de adegas e distribuidoras de bebidas com controle de estoque, frente de caixa/PDV e acompanhamento de vendas.",
      stack: [
        "Next.js",
        "TypeScript",
        "Prisma",
        "PostgreSQL",
        "Tailwind CSS",
      ],
      url: null,
      status: "private",
      statusLabel: "EM DESENVOLVIMENTO",
      focusRank: { overview: 6, infra: 6, fullstack: 6 },
    },
  ],
  education: [
    {
      id: "mba-telecom",
      kind: "MBA",
      title:
        "Telecomunicações com ênfase em Redes, Sistemas da Informação e IoT",
      institution: "Faculdade Iguaçu",
      period: "04/2026 – 08/2026",
      status: "Concluído",
    },
    {
      id: "pos-gestao",
      kind: "Pós-graduação",
      title: "Administração Aplicada e Gestão Empresarial",
      institution: "Faculdade Iguaçu",
      period: "04/2026 – 10/2026",
      status: "Concluído",
    },
    {
      id: "pos-fullstack",
      kind: "Pós-graduação",
      title: "Desenvolvimento Full Stack",
      institution: "Faculdade UniAmérica / Descomplica",
      period: "01/2025 – 12/2025",
      status: "Concluído",
    },
    {
      id: "tec-analise",
      kind: "Tecnólogo",
      title: "Análise e Desenvolvimento de Sistemas",
      institution: "Faculdade UniAmérica / Descomplica",
      period: "01/2022 – 10/2024",
      status: "Concluído",
    },
  ],
  certifications: [
    {
      id: "ia-negocios",
      title: "Formação em Inteligência Artificial aplicada a negócios",
      issuer: "Dio.me",
      date: "10/2026",
    },
    {
      id: "github-copilot",
      title: "Formação em GitHub Copilot",
      issuer: "Dio.me",
      date: "08/2026",
    },
    {
      id: "python-backend",
      title: "Formação Python Backend Developer",
      issuer: "Dio.me",
      date: "07/2026",
    },
    {
      id: "analista-redes",
      title: "Formação Analista de Redes",
      issuer: "Fórum Telecom",
      date: "07/2026",
    },
    {
      id: "wifi-hotspot",
      title: "Redes Wi-Fi e Hotspot",
      issuer: "Fórum Telecom",
      date: "07/2026",
    },
    {
      id: "automacao-ia",
      title: "Automação com IA",
      issuer: "Automatik Club",
      date: "03/2026",
    },
  ],
};

export const focusOrder: FocusArea[] = ["overview", "infra", "fullstack"];

export function getFocusOption(focus: FocusArea): FocusAreaOption {
  return (
    profile.focusAreas.find((area) => area.id === focus) ??
    profile.focusAreas[0]
  );
}

export function sortByFocus<T extends { focusRank: FocusRanks }>(
  items: T[],
  focus: FocusArea,
): T[] {
  return [...items].sort(
    (a, b) => a.focusRank[focus] - b.focusRank[focus],
  );
}

export function isPriorityForFocus(
  item: { focusRank: FocusRanks },
  focus: FocusArea,
): boolean {
  return focus !== "overview" && item.focusRank[focus] <= 2;
}
