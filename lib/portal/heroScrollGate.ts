// Match the assembly animation's 820px breakpoint.
export function heroScrollGateMs(isNarrowScreen: boolean): number {
  // Trim only the completed-kanji pause; keep assembly duration and zoom pacing intact.
  return isNarrowScreen ? 1460 : 810;
}

// Count small wheel deltas from the same gesture so a slow reversal still works.
export function createHeroWheelFilter() {
  let reversedPx = 0;
  let lastAt = 0;
  return (delta: number, now: number) => {
    if (delta >= 0 || now - lastAt > 120) reversedPx = 0;
    lastAt = now;
    if (delta >= 0) return false;
    reversedPx -= delta;
    return reversedPx < 4;
  };
}
