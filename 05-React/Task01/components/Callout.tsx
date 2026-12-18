import type { ReactNode } from "react";

type CalloutTone = "info" | "tip" | "warning";

interface CalloutProps {
  title: string;
  tone?: CalloutTone;
  children: ReactNode;
}

const tones: Record<CalloutTone, { bar: string; label: string }> = {
  info: { bar: "bg-indigo-500", label: "text-indigo-700" },
  tip: { bar: "bg-emerald-500", label: "text-emerald-700" },
  warning: { bar: "bg-amber-500", label: "text-amber-700" },
};

export default function Callout({ title, tone = "info", children }: CalloutProps) {
  const style = tones[tone];
  return (
    <aside className="relative max-w-3xl overflow-hidden rounded-xl border border-zinc-200 bg-zinc-50/70 py-4 pl-6 pr-5">
      <span aria-hidden="true" className={`absolute inset-y-0 left-0 w-1 ${style.bar}`} />
      <p className={`text-sm font-semibold ${style.label}`}>{title}</p>
      <div className="mt-1.5 text-sm leading-relaxed text-zinc-600">{children}</div>
    </aside>
  );
}
