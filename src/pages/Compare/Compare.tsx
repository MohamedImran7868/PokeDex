import { Link, useSearchParams } from "react-router-dom";
import PokemonPicker from "@PokeComponent/PokemonPicker";
import { PokeButton } from "@PokeComponent/ui";
import { useAppTranslation } from "@PokeI18n";
import { usePageTitle } from "../../hooks/usePageTitle";
import { STAT_LABEL_KEYS } from "@PokeI18n/config";
import { useGetPokemonByNameQuery } from "@PokeStore/services/pokemonApi";
import * as P from "@PokeTheme/pageHeader";
import type { Pokemon } from "@PokeTypes/pokemon";
import { pokemonArtwork } from "@PokeUtils/spriteUrls";
import { bestAttack, formatMultiplier } from "@PokeUtils/typeChart";
import {
  formatId,
  titleCase,
  typeBgColor,
  typeChipStyles,
  typePillStyles,
  typeSoftBgStyles,
} from "@PokeUtils/typeColors";
import * as S from "./Compare.styles";

type Side = "a" | "b";

const MAX_BASE_STAT = 255;

/** Both choices live in the URL, so a comparison can be shared as a link. */
export default function Compare() {
  const { t } = useAppTranslation();
  usePageTitle(t("LblCompareTitle"));
  const [params, setParams] = useSearchParams();
  const nameA = params.get("a") ?? "";
  const nameB = params.get("b") ?? "";
  const { currentData: a, isError: isErrorA } = useGetPokemonByNameQuery(nameA, {
    skip: !nameA,
  });
  const { currentData: b, isError: isErrorB } = useGetPokemonByNameQuery(nameB, {
    skip: !nameB,
  });

  const choose = (side: Side, name: string) => {
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        next.set(side, name);
        return next;
      },
      { replace: true }
    );
  };

  const swap = () => setParams({ a: nameB, b: nameA }, { replace: true });

  return (
    <div css={P.page}>
      <header css={P.headerRow}>
        <div>
          <h1 css={P.title}>{t("LblCompareTitle")}</h1>
          <p css={P.lead}>{t("LblCompareLead")}</p>
        </div>
        {a && b && (
          <PokeButton variant="secondary" onClick={swap}>
            {t("LblSwapSides")}
          </PokeButton>
        )}
      </header>

      <div css={S.contenders}>
        <Contender
          pokemon={a}
          isMissing={isErrorA}
          onPick={(name) => choose("a", name)}
        />
        <span css={S.versus} aria-hidden>
          VS
        </span>
        <Contender
          pokemon={b}
          isMissing={isErrorB}
          onPick={(name) => choose("b", name)}
        />
      </div>

      {a && b && (
        <>
          <StatDuel a={a} b={b} />
          <Matchup a={a} b={b} />
        </>
      )}
    </div>
  );
}

function Contender({
  pokemon,
  isMissing,
  onPick,
}: {
  pokemon: Pokemon | undefined;
  isMissing: boolean;
  onPick: (name: string) => void;
}) {
  const { t } = useAppTranslation();
  return (
    <section css={S.contender}>
      <PokemonPicker label={t("LblCompareEmpty")} onPick={onPick} />
      {pokemon ? (
        <Link
          key={pokemon.name}
          to={`/pokemon/${pokemon.name}`}
          css={[S.card, typeSoftBgStyles(pokemon.types[0].type.name)]}
        >
          <img
            src={pokemonArtwork(pokemon)}
            alt={pokemon.name}
            css={S.artwork}
          />
          <span css={S.dexNumber}>{formatId(pokemon.id)}</span>
          <h2 css={S.name}>{titleCase(pokemon.name)}</h2>
          <span css={S.types}>
            {pokemon.types.map(({ type }) => (
              <span key={type.name} css={typePillStyles(type.name)}>
                {type.name}
              </span>
            ))}
          </span>
        </Link>
      ) : (
        <div css={S.emptyCard}>
          <div css={S.emptyBall} className="pokeball-bg" />
          {isMissing ? t("LblPokemonNotFound") : t("LblCompareEmpty")}
        </div>
      )}
    </section>
  );
}

