"use client";

import { useState } from "react";

interface ClickCounterProps {
  label: string;
}

export default function ClickCounter({ label }: ClickCounterProps) {
  const [count, setCount] = useState(0);

  return (
    <div className="flex flex-wrap items-center gap-4 rounded-xl border border-amber-200 bg-amber-50/50 p-5">
      <button
        type="button"
        onClick={() => setCount((value) => value + 1)}
        className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
      >
        {label}
      </button>
      <p className="text-sm text-zinc-600">
        Cliques:{" "}
        <span className="font-mono font-semibold text-zinc-900">{count}</span>
        <span className="ml-2 text-zinc-400">— estado vivo no navegador</span>
      </p>
    </div>
  );
}
