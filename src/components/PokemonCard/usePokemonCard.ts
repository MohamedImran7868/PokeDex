import { useGetPokemonByNameQuery } from "@PokeStore/services/pokemonApi";
import { useAppDispatch, useAppSelector } from "@PokeStore/hooks";
import { favouritesContain, toggleFavorite } from "@PokeStore/slices/favoritesSlice";

export function usePokemonCard(name: string) {
  const { data, isLoading, isError } = useGetPokemonByNameQuery(name);
  const dispatch = useAppDispatch();
  const isFav = useAppSelector((s) =>
    favouritesContain(s.favorites.favourites, name)
  );

  const onToggleFav = () => {
    dispatch(toggleFavorite(name));
  };

  return { data, isLoading, isError, isFav, onToggleFav };
}
