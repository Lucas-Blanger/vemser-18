import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Container from "@/components/Container";
import Section from "@/components/Section";
import CodeCompare from "@/components/CodeCompare";
import CodeBlock from "@/components/CodeBlock";
import Callout from "@/components/Callout";
import Diagram from "@/components/Diagram";
import InfoCard from "@/components/InfoCard";
import ComparisonTable from "@/components/ComparisonTable";
import PageNav from "@/components/PageNav";

export const metadata: Metadata = {
  title: "Transpilação de TS para JS",
  description: "Como o TypeScript é transpilado para JavaScript, type erasure e o que sobra em tempo de execução.",
};

const steps = [
  { title: "Análise léxica e sintática", text: "O código vira tokens e depois uma AST (Abstract Syntax Tree)." },
  { title: "Verificação de tipos", text: "O checker confere se cada valor respeita os contratos declarados." },
  { title: "Emissão", text: "Os tipos são apagados e a sintaxe é ajustada ao target do tsconfig." },
  { title: "Saída e diagnósticos", text: "Arquivos .js (e opcionalmente .d.ts / source maps) + erros e avisos." },
];

export default function TsParaJsPage() {
  return (
    <>
      <PageHeader
        eyebrow="01 · TypeScript"
        title="Transpilação de TypeScript para JavaScript"
        description="Navegadores e o Node.js executam JavaScript. O TypeScript existe para o desenvolvedor e para o editor: antes de rodar, todo tipo é verificado — e depois apagado."
        badges={["tsc", "type erasure", "tsconfig.json", "runtime"]}
      />

      <Container>
        <Section
          id="conceito"
          number="1.1"
          title="Compilar ou transpilar?"
          intro={
            <p>
              <strong className="font-medium text-zinc-900">Transpilar</strong> é traduzir
              código de uma linguagem para outra de nível de abstração parecido. O TypeScript é
              um <em>superset</em> do JavaScript: todo JS válido é TS válido, e o TS adiciona
              uma camada de tipos estáticos. O compilador (<code className="font-mono text-sm">tsc</code>)
              faz duas coisas independentes: <strong className="font-medium text-zinc-900">verifica</strong> os
              tipos e <strong className="font-medium text-zinc-900">emite</strong> JavaScript.
            </p>
          }
        >
          <Diagram
            src="/images/ts-transpilation.svg"
            alt="Fluxo: app.ts → parser (AST) → checker (valida tipos) → emitter (apaga tipos) → app.js executado no navegador ou Node.js. Erros de tipo saem do checker para o editor."
            width={960}
            height={300}
            caption="Os erros de tipo são diagnósticos de compilação: eles nunca chegam ao JavaScript gerado."
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <InfoCard key={step.title} eyebrow={`Etapa ${index + 1}`} title={step.title}>
                {step.text}
              </InfoCard>
            ))}
          </div>
        </Section>

        <Section
          id="type-erasure"
          number="1.2"
          title="Type erasure: os tipos desaparecem"
          intro={
            <p>
              Interfaces, aliases, anotações, genéricos, <code className="font-mono text-sm">as</code>,{" "}
              <code className="font-mono text-sm">satisfies</code> e{" "}
              <code className="font-mono text-sm">import type</code> são removidos por completo. A lógica
              permanece idêntica — o JavaScript gerado é praticamente o mesmo código, sem as anotações.
            </p>
          }
        >
          <CodeCompare
            left={{
              filename: "usuario.ts",
              language: "ts",
              code: `
interface Usuario {
  nome: string;
  idade: number;
}

function saudar(usuario: Usuario): string {
  return "Olá, " + usuario.nome;
}

const ana: Usuario = { nome: "Ana", idade: 28 };
saudar(ana);`,
            }}
            right={{
              filename: "usuario.js",
              language: "js",
              code: `
// a interface não existe mais



function saudar(usuario) {
  return "Olá, " + usuario.nome;
}

const ana = { nome: "Ana", idade: 28 };
saudar(ana);`,
              caption: "Interface e anotações apagadas. Nenhuma linha de código extra.",
            }}
          />
          <CodeCompare
            left={{
              filename: "utils.ts",
              language: "ts",
              code: `
import type { Produto } from "./tipos";

type Status = "ativo" | "inativo";

function primeiro<T>(lista: T[]): T | undefined {
  return lista[0];
}

const config = { tema: "escuro" } satisfies Record<string, string>;
const app = document.getElementById("app") as HTMLDivElement;`,
            }}
            right={{
              filename: "utils.js",
              language: "js",
              code: `
// import type: removido
// type Status: removido

function primeiro(lista) {
  return lista[0];
}

const config = { tema: "escuro" };
const app = document.getElementById("app");`,
              caption: "Genéricos, unions, satisfies e asserções (as) também somem.",
            }}
          />
        </Section>

        <Section
          id="excecoes"
          number="1.3"
          title="Quando o TypeScript gera código"
          intro={
            <p>
              Alguns recursos não são apenas tipos — eles têm comportamento em tempo de execução.
              É o caso de <code className="font-mono text-sm">enum</code>,{" "}
              <code className="font-mono text-sm">namespace</code> e <em>parameter properties</em> em
              classes. Nesses casos o compilador precisa <strong className="font-medium text-zinc-900">emitir</strong> JavaScript novo.
            </p>
          }
        >
          <CodeCompare
            left={{
              filename: "runtime.ts",
              language: "ts",
              code: `
enum Direcao {
  Cima,
  Baixo,
}

class Conta {
  constructor(private saldo: number) {}
}`,
            }}
            right={{
              filename: "runtime.js",
              language: "js",
              code: `
var Direcao;
(function (Direcao) {
    Direcao[Direcao["Cima"] = 0] = "Cima";
    Direcao[Direcao["Baixo"] = 1] = "Baixo";
})(Direcao || (Direcao = {}));

class Conta {
    constructor(saldo) {
        this.saldo = saldo;
    }
}`,
              caption: "O enum vira um objeto real; a parameter property vira uma atribuição no construtor.",
            }}
          />
          <Callout title="Boa prática atual" tone="tip">
            Ferramentas modernas (SWC, Oxc, esbuild e o próprio Node.js com <em>type stripping</em>)
            preferem código cujos tipos possam ser simplesmente apagados. A opção{" "}
            <code className="font-mono">erasableSyntaxOnly</code> do tsconfig acusa enums e
            parameter properties; como alternativa, use objetos com{" "}
            <code className="font-mono">as const</code> e unions de literais.
          </Callout>
        </Section>

        <Section
          id="runtime"
          number="1.4"
          title="O que acontece em tempo de execução"
          intro={
            <p>
              Em runtime não existe <code className="font-mono text-sm">Usuario</code>,{" "}
              <code className="font-mono text-sm">string</code> ou <code className="font-mono text-sm">number</code> do
              TypeScript — só valores JavaScript. Isso significa que dados externos (APIs, formulários,
              localStorage) <strong className="font-medium text-zinc-900">não são validados</strong> pelos tipos.
            </p>
          }
        >
          <CodeCompare
            left={{
              filename: "perigo.ts",
              language: "ts",
              code: `
interface Usuario {
  nome: string;
}

const resposta = await fetch("/api/usuario");
const dados = (await resposta.json()) as Usuario;

// compila sem erro...
dados.nome.toUpperCase();`,
            }}
            right={{
              filename: "perigo.js",
              language: "js",
              code: `
const resposta = await fetch("/api/usuario");
const dados = await resposta.json();

// ...mas, se a API não mandar "nome":
dados.nome.toUpperCase();
// TypeError: Cannot read properties
// of undefined`,
              caption: "O \"as Usuario\" foi apagado: nada garante o formato real da resposta.",
            }}
          />
          <CodeBlock
            filename="seguro.ts"
            caption="Com unknown + type guard (ou uma biblioteca como Zod), a verificação passa a existir também em runtime."
            code={`
function isUsuario(valor: unknown): valor is Usuario {
  return (
    typeof valor === "object" &&
    valor !== null &&
    "nome" in valor &&
    typeof valor.nome === "string"
  );
}

const dados: unknown = await resposta.json();

if (isUsuario(dados)) {
  dados.nome.toUpperCase(); // seguro: checado em runtime
}`}
          />
        </Section>

        <Section
          id="target"
          number="1.5"
          title="target: a versão do JavaScript gerado"
          intro={
            <p>
              Além de apagar tipos, o compilador pode reescrever sintaxe moderna para ambientes antigos
              (<em>downleveling</em>). Quem decide é a opção <code className="font-mono text-sm">target</code> do{" "}
              <code className="font-mono text-sm">tsconfig.json</code>.
            </p>
          }
        >
          <CodeCompare
            left={{
              filename: "endereco.ts",
              language: "ts",
              code: `
const cidade = usuario?.endereco?.cidade ?? "N/I";`,
            }}
            right={{
              filename: "endereco.js  (target: ES2019)",
              language: "js",
              code: `
var _a, _b;
const cidade = (_b = (_a = usuario === null ||
  usuario === void 0 ? void 0 : usuario.endereco) === null ||
  _a === void 0 ? void 0 : _a.cidade) !== null &&
  _b !== void 0 ? _b : "N/I";`,
              caption: "Com target ES2020 ou superior, a linha sairia praticamente igual à original.",
            }}
          />
          <CodeBlock
            filename="tsconfig.json  (deste projeto)"
            language="json"
            caption="Em projetos Next.js e Vite, noEmit: true faz o tsc apenas checar tipos. Quem gera o JavaScript é o bundler."
            code={`
{
  "compilerOptions": {
    "target": "ES2017",
    "strict": true,
    "noEmit": true,
    "isolatedModules": true,
    "moduleResolution": "bundler",
    "jsx": "react-jsx"
  }
}`}
          />
        </Section>

        <Section
          id="ferramentas"
          number="1.6"
          title="Quem faz a transpilação na prática"
          intro={
            <p>
              No dia a dia, a verificação de tipos e a geração de JavaScript costumam ser feitas por
              ferramentas diferentes: uma rápida, que apenas remove os tipos, e o{" "}
              <code className="font-mono text-sm">tsc</code>, que checa.
            </p>
          }
        >
          <ComparisonTable
            caption="Ferramentas de transpilação"
            headers={["Ferramenta", "Checa tipos?", "Onde aparece"]}
            rows={[
              ["tsc", "Sim", "Checagem no editor, em CI e em scripts como “tsc -b”."],
              ["SWC", "Não — só remove", "Compilador em Rust usado internamente pelo Next.js."],
              ["Oxc / esbuild", "Não — só remove", "Transformação de TS no Vite (dev e build)."],
              ["Node.js (type stripping)", "Não — só remove", "Executa arquivos .ts com sintaxe apagável diretamente."],
            ]}
          />
        </Section>

        <PageNav current="/ts-para-js" />
      </Container>
    </>
  );
}
