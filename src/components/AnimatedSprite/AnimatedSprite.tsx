import { useState, type CSSProperties } from "react";
import type { Pokemon } from "@PokeTypes/pokemon";
import { pokemonAnimatedSprite, pokemonFrontSprite } from "@PokeUtils/spriteUrls";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";
import * as S from "./AnimatedSprite.styles";

export interface AnimatedSpriteProps {
  /** Without `sprites`, the usual address for the id is tried. */
  pokemon: Pick<Pokemon, "id" | "name"> & Partial<Pick<Pokemon, "sprites">>;
  isShiny?: boolean;
  fetchPriority?: "high" | "low" | "auto";
}

/** Still sprites are drawn on a 96px canvas; animated ones are cropped tight. */
const STILL_CANVAS_PX = 96;

/** Sizes the animated sprite to the scale of the still one, so small Pokémon stay small. */
function spriteSize({ naturalWidth, naturalHeight }: HTMLImageElement): CSSProperties {
  const longest = Math.max(naturalWidth, naturalHeight, STILL_CANVAS_PX);
  return {
    width: `${(naturalWidth / longest) * 100}%`,
    height: `${(naturalHeight / longest) * 100}%`,
  };
}

function spriteSources(
  { id, sprites }: AnimatedSpriteProps["pokemon"],
  isShiny: boolean
) {
  if (!sprites) {
    return { still: pokemonFrontSprite(id), animated: pokemonAnimatedSprite(id) };
  }
  const showdown = sprites.other.showdown;
  return {
    still:
      (isShiny && sprites.front_shiny) ||
      sprites.front_default ||
      pokemonFrontSprite(id),
    animated:
      (isShiny && showdown?.front_shiny) || showdown?.front_default || null,
  };
}

/**
 * Shows the still sprite at once and swaps in the animated one when it arrives.
 * Pokémon without an animated sprite keep the still one with an idle bob.
 */
export default function AnimatedSprite({
  pokemon,
  isShiny = false,
  fetchPriority = "auto",
}: AnimatedSpriteProps) {
  const reducedMotion = usePrefersReducedMotion();
  const { still, animated } = spriteSources(pokemon, isShiny);
  const [stillState, setStillState] = useState<{
    src: string;
    status: "loaded" | "failed";
  } | null>(null);
  const [loaded, setLoaded] = useState<{ src: string; style: CSSProperties } | null>(null);
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  const showAnimated =
    !reducedMotion && animated !== null && animated !== failedSrc;
  const isAnimatedReady = showAnimated && loaded?.src === animated;
  const stillStatus = stillState?.src === still ? stillState.status : "loading";
  const loading = fetchPriority === "high" ? "eager" : "lazy";

  return (
    <span css={S.frame}>
      {!isAnimatedReady && stillStatus !== "loaded" && (
        <span
          css={S.placeholder(stillStatus === "loading")}
          className={stillStatus === "failed" ? "pokeball-bg" : undefined}
        />
      )}
      <img
        src={still}
        alt={pokemon.name}
        loading={loading}
        decoding="async"
        fetchPriority={fetchPriority}
        onLoad={() => setStillState({ src: still, status: "loaded" })}
        onError={() => setStillState({ src: still, status: "failed" })}
        css={[
          S.still,
          !showAnimated && S.idleBob,
          (isAnimatedReady || stillStatus === "failed") && S.hidden,
        ]}
      />
      {showAnimated && (
        <img
          src={animated}
          alt=""
          loading={loading}
          decoding="async"
          onLoad={(e) =>
            setLoaded({ src: animated, style: spriteSize(e.currentTarget) })
          }
          style={isAnimatedReady ? loaded.style : undefined}
          onError={() => setFailedSrc(animated)}
          css={[S.animated, !isAnimatedReady && S.hidden]}
        />
      )}
    </span>
  );
}
