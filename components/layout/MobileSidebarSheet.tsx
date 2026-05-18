"use client";

import Link from "next/link";
import { Menu } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { CURRICULUM } from "@/lib/curriculum";
import { SidebarStageGroup } from "./SidebarStageGroup";

export function MobileSidebarSheet() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          aria-label="Open navigation"
        >
          <Menu className="h-5 w-5" />
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-72 p-0">
        <SheetHeader className="border-b border-border px-6 py-4 text-left">
          <SheetTitle>
            <Link href="/" className="font-semibold tracking-tight">
              MathPath <span className="text-primary">to AI</span>
            </Link>
          </SheetTitle>
        </SheetHeader>
        <ScrollArea className="h-[calc(100vh-4rem)]">
          <nav aria-label="Curriculum" className="px-3 py-4">
            {CURRICULUM.map((stage) => (
              <SidebarStageGroup key={stage.id} stage={stage} />
            ))}
          </nav>
        </ScrollArea>
      </SheetContent>
    </Sheet>
  );
}
