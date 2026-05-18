import { Lightbulb } from "lucide-react";

interface Props {
  text: string;
}

export function WhyItMattersCallout({ text }: Props) {
  return (
    <aside className="my-6 flex gap-3 rounded-lg border-l-4 border-primary bg-primary/5 p-4">
      <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
      <div>
        <div className="mb-1 text-xs font-medium uppercase tracking-wider text-primary">
          Why this matters for AI
        </div>
        <p className="text-sm text-foreground/90">{text}</p>
      </div>
    </aside>
  );
}
