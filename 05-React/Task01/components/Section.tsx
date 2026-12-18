import type { ReactNode } from "react";

interface SectionProps {
  id: string;
  number?: string;
  title: string;
  intro?: ReactNode;
  children: ReactNode;
}

/** Bloco de conteúdo com título numerado e âncora para links internos. */
export default function Section({ id, number, title, intro, children }: SectionProps) {
  return (
    <section id={id} className="scroll-mt-28 border-b border-zinc-100 py-14 last:border-b-0">
      <div className="mb-8 max-w-3xl">
        {number && <p className="font-mono text-xs text-zinc-400">{number}</p>}
        <h2 className="mt-1 text-2xl font-semibold tracking-tight text-zinc-950 md:text-3xl">
          {title}
        </h2>
        {intro && <div className="mt-4 text-base leading-relaxed text-zinc-600">{intro}</div>}
      </div>
      <div className="space-y-6">{children}</div>
    </section>
  );
}
