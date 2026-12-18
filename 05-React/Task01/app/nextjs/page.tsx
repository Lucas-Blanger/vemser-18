import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Container from "@/components/Container";
import Section from "@/components/Section";
import CodeBlock from "@/components/CodeBlock";
import CodeCompare from "@/components/CodeCompare";
import Callout from "@/components/Callout";
import Diagram from "@/components/Diagram";
import InfoCard from "@/components/InfoCard";
import ComparisonTable from "@/components/ComparisonTable";
import PageNav from "@/components/PageNav";

export const metadata: Metadata = {
  title: "Framework Next.js",
  description: "Estrutura do Next.js, App Router vs. Pages Router, roteamento por arquivos e renderização.",
};

const tree = `
next-app-react/
├── app/                    ← App Router
│   ├── layout.tsx          ← layout raiz (Header + Footer)
│   ├── page.tsx            → /
│   ├── globals.css
│   ├── sobre/page.tsx      → /sobre
│   ├── contato/page.tsx    → /contato
│   └── minha-conta/page.tsx→ /minha-conta
├── components/             ← fora de app/: não vira rota
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── NavBar.tsx          ← "use client" (usePathname)
│   ├── NavButton.tsx
│   ├── TextLink.tsx
│   └── MenuLink.tsx
├── public/
├── next.config.ts
├── tsconfig.json           ← alias "@/*"
└── package.json`;

const specialFiles = [
  { file: "layout.tsx", text: "UI compartilhada que persiste entre navegações." },
  { file: "page.tsx", text: "Torna o segmento acessível publicamente como rota." },
  { file: "loading.tsx", text: "Fallback de carregamento (Suspense) do segmento." },
  { file: "error.tsx", text: "Error boundary do segmento — é sempre um Client Component." },
  { file: "not-found.tsx", text: "UI exibida quando notFound() é chamado." },
  { file: "route.ts", text: "Route Handler: endpoint HTTP (GET, POST…) sem UI." },
];

