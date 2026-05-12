import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { toggleFavouritesOnly } from "@/store/slices/filtersSlice";

export default function FavouriteFilter() {
  const dispatch = useAppDispatch();
  const active = useAppSelector((s) => s.filters.favouritesOnly);
  const saved = useAppSelector((s) => s.favorites.favourites.length);

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-xs font-bold uppercase tracking-wider text-slate-500 mr-1">
        Favorites
      </span>
      <button
        type="button"
        onClick={() => dispatch(toggleFavouritesOnly())}
        aria-pressed={active}
        className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold border transition shadow-sm
          ${
            active
              ? "bg-pokered text-white border-pokered ring-2 ring-offset-2 ring-slate-900/20"
              : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
          }`}
      >
        <svg
          viewBox="0 0 24 24"
          className="w-3.5 h-3.5"
          fill={active ? "currentColor" : "none"}
          stroke="currentColor"
          strokeWidth="2"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 1 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
          />
        </svg>
        Favourites only
        {saved > 0 && (
          <span
            className={`min-w-[1.125rem] h-[1.125rem] px-1 rounded-full text-[10px] font-bold tabular-nums inline-flex items-center justify-center ${
              active ? "bg-white/20 text-white" : "bg-pokeyellow text-slate-900"
            }`}
          >
            {saved}
          </span>
        )}
      </button>
    </div>
  );
}
