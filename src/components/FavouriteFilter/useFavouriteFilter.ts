import { useAppDispatch, useAppSelector } from "@PokeStore/hooks";

export function useFavouriteFilter() {
  const dispatch = useAppDispatch();
  const active = useAppSelector((s) => s.filters.favouritesOnly);
  const saved = useAppSelector((s) => s.favorites.favourites.length);
  return { dispatch, active, saved };
}
