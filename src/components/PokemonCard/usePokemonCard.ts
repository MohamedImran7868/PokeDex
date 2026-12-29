import { usePrefetch } from "@PokeStore/services/pokemonApi";
import { useAppDispatch, useAppSelector } from "@PokeStore/hooks";
import { favouritesContain, toggleFavorite } from "@PokeStore/slices/favoritesSlice";
import { findInDex } from "@PokeUtils/dex";
import { usePokemonSummary } from "../../hooks/usePokemonSummary";

export function usePokemonCard(name: string) {
  const { pokemon, isError, refetch } = usePokemonSummary(name);
  const dispatch = useAppDispatch();
  const isFav = useAppSelector((s) =>
    favouritesContain(s.favorites.favourites, name)
  );
  const prefetchPokemon = usePrefetch("getPokemonByName");
  const prefetchSpecies = usePrefetch("getSpecies");

  return {
    pokemon,
    isError,
    refetch,
    isFav,
    onToggleFav: () => dispatch(toggleFavorite(name)),
    /** Gets a head start on the detail page while the visitor is about to open it. */
    prefetchDetail: () => {
      prefetchPokemon(name);
      const species = findInDex(name)?.species;
      if (species) prefetchSpecies(species);
    },
  };
}