function StatDuel({ a, b }: { a: Pokemon; b: Pokemon }) {
  const { t } = useAppTranslation();
  const totalA = a.stats.reduce((sum, s) => sum + s.base_stat, 0);
  const totalB = b.stats.reduce((sum, s) => sum + s.base_stat, 0);
  const colorA = typeBgColor[a.types[0].type.name];
  const colorB = typeBgColor[b.types[0].type.name];

  return (
    <section css={P.panel}>
      <h2 css={P.panelTitle}>{t("LblBaseStats")}</h2>
      <div css={S.duel}>
        {a.stats.map((statA) => {
          const name = statA.stat.name;
          const valueB =
            b.stats.find((s) => s.stat.name === name)?.base_stat ?? 0;
          return (
            <DuelRow
              key={name}
              label={t(STAT_LABEL_KEYS[name as keyof typeof STAT_LABEL_KEYS])}
              a={statA.base_stat}
              b={valueB}
              max={MAX_BASE_STAT}
              colorA={colorA}
              colorB={colorB}
            />
          );
        })}
        <DuelRow
          label={t("LblTotal")}
          a={totalA}
          b={totalB}
          max={Math.max(totalA, totalB)}
          colorA={colorA}
          colorB={colorB}
        />
        <PlainRow
          label={t("LblHeight")}
          a={`${(a.height / 10).toFixed(1)} m`}
          b={`${(b.height / 10).toFixed(1)} m`}
        />
        <PlainRow
          label={t("LblWeight")}
          a={`${(a.weight / 10).toFixed(1)} kg`}
          b={`${(b.weight / 10).toFixed(1)} kg`}
        />
      </div>
    </section>
  );
}

function DuelRow({
  label,
  a,
  b,
  max,
  colorA,
  colorB,
}: {
  label: string;
  a: number;
  b: number;
  max: number;
  colorA: string;
  colorB: string;
}) {
  return (
    <div css={S.duelRow}>
      <span css={S.value(a > b)}>{a}</span>
      <span css={[S.track, S.trackLeft]}>
        <span
          css={S.bar("right")}
          style={{ width: `${(a / max) * 100}%`, background: colorA }}
        />
      </span>
      <span css={S.statLabel}>{label}</span>
      <span css={S.track}>
        <span
          css={S.bar("left")}
          style={{ width: `${(b / max) * 100}%`, background: colorB }}
        />
      </span>
      <span css={S.value(b > a)}>{b}</span>
    </div>
  );
}

function PlainRow({ label, a, b }: { label: string; a: string; b: string }) {
  return (
    <div css={[S.duelRow, S.plainRow]}>
      <span css={S.value(false)}>{a}</span>
      <span css={S.statLabel}>{label}</span>
      <span css={S.value(false)}>{b}</span>
    </div>
  );
}

function Matchup({ a, b }: { a: Pokemon; b: Pokemon }) {
  const { t } = useAppTranslation();
  const typesOf = (p: Pokemon) => p.types.map(({ type }) => type.name);
  const duels = [
    { attacker: a, defender: b },
    { attacker: b, defender: a },
  ];
  return (
    <section css={P.panel}>
      <h2 css={P.panelTitle}>{t("LblTypeMatchup")}</h2>
      <p css={P.hint}>{t("LblMatchupHint")}</p>
      <div css={S.matchups}>
        {duels.map(({ attacker, defender }, i) => {
          const best = bestAttack(typesOf(attacker), typesOf(defender));
          return (
            <div key={i} css={S.matchup}>
              <span css={S.matchupText}>
                {t("LblMatchupLine", {
                  attacker: titleCase(attacker.name),
                  defender: titleCase(defender.name),
                })}
              </span>
              <span css={typeChipStyles(best.type)}>{best.type}</span>
              <strong css={S.multiplier(best.multiplier)}>
                {formatMultiplier(best.multiplier)}
              </strong>
            </div>
          );
        })}
      </div>
    </section>
  );
}
