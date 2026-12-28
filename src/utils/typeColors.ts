import { css } from "@emotion/react";
import type { SerializedStyles } from "@emotion/react";
import { hexToRgba, readableTextOn } from "@PokeTheme/colorUtils";
import { colors } from "@PokeTheme/tokens";
import type { PokemonType } from "@PokeTypes/pokemon";

export const typeBgColor: Record<PokemonType, string> = colors.types;

/** Uppercase type pill on cards / detail. */
export function typePillStyles(t: PokemonType): SerializedStyles {
  const bg = colors.types[t];
  return css`
    display: inline-block;
    padding: 0.125rem 0.5rem;
    border-radius: 9999px;
    font-size: 0.75rem;
    font-weight: 700;
    text-transform: uppercase;
    color: ${readableTextOn(bg, colors.slate900)};
    background-color: ${bg};
  `;
}

/** Larger type chip on detail page. */
export function typeChipStyles(t: PokemonType): SerializedStyles {
  const bg = colors.types[t];
  return css`
    padding: 0.25rem 0.75rem;
    border-radius: 9999px;
    font-size: 0.8125rem;
    font-weight: 700;
    text-transform: uppercase;
    color: ${readableTextOn(bg, colors.slate900)};
    background-color: ${bg};
  `;
}

/** Soft gradient behind Pokémon artwork / cards. */
export function typeSoftBgStyles(t: PokemonType): SerializedStyles {
  const c = colors.types[t];
  return css`
    background-image: linear-gradient(
      to bottom right,
      ${hexToRgba(c, 0.3)},
      ${hexToRgba(c, 0.1)}
    );
  `;
}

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

export function statBarColor(value: number): string {
  if (value >= 120) return colors.emerald500;
  if (value >= 90) return colors.lime500;
  if (value >= 60) return colors.amber500;
  if (value >= 30) return colors.orange500;
  return colors.rose500;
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
