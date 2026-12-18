import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Container from "@/components/Container";
import Section from "@/components/Section";
import CodeBlock from "@/components/CodeBlock";
import CodeCompare from "@/components/CodeCompare";
import Callout from "@/components/Callout";
import Diagram from "@/components/Diagram";
import Badge from "@/components/Badge";
import ClickCounter from "@/components/ClickCounter";
import PageNav from "@/components/PageNav";

export const metadata: Metadata = {
  title: "Server vs. Client Components",
  description: "Server Components e Client Components no Next.js: quando usar, \"use client\" e impacto no bundle.",
};

const serverUses = [
  "Buscar dados de banco ou API perto da fonte",
  "Usar segredos (tokens, chaves) sem expô-los",
  "Usar bibliotecas pesadas sem enviá-las ao navegador",
  "Conteúdo estático: textos, listas, layouts, SEO",
];

const clientUses = [
  "Estado e eventos: useState, onClick, onChange",
  "Efeitos e ciclo de vida: useEffect",
  "APIs do navegador: window, localStorage, geolocation",
  "Hooks de navegação: usePathname, useRouter",
];

const mistakes = [
  {
    title: "Colocar \"use client\" no layout ou na página inteira",
    text: "Todo o subárvore importado vira bundle do cliente. Prefira isolar só a parte interativa em um componente-folha.",
  },
  {
    title: "Usar hooks em um Server Component",
    text: "useState, useEffect e afins só existem no cliente. O build falha com um erro explicando o motivo.",
  },
  {
    title: "Passar funções como props para um Client Component",
    text: "Props cruzam a fronteira serializadas. Funções comuns não são serializáveis (a exceção são Server Actions).",
  },
  {
    title: "Importar código de servidor em um Client Component",
    text: "Use o pacote server-only no módulo sensível: o build quebra se ele for importado no cliente.",
  },
];

function UseList({ items, variant }: { items: string[]; variant: "server" | "client" }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-sm leading-relaxed text-zinc-600">
          <span
            aria-hidden="true"
            className={`mt-2 h-1.5 w-1.5 flex-none rounded-full ${variant === "server" ? "bg-emerald-500" : "bg-amber-500"}`}
          />
          {item}
        </li>
      ))}
    </ul>
  );
}

