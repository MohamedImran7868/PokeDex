import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setSearch, setSort, type SortKey } from "@/store/slices/filtersSlice";

const sortOptions: { value: SortKey; label: string }[] = [
  { value: "id-asc", label: "Number (ascending)" },
  { value: "id-desc", label: "Number (descending)" },
  { value: "name-asc", label: "Name (A → Z)" },
  { value: "name-desc", label: "Name (Z → A)" },
];

export default function SearchBar() {
  const dispatch = useAppDispatch();
  const search = useAppSelector((s) => s.filters.search);
  const sort = useAppSelector((s) => s.filters.sort);

  return (
    <div className="flex flex-col sm:flex-row gap-3">
      <div className="relative flex-1">
        <svg
          className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" strokeLinecap="round" />
        </svg>
        <input
          value={search}
          onChange={(e) => dispatch(setSearch(e.target.value))}
          placeholder="Search Pokémon by name or number…"
          className="w-full bg-white border border-slate-200 rounded-xl pl-10 pr-4 py-3 text-sm font-medium placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-pokered/40 focus:border-pokered/40 transition"
          type="search"
        />
      </div>

      <select
        value={sort}
        onChange={(e) => dispatch(setSort(e.target.value as SortKey))}
        className="bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-pokered/40 focus:border-pokered/40 transition"
      >
        {sortOptions.map((o) => (
          <option key={o.value} value={o.value}>
            Sort: {o.label}
          </option>
        ))}
      </select>
    </div>
  );
}
