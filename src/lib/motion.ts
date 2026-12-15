export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

export const EASE_IN_OUT_QUART = [0.76, 0, 0.24, 1] as const;

export const EASE_IN_OUT_CUBIC = [0.65, 0, 0.35, 1] as const;

export function cssEasing(curve: readonly number[]) {
  return `cubic-bezier(${curve.join(", ")})`;
}

export function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
