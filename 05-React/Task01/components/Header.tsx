import Link from "next/link";
import NavLink from "./NavLink";
import { topics } from "@/lib/topics";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200/80 bg-white/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-4 md:flex-row md:items-center md:justify-between">
        <Link href="/" className="flex items-center gap-2.5 text-zinc-900">
          <span
            aria-hidden="true"
            className="grid h-7 w-7 place-items-center rounded-md bg-zinc-900 font-mono text-[11px] font-semibold text-white"
          >
            TS
          </span>
          <span className="text-sm font-semibold tracking-tight">
            Do TypeScript ao Next.js
          </span>
        </Link>

        <nav aria-label="Navegação principal" className="-mx-6 overflow-x-auto px-6 md:mx-0 md:px-0">
          <ul className="flex w-max items-center gap-1">
            {topics.map((topic) => (
              <li key={topic.href}>
                <NavLink href={topic.href} label={topic.label} />
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
