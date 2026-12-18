# Do TypeScript ao Next.js

Mini site educacional construído com **Next.js (App Router)**, **TypeScript** e **Tailwind CSS**, desenvolvido para o módulo de React & Next.js do programa **VEM SER — 18ª Edição (DBC Company)**.

O projeto apresenta, de forma objetiva e ilustrada com diagramas SVG e comparações de código lado a lado, o percurso técnico desde a transpilação do TypeScript até as diferenças arquiteturais entre uma SPA com **React + Vite** e uma aplicação full-stack com **Next.js**.

---

## Tecnologias Utilizadas

- **[Next.js 16](https://nextjs.org/)** — App Router, React Server Components, Cache Components (`cacheComponents`), Partial Prefetching e Turbopack
- **[React 19](https://react.dev/)** — Server Components por padrão e Client Components isolados nas folhas interativas
- **[TypeScript 5](https://www.typescriptlang.org/)** — Tipagem estática estrita (`strict: true`) em páginas, dados e props de componentes
- **[Tailwind CSS 4](https://tailwindcss.com/)** — Estilização utilitária minimalista e responsiva
- **[ESLint 10](https://eslint.org/)** — Padronização e análise estática com `eslint-config-next`
- **Geist & Geist Mono (`next/font/local`)** — Fontes locais otimizadas sem dependência externa em tempo de build

---

## As 5 Rotas da Aplicação

Todas as rotas são implementadas no **App Router** (`app/`) e navegadas internamente com `next/link`:

| Rota | Título | Conteúdo Principal |
| :--- | :--- | :--- |
| `/` | **Início** | Apresentação do mini site, trilha conceitual (TS → JS → React → Vite/Next.js), cards de navegação para os temas e diagrama introdutório. |
| `/ts-para-js` | **Transpilação de TS para JS** | Diferença entre verificação de tipos e emissão de código, *type erasure*, exceções que geram código em runtime (`enum`, *parameter properties*), validação com `unknown` + *type guards*, papel do `target` no `tsconfig.json` e ferramentas (`tsc`, SWC, Oxc/esbuild, Node.js). |
| `/react-vite` | **React puro com Vite** | Anatomia real de uma SPA com Vite (`index.html` → `src/main.tsx` → `App.tsx`), funcionamento do **React DOM** (`createRoot`, reconciliação Fiber e commit no DOM real) e roteamento com **React Router v8** (modos de uso, loaders e governança aberta pela equipe Remix / Shopify). |
| `/nextjs` | **Framework Next.js** | Estrutura de pastas do Next.js, convenções de arquivos especiais (`layout.tsx`, `page.tsx`, `loading.tsx`, `error.tsx`, `route.ts`), comparativo completo **App Router vs. Pages Router** e estratégias de renderização (estático, `"use cache"`, streaming com `<Suspense>` e hidratação). |
| `/server-client-components` | **Server vs. Client Components** | Modelo mental da árvore RSC, fronteira de módulo com `"use client"`, impacto no bundle JavaScript enviado ao navegador, demonstração interativa ao vivo (`ClickCounter`), padrão de composição via `children` e erros comuns. |

---

## Estrutura de Pastas

```text
.
├── app/
│   ├── fonts/                         # Fontes locais Geist e Geist Mono (.woff2)
│   ├── nextjs/
│   │   └── page.tsx                   # Rota /nextjs
│   ├── react-vite/
│   │   └── page.tsx                   # Rota /react-vite
│   ├── server-client-components/
│   │   └── page.tsx                   # Rota /server-client-components
│   ├── ts-para-js/
│   │   └── page.tsx                   # Rota /ts-para-js
│   ├── favicon.ico
│   ├── globals.css                    # Configuração do Tailwind CSS 4
│   ├── layout.tsx                     # Layout raiz (Header, main e Footer)
│   └── page.tsx                       # Rota / (Início)
├── components/
│   ├── Badge.tsx                      # Selo tipado com variantes visuais
│   ├── Callout.tsx                    # Bloco de destaque para notas, dicas e alertas
│   ├── ClickCounter.tsx               # Client Component ("use client") de demonstração
│   ├── CodeBlock.tsx                  # Bloco de código com nome de arquivo e legenda
│   ├── CodeCompare.tsx                # Comparação de dois blocos de código lado a lado
│   ├── ComparisonTable.tsx            # Tabela comparativa responsiva
│   ├── Container.tsx                  # Contêiner centralizado das páginas internas
│   ├── Diagram.tsx                    # Exibição de diagramas SVG com next/image e legenda
│   ├── Footer.tsx                     # Rodapé reutilizável com links para todas as rotas
│   ├── Header.tsx                     # Cabeçalho fixo com menu de navegação
│   ├── InfoCard.tsx                   # Card informativo reutilizável
│   ├── NavLink.tsx                    # Client Component ("use client") com destaque da rota ativa
│   ├── PageHeader.tsx                 # Cabeçalho padronizado das páginas de conteúdo
│   ├── PageNav.tsx                    # Navegação sequencial (Anterior / Próximo) entre temas
│   ├── Section.tsx                    # Seção numerada com âncora
│   └── TopicCard.tsx                  # Card de navegação dos temas na página inicial
├── lib/
│   └── topics.ts                      # Fonte única de metadados e ordem das 5 rotas
├── public/
│   └── images/                        # Diagramas SVG autorais dos fluxos técnicos
│       ├── app-vs-pages-router.svg
│       ├── server-client-tree.svg
│       ├── ts-transpilation.svg
│       └── vite-spa-flow.svg
├── eslint.config.mjs
├── next.config.ts
├── package.json
└── tsconfig.json
```

---

## Como Rodar Localmente

### Pré-requisitos
- **Node.js** 20+ instalado
- **npm** (incluso com o Node.js)

### Passos

1. Instale as dependências (caso ainda não estejam instaladas):
   ```bash
   npm install
   ```

2. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```

3. Acesse no navegador:
   ```text
   http://localhost:3000
   ```

### Outros Scripts Disponíveis

```bash
# Verificar padronização de código com ESLint
npm run lint

# Gerar build otimizado de produção e validar tipagem TypeScript
npm run build

# Executar o servidor de produção após o build
npm run start
```

---

## Autor

Desenvolvido por **Lucas Blanger** — VEM SER 18ª Edição (DBC Company).
