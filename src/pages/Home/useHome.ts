import { useEffect, useMemo, useRef, useState } from "react";
import { useAppDispatch, useAppSelector } from "@PokeStore/hooks";
import {
  useGetPokemonListQuery,
  useLazyGetPokemonByNameQuery,
} from "@PokeStore/services/pokemonApi";
import {
  setCollectionFilterId,
  setGenerationLimit,
} from "@PokeStore/slices/filtersSlice";
import { getIdFromUrl } from "@PokeUtils/typeColors";
import type { Pokemon, PokemonType } from "@PokeTypes/pokemon";

/** Grid page size (6×4); also API page size when listing without full dex load. */
export const PAGE_SIZE = 24;

export const GENERATIONS = [
  { label: "Gen I", limit: 151 },
  { label: "Gen II", limit: 251 },
  { label: "Gen III", limit: 386 },
  { label: "Gen IV", limit: 493 },
  { label: "Gen V", limit: 649 },
  { label: "All", limit: 1025 },
] as const;

/**
 * Full dex slice required for client-side search, type filter, favourites filter,
 * collection filter, or non-default sort (API pages are only national order).
 */
function useNeedsFullList(
  search: string,
  types: PokemonType[],
  favouritesOnly: boolean,
  collectionFilterId: string | null,
  sort: string
): boolean {
  return (
    Boolean(search.trim()) ||
    types.length > 0 ||
    favouritesOnly ||
    Boolean(collectionFilterId) ||
    sort !== "id-asc"
  );
}

