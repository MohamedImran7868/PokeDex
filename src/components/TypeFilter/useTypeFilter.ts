import { useAppDispatch, useAppSelector } from "@PokeStore/hooks";

export function useTypeFilter() {
  const dispatch = useAppDispatch();
  const selected = useAppSelector((s) => s.filters.types);
  return { dispatch, selected };
}
