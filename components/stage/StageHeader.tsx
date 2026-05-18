import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { StageHeaderStats } from "./StageHeaderStats";
import type { Stage } from "@/types/curriculum";

interface Props {
  stage: Stage;
}

export function StageHeader({ stage }: Props) {
  return (
    <header className="border-b border-border pb-6">
      <Link
        href="/"
        className="mb-3 inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground"
      >
        <ChevronLeft className="h-3 w-3" />
        All stages
      </Link>
      <div className="mb-2 text-xs uppercase tracking-wider text-muted-foreground">
        Stage {stage.order}
      </div>
      <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
        {stage.title}
      </h1>
      <p className="mt-3 max-w-2xl text-base text-muted-foreground">
        {stage.description}
      </p>
      <div className="mt-5">
        <StageHeaderStats stage={stage} />
      </div>
    </header>
  );
}
