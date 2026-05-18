import { HydrationGate } from "@/components/providers/HydrationGate";
import { MobileSidebarSheet } from "./MobileSidebarSheet";
import { ThemeToggle } from "./ThemeToggle";
import { TopBarStats } from "./TopBarStats";

export function TopBar() {
  return (
    <header className="sticky top-0 z-40 flex h-14 items-center gap-3 border-b border-border bg-background/80 px-4 backdrop-blur md:px-6">
      <MobileSidebarSheet />
      <div className="flex-1" />
      <HydrationGate
        fallback={
          <div
            aria-hidden
            className="hidden h-4 w-48 animate-pulse rounded bg-muted/50 md:block"
          />
        }
      >
        <TopBarStats />
      </HydrationGate>
      <ThemeToggle />
    </header>
  );
}