export default function NextjsPage() {
  return (
    <>
      <PageHeader
        eyebrow="03 · Framework"
        title="Framework Next.js"
        description="O Next.js é um framework React mantido pela Vercel. Ele adiciona o que o React sozinho não tem: roteamento por arquivos, renderização no servidor, bundler, otimização de imagens e fontes — tudo integrado."
        badges={["Next.js 16", "App Router", "Turbopack", "SWC"]}
      />

      <Container>
        <Section
          id="estrutura"
          number="3.1"
          title="Estrutura de um projeto Next.js"
          intro={
            <p>
              A árvore é a do projeto de referência <code className="font-mono text-sm">ExNext/next-app-react</code>.
              Não existe <code className="font-mono text-sm">index.html</code> nem <code className="font-mono text-sm">main.tsx</code>:
              o HTML é gerado pelo framework a partir do <code className="font-mono text-sm">app/layout.tsx</code>, e
              cada pasta com um <code className="font-mono text-sm">page.tsx</code> vira uma URL.
            </p>
          }
        >
          <div className="grid gap-4 lg:grid-cols-2">
            <CodeBlock filename="estrutura de pastas" language="tree" code={tree} />
            <CodeBlock
              filename="app/layout.tsx"
              language="tsx"
              caption="O layout raiz substitui o index.html: define <html>, <body> e envolve todas as páginas."
              code={`
import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Aula 01 - React - Next",
};

export default function RootLayout({
  children,
}: LayoutProps<"/">) {
  return (
    <html lang="pt-br">
      <body className="min-h-full flex flex-col">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}`}
            />
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {specialFiles.map((item) => (
              <InfoCard key={item.file} title={item.file}>
                {item.text}
              </InfoCard>
            ))}
          </div>
        </Section>

        <Section
          id="routers"
          number="3.2"
          title="App Router vs. Pages Router"
          intro={
            <p>
              O Next.js tem dois roteadores. O <strong className="font-medium text-zinc-900">Pages Router</strong> (pasta{" "}
              <code className="font-mono text-sm">pages/</code>) foi o modelo original e continua suportado. O{" "}
              <strong className="font-medium text-zinc-900">App Router</strong> (pasta <code className="font-mono text-sm">app/</code>)
              é o modelo atual e recomendado, construído sobre React Server Components.
            </p>
          }
        >
          <Diagram
            src="/images/app-vs-pages-router.svg"
            alt="Comparação de pastas: no App Router, pastas definem rotas e page.tsx as torna públicas; no Pages Router, cada arquivo dentro de pages/ é uma rota"
            width={960}
            height={420}
            caption="No App Router, a pasta define o segmento e o page.tsx o publica. No Pages Router, o próprio arquivo é a rota."
          />
          <ComparisonTable
            caption="Diferenças entre App Router e Pages Router"
            headers={["Aspecto", "App Router (app/)", "Pages Router (pages/)"]}
            rows={[
              ["Rota definida por", "Pasta + arquivo page.tsx", "Qualquer arquivo dentro de pages/"],
              ["Componente padrão", "Server Component", "Client Component (hidratado inteiro)"],
              ["Layouts", "layout.tsx aninhados, preservam estado", "_app.tsx global + padrões manuais"],
              ["Busca de dados", "async/await direto no componente, fetch e “use cache”", "getServerSideProps, getStaticProps, getStaticPaths"],
              ["Loading e erros", "loading.tsx e error.tsx por segmento", "Implementação manual"],
              ["Arquivos não-rota", "Podem ficar dentro de app/ (colocation)", "Tudo em pages/ vira rota"],
              ["API", "route.ts (Route Handlers, Web Request/Response)", "pages/api/* (API Routes)"],
              ["SEO / metadados", "export const metadata ou generateMetadata", "Componente <Head> de next/head"],
            ]}
          />
          <CodeCompare
            left={{
              filename: "pages/produtos/[id].tsx",
              language: "tsx",
              code: `
import type { GetServerSideProps } from "next";

type Props = { produto: { nome: string } };

export const getServerSideProps: GetServerSideProps<Props> =
  async ({ params }) => {
    const res = await fetch(API + "/produtos/" + params?.id);
    return { props: { produto: await res.json() } };
  };

export default function Produto({ produto }: Props) {
  return <h1>{produto.nome}</h1>;
}`,
              caption: "Pages Router: os dados chegam via função especial e props.",
            }}
            right={{
              filename: "app/produtos/[id]/page.tsx",
              language: "tsx",
              code: `
export default async function Produto({
  params,
}: PageProps<"/produtos/[id]">) {
  const { id } = await params;
  const res = await fetch(API + "/produtos/" + id);
  const produto = await res.json();

  return <h1>{produto.nome}</h1>;
}`,
              caption: "App Router: o próprio componente é assíncrono e roda no servidor.",
            }}
          />
        </Section>

        <Section
          id="renderizacao"
          number="3.3"
          title="Renderização no App Router"
          intro={
            <p>
              Por padrão tudo é renderizado no servidor. A questão é <em>quando</em>: no build
              (prerender), a cada requisição ou de forma mista. Com <code className="font-mono text-sm">cacheComponents</code>{" "}
              habilitado — como neste projeto — o Next.js gera uma <strong className="font-medium text-zinc-900">casca estática</strong> instantânea
              e transmite (streaming) só as partes dinâmicas.
            </p>
          }
        >
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <InfoCard eyebrow="build" title="Estático">
              Conteúdo sem dados de requisição é prerenderizado e servido como HTML pronto. É o caso de todas as
              páginas deste site.
            </InfoCard>
            <InfoCard eyebrow="cache" title="“use cache”">
              Funções ou componentes com dados externos podem ser cacheados e incluídos na casca estática, com
              tempo de vida via cacheLife.
            </InfoCard>
            <InfoCard eyebrow="request" title="Dinâmico + streaming">
              Leituras como cookies() ou headers() ficam dentro de &lt;Suspense&gt; e chegam por streaming.
            </InfoCard>
            <InfoCard eyebrow="cliente" title="Hidratação">
              Só os Client Components recebem JavaScript e se tornam interativos no navegador.
            </InfoCard>
          </div>
          <CodeBlock
            filename="app/loja/page.tsx"
            language="tsx"
            caption="Uma única rota mistura conteúdo estático, cacheado e dinâmico (Partial Prerendering)."
            code={`
import { Suspense } from "react";
import { cookies } from "next/headers";
import { cacheLife } from "next/cache";

async function Destaques() {
  "use cache";
  cacheLife("hours");
  const produtos = await fetch(API + "/destaques").then((r) => r.json());
  return <Lista itens={produtos} />;          // entra na casca estática
}

async function Carrinho() {
  const sessao = (await cookies()).get("sessao");
  return <ResumoCarrinho sessao={sessao?.value} />; // depende da requisição
}

export default function Loja() {
  return (
    <>
      <h1>Loja</h1>                             {/* estático */}
      <Destaques />
      <Suspense fallback={<p>Carregando carrinho…</p>}>
        <Carrinho />                            {/* streaming */}
      </Suspense>
    </>
  );
}`}
          />
          <Callout title="Navegação com next/link" tone="tip">
            O componente <code className="font-mono">&lt;Link&gt;</code> faz navegação no cliente (sem recarregar a
            página) e pré-carrega as rotas visíveis na tela. Todos os menus e links internos deste site usam{" "}
            <code className="font-mono">next/link</code>.
          </Callout>
        </Section>

        <PageNav current="/nextjs" />
      </Container>
    </>
  );
}
