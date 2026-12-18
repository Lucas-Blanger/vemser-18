import Link from "next/link";
import { getAdjacentTopics } from "@/lib/topics";

interface PageNavProps {
  current: string;
}

/** Navegação "anterior / próximo" entre os tópicos, usando next/link. */
export default function PageNav({ current }: PageNavProps) {
  const { previous, next } = getAdjacentTopics(current);

  return (
    <nav aria-label="Navegação entre tópicos" className="mt-6 grid gap-4 border-t border-zinc-200 pt-10 sm:grid-cols-2">
      {previous ? (
        <Link
          href={previous.href}
          className="group rounded-xl border border-zinc-200 p-5 transition-colors hover:border-zinc-300 hover:bg-zinc-50"
        >
          <span className="text-xs text-zinc-400">← Anterior</span>
          <span className="mt-1 block font-medium text-zinc-900">{previous.title}</span>
        </Link>
      ) : (
        <span />
      )}
      {next && (
        <Link
          href={next.href}
          className="group rounded-xl border border-zinc-200 p-5 text-right transition-colors hover:border-zinc-300 hover:bg-zinc-50"
        >
          <span className="text-xs text-zinc-400">Próximo →</span>
          <span className="mt-1 block font-medium text-zinc-900">{next.title}</span>
        </Link>
      )}
    </nav>
  );
}
