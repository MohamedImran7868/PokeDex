import { isAction } from "@reduxjs/toolkit";
import type { Middleware, UnknownAction } from "@reduxjs/toolkit";
import { pokemonApi } from "@PokeStore/services/pokemonApi";
import { loadingEnded, loadingStarted } from "@PokeStore/slices/loadingSlice";

/** Endpoints that trigger the global Pokéball loader (not per-card fetches). */
/** List/pagination queries (dashboard) use inline / button loading only. */
const GLOBAL_LOADER_ENDPOINTS = new Set([
  "getSpecies",
  "getEvolutionChain",
  "getPokemonByName",
  "getPokemonById",
]);

type PokemonApiAction = UnknownAction & {
  meta?: {
    arg?: {
      endpointName?: string;
      originalArgs?: unknown;
    };
  };
};

function isPokemonApiQueryAction(
  action: UnknownAction
): action is PokemonApiAction {
  return (
    action.type.startsWith(`${pokemonApi.reducerPath}/`) &&
    action.type.includes("executeQuery")
  );
}

function shouldTrackGlobalLoading(action: PokemonApiAction): boolean {
  const endpoint = action.meta?.arg?.endpointName;
  if (!endpoint || !GLOBAL_LOADER_ENDPOINTS.has(endpoint)) return false;

  if (endpoint === "getPokemonByName" || endpoint === "getPokemonById") {
    const originalArgs = action.meta?.arg?.originalArgs;
    if (
      originalArgs &&
      typeof originalArgs === "object" &&
      "globalLoader" in originalArgs &&
      (originalArgs as { globalLoader?: boolean }).globalLoader === true
    ) {
      return true;
    }
    return false;
  }

  return true;
}

export const loadingMiddleware: Middleware = (store) => (next) => (action) => {
  const result = next(action);

  if (!isAction(action) || !isPokemonApiQueryAction(action)) return result;

  if (action.type.endsWith("/pending") && shouldTrackGlobalLoading(action)) {
    store.dispatch(loadingStarted());
  }

  if (
    (action.type.endsWith("/fulfilled") || action.type.endsWith("/rejected")) &&
    shouldTrackGlobalLoading(action)
  ) {
    store.dispatch(loadingEnded());
  }

  return result;
};
