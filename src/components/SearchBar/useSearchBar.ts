import { useAppDispatch, useAppSelector } from "@PokeStore/hooks";
import type { SortKey } from "@PokeStore/slices/filtersSlice";

export const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: "id-asc", label: "Number (ascending)" },
  { value: "id-desc", label: "Number (descending)" },
  { value: "name-asc", label: "Name (A → Z)" },
  { value: "name-desc", label: "Name (Z → A)" },
];

export function useSearchBar() {
  const dispatch = useAppDispatch();
  const search = useAppSelector((s) => s.filters.search);
  const sort = useAppSelector((s) => s.filters.sort);
  return { dispatch, search, sort };
}
