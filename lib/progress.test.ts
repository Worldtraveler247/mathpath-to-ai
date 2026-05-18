import { describe, expect, it } from "vitest";
import { applyStreak, todayISO } from "./progress";
import type { StreakState } from "@/types/progress";

const empty: StreakState = { current: 0, longest: 0, lastActiveDate: "" };

describe("applyStreak", () => {
  it("starts at 1 on first-ever completion", () => {
    const result = applyStreak(empty, "2026-05-18");
    expect(result).toEqual({
      current: 1,
      longest: 1,
      lastActiveDate: "2026-05-18",
    });
  });

  it("is a no-op when called twice on the same day", () => {
    const after = applyStreak(empty, "2026-05-18");
    const again = applyStreak(after, "2026-05-18");
    expect(again).toBe(after);
  });

  it("increments by one on the next day", () => {
    const state: StreakState = {
      current: 4,
      longest: 4,
      lastActiveDate: "2026-05-18",
    };
    const result = applyStreak(state, "2026-05-19");
    expect(result).toEqual({
      current: 5,
      longest: 5,
      lastActiveDate: "2026-05-19",
    });
  });

  it("resets to 1 after a multi-day gap", () => {
    const state: StreakState = {
      current: 7,
      longest: 7,
      lastActiveDate: "2026-05-18",
    };
    const result = applyStreak(state, "2026-05-22");
    expect(result).toEqual({
      current: 1,
      longest: 7,
      lastActiveDate: "2026-05-22",
    });
  });

  it("keeps longest when current resets but does not regress longest", () => {
    const state: StreakState = {
      current: 3,
      longest: 12,
      lastActiveDate: "2026-05-10",
    };
    const result = applyStreak(state, "2026-05-18");
    expect(result.current).toBe(1);
    expect(result.longest).toBe(12);
  });
});

describe("todayISO", () => {
  it("formats a fixed date as YYYY-MM-DD in local time", () => {
    const fixed = new Date(2026, 4, 18, 23, 30, 0);
    expect(todayISO(fixed)).toBe("2026-05-18");
  });
});
