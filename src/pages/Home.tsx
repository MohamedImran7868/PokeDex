import { useEffect, useMemo, useRef, useState } from "react";
import PokemonCard from "@/components/PokemonCard";
import SearchBar from "@/components/SearchBar";
import TypeFilter from "@/components/TypeFilter";
import CollectionFilter from "@/components/CollectionFilter";
import FavouriteFilter from "@/components/FavouriteFilter";
import LoadingSpinner from "@/components/LoadingSpinner";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  useGetPokemonListQuery,
  useLazyGetPokemonByNameQuery,
} from "@/store/services/pokemonApi";
import {
  setCollectionFilterId,
  setGenerationLimit,
} from "@/store/slices/filtersSlice";
import { getIdFromUrl } from "@/utils/typeColors";
import type { Pokemon, PokemonType } from "@/types/pokemon";

const PAGE_SIZE = 24;

const GENERATIONS = [
  { label: "Gen I", limit: 151 },
  { label: "Gen II", limit: 251 },
  { label: "Gen III", limit: 386 },
  { label: "Gen IV", limit: 493 },
  { label: "Gen V", limit: 649 },
  { label: "All", limit: 1025 },
];

export default function Home() {
  const dispatch = useAppDispatch();
  const { search, types, favouritesOnly, sort, generationLimit, collectionFilterId } =
    useAppSelector((s) => s.filters);

  const collections = useAppSelector((s) => s.collections.collections);
  const savedFavourites = useAppSelector((s) => s.favorites.favourites);

  const favouriteNameSet = useMemo(
    () => new Set(savedFavourites.map((f) => f.name)),
    [savedFavourites]
  );

  const { data, isLoading, isError, refetch } = useGetPokemonListQuery({
    limit: generationLimit,
    offset: 0,
  });

  const [typedPokemon, setTypedPokemon] = useState<Record<string, PokemonType[]>>(
    {}
  );
  const typedPokemonRef = useRef(typedPokemon);
  typedPokemonRef.current = typedPokemon;

  const [triggerGet] = useLazyGetPokemonByNameQuery();
  const [visible, setVisible] = useState(PAGE_SIZE);

  useEffect(() => {
    if (!collectionFilterId) return;
    const exists = collections.some((c) => c.id === collectionFilterId);
    if (!exists) dispatch(setCollectionFilterId(null));
  }, [collectionFilterId, collections, dispatch]);

  // Lazy-load types for filtering when a type filter is active.
  // We only fetch detail-records for items that are candidates after name/id filter.
  const filteredByNameAndId = useMemo(() => {
    const q = search.trim().toLowerCase();

    if (collectionFilterId) {
      const col = collections.find((c) => c.id === collectionFilterId);
      if (!col || !data) return [];

      const urlByName = new Map(data.results.map((r) => [r.name, r.url]));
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

    if (!data) return [];
    let list = data.results.map((r) => ({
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
  }, [data, search, sort, collectionFilterId, collections]);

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

  // Prefetch typings for type filter. Omit `typedPokemon` from deps: each merge
  // restarted the old effect (cleanup aborted in-flight work), so filtering broke.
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

  const itemsToShow = finalList.slice(0, visible);

  return (
    <div className="space-y-6">
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-pokered via-pokered2 to-pokeblue text-white p-6 sm:p-10 shadow-xl">
        <div className="absolute -right-12 -bottom-12 w-56 h-56 rounded-full pokeball-bg opacity-30 blur-sm" />
        <div className="absolute right-10 top-6 w-20 h-20 rounded-full pokeball-bg opacity-60 animate-float" />
        <div className="relative max-w-2xl">
          <p className="font-display text-[10px] tracking-widest text-pokeyellow mb-3">
            INDEX • {generationLimit} ENTRIES
          </p>
          <h1 className="text-3xl sm:text-5xl font-extrabold leading-tight drop-shadow">
            Discover every Pokémon
          </h1>
          <p className="mt-3 text-white/90 max-w-lg">
            Search, filter by type, and explore detailed stats. Save your
            favorites for quick access.
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {GENERATIONS.map((g) => {
              const active = g.limit === generationLimit;
              return (
                <button
                  key={g.label}
                  onClick={() => {
                    dispatch(setGenerationLimit(g.limit));
                    setVisible(PAGE_SIZE);
                  }}
                  className={`px-3 py-1.5 rounded-full text-xs font-bold border transition ${
                    active
                      ? "bg-white text-pokered border-white"
                      : "bg-white/10 text-white border-white/30 hover:bg-white/20"
                  }`}
                >
                  {g.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <SearchBar />
        <div className="flex flex-col sm:flex-row sm:flex-wrap gap-6 sm:items-start sm:gap-x-8 sm:gap-y-4">
          <FavouriteFilter />
          <CollectionFilter />
          <TypeFilter />
        </div>
      </section>

      {isLoading ? (
        <LoadingSpinner label="Fetching the Pokédex…" />
      ) : isError ? (
        <div className="text-center py-16">
          <p className="text-rose-600 font-semibold">
            Could not load Pokémon. Check your connection.
          </p>
          <button
            onClick={() => refetch()}
            className="mt-4 px-4 py-2 rounded-lg bg-pokered text-white font-semibold hover:bg-pokered2 transition"
          >
            Retry
          </button>
        </div>
      ) : finalList.length === 0 ? (
        <div className="text-center py-16">
          <div className="mx-auto w-16 h-16 rounded-full pokeball-bg border-2 border-slate-900 opacity-60 mb-4" />
          <p className="font-semibold text-slate-700">No Pokémon found.</p>
          <p className="text-sm text-slate-500">
            Try a different search or clear your filters.
          </p>
        </div>
      ) : (
        <>
          <div className="text-xs text-slate-500">
            Showing{" "}
            <span className="font-semibold text-slate-700">
              {itemsToShow.length}
            </span>{" "}
            of{" "}
            <span className="font-semibold text-slate-700">
              {finalList.length}
            </span>{" "}
            results
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {itemsToShow.map((p, i) => (
              <PokemonCard
                key={p.name}
                name={p.name}
                id={p.id}
                fetchPriority={i < 18 ? "high" : "low"}
              />
            ))}
          </div>
          {visible < finalList.length && (
            <div className="flex justify-center pt-4">
              <button
                onClick={() => setVisible((v) => v + PAGE_SIZE)}
                className="px-6 py-3 rounded-xl bg-pokered text-white font-bold shadow hover:bg-pokered2 transition"
              >
                Load more
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
