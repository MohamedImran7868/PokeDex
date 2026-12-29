import { Fragment, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  useGetEvolutionChainQuery,
  useGetPokemonByNameQuery,
  useGetSpeciesQuery,
  useLazyGetPokemonByNameQuery,
} from "@PokeStore/services/pokemonApi";
import AnimatedSprite from "@PokeComponent/AnimatedSprite";
import EvolutionStage, {
  useEvolutionTransition,
} from "@PokeComponent/EvolutionStage";
import AddToCollectionDropdown from "@PokeComponent/AddToCollectionDropdown";
import TeamAndCompareActions from "@PokeComponent/TeamAndCompareActions";
import CryButton from "@PokeComponent/CryButton";
import StatusMessage from "@PokeComponent/StatusMessage";
import { PokeButton, PokeLink, PokeStatBar } from "@PokeComponent/ui";
import { useAppDispatch, useAppSelector } from "@PokeStore/hooks";
import { favouritesContain, toggleFavorite } from "@PokeStore/slices/favoritesSlice";
import {
  formatId,
  getIdFromUrl,
  statBarColor,
  titleCase,
  typeChipStyles,
  typePillStyles,
  typeSoftBgStyles,
} from "@PokeUtils/typeColors";
import type { Pokemon, PokemonType } from "@PokeTypes/pokemon";
import {
  buildEvolutionTree,
  evolutionRelation,
  flattenTree,
  groupByStage,
  type EvolutionNode,
} from "@PokeUtils/evolution";
import { DEX, findInDex } from "@PokeUtils/dex";
import { formatMultiplier, typeDefense } from "@PokeUtils/typeChart";
import { usePageTitle } from "../../hooks/usePageTitle";
import { useAppTranslation } from "@PokeI18n";
import { STAT_LABEL_KEYS } from "@PokeI18n/config";
import { colors } from "@PokeTheme/tokens";
import DetailSkeleton from "./DetailSkeleton";
import Facts from "./Facts";
import MovesPanel from "./MovesPanel";
import * as S from "./PokemonDetail.styles";

