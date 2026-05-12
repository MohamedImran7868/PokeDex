import { Link } from "react-router-dom";
import { useGetPokemonByNameQuery } from "@/store/services/pokemonApi";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { favouritesContain, toggleFavorite } from "@/store/slices/favoritesSlice";
import { formatId, titleCase, typeBgClass, typeSoftBg } from "@/utils/typeColors";
import type { Pokemon } from "@/types/pokemon";
import { pokemonFrontSprite } from "@/utils/spriteUrls";
import PokemonCardMenu from "@/components/PokemonCardMenu";

interface Props {
  name: string;
  /** When set (e.g. from list URL), sprites load immediately without waiting for the detail API. */
  id?: number;
  /** Hint which grid images load first (`low` aligns with farther rows + `loading="lazy"`). */
  fetchPriority?: "high" | "low" | "auto";
  /** When false, the card body is not a link (e.g. drag-reorder); fav + menu still work. */
  linkToDetail?: boolean;
  /** Stop drag sensors from capturing pointer events on fav + overflow menu (use with sortable). */
  isolateInteractiveControls?: boolean;
}

function cardImageSrc(data: Pick<Pokemon, "id" | "sprites">): string {
  return data.sprites.front_default || pokemonFrontSprite(data.id);
}

export default function PokemonCard({
  name,
  id,
  fetchPriority = "auto",
  linkToDetail = true,
  isolateInteractiveControls = false,
}: Props) {
  const { data, isLoading, isError } = useGetPokemonByNameQuery(name);
  const dispatch = useAppDispatch();
  const isFav = useAppSelector((s) =>
    favouritesContain(s.favorites.favourites, name)
  );

  const stopDrag =
    isolateInteractiveControls ?
      (e: React.PointerEvent) => {
        e.stopPropagation();
      }
    : undefined;

  if (isError) {
    return (
      <div className="rounded-2xl bg-white card-shadow border border-rose-200 p-4 h-56 flex items-center justify-center text-rose-500 text-sm">
        Failed to load {name}
      </div>
    );
  }

  // Favorites (no id): keep skeleton until API returns.
  if (isLoading || !data) {
    if (id == null || id <= 0) {
      return (
        <div className="rounded-2xl bg-white card-shadow border border-slate-100 p-4 animate-pulse h-56">
          <div className="h-3 w-12 bg-slate-200 rounded mb-3" />
          <div className="h-5 w-32 bg-slate-200 rounded mb-6" />
          <div className="mx-auto w-28 h-28 rounded-full bg-slate-200" />
        </div>
      );
    }

    const primaryTypeGuess = "normal";
    const optimisticImg = pokemonFrontSprite(id);

    const shellLift =
      "group relative block rounded-2xl overflow-hidden bg-gradient-to-br " +
      typeSoftBg[primaryTypeGuess];

    const optimisticBody = (
      <>
        <div className="absolute -right-6 -top-6 w-28 h-28 rounded-full bg-white/40 blur-xl pointer-events-none" />
        <div className="relative p-4 flex flex-col h-full min-h-[14rem]">
          <div className="flex items-start justify-between">
            <span className="text-[11px] font-bold tracking-widest text-slate-700/70">
              {formatId(id)}
            </span>
            <span className="h-7 w-7 rounded-full bg-white/50" aria-hidden />
          </div>

          <h3 className="mt-1 text-lg font-extrabold text-slate-900 capitalize">
            {titleCase(name)}
          </h3>

          <div className="mt-1 flex flex-wrap gap-1.5">
            <span className="h-5 w-14 rounded-full bg-white/60" />
            <span className="h-5 w-16 rounded-full bg-white/40" />
          </div>

          <div className="mt-2 flex-1 flex items-end justify-center">
            <img
              src={optimisticImg}
              alt=""
              loading={fetchPriority === "high" ? "eager" : "lazy"}
              decoding="async"
              fetchPriority={fetchPriority}
              className="w-32 h-32 object-contain drop-shadow-lg"
            />
          </div>
        </div>
      </>
    );

    return (
      <div className="relative rounded-2xl card-shadow border border-slate-100 hover:-translate-y-1 hover:shadow-xl transition">
        {linkToDetail ?
          <Link to={`/pokemon/${name}`} className={shellLift}>
            {optimisticBody}
          </Link>
        : <div className={shellLift}>{optimisticBody}</div>}
        <div
          className="absolute bottom-2 right-2 z-20"
          onPointerDown={stopDrag}
        >
          <PokemonCardMenu pokemonName={name} />
        </div>
      </div>
    );
  }

  const primaryType = data.types[0]?.type.name ?? "normal";
  const img = cardImageSrc(data);

  const shellLift = `group relative block rounded-2xl overflow-hidden bg-gradient-to-br ${typeSoftBg[primaryType]}`;

  const loadedBody = (
    <>
      <div className="absolute -right-6 -top-6 w-28 h-28 rounded-full bg-white/40 blur-xl pointer-events-none" />
      <div className="relative p-4 flex flex-col min-h-[14rem]">
        <div className="flex items-start justify-between">
          <span className="text-[11px] font-bold tracking-widest text-slate-700/70">
            {formatId(data.id)}
          </span>
          <button
            type="button"
            onPointerDown={stopDrag}
            onClick={(e) => {
              e.preventDefault();
              dispatch(toggleFavorite(name));
            }}
            className={`p-1.5 rounded-full transition ${
              isFav
                ? "bg-pokered text-white shadow"
                : "bg-white/70 text-slate-500 hover:bg-white"
            }`}
            aria-label={isFav ? "Remove from favorites" : "Add to favorites"}
            title={isFav ? "Remove from favorites" : "Add to favorites"}
          >
            <svg
              viewBox="0 0 24 24"
              fill={isFav ? "currentColor" : "none"}
              stroke="currentColor"
              strokeWidth="2"
              className="w-4 h-4"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 1 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
              />
            </svg>
          </button>
        </div>

        <h3 className="mt-1 text-lg font-extrabold text-slate-900 capitalize">
          {titleCase(data.name)}
        </h3>

        <div className="mt-1 flex flex-wrap gap-1.5">
          {data.types.map((t) => (
            <span
              key={t.slot}
              className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase text-white ${
                typeBgClass[t.type.name]
              }`}
            >
              {t.type.name}
            </span>
          ))}
        </div>

        <div className="mt-2 flex-1 flex items-end justify-center">
          {img ?
            <img
              src={img}
              alt={data.name}
              loading={fetchPriority === "high" ? "eager" : "lazy"}
              decoding="async"
              fetchPriority={fetchPriority}
              className="w-32 h-32 object-contain drop-shadow-lg group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-300"
            />
          : <div className="w-32 h-32 rounded-full bg-slate-200" />}
        </div>
      </div>
    </>
  );

  return (
    <div className="relative rounded-2xl card-shadow border border-slate-100 hover:-translate-y-1 hover:shadow-xl transition">
      {linkToDetail ?
        <Link to={`/pokemon/${data.name}`} className={shellLift}>
          {loadedBody}
        </Link>
      : <div className={shellLift}>{loadedBody}</div>}
      <div className="absolute bottom-2 right-2 z-20" onPointerDown={stopDrag}>
        <PokemonCardMenu pokemonName={data.name} />
      </div>
    </div>
  );
}
