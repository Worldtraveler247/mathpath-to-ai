import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CURRICULUM } from "@/lib/curriculum";

export default function Home() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-12 md:py-16">
      <header className="mb-12">
        <Badge variant="secondary" className="mb-4">
          Phase 3 in flight
        </Badge>
        <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">
          From algebra to the math that runs modern AI
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
          Six gated stages. Free. Rigorous. Every concept tied back to where it
          shows up in real AI engineering work.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button asChild>
            <Link href="/lesson/linear-equations">
              Start with Stage 1
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/stage/algebra-foundations">View curriculum</Link>
          </Button>
        </div>
      </header>

      <section>
        <h2 className="mb-4 text-sm font-medium uppercase tracking-wider text-muted-foreground">
          The path
        </h2>
        <div className="grid gap-3 md:grid-cols-2">
          {CURRICULUM.map((stage) => (
            <Card key={stage.id} className="border-border">
              <CardHeader className="pb-2">
                <CardTitle className="flex items-baseline justify-between text-base font-medium">
                  <span>
                    <span className="text-muted-foreground">{stage.order}.</span>{" "}
                    {stage.title}
                  </span>
                  <span className="text-xs font-normal text-muted-foreground">
                    {stage.lessons.length} lessons · ~{stage.estimatedWeeks}wk
                  </span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="line-clamp-3 text-sm text-muted-foreground">
                  {stage.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
