import Badge from "./Badge";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  badges?: string[];
}

export default function PageHeader({ eyebrow, title, description, badges = [] }: PageHeaderProps) {
  return (
    <header className="border-b border-zinc-200">
      <div className="mx-auto max-w-6xl px-6 pb-14 pt-16 md:pt-20">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-indigo-600">{eyebrow}</p>
        <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight text-zinc-950 md:text-5xl">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-zinc-600">{description}</p>
        {badges.length > 0 && (
          <div className="mt-6 flex flex-wrap gap-2">
            {badges.map((badge) => (
              <Badge key={badge} label={badge} />
            ))}
          </div>
        )}
      </div>
    </header>
  );
}
