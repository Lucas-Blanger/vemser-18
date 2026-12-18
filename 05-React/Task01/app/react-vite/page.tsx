import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Container from "@/components/Container";
import Section from "@/components/Section";
import CodeBlock from "@/components/CodeBlock";
import Callout from "@/components/Callout";
import Diagram from "@/components/Diagram";
import InfoCard from "@/components/InfoCard";
import Badge from "@/components/Badge";
import PageNav from "@/components/PageNav";

export const metadata: Metadata = {
  title: "React puro com Vite",
  description: "Estrutura de uma SPA React com Vite, o papel do React DOM e o React Router.",
};

const tree = `
meu-projeto/
├── index.html          ← ponto de entrada (HTML real)
├── public/             ← arquivos servidos como estão
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── assets/         ← imagens importadas pelo código
│   ├── main.tsx        ← createRoot (React DOM)
│   ├── App.tsx         ← componente raiz
│   ├── header.tsx
│   ├── App.css
│   └── index.css
├── vite.config.ts      ← plugins (ex.: @vitejs/plugin-react)
├── tsconfig.json       ← referencia app + node
├── tsconfig.app.json   ← regras para src/
├── tsconfig.node.json  ← regras para vite.config.ts
├── eslint.config.js
└── package.json`;

const routerModes = [
  {
    title: "Declarativo",
    text: "<BrowserRouter>, <Routes> e <Route> no JSX. Mínimo de configuração, ideal para SPAs simples.",
  },
  {
    title: "Data",
    text: "createBrowserRouter + RouterProvider. Adiciona loaders, actions e estados pendentes por rota.",
  },
  {
    title: "Framework",
    text: "Plugin do Vite com rotas configuradas, SSR, code splitting e type safety. Sucessor do Remix.",
  },
];