export default function ServerClientPage() {
  return (
    <>
      <PageHeader
        eyebrow="04 · React Server Components"
        title="Server vs. Client Components"
        description="No App Router, todo componente é Server Component por padrão. A diretiva &quot;use client&quot; cria uma fronteira: a partir dela, o código também é enviado e executado no navegador."
        badges={["RSC", "\"use client\"", "hidratação", "bundle"]}
      />

      <Container>
        <Section
          id="modelo"
          number="4.1"
          title="O modelo mental"
          intro={
            <p>
              Pense na interface como uma árvore. A maior parte dela (layouts, páginas, textos) só precisa
              ser transformada em HTML — isso é trabalho do servidor. Apenas as <strong className="font-medium text-zinc-900">folhas interativas</strong> precisam
              de JavaScript no navegador.
            </p>
          }
        >
          <Diagram
            src="/images/server-client-tree.svg"
            alt="Árvore de componentes: layout, Header, page e Section são Server Components; NavLink e ClickCounter são Client Components dentro de fronteiras use client"
            width={960}
            height={400}
            caption="A árvore real deste site: só NavLink (menu ativo) e ClickCounter (demo abaixo) são Client Components."
          />
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/30 p-6">
              <Badge label="Server Component" variant="server" />
              <p className="mb-4 mt-3 text-sm text-zinc-500">Executa somente no servidor (no build ou por requisição).</p>
              <UseList items={serverUses} variant="server" />
            </div>
            <div className="rounded-2xl border border-amber-200 bg-amber-50/30 p-6">
              <Badge label="Client Component" variant="client" />
              <p className="mb-4 mt-3 text-sm text-zinc-500">Pré-renderizado no servidor e hidratado no navegador.</p>
              <UseList items={clientUses} variant="client" />
            </div>
          </div>
          <Callout title="Client Component também gera HTML no servidor">
            “Client” não significa “renderiza só no navegador”. Client Components também passam pelo
            prerender e chegam como HTML; a diferença é que seu JavaScript é enviado ao navegador para{" "}
            <em>hidratar</em> — conectar eventos e estado ao HTML existente.
          </Callout>
        </Section>

        <Section
          id="use-client"
          number="4.2"
          title="A diretiva “use client”"
          intro={
            <p>
              <code className="font-mono text-sm">&quot;use client&quot;</code> fica na primeira linha do arquivo e marca
              uma <strong className="font-medium text-zinc-900">fronteira de módulo</strong>: aquele arquivo e tudo
              o que ele importa passam a fazer parte do bundle do cliente. Não é preciso repeti-la nos filhos.
            </p>
          }
        >
          <CodeCompare
            left={{
              filename: "app/post/[id]/page.tsx  (Server)",
              language: "tsx",
              code: `
import LikeButton from "@/components/LikeButton";
import { getPost } from "@/lib/data";

export default async function Page({
  params,
}: PageProps<"/post/[id]">) {
  const { id } = await params;
  const post = await getPost(id); // direto no banco

  return (
    <article>
      <h1>{post.title}</h1>
      <p>{post.body}</p>
      <LikeButton initialLikes={post.likes} />
    </article>
  );
}`,
              caption: "Sem diretiva: Server Component. Pode ser async e acessar o banco.",
            }}
            right={{
              filename: "components/LikeButton.tsx  (Client)",
              language: "tsx",
              code: `
"use client";

import { useState } from "react";

interface LikeButtonProps {
  initialLikes: number;
}

export default function LikeButton({ initialLikes }: LikeButtonProps) {
  const [likes, setLikes] = useState(initialLikes);

  return (
    <button onClick={() => setLikes(likes + 1)}>
      ♥ {likes}
    </button>
  );
}`,
              caption: "Com \"use client\": pode usar estado e eventos. Recebe dados via props serializáveis.",
            }}
          />
          <div>
            <p className="mb-3 text-sm font-medium text-zinc-900">Demonstração ao vivo</p>
            <ClickCounter label="Clique aqui" />
            <p className="mt-3 text-sm text-zinc-500">
              Esta página é um Server Component; apenas o contador acima (
              <code className="font-mono">components/ClickCounter.tsx</code>) tem{" "}
              <code className="font-mono">&quot;use client&quot;</code> e envia JavaScript ao navegador.
            </p>
          </div>
        </Section>

        <Section
          id="bundle"
          number="4.3"
          title="Impacto no bundle do navegador"
          intro={
            <p>
              O código de um Server Component — e de tudo o que ele importa — <strong className="font-medium text-zinc-900">nunca</strong> é
              enviado ao navegador. O cliente recebe apenas o resultado (HTML + payload RSC). Já cada import de
              um Client Component entra no JavaScript baixado pelo usuário.
            </p>
          }
        >
          <CodeCompare
            left={{
              filename: "Artigo.tsx  (Server)",
              language: "tsx",
              code: `
import { marked } from "marked";      // parser de Markdown
import { format } from "date-fns";    // datas

export default async function Artigo({ slug }: { slug: string }) {
  const post = await getPost(slug);

  return (
    <article>
      <time>{format(post.data, "dd/MM/yyyy")}</time>
      <div dangerouslySetInnerHTML={{ __html: marked(post.md) }} />
    </article>
  );
}`,
              caption: "Bibliotecas usadas só no servidor: 0 KB adicionados ao bundle.",
            }}
            right={{
              filename: "Artigo.tsx  (com \"use client\")",
              language: "tsx",
              code: `
"use client";
import { marked } from "marked";
import { format } from "date-fns";
import { useEffect, useState } from "react";

export default function Artigo({ slug }: { slug: string }) {
  const [post, setPost] = useState<Post | null>(null);

  useEffect(() => {
    fetch("/api/posts/" + slug).then((r) => r.json()).then(setPost);
  }, [slug]);

  if (!post) return <p>Carregando…</p>;
  // ...mesmo JSX
}`,
              caption: "Mesmas libs agora vão para o navegador, e os dados só chegam após a hidratação.",
            }}
          />
          <Callout title="Regra prática" tone="tip">
            Mantenha páginas e layouts como Server Components e empurre o{" "}
            <code className="font-mono">&quot;use client&quot;</code> para as folhas da árvore: o botão, o campo de
            busca, o menu ativo — não a página inteira.
          </Callout>
        </Section>

        <Section
          id="composicao"
          number="4.4"
          title="Composição: Server dentro de Client"
          intro={
            <p>
              Um Client Component não pode <em>importar</em> um Server Component, mas pode recebê-lo como{" "}
              <code className="font-mono text-sm">children</code> (ou outra prop de JSX). Assim, um wrapper
              interativo envolve conteúdo que continua sendo renderizado no servidor.
            </p>
          }
        >
          <div className="grid gap-4 lg:grid-cols-2">
            <CodeBlock
              filename="components/Accordion.tsx"
              language="tsx"
              code={`
"use client";

import { useState, type ReactNode } from "react";

export default function Accordion({
  titulo,
  children,
}: {
  titulo: string;
  children: ReactNode;
}) {
  const [aberto, setAberto] = useState(false);

  return (
    <section>
      <button onClick={() => setAberto(!aberto)}>{titulo}</button>
      {aberto && children}
    </section>
  );
}`}
            />
            <CodeBlock
              filename="app/faq/page.tsx"
              language="tsx"
              caption="Respostas é um Server Component (pode buscar dados) passado como children."
              code={`
import Accordion from "@/components/Accordion";
import Respostas from "@/components/Respostas";

export default function FaqPage() {
  return (
    <Accordion titulo="Perguntas frequentes">
      <Respostas />
    </Accordion>
  );
}`}
            />
          </div>
        </Section>

        <Section id="erros" number="4.5" title="Erros comuns">
          <div className="grid gap-4 md:grid-cols-2">
            {mistakes.map((mistake) => (
              <div key={mistake.title} className="rounded-xl border border-zinc-200 p-5">
                <p className="font-medium text-zinc-900">{mistake.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">{mistake.text}</p>
              </div>
            ))}
          </div>
        </Section>

        <PageNav current="/server-client-components" />
      </Container>
    </>
  );
}
