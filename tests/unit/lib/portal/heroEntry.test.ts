import { describe, expect, it } from "vitest";
import { createHeroWheelFilter, heroScrollGateMs } from "@/lib/portal/heroScrollGate";

describe("Gateway hero handoff", () => {
  it("allows 320ms for viewing after 220ms of assembly at every width", () => {
    expect(heroScrollGateMs - 220).toBe(320);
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
