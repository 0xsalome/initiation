import { describe, expect, it } from "vitest";
import { createHeroWheelFilter, heroScrollGateMs } from "@/lib/portal/heroScrollGate";

describe("Gateway hero handoff", () => {
  it("keeps the completed kanji visible for about 0.45 seconds on desktop", () => {
    expect(heroScrollGateMs(false)).toBe(810);
  });

  it("keeps narrow-screen assembly intact with a shorter completed-kanji pause", () => {
    expect(heroScrollGateMs(true)).toBe(1460);
  });

});

describe("hero wheel reversal", () => {
  it("ignores isolated jitter but accepts a sustained or large reversal", () => {
    const ignore = createHeroWheelFilter();
    expect(ignore(-1, 0)).toBe(true);
    expect(ignore(10, 10)).toBe(false);
    expect(ignore(-3, 20)).toBe(true);
    expect(ignore(-1, 500)).toBe(true);
    expect(ignore(-3, 520)).toBe(false);
    expect(ignore(-1, 530)).toBe(false);
    expect(ignore(-20, 800)).toBe(false);
  });
});
