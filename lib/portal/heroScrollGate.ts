// Assembly duration plus the completed-kanji pause at every viewport width.
export const heroScrollGateMs = 220 + 320;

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
