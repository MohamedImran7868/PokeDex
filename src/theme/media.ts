/** Min-width breakpoints (Tailwind-aligned). */

export const mq = {
  sm: "@media (min-width: 640px)",
  md: "@media (min-width: 768px)",
  lg: "@media (min-width: 1024px)",
  xl: "@media (min-width: 1280px)",
} as const;

/** Max-width breakpoints for tight mobile layouts. */
export const mqMax = {
  xs: "@media (max-width: 399px)",
  sm: "@media (max-width: 639px)",
} as const;
