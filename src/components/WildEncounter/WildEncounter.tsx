import {
  useEffect,
  useRef,
  type CSSProperties,
  type MouseEvent,
} from "react";
import CryButton from "@PokeComponent/CryButton";
import { PokeButton, PokeLink } from "@PokeComponent/ui";
import { useAppTranslation } from "@PokeI18n";
import { STAT_LABEL_KEYS } from "@PokeI18n/config";
import { colors } from "@PokeTheme/tokens";
import type { Pokemon } from "@PokeTypes/pokemon";
import { pokemonArtwork, pokemonCry } from "@PokeUtils/spriteUrls";
import { statBarColor, titleCase, typeChipStyles } from "@PokeUtils/typeColors";
import PokeBall from "./PokeBall";
import { useEncounter } from "./useEncounter";
import * as S from "./WildEncounter.styles";

const SPARK_COUNT = 14;
const MAX_STAT = 200;

/** Everything a click may land on without closing the pop-up. */
const CONTENT = "[data-content]";

/** A Poké Ball that shakes, bursts open and reveals a random Pokémon over the page. */
export default function WildEncounter({ onClose }: { onClose: () => void }) {
  const { t } = useAppTranslation();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { entry, isShiny, phase, again } = useEncounter();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  const close = () => dialogRef.current?.close();
  const closeFromOutside = (e: MouseEvent) => {
    if (e.target instanceof Element && !e.target.closest(CONTENT)) close();
  };

  return (
    <dialog
      ref={dialogRef}
      css={S.dialog}
      aria-label={t("LblSurprise")}
      onClose={onClose}
      onClick={closeFromOutside}
    >
      <button
        type="button"
        css={S.closeBtn}
        aria-label={t("LblClose")}
        onClick={close}
      >
        ×
      </button>

      <div css={S.stage}>
        {phase.name === "shaking" && (
          <div key={entry.id} css={S.waiting}>
            <div css={S.drop} data-content>
              <PokeBall css={S.shakingBall} />
            </div>
            <p css={S.waitingText} role="status">
              {t("LblSurpriseWaiting")}
            </p>
          </div>
        )}

        {phase.name === "escaped" && (
          <div css={S.waiting} data-content>
            <p css={S.waitingText} role="alert">
              {t("LblSurpriseEscaped")}
            </p>
            <PokeButton onClick={again}>{t("LblSurpriseAgain")}</PokeButton>
          </div>
        )}

        {phase.name === "revealed" && (
          <Reveal
            pokemon={phase.pokemon}
            displayName={titleCase(entry.species)}
            isSpecial={entry.isSpecial}
            isShiny={isShiny}
            onAgain={again}
          />
        )}
      </div>
    </dialog>
  );
}

function Reveal({
  pokemon,
  displayName,
  isSpecial,
  isShiny,
  onAgain,
}: {
  pokemon: Pokemon;
  displayName: string;
  isSpecial: boolean;
  isShiny: boolean;
  onAgain: () => void;
}) {
  const { t } = useAppTranslation();
  const isRare = isSpecial || isShiny;
  const primaryType = pokemon.types[0]?.type.name ?? "normal";
  const style = {
    "--find-color": isRare ? colors.pokeyellow : colors.types[primaryType],
  } as CSSProperties;

  const announcement = isShiny
    ? t("LblSurpriseShiny")
    : isSpecial
      ? t("LblSurpriseLegendary")
      : t("LblSurpriseWild");

  return (
    <div css={S.reveal} style={style}>
      <p css={S.announcement(isRare)} data-content>
        {announcement}
      </p>

      <div css={S.scene}>
        <div css={S.art}>
          <div css={S.rays} />
          <PokeBall css={S.openingBall} />
          <div css={S.flashLight} />
          {Array.from({ length: SPARK_COUNT }, (_, i) => (
            <span
              key={i}
              css={S.sparkArm}
              style={{ transform: `rotate(${(360 / SPARK_COUNT) * i}deg)` }}
            >
              <svg
                viewBox="0 0 24 24"
                css={S.spark}
                style={{ "--reach": i % 2 ? "-15rem" : "-10rem" } as CSSProperties}
                aria-hidden
              >
                <path d="M12 0l2.4 9.6L24 12l-9.6 2.4L12 24l-2.4-9.6L0 12l9.6-2.4z" />
              </svg>
            </span>
          ))}
          <div css={S.floating}>
            <img
              src={pokemonArtwork(pokemon, isShiny)}
              alt={displayName}
              css={S.artwork}
              data-content
            />
          </div>
        </div>

        <ul css={S.stats}>
          {pokemon.stats.map(({ stat, base_stat }, i) => (
            <li
              key={stat.name}
              css={S.stat}
              style={{ animationDelay: `${1000 + i * 110}ms` }}
              data-content
            >
              <span css={S.statLabel}>
                {t(STAT_LABEL_KEYS[stat.name as keyof typeof STAT_LABEL_KEYS])}
              </span>
              <span css={S.statValue}>{base_stat}</span>
              <span css={S.statBar}>
                <span
                  style={{
                    width: `${Math.min(100, (base_stat / MAX_STAT) * 100)}%`,
                    background: statBarColor(base_stat),
                  }}
                />
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div css={S.caption} data-content>
        <h2 css={S.name} role="status">
          {displayName}
        </h2>
        <div css={S.row}>
          {pokemon.types.map(({ type }) => (
            <span key={type.name} css={typeChipStyles(type.name)}>
              {type.name}
            </span>
          ))}
        </div>
        <div css={S.row}>
          <PokeButton size="sm" onClick={onAgain}>
            {t("LblSurpriseAgain")}
          </PokeButton>
          <CryButton src={pokemon.cries.latest ?? pokemonCry(pokemon.id)} />
          <PokeLink
            to={`/pokemon/${pokemon.name}`}
            css={{ color: colors.white, padding: "0.375rem 0.5rem" }}
          >
            {t("LblSurpriseDetails")}
          </PokeLink>
        </div>
      </div>
    </div>
  );
}
