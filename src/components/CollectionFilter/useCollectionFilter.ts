import { useAppDispatch, useAppSelector } from "@PokeStore/hooks";

export function useCollectionFilter() {
  const dispatch = useAppDispatch();
  const collections = useAppSelector((s) => s.collections.collections);
  const selectedId = useAppSelector((s) => s.filters.collectionFilterId);
  return { dispatch, collections, selectedId };
}
