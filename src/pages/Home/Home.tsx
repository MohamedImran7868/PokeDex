import PokemonCard from "@PokeComponent/PokemonCard";
import SearchBar from "@PokeComponent/SearchBar";
import TypeFilter from "@PokeComponent/TypeFilter";
import CollectionFilter from "@PokeComponent/CollectionFilter";
import FavouriteFilter from "@PokeComponent/FavouriteFilter";
import LoadingSpinner from "@PokeComponent/LoadingSpinner";
import { PokeButton, PokeGrid } from "@PokeComponent/ui";
import { useAppTranslation } from "@PokeI18n";
import { GENERATIONS, PAGE_SIZE, useHome } from "./useHome";
import HeroParade from "./HeroParade";
import { useAutoLoad } from "./useAutoLoad";
import * as S from "./Home.styles";

export default function Home() {
  const { t } = useAppTranslation();
  const {
    generationLimit,
    needsFullList,
    isLoading,
    isError,
    refetch,
    finalList,
    itemsToShow,
    hasMoreApiPages,
    loadMoreApiPages,
    isFetchingMore,
    hasMoreVisible,
    loadMoreVisible,
    onPickGeneration,
  } = useHome();
  const autoLoadRef = useAutoLoad(
    hasMoreApiPages ? loadMoreApiPages : loadMoreVisible,
    !isFetchingMore,
    itemsToShow.length
  );

  return (
    <div css={S.page}>
      <section css={S.hero}>
        <div css={S.heroOrb} className="pokeball-bg" />
        <div css={S.heroFloatBall} className="pokeball-bg" />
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

      <section css={S.filtersSection}>
        <SearchBar />
        <div css={S.filtersRow}>
          <FavouriteFilter />
          <CollectionFilter />
          <TypeFilter />
        </div>
      </section>

      {isLoading ?
        <LoadingSpinner label={t("LblLoadingPokedex")} />
      : isError ?
        <div css={S.centerBlock}>
          <p css={S.errorText}>{t("LblErrorLoadPokemon")}</p>
          <PokeButton
            variant="primary"
            size="md"
            css={{ marginTop: "1rem" }}
            onClick={() => refetch()}
          >
            {t("LblRetry")}
          </PokeButton>
        </div>
      : finalList.length === 0 ?
        <div css={S.centerBlock}>
          <div css={S.emptyBall} className="pokeball-bg" />
          <p css={S.emptyTitle}>{t("LblNoPokemonFound")}</p>
          <p css={S.emptyHint}>{t("LblNoPokemonFoundHint")}</p>
        </div>
      : <>
          <div css={S.resultsMeta}>
            {needsFullList ?
              t("LblShowingResults", {
                shown: itemsToShow.length,
                total: finalList.length,
              })
            : <>
                {t("LblShowing")}{" "}
                <span css={S.resultsStrong}>{itemsToShow.length}</span>{" "}
                {t("LblShowingLoadedInRange", {
                  loaded: Math.min(itemsToShow.length, generationLimit),
                  limit: generationLimit,
                })}
              </>
            }
          </div>
          <PokeGrid>
            {itemsToShow.map((p, i) => (
              <PokemonCard
                key={p.name}
                name={p.name}
                id={p.id}
                fetchPriority={i < 18 ? "high" : "low"}
                enterIndex={i % PAGE_SIZE}
              />
            ))}
          </PokeGrid>
          {hasMoreApiPages && (
            <div css={S.loadMoreWrap} ref={autoLoadRef}>
              <PokeButton
                size="lg"
                variant="primary"
                disabled={isFetchingMore}
                onClick={loadMoreApiPages}
              >
                {isFetchingMore ? t("LblLoading") : t("LblLoadMore")}
              </PokeButton>
            </div>
          )}
          {hasMoreVisible && (
            <div css={S.loadMoreWrap} ref={autoLoadRef}>
              <PokeButton
                size="lg"
                variant="primary"
                onClick={loadMoreVisible}
              >
                {t("LblLoadMore")}
              </PokeButton>
            </div>
          )}
        </>
      }
    </div>
  );
}
