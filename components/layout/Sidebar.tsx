import Link from "next/link";
import { Settings } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { CURRICULUM } from "@/lib/curriculum";
import { SidebarStageGroup } from "./SidebarStageGroup";

export function Sidebar() {
  return (
    <aside className="sticky top-0 hidden h-screen w-72 shrink-0 flex-col border-r border-border bg-background md:flex">
      <div className="flex h-14 items-center border-b border-border px-6">
        <Link href="/" className="text-sm font-semibold tracking-tight">
          MathPath <span className="text-primary">to AI</span>
        </Link>
      </div>
      <ScrollArea className="flex-1">
        <nav aria-label="Curriculum" className="px-3 py-4">
          {CURRICULUM.map((stage) => (
            <SidebarStageGroup key={stage.id} stage={stage} />
          ))}
        </nav>
      </ScrollArea>
      <div className="border-t border-border px-3 py-3">
        <Link
          href="/settings"
          className="flex items-center gap-2 rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
        >
          <Settings className="h-4 w-4" />
          Settings
        </Link>
      </div>
    </aside>
  );
}
