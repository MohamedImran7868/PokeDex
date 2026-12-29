import { useState } from "react";
import FilterBar from "@PokeComponent/FilterBar";
import PokemonCard from "@PokeComponent/PokemonCard";
import StatusMessage from "@PokeComponent/StatusMessage";
import WildEncounter from "@PokeComponent/WildEncounter";
import PokeBall from "@PokeComponent/WildEncounter/PokeBall";
import { PokeButton, PokeGrid } from "@PokeComponent/ui";
import { useAppTranslation } from "@PokeI18n";
import { useAppDispatch, useAppSelector } from "@PokeStore/hooks";
import {
  clearFilters,
  selectPanelFilterCount,
} from "@PokeStore/slices/filtersSlice";
import { GENERATIONS, PAGE_SIZE, useHome } from "./useHome";
import HeroParade from "./HeroParade";
import { useAutoLoad } from "./useAutoLoad";
import * as S from "./Home.styles";

export default function Home() {
  const { t } = useAppTranslation();
  const dispatch = useAppDispatch();
  const {
    generationLimit,
    results,
    shown,
    hasMore,
    loadMore,
    onPickGeneration,
    gridRef,
    isRestored,
  } = useHome();
  const isFiltered = useAppSelector(
    (s) => s.filters.search.trim() !== "" || selectPanelFilterCount(s) > 0
  );
  const [isEncounterOpen, setIsEncounterOpen] = useState(false);
  const autoLoadRef = useAutoLoad(loadMore, hasMore, shown.length);

  return (
    <div css={S.page}>
      <section css={S.hero}>
        <div css={S.heroOrb} className="pokeball-bg" />
        <button
          type="button"
          css={S.heroFloatBall}
          aria-label={t("LblSurprise")}
          title={t("LblSurprise")}
          onClick={() => setIsEncounterOpen(true)}
        >
          <PokeBall />
        </button>
        <div css={S.heroInner}>
          <p css={S.heroKicker}>
            {t("LblHomeIndexKicker", { count: generationLimit })}
          </p>
          <h1 css={S.heroTitle}>{t("LblHomeHeroTitle")}</h1>
          <p css={S.heroLead}>{t("LblHomeHeroLead")}</p>
          <div css={S.genRow}>
            {GENERATIONS.map((g) => {
              const active = g.limit === generationLimit;
              return (
                <PokeButton
                  key={g.key}
                  type="button"
                  size="xs"
                  variant={active ? "pillActive" : "pillInactive"}
                  aria-pressed={active}
                  onClick={() => onPickGeneration(g.limit)}
                >
                  {t(g.key)}
                </PokeButton>
              );
            })}
          </div>
        </div>
        <HeroParade key={generationLimit} generationLimit={generationLimit} />
      </section>

      {isEncounterOpen && (
        <WildEncounter onClose={() => setIsEncounterOpen(false)} />
      )}

      <FilterBar />

      {results.length === 0 ? (
        <StatusMessage
          title={t("LblNoPokemonFound")}
          hint={t("LblNoPokemonFoundHint")}
          action={
            <PokeButton onClick={() => dispatch(clearFilters())}>
              {t("LblClearFilters")}
            </PokeButton>
          }
        />
      ) : (
        <>
          <div css={S.resultsMeta}>
            <span role="status">
              {t("LblShowingResults", {
                shown: shown.length,
                total: results.length,
              })}
            </span>
            {isFiltered && (
              <button
                type="button"
                css={S.clearFilters}
                onClick={() => dispatch(clearFilters())}
              >
                {t("LblClearFilters")}
              </button>
            )}
          </div>
          <PokeGrid ref={gridRef}>
            {shown.map((p, i) => (
              <PokemonCard
                key={p.name}
                name={p.name}
                fetchPriority={i < 18 ? "high" : "low"}
                enterIndex={isRestored || i >= PAGE_SIZE ? null : i}
              />
            ))}
          </PokeGrid>
          {hasMore && (
            <div css={S.loadMoreWrap} ref={autoLoadRef}>
              <button
                type="button"
                css={S.loadMoreBall}
                aria-label={t("LblLoadMore")}
                title={t("LblLoadMore")}
                onClick={loadMore}
              >
                <PokeBall />
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
