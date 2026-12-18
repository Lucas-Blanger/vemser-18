import type { ReactNode } from "react";

interface InfoCardProps {
  title: string;
  children: ReactNode;
  eyebrow?: string;
}

/** Card simples para listar conceitos em grade. */
export default function InfoCard({ title, eyebrow, children }: InfoCardProps) {
  return (
    <div className="rounded-xl border border-zinc-200 bg-white p-5">
      {eyebrow && <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">{eyebrow}</p>}
      <h3 className="mt-1 font-semibold tracking-tight text-zinc-900">{title}</h3>
      <div className="mt-2 text-sm leading-relaxed text-zinc-600">{children}</div>
    </div>
  );
}
