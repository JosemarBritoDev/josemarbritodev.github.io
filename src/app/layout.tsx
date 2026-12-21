import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { MotionProvider } from "@/components/MotionProvider";
import { profile } from "@/data/profile";
import "./globals.css";

const siteUrl = "https://curriculo.britoscode.tech";
const siteTitle =
  "Josemar Brito | Infraestrutura de TI, Redes & Full Stack";
const siteDescription =
  "Portfólio de Josemar Brito — mais de 10 anos em infraestrutura de TI, redes e telecomunicações, com atuação prática em Full Stack, DevOps e sistemas SaaS/ERP em produção.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: "%s | Josemar Brito",
  },
  description: siteDescription,
  keywords: [
    "Josemar Brito",
    "Analista de Infraestrutura de TI",
    "Redes e Telecom",
    "FTTH",
    "MikroTik RouterOS",
    "Full Stack",
    "DevOps",
    "Next.js",
    "Django",
    "PostgreSQL",
    "Docker",
    "SaaS",
    "ERP",
    "Portfólio",
    "Currículo",
  ],
  authors: [{ name: profile.name, url: profile.linkedin }],
  creator: profile.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "profile",
    locale: "pt_BR",
    url: `${siteUrl}/`,
    siteName: "Josemar Brito — Portfólio",
    title: siteTitle,
    description: siteDescription,
    images: [
      {
        url: "/minhafoto.jpg",
        width: 492,
        height: 656,
        alt: `Foto profissional de ${profile.name}`,
      },
    ],
  },
  twitter: {
    card: "summary",
    title: siteTitle,
    description: siteDescription,
    images: ["/minhafoto.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0B0F19",
  colorScheme: "dark light",
};

/**
 * Aplica o tema salvo ANTES da hidratação para evitar flash de tema.
 * Dark Mode é o padrão quando não há preferência salva.
 */
const themeInitScript = `(function(){try{var t=localStorage.getItem("theme");var root=document.documentElement;if(t==="light"){root.classList.remove("dark");root.style.colorScheme="light";}else{root.classList.add("dark");root.style.colorScheme="dark";}}catch(e){}})();`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" className="dark" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}.accordion-panel{grid-template-rows:1fr!important}`}</style>
        </noscript>
      </head>
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
