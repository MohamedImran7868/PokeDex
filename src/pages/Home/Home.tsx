import PokemonCard from "@PokeComponent/PokemonCard";
import SearchBar from "@PokeComponent/SearchBar";
import TypeFilter from "@PokeComponent/TypeFilter";
import CollectionFilter from "@PokeComponent/CollectionFilter";
import FavouriteFilter from "@PokeComponent/FavouriteFilter";
import LoadingSpinner from "@PokeComponent/LoadingSpinner";
import { PokeButton, PokeGrid } from "@PokeComponent/ui";
import { GENERATIONS, useHome } from "./useHome";
import * as S from "./Home.styles";

export default function Home() {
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

  return (
    <div css={S.page}>
      <section css={S.hero}>
        <div css={S.heroOrb} className="pokeball-bg" />
        <div css={S.heroFloatBall} className="pokeball-bg" />
        <div css={S.heroInner}>
          <p css={S.heroKicker}>INDEX • {generationLimit} ENTRIES</p>
          <h1 css={S.heroTitle}>Discover every Pokémon</h1>
          <p css={S.heroLead}>
            Search, filter by type, and explore detailed stats. Save your
            favorites for quick access.
          </p>
          <div css={S.genRow}>
            {GENERATIONS.map((g) => {
              const active = g.limit === generationLimit;
              return (
                <PokeButton
                  key={g.label}
                  type="button"
                  size="xs"
                  variant={active ? "pillActive" : "pillInactive"}
                  onClick={() => onPickGeneration(g.limit)}
                >
                  {g.label}
                </PokeButton>
              );
            })}
          </div>
        </div>
      </section>

      <section css={S.filtersSection}>
        <SearchBar />
        <div css={S.filtersRow}>
          <FavouriteFilter />
          <CollectionFilter />
          <TypeFilter />
        </div>
      </section>

      {isLoading ? (
        <LoadingSpinner label="Fetching the Pokédex…" />
      ) : isError ? (
        <div css={S.centerBlock}>
          <p css={S.errorText}>
            Could not load Pokémon. Check your connection.
          </p>
          <PokeButton
            variant="primary"
            size="md"
            css={{ marginTop: "1rem" }}
            onClick={() => refetch()}
          >
            Retry
          </PokeButton>
        </div>
      ) : finalList.length === 0 ? (
        <div css={S.centerBlock}>
          <div css={S.emptyBall} className="pokeball-bg" />
          <p css={S.emptyTitle}>No Pokémon found.</p>
          <p css={S.emptyHint}>
            Try a different search or clear your filters.
          </p>
        </div>
      ) : (
        <>
          <div css={S.resultsMeta}>
            Showing{" "}
            <span css={S.resultsStrong}>{itemsToShow.length}</span>
            {needsFullList ?
              <>
                {" "}
                of{" "}
                <span css={S.resultsStrong}>{finalList.length}</span> results
              </>
            : null}
            {!needsFullList && (
              <>
                {" "}
                · loaded{" "}
                <span css={S.resultsStrong}>
                  {Math.min(itemsToShow.length, generationLimit)}
                </span>{" "}
                of{" "}
                <span css={S.resultsStrong}>{generationLimit}</span> in this
                range
              </>
            )}
          </div>
          <PokeGrid>
            {itemsToShow.map((p, i) => (
              <PokemonCard
                key={p.name}
                name={p.name}
                id={p.id}
                fetchPriority={i < 18 ? "high" : "low"}
              />
            ))}
          </PokeGrid>
          {hasMoreApiPages && (
            <div css={S.loadMoreWrap}>
              <PokeButton
                size="lg"
                variant="primary"
                disabled={isFetchingMore}
                onClick={loadMoreApiPages}
              >
                {isFetchingMore ? "Loading…" : "Load more"}
              </PokeButton>
            </div>
          )}
          {hasMoreVisible && (
            <div css={S.loadMoreWrap}>
              <PokeButton
                size="lg"
                variant="primary"
                onClick={loadMoreVisible}
              >
                Load more
              </PokeButton>
            </div>
          )}
        </>
      )}
    </div>
  );
}
