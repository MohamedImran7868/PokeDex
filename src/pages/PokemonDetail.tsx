import { useEffect, useMemo } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  useGetEvolutionChainQuery,
  useGetPokemonByNameQuery,
  useGetSpeciesQuery,
} from "@/store/services/pokemonApi";
import AddToCollectionDropdown from "@/components/AddToCollectionDropdown";
import LoadingSpinner from "@/components/LoadingSpinner";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { favouritesContain, toggleFavorite } from "@/store/slices/favoritesSlice";
import {
  formatId,
  getIdFromUrl,
  statColor,
  titleCase,
  typeBgClass,
  typeSoftBg,
} from "@/utils/typeColors";
import type { EvolutionLink } from "@/types/pokemon";
import { pokemonFrontSprite, pokemonOfficialArtwork } from "@/utils/spriteUrls";

const STAT_LABELS: Record<string, string> = {
  hp: "HP",
  attack: "Attack",
  defense: "Defense",
  "special-attack": "Sp. Atk",
  "special-defense": "Sp. Def",
  speed: "Speed",
};

function flattenEvolution(link: EvolutionLink): string[][] {
  const stages: string[][] = [[link.species.name]];
  let current = link.evolves_to;
  let depth = 1;
  while (current.length > 0) {
    stages[depth] = current.map((l) => l.species.name);
    const next: EvolutionLink["evolves_to"] = [];
    for (const c of current) next.push(...c.evolves_to);
    current = next;
    depth += 1;
  }
  return stages;
}

/** Breadth-by-stage order (same as evolution rows), unique names — for slideshow prev/next. */
function flattenEvolutionSpeciesOrder(link: EvolutionLink): string[] {
  const stages = flattenEvolution(link);
  const seen = new Set<string>();
  const out: string[] = [];
  for (const stage of stages) {
    for (const n of stage) {
      if (!seen.has(n)) {
        seen.add(n);
        out.push(n);
      }
    }
  }
  return out;
}

