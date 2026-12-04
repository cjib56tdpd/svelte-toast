/** Fraction of the countdown still left, clamped to 0..1. Sticky toasts report 1. */
export function remainingRatio(remaining: number, duration: number): number {
  if (duration <= 0) return 1;
  return Math.min(1, Math.max(0, remaining / duration));
}
