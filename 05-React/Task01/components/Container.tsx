import type { ReactNode } from "react";

interface ContainerProps {
  children: ReactNode;
}

export default function Container({ children }: ContainerProps) {
  return <div className="mx-auto max-w-6xl px-6 pb-20">{children}</div>;
}
