import Link from "next/link";
import Badge from "./Badge";

interface TopicCardProps {
  href: string;
  index: number;
  title: string;
  description: string;
  tag: string;
}

export default function TopicCard({ href, index, title, description, tag }: TopicCardProps) {
  return (
    <Link
      href={href}
      className="group flex h-full flex-col rounded-2xl border border-zinc-200 bg-white p-6 transition-all hover:-translate-y-0.5 hover:border-zinc-300 hover:shadow-[0_8px_30px_-12px_rgba(0,0,0,0.12)]"
    >
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs text-zinc-400">{String(index).padStart(2, "0")}</span>
        <Badge label={tag} />
      </div>
      <h3 className="mt-6 text-lg font-semibold tracking-tight text-zinc-950">{title}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-600">{description}</p>
      <span className="mt-6 text-sm font-medium text-indigo-600">
        Ler tópico{" "}
        <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-1">
          →
        </span>
      </span>
    </Link>
  );
}
