import type { CSSProperties } from "react";
import type { Pokemon } from "@PokeTypes/pokemon";
import { pokemonArtwork } from "@PokeUtils/spriteUrls";
import { titleCase } from "@PokeUtils/typeColors";
import { colors } from "@PokeTheme/tokens";
import { useAppTranslation } from "@PokeI18n";
import type { EvolutionTransition } from "./useEvolutionTransition";
import * as S from "./EvolutionStage.styles";

const SPARK_COUNT = 16;
const MORPH_FILTER_ID = "evolution-morph";

interface EvolutionStageProps {
  pokemon: Pokemon;
  transition: EvolutionTransition | null;
}

/** The detail page artwork: idles gently, and plays the evolution when there is one. */
export default function EvolutionStage({
  pokemon,
  transition,
}: EvolutionStageProps) {
  const { t } = useAppTranslation();
  const announcement =
    transition?.kind === "evolve"
      ? t("LblEvolvedInto", {
          from: titleCase(transition.from.name),
          to: titleCase(transition.to.name),
        })
      : "";

  return (
    <div css={S.stage}>
      <div css={[S.idle, transition && S.concealed]}>
        <div css={S.groundShadow} />
        <div css={S.floating}>
          <img
            src={pokemonArtwork(pokemon)}
            alt={pokemon.name}
            fetchPriority="high"
            decoding="async"
            css={[S.artwork, S.breathing]}
          />
        </div>
      </div>
      {transition && (
        <EvolutionEffect key={transition.id} transition={transition} />
      )}
      <span role="status" css={S.visuallyHidden}>
        {announcement}
      </span>
    </div>
  );
}

function EvolutionEffect({ transition }: { transition: EvolutionTransition }) {
  const { from, to, kind, durationMs } = transition;
  const fromSrc = pokemonArtwork(from);
  const toSrc = pokemonArtwork(to);
  const typeColor = colors.types[to.types[0]?.type.name ?? "normal"];
  const style = {
    "--evo-duration": `${durationMs}ms`,
    "--evo-color": typeColor,
  } as CSSProperties;

  return (
    <div css={S.effect} style={style} aria-hidden data-evolution={kind}>
      {/* Blurring both silhouettes together and re-sharpening the edge melts one shape into the other. */}
      <svg width="0" height="0" css={S.filterDefs}>
        <filter id={MORPH_FILTER_ID} colorInterpolationFilters="sRGB">
          <feGaussianBlur stdDeviation="7" />
          <feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 7 -2.6" />
        </filter>
      </svg>

      <div css={S.aura} />
      <img src={fromSrc} alt="" css={[S.artwork, S.layer, S.oldForm]} />
      <img src={toSrc} alt="" css={[S.artwork, S.layer, S.newForm]} />
      <div css={[S.layer, S.silhouettes]}>
        <div
          css={S.morph}
          style={{ filter: `url(#${MORPH_FILTER_ID})` }}
        >
          <img src={fromSrc} alt="" css={[S.artwork, S.layer, S.oldSilhouette]} />
          <img src={toSrc} alt="" css={[S.artwork, S.layer, S.newSilhouette]} />
        </div>
      </div>

      {kind === "evolve" && (
        <>
          {Array.from({ length: SPARK_COUNT }, (_, i) => (
            <span
              key={i}
              css={S.sparkArm}
              style={{ transform: `rotate(${(360 / SPARK_COUNT) * i}deg)` }}
            >
              <span css={S.gatheringSpark} style={{ animationDelay: `${(i % 4) * 90}ms` }} />
              <span css={S.burstSpark} />
            </span>
          ))}
          <div css={S.shockwave} />
        </>
      )}
      <div css={S.flash} />
    </div>
  );
}
