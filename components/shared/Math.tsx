"use client";

import { BlockMath, InlineMath } from "react-katex";

interface Props {
  children: string;
}

export function Math({ children }: Props) {
  return <InlineMath math={children} />;
}

export function MathBlock({ children }: Props) {
  return <BlockMath math={children} />;
}

export function ProblemText({ text }: { text: string }) {
  const parts = text.split(/(\$[^$]+\$)/g);
  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith("$") && part.endsWith("$")) {
          return <InlineMath key={i} math={part.slice(1, -1)} />;
        }
        return <span key={i}>{part}</span>;
      })}
    </>
  );
}
