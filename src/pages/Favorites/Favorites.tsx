import PokemonCard from "@PokeComponent/PokemonCard";
import { PokeButton, PokeGrid, PokeLink } from "@PokeComponent/ui";
import { useAppDispatch, useAppSelector } from "@PokeStore/hooks";
import { clearFavorites } from "@PokeStore/slices/favoritesSlice";
import * as S from "./Favorites.styles";

export default function Favorites() {
  const favorites = useAppSelector((s) => s.favorites.favourites);
  const dispatch = useAppDispatch();

  return (
    <div css={S.page}>
      <section css={S.header}>
        <div>
          <p css={S.kicker}>YOUR COLLECTION</p>
          <h1 css={S.title}>Favorite Pokémon</h1>
          <p css={S.subtitle}>
            {favorites.length === 0
              ? "Nothing here yet — go add some!"
              : `${favorites.length} Pokémon saved.`}
          </p>
        </div>

        {favorites.length > 0 && (
          <PokeButton
            variant="secondary"
            size="md"
            onClick={() => dispatch(clearFavorites())}
          >
            Clear all
          </PokeButton>
        )}
      </section>

      {favorites.length === 0 ? (
        <div css={S.emptyCard}>
          <div css={S.emptyBall} className="pokeball-bg" />
          <p css={S.emptyText}>
            You haven&apos;t favorited any Pokémon yet.
          </p>
          <PokeLink
            to="/"
            variant="primaryButton"
            css={{ marginTop: "1rem" }}
          >
            Explore the Pokédex
          </PokeLink>
        </div>
      ) : (
        <PokeGrid>
          {favorites.map((f) => (
            <PokemonCard key={f.name} name={f.name} />
          ))}
        </PokeGrid>
      )}
    </div>
  );
}