export function useHome() {
  const dispatch = useAppDispatch();
  const {
    search,
    types,
    favouritesOnly,
    sort,
    generationLimit,
    collectionFilterId,
  } = useAppSelector((s) => s.filters);

  const collections = useAppSelector((s) => s.collections.collections);
  const savedFavourites = useAppSelector((s) => s.favorites.favourites);

  const needsFullList = useNeedsFullList(
    search,
    types,
    favouritesOnly,
    collectionFilterId,
    sort
  );

  const favouriteNameSet = useMemo(
    () => new Set(savedFavourites.map((f) => f.name)),
    [savedFavourites]
  );

  const [fetchOffset, setFetchOffset] = useState(0);
  const [mergedPageResults, setMergedPageResults] = useState<
    { name: string; url: string }[]
  >([]);
  const lastPageMergeKey = useRef<string>("");

  const pageLimit = Math.min(
    PAGE_SIZE,
    Math.max(0, generationLimit - fetchOffset)
  );

  const { data: fullData, isLoading: fullLoading, isError: fullError, refetch: refetchFull } =
    useGetPokemonListQuery(
      { limit: generationLimit, offset: 0 },
      { skip: !needsFullList }
    );

  const {
    data: pageData,
    isLoading: pageLoading,
    isFetching: pageFetching,
    isError: pageError,
    refetch: refetchPage,
  } = useGetPokemonListQuery(
    {
      limit: pageLimit > 0 ? pageLimit : 1,
      offset: fetchOffset,
    },
    { skip: needsFullList || generationLimit <= 0 }
  );

  useEffect(() => {
    setFetchOffset(0);
    setMergedPageResults([]);
    lastPageMergeKey.current = "";
  }, [generationLimit, needsFullList]);

  useEffect(() => {
    if (needsFullList || !pageData?.results?.length) return;
    const key = `${fetchOffset}|${pageData.results.length}|${pageData.results[0]?.name}`;
    if (lastPageMergeKey.current === key) return;
    lastPageMergeKey.current = key;
    setMergedPageResults((prev) =>
      fetchOffset === 0 ? [...pageData.results] : [...prev, ...pageData.results]
    );
  }, [pageData, fetchOffset, needsFullList]);

  const listResults = needsFullList
    ? (fullData?.results ?? [])
    : mergedPageResults;

  const [typedPokemon, setTypedPokemon] = useState<
    Record<string, PokemonType[]>
  >({});
  const typedPokemonRef = useRef(typedPokemon);
  typedPokemonRef.current = typedPokemon;

  const [triggerGet] = useLazyGetPokemonByNameQuery();
  const [visible, setVisible] = useState(PAGE_SIZE);

  useEffect(() => {
    if (!needsFullList) {
      setVisible(PAGE_SIZE);
      return;
    }
    setVisible(PAGE_SIZE);
  }, [
    needsFullList,
    generationLimit,
    search,
    types,
    favouritesOnly,
    collectionFilterId,
    sort,
  ]);

  useEffect(() => {
    if (!collectionFilterId) return;
    const exists = collections.some((c) => c.id === collectionFilterId);
    if (!exists) dispatch(setCollectionFilterId(null));
  }, [collectionFilterId, collections, dispatch]);

  const filteredByNameAndId = useMemo(() => {
    const q = search.trim().toLowerCase();

    if (collectionFilterId) {
      const col = collections.find((c) => c.id === collectionFilterId);
      if (!col || listResults.length === 0) return [];

      const urlByName = new Map(listResults.map((r) => [r.name, r.url]));
      let list = col.pokemonNames.map((name) => ({
        name,
        id: urlByName.has(name) ? getIdFromUrl(urlByName.get(name)!) : 0,
      }));

      if (q) {
        list = list.filter(
          (p) =>
            p.name.includes(q) ||
            String(p.id) === q ||
            (p.id > 0 &&
              String(p.id).padStart(3, "0") === q.padStart(3, "0"))
        );
      }

      switch (sort) {
        case "id-desc":
          list.sort((a, b) => {
            if (a.id > 0 && b.id > 0 && a.id !== b.id) return b.id - a.id;
            return b.name.localeCompare(a.name);
          });
          break;
        case "name-asc":
          list.sort((a, b) => a.name.localeCompare(b.name));
          break;
        case "name-desc":
          list.sort((a, b) => b.name.localeCompare(a.name));
          break;
        default:
          list.sort((a, b) => {
            if (a.id > 0 && b.id > 0 && a.id !== b.id) return a.id - b.id;
            return a.name.localeCompare(b.name);
          });
      }

      return list;
    }

    if (listResults.length === 0) return [];
    let list = listResults.map((r) => ({
      name: r.name,
      id: getIdFromUrl(r.url),
    }));

    if (q) {
      list = list.filter(
        (p) =>
          p.name.includes(q) ||
          String(p.id) === q ||
          String(p.id).padStart(3, "0") === q.padStart(3, "0")
      );
    }

    switch (sort) {
      case "id-desc":
        list.sort((a, b) => b.id - a.id);
        break;
      case "name-asc":
        list.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "name-desc":
        list.sort((a, b) => b.name.localeCompare(a.name));
        break;
      default:
        list.sort((a, b) => a.id - b.id);
    }

    return list;
  }, [listResults, search, sort, collectionFilterId, collections]);

  const listAfterTypes = useMemo(() => {
    if (types.length === 0) return filteredByNameAndId;
    return filteredByNameAndId.filter((p) => {
      const t = typedPokemon[p.name];
      if (!t) return false;
      return types.every((wanted) => t.includes(wanted));
    });
  }, [filteredByNameAndId, types, typedPokemon]);

  const finalList = useMemo(() => {
    if (!favouritesOnly) return listAfterTypes;
    return listAfterTypes.filter((p) => favouriteNameSet.has(p.name));
  }, [listAfterTypes, favouritesOnly, favouriteNameSet]);

  useEffect(() => {
    if (types.length === 0) return;

    const toFetch = filteredByNameAndId
      .slice(0, 200)
      .map((p) => p.name)
      .filter((n) => !(n in typedPokemonRef.current));
    if (toFetch.length === 0) return;

    let cancelled = false;
    const CONCURRENCY = 8;

    (async () => {
      let i = 0;
      const worker = async () => {
        while (!cancelled) {
          const j = i++;
          if (j >= toFetch.length) return;
          const name = toFetch[j];
          try {
            const res = await triggerGet(name).unwrap();
            if (cancelled) return;
            const list = (res as Pokemon).types.map((t) => t.type.name);
            setTypedPokemon((prev) =>
              name in prev ? prev : { ...prev, [name]: list }
            );
          } catch {
            if (cancelled) return;
            setTypedPokemon((prev) =>
              name in prev ? prev : { ...prev, [name]: [] }
            );
          }
        }
      };

      await Promise.all(
        Array.from({ length: Math.min(CONCURRENCY, toFetch.length) }, () =>
          worker()
        )
      );
    })();

    return () => {
      cancelled = true;
    };
  }, [types, filteredByNameAndId, triggerGet]);

  const itemsToShow = needsFullList
    ? finalList.slice(0, visible)
    : finalList;

  const onPickGeneration = (limit: number) => {
    dispatch(setGenerationLimit(limit));
  };

  const isLoading = needsFullList ? fullLoading : pageLoading;
  const isError = needsFullList ? fullError : pageError;
  const refetch = needsFullList ? refetchFull : refetchPage;

  const hasMoreApiPages =
    !needsFullList && mergedPageResults.length < generationLimit;

  const loadMoreApiPages = () => {
    if (!hasMoreApiPages || pageFetching) return;
    setFetchOffset(mergedPageResults.length);
  };

  const hasMoreVisible = needsFullList && visible < finalList.length;

  const loadMoreVisible = () => {
    setVisible((v) => v + PAGE_SIZE);
  };

  return {
    dispatch,
    generationLimit,
    needsFullList,
    isLoading,
    isError,
    refetch,
    finalList,
    itemsToShow,
    visible,
    setVisible,
    onPickGeneration,
    hasMoreApiPages,
    loadMoreApiPages,
    isFetchingMore: !needsFullList && pageFetching && fetchOffset > 0,
    hasMoreVisible,
    loadMoreVisible,
  };
}
