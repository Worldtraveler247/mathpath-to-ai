import type { ReactNode } from "react";

interface Props {
  children: ReactNode;
}

export function WorkedExample({ children }: Props) {
  return (
    <div className="not-prose my-8 rounded-lg border border-border bg-card/60 p-6">
      <div className="mb-3 text-xs font-medium uppercase tracking-wider text-primary">
        Worked example
      </div>
      <div className="prose prose-invert prose-sm max-w-none prose-p:my-2">
        {children}
      </div>
    </div>
  );
}
