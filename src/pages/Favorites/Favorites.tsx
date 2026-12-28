import PokemonCard from "@PokeComponent/PokemonCard";
import { PokeButton, PokeGrid, PokeLink } from "@PokeComponent/ui";
import { useAppTranslation } from "@PokeI18n";
import { usePageTitle } from "../../hooks/usePageTitle";
import { useAppDispatch, useAppSelector } from "@PokeStore/hooks";
import { clearFavorites } from "@PokeStore/slices/favoritesSlice";
import * as S from "./Favorites.styles";

export default function Favorites() {
  const { t } = useAppTranslation();
  usePageTitle(t("LblFavoritePokemon"));
  const favorites = useAppSelector((s) => s.favorites.favourites);
  const dispatch = useAppDispatch();

  return (
    <div css={S.page}>
      <section css={S.header}>
        <div>
          <p css={S.kicker}>{t("LblYourCollectionKicker")}</p>
          <h1 css={S.title}>{t("LblFavoritePokemon")}</h1>
          <p css={S.subtitle}>
            {favorites.length === 0
              ? t("LblFavoritesEmptySubtitle")
              : t("LblFavoritesCountSaved", { count: favorites.length })}
          </p>
        </div>

        {favorites.length > 0 && (
          <PokeButton
            variant="secondary"
            size="md"
            onClick={() => dispatch(clearFavorites())}
          >
            {t("LblClearAll")}
          </PokeButton>
        )}
      </section>

      {favorites.length === 0 ? (
        <div css={S.emptyCard}>
          <div css={S.emptyBall} className="pokeball-bg" />
          <p css={S.emptyText}>{t("LblFavoritesEmptyText")}</p>
          <PokeLink
            to="/"
            variant="primaryButton"
            css={{ marginTop: "1rem" }}
          >
            {t("LblExplorePokedex")}
          </PokeLink>
        </div>
      ) : (
        <PokeGrid>
          {favorites.map((f, i) => (
            <PokemonCard key={f.name} name={f.name} enterIndex={i} />
          ))}
        </PokeGrid>
      )}
    </div>
  );
}
