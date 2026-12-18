import Link from "next/link";
import TopicCard from "@/components/TopicCard";
import Diagram from "@/components/Diagram";
import { topics } from "@/lib/topics";

const stack = [
  "Next.js 16 · App Router",
  "React 19",
  "TypeScript",
  "Tailwind CSS 4",
];

const path = [
  { step: "TypeScript", text: "escrevemos código tipado" },
  { step: "JavaScript", text: "o que realmente executa" },
  { step: "React", text: "biblioteca de UI" },
  { step: "Vite ou Next.js", text: "como a aplicação é montada" },
];

export default function Home() {
  const subjects = topics.filter((topic) => topic.href !== "/");

  return (
    <>
      <section className="border-b border-zinc-200">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 pb-20 pt-20 md:pt-28 lg:grid-cols-[1.15fr_1fr] lg:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-indigo-600">
              Mini site educacional
            </p>
            <h1 className="mt-5 text-4xl font-semibold leading-[1.1] tracking-tight text-zinc-950 md:text-6xl">
              Do TypeScript ao Next.js, sem rodeios.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-zinc-600">
              Um guia direto sobre o caminho que o código percorre: da
              transpilação de TypeScript para JavaScript até a escolha entre uma
              SPA com Vite e um framework completo como o Next.js.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/ts-para-js"
                className="rounded-lg bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-700"
              >
                Começar pelo TypeScript
              </Link>
              <Link
                href="/nextjs"
                className="rounded-lg border border-zinc-200 px-5 py-2.5 text-sm font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50"
              >
                Explorar o Next.js
              </Link>
            </div>
          </div>

          <ol className="relative space-y-5 border-l border-zinc-200 pl-6">
            {path.map((item, index) => (
              <li key={item.step} className="relative">
                <span className="absolute -left-7.75 top-1 grid h-3.5 w-3.5 place-items-center rounded-full border border-zinc-300 bg-white">
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${index === path.length - 1 ? "bg-indigo-500" : "bg-zinc-400"}`}
                  />
                </span>
                <p className="font-medium text-zinc-900">{item.step}</p>
                <p className="text-sm text-zinc-500">{item.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-zinc-950 md:text-3xl">
              Temas
            </h2>
            <p className="mt-2 max-w-xl text-zinc-600">
              Quatro tópicos curtos, pensados para serem lidos em sequência — ou
              na ordem que fizer sentido para você.
            </p>
          </div>
          <ul className="flex flex-wrap gap-2">
            {stack.map((item) => (
              <li
                key={item}
                className="rounded-full border border-zinc-200 px-3 py-1 text-xs text-zinc-500"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {subjects.map((topic, index) => (
            <TopicCard
              key={topic.href}
              href={topic.href}
              index={index + 1}
              title={topic.title}
              description={topic.description}
              tag={topic.tag}
            />
          ))}
          <div className="flex flex-col justify-between gap-3 rounded-2xl border border-dashed border-zinc-200 bg-zinc-50/60 p-6 sm:col-span-2 sm:flex-row sm:items-center">
            <p className="font-mono text-xs text-zinc-400">sobre este site</p>
            <p className="max-w-2xl text-sm leading-relaxed text-zinc-600">
              Este projeto é, ele mesmo, um exemplo: usa App Router, Server
              Components por padrão e apenas dois Client Components — o link
              ativo do menu e um contador de demonstração.
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-zinc-200 bg-zinc-50/50">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="mb-8 max-w-2xl">
            <h2 className="text-2xl font-semibold tracking-tight text-zinc-950">
              O ponto de partida
            </h2>
            <p className="mt-2 text-zinc-600">
              Independentemente da ferramenta, todo código TypeScript precisa
              virar JavaScript antes de rodar. É por isso que o guia começa
              aqui.
            </p>
          </div>
          <Diagram
            src="/images/ts-transpilation.svg"
            alt="Fluxo de transpilação: app.ts passa por parser, checker e emitter até virar app.js executado no navegador ou Node.js"
            width={960}
            height={300}
            caption="Visão geral da transpilação TS → JS. Detalhes na página “TS → JS”."
          />
        </div>
      </section>
    </>
  );
}
