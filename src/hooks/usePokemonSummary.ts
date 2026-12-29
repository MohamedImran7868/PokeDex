import { useGetPokemonByNameQuery } from "@PokeStore/services/pokemonApi";
import type { Pokemon, PokemonType } from "@PokeTypes/pokemon";
import { findInDex } from "@PokeUtils/dex";

interface PokemonSummary {
  id: number;
  name: string;
  types: PokemonType[];
  sprites?: Pokemon["sprites"];
}

/** Enough to draw a card. The built-in index has it; only alternative forms need a request. */
export function usePokemonSummary(name: string) {
  const entry = findInDex(name);
  const { data, isError, refetch } = useGetPokemonByNameQuery(name, {
    skip: entry !== undefined,
  });
  const pokemon: PokemonSummary | undefined =
    entry ??
    (data && { ...data, types: data.types.map(({ type }) => type.name) });
  return { pokemon, isError, refetch };
}