export default function PokemonDetail() {
  const { t } = useAppTranslation();
  const { name = "" } = useParams<{ name: string }>();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const artRef = useRef<HTMLDivElement>(null);
  const [isChoosing, setIsChoosing] = useState(false);
  /** Stays on while evolving, so a shiny evolves into a shiny. */
  const [isShiny, setIsShiny] = useState(false);

  const {
    data: target,
    isLoading,
    isFetching,
    error,
    refetch,
  } = useGetPokemonByNameQuery(name, { skip: !name });
  // Forms such as "wormadam-plant" have no species of that name, so ask by species.
  const { data: targetSpecies } = useGetSpeciesQuery(
    target?.species.name ?? "",
    { skip: !target }
  );
  const evoId = targetSpecies
    ? getIdFromUrl(targetSpecies.evolution_chain.url)
    : 0;
  const { data: evolution } = useGetEvolutionChainQuery(evoId, {
    skip: !evoId,
  });
  const evoTree = useMemo(
    () => (evolution ? buildEvolutionTree(evolution.chain) : null),
    [evolution]
  );
  const evoNodes = useMemo(() => (evoTree ? flattenTree(evoTree) : []), [evoTree]);

  const { displayed: pokemon, transition } = useEvolutionTransition(
    target,
    (from, to) => evolutionRelation(evoNodes, from.species.name, to.species.name),
    isShiny
  );
  const { currentData: species } = useGetSpeciesQuery(
    pokemon?.species.name ?? "",
    { skip: !pokemon }
  );
  const isFav = useAppSelector((s) =>
    favouritesContain(s.favorites.favourites, pokemon?.name ?? name)
  );

  const currentNode = evoNodes.find((n) => n.species === target?.species.name);
  const evoParent = currentNode?.parent ?? null;
  const evoChildren = currentNode?.children ?? [];

  const [fetchPokemon] = useLazyGetPokemonByNameQuery();
  const goToNode = useCallback(
    async (node: EvolutionNode) => {
      setIsChoosing(false);
      const { data } = await fetchPokemon(evolutionPokemonName(node), true);
      navigate(`/pokemon/${data?.name ?? node.species}`);
    },
    [fetchPokemon, navigate]
  );
  const goEvoPrev = () => {
    if (evoParent) void goToNode(evoParent);
  };
  const goEvoNext = () => {
    if (evoChildren.length > 1) setIsChoosing((open) => !open);
    else if (evoChildren[0]) void goToNode(evoChildren[0]);
  };

  const evoKeys = useRef({ goEvoPrev, goEvoNext });
  evoKeys.current = { goEvoPrev, goEvoNext };
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsChoosing(false);
      if (e.key === "ArrowLeft") evoKeys.current.goEvoPrev();
      if (e.key === "ArrowRight") evoKeys.current.goEvoNext();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    setIsChoosing(false);
  }, [name]);

  // An evolution picked from the chain below should not play off screen.
  useEffect(() => {
    if (transition) {
      artRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [transition]);

  usePageTitle(pokemon && titleCase(pokemon.name));

  if (isLoading) {
    return <DetailSkeleton type={findInDex(name)?.types[0] ?? "normal"} />;
  }

  if (error || !pokemon) {
    const isMissing = error && "status" in error && error.status === 404;
    return (
      <StatusMessage
        tone="error"
        title={isMissing ? t("LblPokemonNotFound") : t("LblErrorLoadPokemon")}
        hint={isMissing ? undefined : t("LblOfflineHint")}
        action={
          isMissing ? (
            <PokeLink to="/" variant="primaryButton">
              {t("LblBackToPokedex")}
            </PokeLink>
          ) : (
            <PokeButton disabled={isFetching} onClick={() => void refetch()}>
              {isFetching ? t("LblLoading") : t("LblRetry")}
            </PokeButton>
          )
        }
      />
    );
  }

  const cry = pokemon.cries.latest ?? pokemon.cries.legacy;
  const primaryType = pokemon.types[0]?.type.name ?? "normal";
  const flavor =
    species?.flavor_text_entries.find(
      (e) => e.language.name === "en"
    )?.flavor_text.replace(/[\f\n\r]+/g, " ") ?? "";
  const genus =
    species?.genera.find((g) => g.language.name === "en")?.genus ??
    t("LblUnknownPokemon");

  const totalStats = pokemon.stats.reduce((acc, s) => acc + s.base_stat, 0);
  const evoStages = evoTree ? groupByStage(evoTree) : [];
  const isEvolving = transition !== null && transition.to !== pokemon;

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
          {t("LblBack")}
        </button>

        <div css={S.actionsRow}>
          <TeamAndCompareActions pokemonName={pokemon.name} />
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
            {isFav ? t("LblSavedToFavorites") : t("LblAddToFavorites")}
          </button>
          <AddToCollectionDropdown pokemonName={pokemon.name} />
        </div>
      </div>

      <section css={[S.heroSection, typeSoftBgStyles(primaryType)]}>
        <div css={S.heroBlur} />
        <div css={S.heroPokeball} className="pokeball-bg" />
        {transition && (
          <div
            key={transition.id}
            css={S.heroDim}
            style={{ animationDuration: `${transition.durationMs}ms` }}
          />
        )}
        <div css={S.heroGrid}>
          <div css={S.heroText(isEvolving)}>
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
                <span css={S.tagLegendary}>{t("LblLegendary")}</span>
              )}
              {species?.is_mythical && (
                <span css={S.tagMythical}>{t("LblMythical")}</span>
              )}
            </div>

            <div css={S.heroActions}>
              {cry && <CryButton src={cry} />}
              {pokemon.sprites.other["official-artwork"].front_shiny && (
                <PokeButton
                  size="sm"
                  variant={isShiny ? "shinyOn" : "secondary"}
                  aria-pressed={isShiny}
                  onClick={() => setIsShiny((shiny) => !shiny)}
                >
                  <svg viewBox="0 0 24 24" css={S.favIcon} fill="currentColor" aria-hidden>
                    <path d="M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z" />
                  </svg>
                  {t("LblShiny")}
                </PokeButton>
              )}
            </div>

            {flavor && <p css={S.flavor}>{flavor}</p>}

            <Facts pokemon={pokemon} species={species} />
          </div>

          <div css={S.artWrap} ref={artRef}>
            {evoParent && (
                <button
                  type="button"
                  onClick={goEvoPrev}
                  css={S.evoNavLeft}
                  aria-label={t("LblAriaPreviousEvolution")}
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
            )}
            {evoChildren.length > 0 && (
                <button
                  type="button"
                  onClick={goEvoNext}
                  css={S.evoNavRight}
                  aria-label={t("LblAriaNextEvolution")}
                  aria-expanded={evoChildren.length > 1 ? isChoosing : undefined}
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
            )}
            {evoStages.length > 1 && currentNode && (
              <p css={S.evoCounter}>
                {t("LblEvoCounter", {
                  current: currentNode.depth + 1,
                  total: evoStages.length,
                })}
              </p>
            )}
            <EvolutionStage
              pokemon={pokemon}
              transition={transition}
              isShiny={isShiny}
            />
            {isChoosing && (
              <div
                ref={scrollIntoViewIfHidden}
                role="group"
                aria-label={t("LblChooseEvolution")}
                css={S.evoPicker}
              >
                <p css={S.evoPickerTitle}>{t("LblChooseEvolution")}</p>
                <div css={S.evoPickerGrid}>
                  {evoChildren.map((node) => (
                    <EvolutionItem
                      key={node.id}
                      node={node}
                      active={false}
                      onSelect={goToNode}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <section css={S.twoCol}>
        <div css={S.panel}>
          <h2 css={S.panelTitle}>{t("LblBaseStats")}</h2>
          <div css={S.statRows}>
            {pokemon.stats.map((s) => {
              const statKey = STAT_LABEL_KEYS[s.stat.name as keyof typeof STAT_LABEL_KEYS];
              const label = statKey ? t(statKey) : titleCase(s.stat.name);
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
              <span css={{ color: colors.slate600 }}>{t("LblTotal")}</span>
              <span css={{ color: colors.slate900 }}>{totalStats}</span>
            </div>
          </div>
        </div>

        <div css={S.panel}>
          <h2 css={S.panelTitle}>{t("LblAbilities")}</h2>
          <ul css={S.abilitiesList}>
            {pokemon.abilities.map((a) => (
              <li key={a.ability.name} css={S.abilityRow}>
                <span css={S.abilityName}>{titleCase(a.ability.name)}</span>
                {a.is_hidden && (
                  <span css={S.hiddenTag}>{t("LblHidden")}</span>
                )}
              </li>
            ))}
          </ul>

          <TypeMatchups types={pokemon.types.map(({ type }) => type.name)} />

          {species?.habitat?.name && (
            <div>
              <h3 css={S.habitatTitle}>{t("LblHabitat")}</h3>
              <p css={S.habitatText}>{titleCase(species.habitat.name)}</p>
            </div>
          )}
        </div>
      </section>

      {evoStages.length > 0 && (
        <section css={S.panel}>
          <h2 css={S.panelTitle}>{t("LblEvolutionChain")}</h2>
          <div css={S.evoSectionInner}>
            {evoStages.map((stage, sIdx) => (
              <div key={sIdx} css={S.evoStageRow}>
                <div css={S.evoSectionInner}>
                  {stage.map((node) => (
                    <EvolutionItem
                      key={node.id}
                      node={node}
                      active={node === currentNode}
                      onSelect={goToNode}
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

      <MovesPanel moves={pokemon.moves} />
    </div>
  );
}

/** The dex name when known; PokéAPI also accepts the number. */
function evolutionPokemonName(node: EvolutionNode): string {
  return DEX[node.id - 1]?.name ?? String(node.id);
}

function scrollIntoViewIfHidden(element: HTMLElement | null) {
  element?.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function TypeMatchups({ types }: { types: PokemonType[] }) {
  const { t } = useAppTranslation();
  const { weak, resist, immune } = typeDefense(types);
  const groups = [
    { label: t("LblWeakTo"), hits: weak },
    { label: t("LblResists"), hits: resist },
    { label: t("LblImmuneTo"), hits: immune },
  ].filter(({ hits }) => hits.length > 0);

  return (
    <>
      <h3 css={S.habitatTitle}>{t("LblDefenseChart")}</h3>
      <dl css={S.matchups}>
        {groups.map(({ label, hits }) => (
          <Fragment key={label}>
            <dt css={S.matchupLabel}>{label}</dt>
            <dd css={S.matchupTypes}>
              {hits.map(({ type, multiplier }) => (
                <span key={type} css={[typePillStyles(type), S.matchupChip]}>
                  {type}
                  <span>{formatMultiplier(multiplier)}</span>
                </span>
              ))}
            </dd>
          </Fragment>
        ))}
      </dl>
      <p css={S.matchupHint}>{t("LblAbilitiesNotCounted")}</p>
    </>
  );
}

function EvolutionItem({
  node,
  active,
  onSelect,
}: {
  node: EvolutionNode;
  active: boolean;
  onSelect: (node: EvolutionNode) => void;
}) {
  const { data } = useGetPokemonByNameQuery(evolutionPokemonName(node));
  return (
    <Link
      to={`/pokemon/${data?.name ?? node.species}`}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey) return;
        e.preventDefault();
        if (!active) onSelect(node);
      }}
      aria-current={active ? "page" : undefined}
      css={S.evoItem(active)}
    >
      <EvolutionSprite pokemon={data} />
      <span css={S.evoName}>{titleCase(node.species)}</span>
    </Link>
  );
}

function EvolutionSprite({ pokemon }: { pokemon: Pokemon | undefined }) {
  if (!pokemon) return <div css={S.evoPlaceholder} />;
  return (
    <div css={S.evoImg}>
      <AnimatedSprite pokemon={pokemon} />
    </div>
  );
}
