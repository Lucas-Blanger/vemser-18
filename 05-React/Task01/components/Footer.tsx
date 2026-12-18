import Link from "next/link";
import { topics } from "@/lib/topics";

export default function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-zinc-50/60">
      <div className="mx-auto grid max-w-6xl gap-8 px-6 py-10 md:grid-cols-[1fr_auto]">
        <div className="max-w-sm space-y-2">
          <p className="text-sm font-semibold text-zinc-900">Do TypeScript ao Next.js</p>
          <p className="text-sm leading-relaxed text-zinc-500">
            Mini site educacional construído com Next.js (App Router), TypeScript e
            Tailwind CSS.
          </p>
        </div>

        <nav aria-label="Rodapé">
          <ul className="grid grid-cols-2 gap-x-10 gap-y-2 text-sm sm:grid-cols-3">
            {topics.map((topic) => (
              <li key={topic.href}>
                <Link
                  href={topic.href}
                  className="text-zinc-500 transition-colors hover:text-zinc-900"
                >
                  {topic.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="border-t border-zinc-200">
        <p className="mx-auto max-w-6xl px-6 py-5 text-xs text-zinc-400">
          © 2026 Lucas Blanger · VEM SER 18ª Edição · Módulo React &amp; Next.js
        </p>
      </div>
    </footer>
  );
}
