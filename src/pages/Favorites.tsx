import { Link } from "react-router-dom";
import PokemonCard from "@/components/PokemonCard";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { clearFavorites } from "@/store/slices/favoritesSlice";

export default function Favorites() {
  const favorites = useAppSelector((s) => s.favorites.favourites);
  const dispatch = useAppDispatch();

  return (
    <div className="space-y-6">
      <section className="flex items-end justify-between gap-4 flex-wrap">
        <div>
          <p className="font-display text-[10px] tracking-widest text-pokered mb-2">
            YOUR COLLECTION
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
            Favorite Pokémon
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            {favorites.length === 0
              ? "Nothing here yet — go add some!"
              : `${favorites.length} Pokémon saved.`}
          </p>
        </div>

        {favorites.length > 0 && (
          <button
            onClick={() => dispatch(clearFavorites())}
            className="px-4 py-2 rounded-xl bg-white border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition"
          >
            Clear all
          </button>
        )}
      </section>

      {favorites.length === 0 ? (
        <div className="text-center py-16 rounded-3xl border border-dashed border-slate-300 bg-white">
          <div className="mx-auto w-20 h-20 rounded-full pokeball-bg border-2 border-slate-900 opacity-70 mb-4" />
          <p className="font-semibold text-slate-700">
            You haven't favorited any Pokémon yet.
          </p>
          <Link
            to="/"
            className="inline-block mt-4 px-5 py-2.5 rounded-xl bg-pokered text-white font-bold hover:bg-pokered2 transition"
          >
            Explore the Pokédex
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          {favorites.map((f) => (
            <PokemonCard key={f.name} name={f.name} />
          ))}
        </div>
      )}
    </div>
  );
}
