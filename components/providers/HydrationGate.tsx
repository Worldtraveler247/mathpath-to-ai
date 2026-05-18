"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useHasHydrated } from "@/hooks/useProgress";

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

export function HydrationGate({ children, fallback = null }: Props) {
  const hasHydrated = useHasHydrated();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted || !hasHydrated) {
    return <>{fallback}</>;
  }
  return <>{children}</>;
}
