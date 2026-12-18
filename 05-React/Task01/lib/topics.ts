export interface Topic {
  href: string;
  label: string;
  title: string;
  description: string;
  tag: string;
}

/**
 * Fonte única das rotas do site: alimenta o menu, os cards da home
 * e a navegação "anterior / próximo" no rodapé de cada página.
 */
export const topics: Topic[] = [
  {
    href: "/",
    label: "Início",
    title: "Início",
    description: "Visão geral do mini site e dos temas abordados.",
    tag: "Visão geral",
  },
  {
    href: "/ts-para-js",
    label: "TS → JS",
    title: "Transpilação de TypeScript para JavaScript",
    description:
      "Como o compilador apaga os tipos, o que sobra em tempo de execução e exemplos lado a lado.",
    tag: "TypeScript",
  },
  {
    href: "/react-vite",
    label: "React + Vite",
    title: "React puro com Vite",
    description:
      "Estrutura de uma SPA com Vite, o papel do React DOM e o roteamento com React Router.",
    tag: "SPA",
  },
  {
    href: "/nextjs",
    label: "Next.js",
    title: "Framework Next.js",
    description:
      "App Router vs. Pages Router: pastas, roteamento por arquivos e estratégias de renderização.",
    tag: "Framework",
  },
  {
    href: "/server-client-components",
    label: "Server × Client",
    title: "Server vs. Client Components",
    description:
      "Onde cada componente executa, quando usar a diretiva \"use client\" e o impacto no bundle.",
    tag: "RSC",
  },
];

export function getAdjacentTopics(href: string) {
  const index = topics.findIndex((topic) => topic.href === href);
  return {
    previous: index > 0 ? topics[index - 1] : undefined,
    next: index >= 0 && index < topics.length - 1 ? topics[index + 1] : undefined,
  };
}
