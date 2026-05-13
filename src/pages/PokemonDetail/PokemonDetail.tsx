import { useEffect, useMemo } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  useGetEvolutionChainQuery,
  useGetPokemonByNameQuery,
  useGetSpeciesQuery,
} from "@PokeStore/services/pokemonApi";
import AddToCollectionDropdown from "@PokeComponent/AddToCollectionDropdown";
import LoadingSpinner from "@PokeComponent/LoadingSpinner";
import { PokeLink, PokeStatBar } from "@PokeComponent/ui";
import { useAppDispatch, useAppSelector } from "@PokeStore/hooks";
import { favouritesContain, toggleFavorite } from "@PokeStore/slices/favoritesSlice";
import {
  formatId,
  getIdFromUrl,
  statBarColor,
  titleCase,
  typeChipStyles,
  typeSoftBgStyles,
} from "@PokeUtils/typeColors";
import type { EvolutionLink } from "@PokeTypes/pokemon";
import { pokemonFrontSprite, pokemonOfficialArtwork } from "@PokeUtils/spriteUrls";
import { colors } from "@PokeTheme/tokens";
import * as S from "./PokemonDetail.styles";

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
      <div css={S.notFound}>
        <p css={S.notFoundText}>Pokémon not found.</p>
        <PokeLink to="/" variant="primaryButton" css={{ marginTop: "1rem" }}>
          Back to Pokédex
        </PokeLink>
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
    <div css={S.page}>
      <div css={S.topBar}>
        <button type="button" onClick={() => navigate(-1)} css={S.backBtn}>
          <svg
            viewBox="0 0 24 24"
            css={S.backIcon}
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="m15 18-6-6 6-6"
            />
          </svg>
          Back
        </button>

        <div css={S.actionsRow}>
          <button
            type="button"
            onClick={() => dispatch(toggleFavorite(pokemon.name))}
            css={S.favToggle(isFav)}
          >
            <svg
              viewBox="0 0 24 24"
              fill={isFav ? "currentColor" : "none"}
              stroke="currentColor"
              strokeWidth="2"
              css={S.favIcon}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 1 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
              />
            </svg>
            {isFav ? "Saved to favorites" : "Add to favorites"}
          </button>
          <AddToCollectionDropdown pokemonName={pokemon.name} />
        </div>
      </div>

      <section css={[S.heroSection, typeSoftBgStyles(primaryType)]}>
        <div css={S.heroBlur} />
        <div css={S.heroPokeball} className="pokeball-bg" />
        <div css={S.heroGrid}>
          <div>
            <p css={S.genusLine}>
              {formatId(pokemon.id)} • {genus}
            </p>
            <h1 css={S.nameTitle}>{titleCase(pokemon.name)}</h1>
            <div css={S.typeRow}>
              {pokemon.types.map((t) => (
                <span key={t.slot} css={typeChipStyles(t.type.name)}>
                  {t.type.name}
                </span>
              ))}
              {species?.is_legendary && (
                <span css={S.tagLegendary}>Legendary</span>
              )}
              {species?.is_mythical && (
                <span css={S.tagMythical}>Mythical</span>
              )}
            </div>

            {flavor && <p css={S.flavor}>{flavor}</p>}

            <div css={S.infoGrid}>
              <Info
                label="Height"
                value={`${(pokemon.height / 10).toFixed(1)} m`}
              />
              <Info
                label="Weight"
                value={`${(pokemon.weight / 10).toFixed(1)} kg`}
              />
              <Info
                label="Base Exp"
                value={`${pokemon.base_experience ?? "?"}`}
              />
              <Info label="Order" value={`${pokemon.order}`} />
            </div>
          </div>

          <div css={S.artWrap}>
            {evoSlideCount > 1 && (
              <>
                <button
                  type="button"
                  onClick={goEvoPrev}
                  css={S.evoNavLeft}
                  aria-label="Previous evolution"
                >
                  <svg
                    viewBox="0 0 24 24"
                    css={S.evoNavIcon}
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
                  css={S.evoNavRight}
                  aria-label="Next evolution"
                >
                  <svg
                    viewBox="0 0 24 24"
                    css={S.evoNavIcon}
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
                <p css={S.evoCounter}>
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
                css={S.artwork}
              />
            ) : (
              <div css={S.artPlaceholder} />
            )}
          </div>
        </div>
      </section>

      <section css={S.twoCol}>
        <div css={S.panel}>
          <h2 css={S.panelTitle}>Base Stats</h2>
          <div css={S.statRows}>
            {pokemon.stats.map((s) => {
              const label = STAT_LABELS[s.stat.name] ?? titleCase(s.stat.name);
              const pct = Math.min(100, (s.base_stat / 200) * 100);
              return (
                <div key={s.stat.name}>
                  <div css={S.statRowHead}>
                    <span>{label}</span>
                    <span css={{ color: colors.slate900 }}>{s.base_stat}</span>
                  </div>
                  <PokeStatBar
                    percent={pct}
                    fillColor={statBarColor(s.base_stat)}
                  />
                </div>
              );
            })}
            <div css={S.statTotal}>
              <span css={{ color: colors.slate600 }}>Total</span>
              <span css={{ color: colors.slate900 }}>{totalStats}</span>
            </div>
          </div>
        </div>

        <div css={S.panel}>
          <h2 css={S.panelTitle}>Abilities</h2>
          <ul css={S.abilitiesList}>
            {pokemon.abilities.map((a) => (
              <li key={a.ability.name} css={S.abilityRow}>
                <span css={S.abilityName}>{titleCase(a.ability.name)}</span>
                {a.is_hidden && (
                  <span css={S.hiddenTag}>Hidden</span>
                )}
              </li>
            ))}
          </ul>

          {species?.habitat?.name && (
            <div>
              <h3 css={S.habitatTitle}>Habitat</h3>
              <p css={S.habitatText}>{titleCase(species.habitat.name)}</p>
            </div>
          )}
        </div>
      </section>

      {evoStages.length > 0 && (
        <section css={S.panel}>
          <h2 css={S.panelTitle}>Evolution Chain</h2>
          <div css={S.evoSectionInner}>
            {evoStages.map((stage, sIdx) => (
              <div key={sIdx} css={S.evoStageRow}>
                <div css={S.evoSectionInner}>
                  {stage.map((sn) => (
                    <EvolutionItem
                      key={sn}
                      name={sn}
                      active={sn === pokemon.name}
                    />
                  ))}
                </div>
                {sIdx < evoStages.length - 1 && (
                  <svg
                    css={S.evoChevron}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="m9 5 7 7-7 7"
                    />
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
    <div css={S.infoBox}>
      <div css={S.infoLabel}>{label}</div>
      <div css={S.infoValue}>{value}</div>
    </div>
  );
}

function EvolutionItem({ name, active }: { name: string; active: boolean }) {
  const { data } = useGetPokemonByNameQuery(name);
  const sprite = data
    ? data.sprites.front_default || pokemonFrontSprite(data.id)
    : "";
  return (
    <Link to={`/pokemon/${name}`} css={S.evoItem(active)}>
      {sprite ?
        <img src={sprite} alt={name} css={S.evoImg} loading="lazy" />
      : <div css={S.evoPlaceholder} />}
      <span css={S.evoName}>{titleCase(name)}</span>
    </Link>
  );
}
