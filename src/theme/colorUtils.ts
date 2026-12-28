/** Parse #RRGGBB to rgba() for overlays and gradients. */

export function hexToRgba(hex: string, alpha: number): string {
  const h = hex.replace("#", "");
  const n = parseInt(h, 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

/** White text, or the dark alternative where white would have under 3:1 contrast (WCAG). */
export function readableTextOn(hex: string, dark: string): string {
  const n = parseInt(hex.replace("#", ""), 16);
  const [r, g, b] = [n >> 16, n >> 8, n].map((channel) => {
    const c = (channel & 255) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return 1.05 / (luminance + 0.05) >= 3 ? "#ffffff" : dark;
}
