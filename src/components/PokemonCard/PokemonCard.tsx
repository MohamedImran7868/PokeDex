import type { CSSProperties, PointerEvent } from "react";
import { Link } from "react-router-dom";
import AnimatedSprite from "@PokeComponent/AnimatedSprite";
import PokemonCardMenu from "@PokeComponent/PokemonCardMenu";
import {
  formatId,
  titleCase,
  typePillStyles,
  typeSoftBgStyles,
} from "@PokeUtils/typeColors";
import { pokemonFrontSprite } from "@PokeUtils/spriteUrls";
import { useAppTranslation } from "@PokeI18n";
import { useTilt } from "../../hooks/useTilt";
import { usePokemonCard } from "./usePokemonCard";
import * as S from "./PokemonCard.styles";

export interface PokemonCardProps {
  name: string;
  id?: number;
  fetchPriority?: "high" | "low" | "auto";
  linkToDetail?: boolean;
  isolateInteractiveControls?: boolean;
  /** Position in the batch it arrived with; later cards rise in slightly later. */
  enterIndex?: number;
}

export default function PokemonCard({
  name,
  id,
  fetchPriority = "auto",
  linkToDetail = true,
  isolateInteractiveControls = false,
  enterIndex = 0,
}: PokemonCardProps) {
  const { t } = useAppTranslation();
  const { data, isLoading, isError, isFav, onToggleFav } = usePokemonCard(name);
  const tilt = useTilt<HTMLDivElement>();
  const enterStyle = {
    "--card-delay": `${Math.min(enterIndex, 24) * 30}ms`,
  } as CSSProperties;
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
        Failed to load {name}
      </div>
    );
  }

  if (isLoading || !data) {
    if (id == null || id <= 0) {
      return (
        <div css={S.skeletonCard}>
          <div css={S.skLine("3rem", "0.75rem", "0.75rem")} />
          <div css={S.skLine("8rem", "1.25rem", "1.5rem")} />
          <div css={S.skCircle} />
        </div>
      );
    }

    const primaryTypeGuess = "normal";
    const optimisticImg = pokemonFrontSprite(id);

    const optimisticBody = (
      <>
        <div css={S.glowOrb} />
        <div css={S.inner}>
          <div css={S.rowTop}>
            <span css={S.dexId}>{formatId(id)}</span>
            <span css={S.placeholderFav} aria-hidden />
          </div>
          <h3 css={S.title}>{titleCase(name)}</h3>
          <div css={S.typeRow}>
            <span css={S.typePillSkeleton("3.5rem")} />
            <span css={S.typePillSkeleton("4rem")} />
          </div>
          <div css={S.spriteWrap}>
            <img
              src={optimisticImg}
              alt=""
              loading={fetchPriority === "high" ? "eager" : "lazy"}
              decoding="async"
              fetchPriority={fetchPriority}
              css={S.sprite}
              className="card-sprite"
            />
          </div>
        </div>
      </>
    );

    return (
      <div css={S.cardOuter} style={enterStyle} {...tilt}>
        {linkToDetail ?
          <Link
            to={`/pokemon/${name}`}
            css={[S.cardShell, typeSoftBgStyles(primaryTypeGuess)]}
          >
            {optimisticBody}
          </Link>
        : <div css={[S.cardShell, typeSoftBgStyles(primaryTypeGuess)]}>
            {optimisticBody}
          </div>}
        <div css={S.menuAnchor} onPointerDown={stopDrag}>
          <PokemonCardMenu pokemonName={name} />
        </div>
      </div>
    );
  }

  const primaryType = data.types[0]?.type.name ?? "normal";

  const loadedBody = (
    <>
      <div css={S.glowOrb} />
      <div css={S.inner}>
        <div css={S.rowTop}>
          <span css={S.dexId}>{formatId(data.id)}</span>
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

        <h3 css={S.title}>{titleCase(data.name)}</h3>

        <div css={S.typeRow}>
          {data.types.map((t) => (
            <span key={t.slot} css={typePillStyles(t.type.name)}>
              {t.type.name}
            </span>
          ))}
        </div>

        <div css={S.spriteWrap}>
          <div css={S.sprite} className="card-sprite">
            <AnimatedSprite pokemon={data} fetchPriority={fetchPriority} />
          </div>
        </div>
      </div>
    </>
  );

  return (
    <div css={S.cardOuter} style={enterStyle} {...tilt}>
      {linkToDetail ?
        <Link
          to={`/pokemon/${data.name}`}
          css={[S.cardShell, typeSoftBgStyles(primaryType)]}
        >
          {loadedBody}
        </Link>
      : <div css={[S.cardShell, typeSoftBgStyles(primaryType)]}>{loadedBody}</div>}
      <div css={S.menuAnchor} onPointerDown={stopDrag}>
        <PokemonCardMenu pokemonName={data.name} />
      </div>
    </div>
  );
}
