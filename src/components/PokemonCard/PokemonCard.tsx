import { memo, type CSSProperties, type PointerEvent } from "react";
import { Link } from "react-router-dom";
import AnimatedSprite from "@PokeComponent/AnimatedSprite";
import PokemonCardMenu from "@PokeComponent/PokemonCardMenu";
import { PokeButton } from "@PokeComponent/ui";
import {
  formatId,
  titleCase,
  typePillStyles,
  typeSoftBgStyles,
} from "@PokeUtils/typeColors";
import { useAppTranslation } from "@PokeI18n";
import { useTilt } from "../../hooks/useTilt";
import { usePokemonCard } from "./usePokemonCard";
import * as S from "./PokemonCard.styles";

export interface PokemonCardProps {
  name: string;
  fetchPriority?: "high" | "low" | "auto";
  linkToDetail?: boolean;
  isolateInteractiveControls?: boolean;
  /** Position in the batch it arrived with; later cards rise in slightly later. Null to skip the entrance. */
  enterIndex?: number | null;
}

function PokemonCard({
  name,
  fetchPriority = "auto",
  linkToDetail = true,
  isolateInteractiveControls = false,
  enterIndex = 0,
}: PokemonCardProps) {
  const { t } = useAppTranslation();
  const { pokemon, isError, refetch, isFav, onToggleFav, prefetchDetail } =
    usePokemonCard(name);
  const tilt = useTilt<HTMLDivElement>();
  const enterStyle = (
    enterIndex === null
      ? { animation: "none" }
      : { "--card-delay": `${Math.min(enterIndex, 24) * 30}ms` }
  ) as CSSProperties;
  const favLabel = isFav ? t("LblRemoveFromFavorites") : t("LblAddToFavorites");

  const stopDrag: ((e: PointerEvent) => void) | undefined =
    isolateInteractiveControls ?
      (e) => {
        e.stopPropagation();
      }
    : undefined;

  if (isError) {
    return (
      <div css={S.errorCard}>
        <p css={S.errorText}>
          {t("LblCardError", { name: titleCase(name) })}
        </p>
        <PokeButton size="sm" variant="secondary" onClick={() => refetch()}>
          {t("LblRetry")}
        </PokeButton>
      </div>
    );
  }

  if (!pokemon) {
    return (
      <div css={S.skeletonCard} aria-hidden>
        <div css={S.skLine("3rem", "0.75rem", "0.75rem")} />
        <div css={S.skLine("70%", "1.25rem", "1.5rem")} />
        <div css={S.skCircle} />
      </div>
    );
  }

  const primaryType = pokemon.types[0] ?? "normal";

  const body = (
    <>
      <div css={S.glowOrb} />
      <div css={S.inner}>
        <div css={S.rowTop}>
          <span css={S.dexId}>{formatId(pokemon.id)}</span>
          <button
            type="button"
            onPointerDown={stopDrag}
            onClick={(e) => {
              e.preventDefault();
              onToggleFav();
            }}
            css={S.favBtn(isFav)}
            aria-label={favLabel}
            title={favLabel}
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
          </button>
        </div>

        <h3 css={S.title}>{titleCase(pokemon.name)}</h3>

        <div css={S.typeRow}>
          {pokemon.types.map((type) => (
            <span key={type} css={typePillStyles(type)}>
              {type}
            </span>
          ))}
        </div>

        <div css={S.spriteWrap}>
          <div css={S.sprite} className="card-sprite">
            <AnimatedSprite pokemon={pokemon} fetchPriority={fetchPriority} />
          </div>
        </div>
      </div>
    </>
  );

  return (
    <div css={S.cardOuter} style={enterStyle} {...tilt}>
      {linkToDetail ?
        <Link
          to={`/pokemon/${pokemon.name}`}
          css={[S.cardShell, typeSoftBgStyles(primaryType)]}
          onPointerEnter={prefetchDetail}
          onFocus={prefetchDetail}
        >
          {body}
        </Link>
      : <div css={[S.cardShell, typeSoftBgStyles(primaryType)]}>{body}</div>}
      <div css={S.menuAnchor} onPointerDown={stopDrag}>
        <PokemonCardMenu pokemonName={pokemon.name} />
      </div>
    </div>
  );
}

export default memo(PokemonCard);
