import CodeBlock from "./CodeBlock";

interface CodeSide {
  code: string;
  filename: string;
  language?: string;
  caption?: string;
}

interface CodeCompareProps {
  left: CodeSide;
  right: CodeSide;
}

export default function CodeCompare({ left, right }: CodeCompareProps) {
  return (
    <div className="grid items-stretch gap-4 lg:grid-cols-[1fr_auto_1fr]">
      <CodeBlock {...left} />
      <div
        aria-hidden="true"
        className="flex items-center justify-center text-zinc-300"
      >
        <span className="rotate-90 font-mono text-lg lg:rotate-0">→</span>
      </div>
      <CodeBlock {...right} />
    </div>
  );
}