export default function PokemonDetail() {
  const { name = "" } = useParams<{ name: string }>();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const isFav = useAppSelector((s) =>
    favouritesContain(s.favorites.favourites, name)
  );

  const {
    data: pokemon,
    isLoading,
    isError,
  } = useGetPokemonByNameQuery(name, { skip: !name });
  const { data: species } = useGetSpeciesQuery(name, { skip: !name });
  const evoId = species ? getIdFromUrl(species.evolution_chain.url) : 0;
  const { data: evolution } = useGetEvolutionChainQuery(evoId, {
    skip: !evoId,
  });

  const evoSlideshowOrder = useMemo(
    () => (evolution ? flattenEvolutionSpeciesOrder(evolution.chain) : []),
    [evolution]
  );

  useEffect(() => {
    if (evoSlideshowOrder.length < 2 || !name) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      e.preventDefault();
      const n = evoSlideshowOrder.length;
      const idx = evoSlideshowOrder.indexOf(name.toLowerCase());
      const i = idx >= 0 ? idx : 0;
      const target =
        e.key === "ArrowLeft"
          ? evoSlideshowOrder[(i - 1 + n) % n]
          : evoSlideshowOrder[(i + 1) % n];
      navigate(`/pokemon/${target}`);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [evoSlideshowOrder, name, navigate]);

  if (isLoading) return <LoadingSpinner label={`Loading ${titleCase(name)}…`} />;

  if (isError || !pokemon) {
    return (
      <div className="text-center py-16">
        <p className="text-rose-600 font-semibold">Pokémon not found.</p>
        <Link
          to="/"
          className="inline-block mt-4 px-4 py-2 rounded-lg bg-pokered text-white font-semibold hover:bg-pokered2 transition"
        >
          Back to Pokédex
        </Link>
      </div>
    );
  }

  const primaryType = pokemon.types[0]?.type.name ?? "normal";
  const img =
    pokemon.sprites.other["official-artwork"].front_default ||
    pokemon.sprites.other.home?.front_default ||
    pokemon.sprites.front_default ||
    pokemonOfficialArtwork(pokemon.id) ||
    pokemonFrontSprite(pokemon.id);

  const flavor =
    species?.flavor_text_entries.find(
      (e) => e.language.name === "en"
    )?.flavor_text.replace(/[\f\n\r]+/g, " ") ?? "";
  const genus =
    species?.genera.find((g) => g.language.name === "en")?.genus ??
    "Unknown Pokémon";

  const totalStats = pokemon.stats.reduce((acc, s) => acc + s.base_stat, 0);
  const evoStages = evolution ? flattenEvolution(evolution.chain) : [];
  const evoSlideCount = evoSlideshowOrder.length;
  const evoSlideRawIdx = evoSlideshowOrder.indexOf(pokemon.name.toLowerCase());
  const evoSlideIndex = evoSlideRawIdx >= 0 ? evoSlideRawIdx : 0;
  const goEvoPrev = () => {
    if (evoSlideCount < 2) return;
    const prev =
      evoSlideshowOrder[
        (evoSlideIndex - 1 + evoSlideCount) % evoSlideCount
      ];
    navigate(`/pokemon/${prev}`);
  };
  const goEvoNext = () => {
    if (evoSlideCount < 2) return;
    const next = evoSlideshowOrder[(evoSlideIndex + 1) % evoSlideCount];
    navigate(`/pokemon/${next}`);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-slate-900 transition"
        >
          <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="m15 18-6-6 6-6" />
          </svg>
          Back
        </button>

        <div className="flex flex-wrap items-center gap-2 justify-end">
          <button
            type="button"
            onClick={() => dispatch(toggleFavorite(pokemon.name))}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl font-semibold text-sm border transition ${
              isFav
                ? "bg-pokered text-white border-pokered shadow"
                : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
            }`}
          >
            <svg viewBox="0 0 24 24" fill={isFav ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" className="w-4 h-4">
              <path strokeLinecap="round" strokeLinejoin="round" d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 1 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
            {isFav ? "Saved to favorites" : "Add to favorites"}
          </button>
          <AddToCollectionDropdown pokemonName={pokemon.name} />
        </div>
      </div>

      <section
        className={`relative overflow-hidden rounded-3xl bg-gradient-to-br ${typeSoftBg[primaryType]} card-shadow border border-slate-100 p-6 sm:p-10`}
      >
        <div className="absolute -right-16 -top-16 w-72 h-72 rounded-full bg-white/50 blur-2xl" />
        <div className="absolute right-10 bottom-8 w-24 h-24 rounded-full pokeball-bg opacity-50 animate-float" />

        <div className="relative grid md:grid-cols-2 gap-8 items-center">
          <div>
            <p className="text-xs font-bold tracking-widest text-slate-700/70">
              {formatId(pokemon.id)} • {genus}
            </p>
            <h1 className="mt-2 text-4xl sm:text-5xl font-extrabold capitalize text-slate-900 drop-shadow-sm">
              {titleCase(pokemon.name)}
            </h1>
            <div className="mt-3 flex flex-wrap gap-2">
              {pokemon.types.map((t) => (
                <span
                  key={t.slot}
                  className={`px-3 py-1 rounded-full text-xs font-bold uppercase text-white ${
                    typeBgClass[t.type.name]
                  }`}
                >
                  {t.type.name}
                </span>
              ))}
              {species?.is_legendary && (
                <span className="px-3 py-1 rounded-full text-xs font-bold uppercase text-slate-900 bg-pokeyellow">
                  Legendary
                </span>
              )}
              {species?.is_mythical && (
                <span className="px-3 py-1 rounded-full text-xs font-bold uppercase text-white bg-fuchsia-500">
                  Mythical
                </span>
              )}
            </div>

            {flavor && (
              <p className="mt-5 text-slate-700 leading-relaxed">{flavor}</p>
            )}

            <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-3">
              <Info label="Height" value={`${(pokemon.height / 10).toFixed(1)} m`} />
              <Info label="Weight" value={`${(pokemon.weight / 10).toFixed(1)} kg`} />
              <Info label="Base Exp" value={`${pokemon.base_experience ?? "?"}`} />
              <Info label="Order" value={`${pokemon.order}`} />
            </div>
          </div>

          <div className="relative flex justify-center items-center min-h-[16rem] sm:min-h-[20rem] px-11 sm:px-14">
            {evoSlideCount > 1 && (
              <>
                <button
                  type="button"
                  onClick={goEvoPrev}
                  className="absolute left-0 top-1/2 -translate-y-1/2 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-slate-700 shadow-lg border border-slate-200 hover:bg-white hover:text-pokered transition md:left-2"
                  aria-label="Previous evolution"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="m15 18-6-6 6-6"
                    />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={goEvoNext}
                  className="absolute right-0 top-1/2 -translate-y-1/2 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-slate-700 shadow-lg border border-slate-200 hover:bg-white hover:text-pokered transition md:right-2"
                  aria-label="Next evolution"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="m9 18 6-6-6-6"
                    />
                  </svg>
                </button>
                <p className="absolute bottom-0 left-1/2 -translate-x-1/2 text-[11px] font-semibold text-slate-600/90 tabular-nums">
                  {evoSlideIndex + 1} / {evoSlideCount}
                </p>
              </>
            )}
            {img ? (
              <img
                key={pokemon.name}
                src={img}
                alt={pokemon.name}
                fetchPriority="high"
                decoding="async"
                className="w-64 h-64 sm:w-80 sm:h-80 object-contain drop-shadow-2xl animate-float"
              />
            ) : (
              <div className="w-64 h-64 rounded-full bg-white/60" />
            )}
          </div>
        </div>
      </section>

      <section className="grid md:grid-cols-2 gap-6">
        <div className="rounded-2xl bg-white card-shadow border border-slate-100 p-6">
          <h2 className="font-extrabold text-slate-900 mb-4">Base Stats</h2>
          <div className="space-y-3">
            {pokemon.stats.map((s) => {
              const label = STAT_LABELS[s.stat.name] ?? titleCase(s.stat.name);
              const pct = Math.min(100, (s.base_stat / 200) * 100);
              return (
                <div key={s.stat.name}>
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-600 mb-1">
                    <span>{label}</span>
                    <span className="text-slate-900">{s.base_stat}</span>
                  </div>
                  <div className="stat-bar">
                    <span
                      className={statColor(s.base_stat)}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
            <div className="pt-2 mt-2 border-t flex items-center justify-between text-sm font-bold">
              <span className="text-slate-600">Total</span>
              <span className="text-slate-900">{totalStats}</span>
            </div>
          </div>
        </div>

        <div className="rounded-2xl bg-white card-shadow border border-slate-100 p-6">
          <h2 className="font-extrabold text-slate-900 mb-4">Abilities</h2>
          <ul className="space-y-2">
            {pokemon.abilities.map((a) => (
              <li
                key={a.ability.name}
                className="flex items-center justify-between rounded-lg border border-slate-100 bg-slate-50 px-3 py-2"
              >
                <span className="capitalize font-semibold text-slate-800">
                  {titleCase(a.ability.name)}
                </span>
                {a.is_hidden && (
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-900 text-white">
                    Hidden
                  </span>
                )}
              </li>
            ))}
          </ul>

          {species?.habitat?.name && (
            <div className="mt-6">
              <h3 className="font-bold text-slate-900 mb-1">Habitat</h3>
              <p className="text-slate-600 capitalize">
                {titleCase(species.habitat.name)}
              </p>
            </div>
          )}
        </div>
      </section>

      {evoStages.length > 0 && (
        <section className="rounded-2xl bg-white card-shadow border border-slate-100 p-6">
          <h2 className="font-extrabold text-slate-900 mb-4">Evolution Chain</h2>
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4">
            {evoStages.map((stage, sIdx) => (
              <div key={sIdx} className="flex items-center gap-2 sm:gap-4">
                <div className="flex flex-wrap items-center justify-center gap-3">
                  {stage.map((sn) => (
                    <EvolutionItem key={sn} name={sn} active={sn === pokemon.name} />
                  ))}
                </div>
                {sIdx < evoStages.length - 1 && (
                  <svg
                    className="w-6 h-6 text-slate-400"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="m9 5 7 7-7 7" />
                  </svg>
                )}
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-white/70 border border-white px-3 py-2">
      <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
        {label}
      </div>
      <div className="text-sm font-bold text-slate-900">{value}</div>
    </div>
  );
}

function EvolutionItem({ name, active }: { name: string; active: boolean }) {
  const { data } = useGetPokemonByNameQuery(name);
  const img = data
    ? data.sprites.front_default ||
      pokemonFrontSprite(data.id)
    : "";
  return (
    <Link
      to={`/pokemon/${name}`}
      className={`flex flex-col items-center rounded-xl px-3 py-3 border transition ${
        active
          ? "bg-pokered/10 border-pokered/30"
          : "bg-slate-50 border-slate-100 hover:bg-slate-100"
      }`}
    >
      {img ? (
        <img
          src={img}
          alt={name}
          className="w-20 h-20 object-contain"
          loading="lazy"
        />
      ) : (
        <div className="w-20 h-20 rounded-full bg-slate-200" />
      )}
      <span className="mt-1 text-xs font-bold capitalize text-slate-700">
        {titleCase(name)}
      </span>
    </Link>
  );
}
