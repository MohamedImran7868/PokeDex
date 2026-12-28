import type { PokemonType } from "@PokeTypes/pokemon";
import { ALL_TYPES } from "@PokeUtils/typeColors";

/** Damage multipliers by attacking type, then defending type. Pairs left out are 1. From PokéAPI. */
const EFFECTIVENESS: Record<
  PokemonType,
  Partial<Record<PokemonType, 0 | 0.5 | 2>>
> = {
  normal: { rock: 0.5, steel: 0.5, ghost: 0 },
  fire: { grass: 2, ice: 2, bug: 2, steel: 2, fire: 0.5, water: 0.5, rock: 0.5, dragon: 0.5 },
  water: { fire: 2, ground: 2, rock: 2, water: 0.5, grass: 0.5, dragon: 0.5 },
  electric: { water: 2, flying: 2, electric: 0.5, grass: 0.5, dragon: 0.5, ground: 0 },
  grass: { water: 2, ground: 2, rock: 2, fire: 0.5, grass: 0.5, poison: 0.5, flying: 0.5, bug: 0.5, dragon: 0.5, steel: 0.5 },
  ice: { grass: 2, ground: 2, flying: 2, dragon: 2, fire: 0.5, water: 0.5, ice: 0.5, steel: 0.5 },
  fighting: { normal: 2, ice: 2, rock: 2, dark: 2, steel: 2, poison: 0.5, flying: 0.5, psychic: 0.5, bug: 0.5, fairy: 0.5, ghost: 0 },
  poison: { grass: 2, fairy: 2, poison: 0.5, ground: 0.5, rock: 0.5, ghost: 0.5, steel: 0 },
  ground: { fire: 2, electric: 2, poison: 2, rock: 2, steel: 2, grass: 0.5, bug: 0.5, flying: 0 },
  flying: { grass: 2, fighting: 2, bug: 2, electric: 0.5, rock: 0.5, steel: 0.5 },
  psychic: { fighting: 2, poison: 2, psychic: 0.5, steel: 0.5, dark: 0 },
  bug: { grass: 2, psychic: 2, dark: 2, fire: 0.5, fighting: 0.5, poison: 0.5, flying: 0.5, ghost: 0.5, steel: 0.5, fairy: 0.5 },
  rock: { fire: 2, ice: 2, flying: 2, bug: 2, fighting: 0.5, ground: 0.5, steel: 0.5 },
  ghost: { psychic: 2, ghost: 2, dark: 0.5, normal: 0 },
  dragon: { dragon: 2, steel: 0.5, fairy: 0 },
  dark: { psychic: 2, ghost: 2, fighting: 0.5, dark: 0.5, fairy: 0.5 },
  steel: { ice: 2, rock: 2, fairy: 2, fire: 0.5, water: 0.5, electric: 0.5, steel: 0.5 },
  fairy: { fighting: 2, dragon: 2, dark: 2, fire: 0.5, poison: 0.5, steel: 0.5 },
};

/** Multiplier for one attacking type against all of a defender's types. Abilities are not considered. */
export function typeMultiplier(
  attack: PokemonType,
  defenders: readonly PokemonType[]
): number {
  return defenders.reduce((m, d) => m * (EFFECTIVENESS[attack][d] ?? 1), 1);
}

/** Attacking types that do not deal normal damage to a Pokémon, strongest first. */
export function typeDefense(defenders: readonly PokemonType[]) {
  const hits = ALL_TYPES.map((type) => ({
    type,
    multiplier: typeMultiplier(type, defenders),
  })).sort((a, b) => b.multiplier - a.multiplier);
  return {
    weak: hits.filter((h) => h.multiplier > 1),
    resist: hits.filter((h) => h.multiplier > 0 && h.multiplier < 1),
    immune: hits.filter((h) => h.multiplier === 0),
  };
}

/** The attacker's own type that hits the defender hardest. */
export function bestAttack(
  attackers: readonly PokemonType[],
  defenders: readonly PokemonType[]
): { type: PokemonType; multiplier: number } {
  return attackers
    .map((type) => ({ type, multiplier: typeMultiplier(type, defenders) }))
    .reduce((best, next) => (next.multiplier > best.multiplier ? next : best));
}

export interface TeamTypeRow {
  type: PokemonType;
  multipliers: number[];
  weak: number;
  resist: number;
}

/** How a team stands up to each attacking type, most dangerous first. */
export function teamDefense(
  members: readonly (readonly PokemonType[])[]
): TeamTypeRow[] {
  return ALL_TYPES.map((type) => {
    const multipliers = members.map((types) => typeMultiplier(type, types));
    return {
      type,
      multipliers,
      weak: multipliers.filter((m) => m > 1).length,
      resist: multipliers.filter((m) => m < 1).length,
    };
  }).sort((a, b) => b.weak - b.resist - (a.weak - a.resist) || b.weak - a.weak);
}

const MULTIPLIER_LABEL: Record<number, string> = { 0.25: "¼", 0.5: "½" };

export function formatMultiplier(multiplier: number): string {
  return `×${MULTIPLIER_LABEL[multiplier] ?? multiplier}`;
}
