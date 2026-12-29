/** Design tokens migrated from the former Tailwind theme. */

export const colors = {
  pokered: "#EE1515",
  pokered2: "#B71C1C",
  pokeyellow: "#FFCB05",
  pokeblue: "#3B4CCA",
  pokedark: "#1a1a2e",
  white: "#ffffff",
  /** Text and outlines on colours that stay the same in both themes. */
  ink: "#0f172a",
  roseStrong: "#e11d48",
  /* Everything below follows the light or dark theme. Values are in themeVars.ts. */
  page: "var(--page)",
  surface: "var(--surface)",
  accent: "var(--accent)",
  slate50: "var(--slate-50)",
  slate100: "var(--slate-100)",
  slate200: "var(--slate-200)",
  slate300: "var(--slate-300)",
  slate400: "var(--slate-400)",
  slate500: "var(--slate-500)",
  slate600: "var(--slate-600)",
  slate700: "var(--slate-700)",
  slate800: "var(--slate-800)",
  slate900: "var(--slate-900)",
  rose50: "var(--rose-50)",
  rose200: "var(--rose-200)",
  rose600: "var(--rose-600)",
  rose700: "var(--rose-700)",
  good50: "var(--good-50)",
  good700: "var(--good-700)",
  amber50: "var(--amber-50)",
  amber100: "var(--amber-100)",
  rose500: "#f43f5e",
  fuchsia500: "#d946ef",
  emerald500: "#10b981",
  lime500: "#84cc16",
  amber500: "#f59e0b",
  orange500: "#f97316",
  types: {
    normal: "#A8A77A",
    fire: "#EE8130",
    water: "#6390F0",
    electric: "#F7D02C",
    grass: "#7AC74C",
    ice: "#96D9D6",
    fighting: "#C22E28",
    poison: "#A33EA1",
    ground: "#E2BF65",
    flying: "#A98FF3",
    psychic: "#F95587",
    bug: "#A6B91A",
    rock: "#B6A136",
    ghost: "#735797",
    dragon: "#6F35FC",
    dark: "#705746",
    steel: "#B7B7CE",
    fairy: "#D685AD",
  } as const,
} as const;

/** Translucent panel over a type-coloured background: white by day, dark by night. */
export const glass = (alpha: number) => `rgb(var(--glass) / ${alpha})`;

export const fonts = {
  display: '"Press Start 2P", system-ui, sans-serif',
  sans: 'Inter, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
} as const;

export const shadows = {
  card: "var(--shadow-card)",
  cardHover: "var(--shadow-card-hover)",
  nav: "0 10px 25px rgba(0, 0, 0, 0.15)",
  xl: "0 20px 50px rgba(15, 23, 42, 0.18)",
  md: "0 4px 14px rgba(15, 23, 42, 0.08)",
} as const;

export const radii = {
  sm: "0.375rem",
  md: "0.5rem",
  lg: "0.75rem",
  xl: "1rem",
  "2xl": "1rem",
  "3xl": "1.5rem",
  full: "9999px",
} as const;

export const zIndex = {
  nav: 30,
  dropdown: 50,
  menu: 60,
} as const;
