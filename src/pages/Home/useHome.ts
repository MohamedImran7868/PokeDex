import { useEffect, useMemo, useState } from "react";
import { useAppDispatch, useAppSelector } from "@PokeStore/hooks";
import {
  setCollectionFilterId,
  setGenerationLimit,
  type SortKey,
} from "@PokeStore/slices/filtersSlice";
import type { PokemonType } from "@PokeTypes/pokemon";
import { DEX, findInDex, matchesQuery } from "@PokeUtils/dex";
import { useListPlace, useSavedPlace } from "./useListPlace";

/** Cards added each time the end of the list comes into view. */
export const PAGE_SIZE = 24;

export { GENERATION_LABEL_KEYS as GENERATIONS } from "@PokeI18n/config";

interface ListItem {
  id: number;
  name: string;
  types: readonly PokemonType[];
}

const COMPARE: Record<SortKey, (a: ListItem, b: ListItem) => number> = {
  "id-asc": (a, b) => a.id - b.id,
  "id-desc": (a, b) => b.id - a.id,
  "name-asc": (a, b) => a.name.localeCompare(b.name),
  "name-desc": (a, b) => b.name.localeCompare(a.name),
};

export function useHome() {
  const dispatch = useAppDispatch();
  const filters = useAppSelector((s) => s.filters);
  const {
    search,
    types,
    favouritesOnly,
    sort,
    generationLimit,
    collectionFilterId,
  } = filters;
  const collections = useAppSelector((s) => s.collections.collections);
  const favourites = useAppSelector((s) => s.favorites.favourites);
  const place = useSavedPlace(filters);
  const [loaded, setLoaded] = useState({
    filters,
    count: place?.count ?? PAGE_SIZE,
  });
  // Changing a filter starts again from the first batch.
  const visible = loaded.filters === filters ? loaded.count : PAGE_SIZE;
  const gridRef = useListPlace(place, filters, visible);

  const collection = collections.find((c) => c.id === collectionFilterId);
  useEffect(() => {
    if (collectionFilterId && !collection) dispatch(setCollectionFilterId(null));
  }, [collectionFilterId, collection, dispatch]);

  const results = useMemo(() => {
    // A collection shows everything in it, even beyond the chosen generation.
    const source: ListItem[] = collection
      ? collection.pokemonNames.map(
          (name) => findInDex(name) ?? { id: 0, name, types: [] }
        )
      : DEX.slice(0, generationLimit);
    const favouriteNames = new Set(favourites.map((f) => f.name));

    return source
      .filter(
        (p) =>
          matchesQuery(p, search) &&
          types.every((type) => p.types.includes(type)) &&
          (!favouritesOnly || favouriteNames.has(p.name))
      )
      .sort(COMPARE[sort]);
  }, [
    collection,
    generationLimit,
    favourites,
    search,
    types,
    favouritesOnly,
    sort,
  ]);

  return {
    generationLimit,
    results,
    shown: results.slice(0, visible),
    hasMore: visible < results.length,
    loadMore: () => setLoaded({ filters, count: visible + PAGE_SIZE }),
    gridRef,
    /** The visitor came back to a list that was already there. */
    isRestored: place !== undefined,
    onPickGeneration: (limit: number) => dispatch(setGenerationLimit(limit)),
  };
}
