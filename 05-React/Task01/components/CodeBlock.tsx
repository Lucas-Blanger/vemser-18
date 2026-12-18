interface CodeBlockProps {
  code: string;
  filename?: string;
  language?: string;
  caption?: string;
}

export default function CodeBlock({ code, filename, language = "ts", caption }: CodeBlockProps) {
  return (
    <figure className="flex h-full min-w-0 flex-col overflow-hidden rounded-xl border border-zinc-200 bg-zinc-950">
      <figcaption className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
        <span className="truncate font-mono text-xs text-zinc-300">{filename ?? "exemplo"}</span>
        <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
          {language}
        </span>
      </figcaption>
      <pre className="flex-1 overflow-x-auto p-4 text-[13px] leading-6 text-zinc-100">
        <code className="font-mono">{code.trim()}</code>
      </pre>
      {caption && (
        <p className="border-t border-white/10 px-4 py-2.5 text-xs leading-relaxed text-zinc-400">
          {caption}
        </p>
      )}
    </figure>
  );
}
