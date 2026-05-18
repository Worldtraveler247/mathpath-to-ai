"use client";

import Link from "next/link";
import { ArrowRight, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useHasHydrated } from "@/hooks/useProgress";
import { useStageMastery } from "@/hooks/useStageMastery";
import type { Stage } from "@/types/curriculum";

interface Props {
  stage: Stage;
  passThreshold: number;
}

export function MasteryExamCTA({ stage, passThreshold }: Props) {
  const hasHydrated = useHasHydrated();
  const mastery = useStageMastery(stage.id);
  const bestPercent = Math.round(mastery.bestScore * 100);

  let ctaLabel = "Start mastery exam";
  if (hasHydrated) {
    if (mastery.passed) ctaLabel = "Review exam";
    else if (mastery.attempts > 0) ctaLabel = "Try again";
  }

  return (
    <section className="mt-10 rounded-lg border border-primary/40 bg-primary/5 p-6">
      <div className="flex items-start gap-3">
        <Trophy className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
        <div className="flex-1">
          <div className="text-xs font-medium uppercase tracking-wider text-primary">
            Mastery exam
          </div>
          <h3 className="mt-1 font-semibold">{stage.title} mastery check</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Pass with {Math.round(passThreshold * 100)}% or higher to unlock the
            next stage. Untimed, unlimited retakes.
          </p>
          {hasHydrated && mastery.attempts > 0 ? (
            <p className="mt-2 text-xs text-muted-foreground">
              Attempts: {mastery.attempts} · Best: {bestPercent}%
              {mastery.passed ? (
                <span className="ml-2 font-medium text-success">✓ Passed</span>
              ) : null}
            </p>
          ) : null}
          <Button asChild className="mt-4">
            <Link href={`/stage/${stage.id}/exam`}>
              {ctaLabel}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
