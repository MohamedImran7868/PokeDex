/** Design tokens migrated from the former Tailwind theme. */

export const colors = {
  pokered: "#EE1515",
  pokered2: "#B71C1C",
  pokeyellow: "#FFCB05",
  pokeblue: "#3B4CCA",
  pokedark: "#1a1a2e",
  slate50: "#f8fafc",
  slate100: "#f1f5f9",
  slate200: "#e2e8f0",
  slate300: "#cbd5e1",
  slate400: "#94a3b8",
  slate500: "#64748b",
  slate600: "#475569",
  slate700: "#334155",
  slate800: "#1e293b",
  slate900: "#0f172a",
  white: "#ffffff",
  rose50: "#fff1f2",
  rose200: "#fecdd3",
  rose500: "#f43f5e",
  rose600: "#e11d48",
  rose700: "#be123c",
  amber50: "#fffbeb",
  amber100: "#fef3c7",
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

export const fonts = {
  display: '"Press Start 2P", system-ui, sans-serif',
  sans: 'Inter, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
} as const;

export const shadows = {
  card: "0 1px 2px rgba(15, 23, 42, 0.04), 0 8px 24px rgba(15, 23, 42, 0.08)",
  cardHover: "0 12px 40px rgba(15, 23, 42, 0.12)",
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
