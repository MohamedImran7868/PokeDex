import { useAppSelector } from "@PokeStore/hooks";

export function useNavbar() {
  const favCount = useAppSelector((s) => s.favorites.favourites.length);
  const collectionCount = useAppSelector(
    (s) => s.collections.collections.length
  );
  return { favCount, collectionCount };
}
