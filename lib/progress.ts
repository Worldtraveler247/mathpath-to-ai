import type { StreakState } from "@/types/progress";

export function todayISO(now: Date = new Date()): string {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function parseISODate(iso: string): Date {
  const parts = iso.split("-");
  if (parts.length !== 3) {
    throw new Error(`Invalid ISO date: ${iso}`);
  }
  const [y, m, d] = parts as [string, string, string];
  return new Date(Number(y), Number(m) - 1, Number(d));
}

function subtractDays(iso: string, days: number): string {
  const date = parseISODate(iso);
  date.setDate(date.getDate() - days);
  return todayISO(date);
}

export function applyStreak(state: StreakState, today: string): StreakState {
  if (state.lastActiveDate === today) return state;
  if (state.lastActiveDate === "") {
    const next = 1;
    return {
      current: next,
      longest: Math.max(state.longest, next),
      lastActiveDate: today,
    };
  }
  const yesterday = subtractDays(today, 1);
  const next = state.lastActiveDate === yesterday ? state.current + 1 : 1;
  return {
    current: next,
    longest: Math.max(state.longest, next),
    lastActiveDate: today,
  };
}
