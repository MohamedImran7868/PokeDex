import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setCollectionFilterId } from "@/store/slices/filtersSlice";

export default function CollectionFilter() {
  const dispatch = useAppDispatch();
  const collections = useAppSelector((s) => s.collections.collections);
  const selectedId = useAppSelector((s) => s.filters.collectionFilterId);

  return (
    <div className="flex flex-wrap items-center gap-2 min-w-0">
      <label
        htmlFor="collection-filter"
        className="text-xs font-bold uppercase tracking-wider text-slate-500 shrink-0"
      >
        Custom collections
      </label>
      <select
        id="collection-filter"
        value={selectedId ?? ""}
        onChange={(e) => {
          const v = e.target.value;
          dispatch(setCollectionFilterId(v === "" ? null : v));
        }}
        className="max-w-[min(100%,220px)] text-xs font-semibold rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-slate-800 shadow-sm focus:outline-none focus:ring-2 focus:ring-pokered/30"
      >
        <option value="">All Pokémon</option>
        {collections.map((c) => (
          <option key={c.id} value={c.id}>
            {c.name} ({c.pokemonNames.length})
          </option>
        ))}
      </select>
    </div>
  );
}
