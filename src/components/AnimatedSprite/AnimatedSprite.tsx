import { useState, type CSSProperties } from "react";
import type { Pokemon } from "@PokeTypes/pokemon";
import { pokemonFrontSprite } from "@PokeUtils/spriteUrls";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";
import * as S from "./AnimatedSprite.styles";

export interface AnimatedSpriteProps {
  pokemon: Pick<Pokemon, "id" | "name" | "sprites">;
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

/**
 * Shows the still sprite at once and swaps in the animated one when it arrives.
 * Pokémon without an animated sprite keep the still one with an idle bob.
 */
export default function AnimatedSprite({
  pokemon,
  fetchPriority = "auto",
}: AnimatedSpriteProps) {
  const reducedMotion = usePrefersReducedMotion();
  const animatedSrc = pokemon.sprites.other.showdown?.front_default ?? null;
  const [loaded, setLoaded] = useState<{ src: string; style: CSSProperties } | null>(null);
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  const showAnimated =
    !reducedMotion && animatedSrc !== null && animatedSrc !== failedSrc;
  const isAnimatedReady = showAnimated && loaded?.src === animatedSrc;
  const loading = fetchPriority === "high" ? "eager" : "lazy";

  return (
    <span css={S.frame}>
      <img
        src={pokemon.sprites.front_default || pokemonFrontSprite(pokemon.id)}
        alt={pokemon.name}
        loading={loading}
        decoding="async"
        fetchPriority={fetchPriority}
        css={[S.still, !showAnimated && S.idleBob, isAnimatedReady && S.hidden]}
      />
      {showAnimated && (
        <img
          src={animatedSrc}
          alt=""
          loading={loading}
          decoding="async"
          onLoad={(e) =>
            setLoaded({ src: animatedSrc, style: spriteSize(e.currentTarget) })
          }
          style={isAnimatedReady ? loaded.style : undefined}
          onError={() => setFailedSrc(animatedSrc)}
          css={[S.animated, !isAnimatedReady && S.hidden]}
        />
      )}
    </span>
  );
}
