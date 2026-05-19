import { SORT_LABEL_KEYS } from "@PokeI18n/config";
import { useAppDispatch, useAppSelector } from "@PokeStore/hooks";

export const SORT_OPTIONS = SORT_LABEL_KEYS;

export function useSearchBar() {
  const dispatch = useAppDispatch();
  const search = useAppSelector((s) => s.filters.search);
  const sort = useAppSelector((s) => s.filters.sort);
  return { dispatch, search, sort };
}