export default function ReactVitePage() {
  return (
    <>
      <PageHeader
        eyebrow="02 · SPA"
        title="React puro com Vite"
        description="O Vite cria e serve o projeto; o React descreve a interface; o React DOM a desenha no navegador; o React Router decide qual tela mostrar. Tudo acontece no cliente."
        badges={["Vite 8", "React 19", "react-dom/client", "React Router v8"]}
      />

      <Container>
        <Section
          id="estrutura"
          number="2.1"
          title="A estrutura de um projeto Vite"
          intro={
            <p>
              A árvore abaixo é a do projeto de referência <code className="font-mono text-sm">ExVite/meu-projeto</code>,
              criado com <code className="font-mono text-sm">npm create vite@latest</code> (template React + TypeScript).
              Diferente do Next.js, aqui o <code className="font-mono text-sm">index.html</code> fica na raiz e é o
              verdadeiro ponto de entrada da aplicação.
            </p>
          }
        >
          <div className="grid gap-4 lg:grid-cols-2">
            <CodeBlock filename="estrutura de pastas" language="tree" code={tree} />
            <div className="grid gap-4">
              <CodeBlock
                filename="index.html"
                language="html"
                code={`
<!doctype html>
<html lang="pt-br">
  <head>
    <meta charset="UTF-8" />
    <title>meu-projeto</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>`}
              />
              <CodeBlock
                filename="package.json  (scripts)"
                language="json"
                caption="tsc -b só checa tipos; quem transpila e empacota é o Vite."
                code={`
"scripts": {
  "dev": "vite",
  "build": "tsc -b && vite build",
  "lint": "eslint .",
  "preview": "vite preview"
}`}
              />
            </div>
          </div>
          <Diagram
            src="/images/vite-spa-flow.svg"
            alt="Fluxo de inicialização: index.html com div root → main.tsx chama createRoot → App.tsx com RouterProvider → React Router escolhe a tela → React DOM atualiza o DOM real"
            width={960}
            height={320}
            caption="Em desenvolvimento, o Vite serve os módulos ES nativos sob demanda (com HMR). No build, empacota tudo com Rolldown em arquivos estáticos."
          />
        </Section>

        <Section
          id="react-dom"
          number="2.2"
          title="React DOM: o renderizador da web"
          intro={
            <p>
              O pacote <code className="font-mono text-sm">react</code> é agnóstico de plataforma: define
              componentes, elementos, hooks e o algoritmo de reconciliação. Quem traduz isso em nós HTML é
              o <strong className="font-medium text-zinc-900">react-dom</strong>. O mesmo React pode ter outros
              renderizadores — o React Native, por exemplo, desenha componentes nativos de iOS e Android.
            </p>
          }
        >
          <div className="grid gap-4 lg:grid-cols-[1.1fr_1fr]">
            <CodeBlock
              filename="src/main.tsx"
              language="tsx"
              caption="Arquivo idêntico ao do projeto de referência."
              code={`
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)`}
            />
            <div className="space-y-3">
              <InfoCard title="1. Criar a raiz" eyebrow="createRoot">
                Conecta o React a um elemento existente do HTML (<code className="font-mono">#root</code>) e
                ativa o renderizador concorrente.
              </InfoCard>
              <InfoCard title="2. Renderizar e reconciliar" eyebrow="render phase">
                A cada mudança de estado, o React recalcula a árvore de elementos (Fiber) e a compara com a
                anterior (<em>diffing</em>).
              </InfoCard>
              <InfoCard title="3. Aplicar no DOM" eyebrow="commit phase">
                O React DOM executa apenas as mutações necessárias no DOM real: um texto, um atributo, um nó.
              </InfoCard>
            </div>
          </div>
          <Callout title="Outras APIs do react-dom">
            <code className="font-mono">hydrateRoot</code> (assume um HTML vindo do servidor),{" "}
            <code className="font-mono">createPortal</code> (renderiza fora da árvore, como modais) e{" "}
            <code className="font-mono">react-dom/server</code> (gera HTML no servidor — base do SSR usado por
            frameworks como o Next.js). Em uma SPA com Vite, normalmente só usamos{" "}
            <code className="font-mono">createRoot</code>.
          </Callout>
        </Section>

        <Section
          id="react-router"
          number="2.3"
          title="React Router: rotas em uma SPA"
          intro={
            <p>
              O React não tem roteamento embutido. Em uma SPA, trocar de “página” significa trocar de
              componente sem recarregar o documento — e o React Router é a biblioteca mais usada para isso.
            </p>
          }
        >
          <div className="grid gap-4 md:grid-cols-3">
            <InfoCard eyebrow="Versão atual" title="React Router v8">
              Lançado em junho de 2026 (série 8.x). O antigo pacote{" "}
              <code className="font-mono">react-router-dom</code> foi descontinuado: tudo é importado de{" "}
              <code className="font-mono">react-router</code> e <code className="font-mono">react-router/dom</code>.
            </InfoCard>
            <InfoCard eyebrow="Fabricante / mantenedor" title="Equipe Remix · Shopify">
              Criado por Michael Jackson e Ryan Florence. Desde 2022 a equipe do Remix faz parte da Shopify,
              que mantém o projeto (licença MIT) sob um modelo de governança aberta com steering committee.
            </InfoCard>
            <InfoCard eyebrow="Instalação" title="npm install react-router">
              O projeto de referência ainda não tem roteador — basta instalar o pacote e envolver a aplicação
              com o provider de rotas.
            </InfoCard>
          </div>

          <div>
            <p className="mb-3 text-sm font-medium text-zinc-900">Três formas de uso</p>
            <div className="grid gap-4 md:grid-cols-3">
              {routerModes.map((mode) => (
                <div key={mode.title} className="rounded-xl border border-zinc-200 p-5">
                  <Badge label={mode.title} variant="accent" />
                  <p className="mt-3 text-sm leading-relaxed text-zinc-600">{mode.text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            <CodeBlock
              filename="src/main.tsx  (modo Data)"
              language="tsx"
              code={`
import { createRoot } from "react-dom/client";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Layout from "./Layout";
import Home from "./pages/Home";
import Sobre from "./pages/Sobre";
import Produto, { produtoLoader } from "./pages/Produto";

const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "sobre", Component: Sobre },
      {
        path: "produtos/:id",
        loader: produtoLoader,
        Component: Produto,
      },
    ],
  },
]);

createRoot(document.getElementById("root")!).render(
  <RouterProvider router={router} />,
);`}
            />
            <div className="grid gap-4">
              <CodeBlock
                filename="src/Layout.tsx"
                language="tsx"
                caption="<Outlet /> é onde a rota filha é renderizada; <NavLink> sabe se está ativo."
                code={`
import { NavLink, Outlet } from "react-router";

export default function Layout() {
  return (
    <>
      <nav>
        <NavLink to="/">Início</NavLink>
        <NavLink to="/sobre">Sobre</NavLink>
      </nav>
      <Outlet />
    </>
  );
}`}
              />
              <CodeBlock
                filename="src/pages/Produto.tsx"
                language="tsx"
                code={`
import { useLoaderData, type LoaderFunctionArgs } from "react-router";

export async function produtoLoader({ params }: LoaderFunctionArgs) {
  const res = await fetch("/api/produtos/" + params.id);
  return res.json();
}

export default function Produto() {
  const produto = useLoaderData<typeof produtoLoader>();
  return <h1>{produto.nome}</h1>;
}`}
              />
            </div>
          </div>

          <Callout title="Cuidado no deploy de SPAs" tone="warning">
            Como só existe um <code className="font-mono">index.html</code>, o servidor precisa redirecionar
            qualquer URL (ex.: <code className="font-mono">/sobre</code>) para ele. Caso contrário, um refresh
            em uma rota interna retorna 404.
          </Callout>
        </Section>

        <PageNav current="/react-vite" />
      </Container>
    </>
  );
}
