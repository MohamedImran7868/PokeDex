import { useEffect, useMemo } from "react";
import { shallowEqual } from "react-redux";
import { useAppDispatch, useAppSelector } from "@PokeStore/hooks";
import { pokemonApi } from "@PokeStore/services/pokemonApi";
import type { Pokemon } from "@PokeTypes/pokemon";

/** Loads every team member and returns those that have arrived, in team order. */
export function useTeamMembers(names: string[]): Pokemon[] {
  const dispatch = useAppDispatch();

  useEffect(() => {
    const requests = names.map((name) =>
      dispatch(pokemonApi.endpoints.getPokemonByName.initiate(name))
    );
    return () => requests.forEach((request) => request.unsubscribe());
  }, [dispatch, names]);

  const selectors = useMemo(
    () => names.map((name) => pokemonApi.endpoints.getPokemonByName.select(name)),
    [names]
  );
  return useAppSelector(
    (state) =>
      selectors
        .map((select) => select(state).data)
        .filter((data): data is Pokemon => data !== undefined),
    shallowEqual
  );
}
