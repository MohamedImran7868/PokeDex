import type { PokemonType } from "@PokeTypes/pokemon";
import { DEX, type DexEntry } from "@PokeUtils/dex";
import { teamDefense, typeMultiplier } from "@PokeUtils/typeChart";

export interface Suggestion {
  pokemon: DexEntry;
  /** Attack types the team struggles with and this Pokémon resists. */
  covers: PokemonType[];
}

/** Several shared weaknesses to one type hurt more than the same number spread out. */
function danger(weak: number, resist: number): number {
  return Math.max(0, weak - resist) ** 2;
}

/**
 * Fully evolved Pokémon that best patch a team's weak spots, strongest first
 * among equals. Legendaries are left out, or they would fill every list, and
 * each type combination appears once.
 */
export function suggestTeammates(
  teamTypes: readonly (readonly PokemonType[])[],
  excludedNames: readonly string[],
  count: number
): Suggestion[] {
  const rows = teamDefense(teamTypes);
  const weakSpots = rows.filter((r) => r.weak > r.resist);

  const ranked = DEX.filter(
    (p) =>
      p.isFullyEvolved && !p.isSpecial && !excludedNames.includes(p.name)
  )
    .map((pokemon) => {
      const gain = rows.reduce((sum, { type, weak, resist }) => {
        const multiplier = typeMultiplier(type, pokemon.types);
        const after = danger(
          weak + Number(multiplier > 1),
          resist + Number(multiplier < 1)
        );
        return sum + danger(weak, resist) - after;
      }, 0);
      const covers = weakSpots
        .map(({ type }) => type)
        .filter((type) => typeMultiplier(type, pokemon.types) < 1);
      return { pokemon, covers, gain };
    })
    .filter(({ covers, gain }) => covers.length > 0 && gain > 0)
    .sort(
      (a, b) => b.gain - a.gain || b.pokemon.statTotal - a.pokemon.statTotal
    );

  const seenTypes = new Set<string>();
  const suggestions: Suggestion[] = [];
  for (const { pokemon, covers } of ranked) {
    const combination = [...pokemon.types].sort().join();
    if (seenTypes.has(combination)) continue;
    seenTypes.add(combination);
    suggestions.push({ pokemon, covers });
    if (suggestions.length === count) break;
  }
  return suggestions;
}
