import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { clearTypes, toggleType } from "@/store/slices/filtersSlice";
import { ALL_TYPES, titleCase, typeBgClass } from "@/utils/typeColors";

export default function TypeFilter() {
  const dispatch = useAppDispatch();
  const selected = useAppSelector((s) => s.filters.types);

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-xs font-bold uppercase tracking-wider text-slate-500 mr-1">
        Types
      </span>
      {ALL_TYPES.map((t) => {
        const isActive = selected.includes(t);
        return (
          <button
            key={t}
            onClick={() => dispatch(toggleType(t))}
            className={`px-3 py-1 rounded-full text-xs font-semibold text-white capitalize border transition shadow-sm
              ${typeBgClass[t]}
              ${
                isActive
                  ? "ring-2 ring-offset-2 ring-slate-900/30 scale-105"
                  : "opacity-75 hover:opacity-100 hover:scale-105 border-transparent"
              }`}
            aria-pressed={isActive}
          >
            {titleCase(t)}
          </button>
        );
      })}
      {selected.length > 0 && (
        <button
          onClick={() => dispatch(clearTypes())}
          className="ml-1 px-3 py-1 rounded-full text-xs font-semibold text-slate-600 border border-slate-300 bg-white hover:bg-slate-100 transition"
        >
          Clear
        </button>
      )}
    </div>
  );
}
