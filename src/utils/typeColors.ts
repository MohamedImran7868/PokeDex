import type { PokemonType } from "@/types/pokemon";

export const typeBgClass: Record<PokemonType, string> = {
  normal: "bg-types-normal",
  fire: "bg-types-fire",
  water: "bg-types-water",
  electric: "bg-types-electric",
  grass: "bg-types-grass",
  ice: "bg-types-ice",
  fighting: "bg-types-fighting",
  poison: "bg-types-poison",
  ground: "bg-types-ground",
  flying: "bg-types-flying",
  psychic: "bg-types-psychic",
  bug: "bg-types-bug",
  rock: "bg-types-rock",
  ghost: "bg-types-ghost",
  dragon: "bg-types-dragon",
  dark: "bg-types-dark",
  steel: "bg-types-steel",
  fairy: "bg-types-fairy",
};

export const typeTextClass: Record<PokemonType, string> = {
  normal: "text-types-normal",
  fire: "text-types-fire",
  water: "text-types-water",
  electric: "text-types-electric",
  grass: "text-types-grass",
  ice: "text-types-ice",
  fighting: "text-types-fighting",
  poison: "text-types-poison",
  ground: "text-types-ground",
  flying: "text-types-flying",
  psychic: "text-types-psychic",
  bug: "text-types-bug",
  rock: "text-types-rock",
  ghost: "text-types-ghost",
  dragon: "text-types-dragon",
  dark: "text-types-dark",
  steel: "text-types-steel",
  fairy: "text-types-fairy",
};

export const typeSoftBg: Record<PokemonType, string> = {
  normal: "from-types-normal/30 to-types-normal/10",
  fire: "from-types-fire/30 to-types-fire/10",
  water: "from-types-water/30 to-types-water/10",
  electric: "from-types-electric/30 to-types-electric/10",
  grass: "from-types-grass/30 to-types-grass/10",
  ice: "from-types-ice/30 to-types-ice/10",
  fighting: "from-types-fighting/30 to-types-fighting/10",
  poison: "from-types-poison/30 to-types-poison/10",
  ground: "from-types-ground/30 to-types-ground/10",
  flying: "from-types-flying/30 to-types-flying/10",
  psychic: "from-types-psychic/30 to-types-psychic/10",
  bug: "from-types-bug/30 to-types-bug/10",
  rock: "from-types-rock/30 to-types-rock/10",
  ghost: "from-types-ghost/30 to-types-ghost/10",
  dragon: "from-types-dragon/30 to-types-dragon/10",
  dark: "from-types-dark/30 to-types-dark/10",
  steel: "from-types-steel/30 to-types-steel/10",
  fairy: "from-types-fairy/30 to-types-fairy/10",
};

export const ALL_TYPES: PokemonType[] = [
  "normal",
  "fire",
  "water",
  "electric",
  "grass",
  "ice",
  "fighting",
  "poison",
  "ground",
  "flying",
  "psychic",
  "bug",
  "rock",
  "ghost",
  "dragon",
  "dark",
  "steel",
  "fairy",
];

export function statColor(value: number): string {
  if (value >= 120) return "bg-emerald-500";
  if (value >= 90) return "bg-lime-500";
  if (value >= 60) return "bg-amber-500";
  if (value >= 30) return "bg-orange-500";
  return "bg-rose-500";
}

export function getIdFromUrl(url: string): number {
  const match = url.match(/\/(\d+)\/?$/);
  return match ? Number(match[1]) : 0;
}

export function formatId(id: number): string {
  return `#${String(id).padStart(3, "0")}`;
}

export function titleCase(str: string): string {
  return str
    .split(/[-_\s]+/)
    .map((p) => p.charAt(0).toUpperCase() + p.slice(1))
    .join(" ");
}
