# Josemar Brito — Portfólio & Currículo Digital

Site pessoal e currículo digital interativo de **Josemar Brito** — Analista de Infraestrutura de TI, Redes & Telecom | Full Stack & DevOps — publicado em [curriculo.britoscode.tech](https://curriculo.britoscode.tech).

> Este projeto é focado na apresentação profissional de Josemar Brito para recrutadores, gestores de TI e parceiros. O catálogo de produtos e soluções SaaS da empresa fica em [britoscode.tech](https://britoscode.tech).

---

## Stack

- **Next.js 15** (App Router) com exportação estática (`output: "export"`)
- **TypeScript** estrito
- **Tailwind CSS 3** com Dark Mode padrão (`#0B0F19`) e alternância para Light Mode
- **Framer Motion** para animações sutis de entrada e reordenação
- **Lucide React** para ícones
- **Google Fonts** via `<link>` direto no layout: `Inter` (texto) e `JetBrains Mono` (dados técnicos, datas e tags), sem dependência do `next/font/google` no build
- **GitHub Actions** para build e deploy automático no GitHub Pages

## Recursos

- **Alternador "Ver perfil como..."**: `Visão Geral`, `Infra & Redes` e `Full Stack & DevOps` — reordena e destaca competências e projetos com animação suave.
- **Botão de copiar e-mail** com feedback visual "Copiado!".
- **Timeline de experiência** com acordeão expansível para as atribuições.
- **Impressão como currículo (`Ctrl+P`)**: as regras `@media print` escondem a interface, forçam fundo branco/texto escuro, expandem o acordeão e organizam o conteúdo em layout compacto para PDF.
- **Currículo em PDF**: botão "Baixar Currículo (PDF)" aponta para `public/Curriculo_Atualizado.pdf`.
- **Foto profissional**: `public/minhafoto.jpg` (enquadramento `object-cover object-top` no site e na impressão).
- **Acessibilidade**: navegação por teclado, skip link, foco visível, `prefers-reduced-motion` respeitado e metadados semânticos/JSON-LD.
- **100% responsivo (mobile-first)**.

## Estrutura

```text
├── .github/workflows/deploy.yml   # CI/CD para GitHub Pages
├── public/
│   ├── CNAME                       # Subdomínio customizado do GitHub Pages
│   ├── minhafoto.jpg               # Foto profissional
│   ├── Curriculo_Atualizado.pdf   # Currículo para download
│   └── .nojekyll                  # Evita processamento Jekyll no Pages
├── src/
│   ├── app/
│   │   ├── globals.css            # Tema, utilitários e estilos de impressão
│   │   ├── icon.svg               # Favicon "JB"
│   │   ├── layout.tsx             # Fontes, metadados e script de tema
│   │   └── page.tsx               # Composição da página
│   ├── components/
│   │   ├── SiteHeader.tsx         # Navegação fixa, menu mobile e progresso de scroll
│   │   ├── ThemeToggle.tsx        # Alternância Dark/Light
│   │   ├── Hero.tsx               # Apresentação, contato e números
│   │   ├── FocusBar.tsx           # Alternador de foco do perfil
│   │   ├── SkillsSection.tsx      # Matriz de competências reordenável
│   │   ├── ProjectsSection.tsx    # Projetos em destaque
│   │   ├── ProfileExplorer.tsx    # Estado compartilhado do foco
│   │   ├── ExperienceSection.tsx  # Timeline com acordeão
│   │   ├── EducationSection.tsx   # Formação, certificações e idiomas
│   │   ├── ContactSection.tsx     # Contato e canais
│   │   ├── CopyEmailButton.tsx    # Copiar e-mail com feedback
│   │   ├── SiteFooter.tsx
│   │   ├── Reveal.tsx             # Animação de entrada
│   │   ├── MotionProvider.tsx     # Respeito a reduced motion
│   │   ├── icons.tsx              # Ícones de marca inline
│   │   └── ui.tsx                 # Container e SectionHeading
│   ├── data/
│   │   └── profile.ts             # Fonte única de conteúdo (tipada)
│   └── lib/
│       └── utils.ts
├── next.config.mjs
├── tailwind.config.ts
├── postcss.config.mjs
├── tsconfig.json
└── package.json
```

## Conteúdo

Todo o conteúdo (dados pessoais, resumo, números, competências, experiências, projetos, formação e certificações) fica em **`src/data/profile.ts`**. Para atualizar o site, basta editar esse arquivo.

## Desenvolvimento local

Requer **Node.js 22+**.

```bash
npm install
npm run dev
# http://localhost:3000
```

Outros comandos:

```bash
npm run build     # gera a exportação estática em ./out
npm run typecheck # verifica tipos sem gerar arquivos
```

## Deploy no GitHub Pages

O workflow `.github/workflows/deploy.yml` roda a cada push na branch `main`:

1. Instala as dependências com `npm ci`;
2. Executa `npm run build` (exportação estática em `./out`);
3. Publica o artefato no GitHub Pages.

**Configuração inicial (uma única vez):** no repositório do GitHub, acesse **Settings → Pages → Build and deployment → Source** e selecione **GitHub Actions**. Depois, faça push na `main` ou rode o workflow manualmente em **Actions → Deploy to GitHub Pages → Run workflow**.

O subdomínio customizado `curriculo.britoscode.tech` é publicado a partir do arquivo `public/CNAME`, copiado automaticamente para `out/CNAME` na exportação estática. No provedor de DNS, configure um registro `CNAME` para `curriculo` apontando para `josemarbritodev.github.io` e mantenha o domínio personalizado configurado em **Settings → Pages → Custom domain**.

## Regenerar o PDF do currículo

O PDF em `public/Curriculo_Atualizado.pdf` é gerado a partir da versão de impressão do próprio site usando o CLI do Playwright (Chromium em modo de impressão A4):

```bash
npm run build
python3 -m http.server 4173 -d out
# em outro terminal (na primeira vez, rode "npx playwright install chromium"):
npx playwright pdf --paper-format A4 --wait-for-timeout 2500 http://localhost:4173/ public/Curriculo_Atualizado.pdf
```

O servidor pode ser encerrado logo após a geração do arquivo.

## Impressão / PDF

Pressione `Ctrl+P` (ou `Cmd+P`) em qualquer navegador. O CSS de impressão:

- Oculta header, footer, abas de foco e botões interativos;
- Força fundo branco e texto escuro, independente do tema ativo;
- Expande automaticamente todas as atribuições da experiência;
- Reorganiza grades em duas colunas e evita quebra de cards entre páginas;
- Remove sombras, fundos decorativos e animações.
