import { ArrowLeft } from "lucide-react";
import { HydrationGate } from "@/components/providers/HydrationGate";
import { MobileSidebarSheet } from "./MobileSidebarSheet";
import { ThemeToggle } from "./ThemeToggle";
import { TopBarStats } from "./TopBarStats";

const APP_HUB_URL = "https://worldtraveler247.github.io/code_projects/";

export function TopBar() {
  return (
    <header className="sticky top-0 z-40 flex h-14 items-center gap-3 border-b border-border bg-background/80 px-4 backdrop-blur md:px-6">
      <MobileSidebarSheet />
      <a
        href={APP_HUB_URL}
        className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
      >
        <ArrowLeft className="h-3 w-3" />
        <span className="hidden sm:inline">App Hub</span>
      </a>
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
