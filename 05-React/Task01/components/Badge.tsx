type BadgeVariant = "neutral" | "accent" | "server" | "client" | "warning";

interface BadgeProps {
  label: string;
  variant?: BadgeVariant;
}

const variants: Record<BadgeVariant, string> = {
  neutral: "border-zinc-200 bg-zinc-50 text-zinc-600",
  accent: "border-indigo-200 bg-indigo-50 text-indigo-700",
  server: "border-emerald-200 bg-emerald-50 text-emerald-700",
  client: "border-amber-200 bg-amber-50 text-amber-700",
  warning: "border-rose-200 bg-rose-50 text-rose-700",
};

export default function Badge({ label, variant = "neutral" }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${variants[variant]}`}
    >
      {label}
    </span>
  );
}
