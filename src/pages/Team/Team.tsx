import { Link } from "react-router-dom";
import AnimatedSprite from "@PokeComponent/AnimatedSprite";
import PokemonPicker from "@PokeComponent/PokemonPicker";
import { PokeButton, PokeStatBar } from "@PokeComponent/ui";
import { useAppTranslation } from "@PokeI18n";
import { usePageTitle } from "../../hooks/usePageTitle";
import { usePokemonSummary } from "../../hooks/usePokemonSummary";
import { STAT_LABEL_KEYS } from "@PokeI18n/config";
import { useAppDispatch, useAppSelector } from "@PokeStore/hooks";
import {
  addToTeam,
  clearTeam,
  removeFromTeam,
  TEAM_SIZE,
} from "@PokeStore/slices/teamSlice";
import * as P from "@PokeTheme/pageHeader";
import type { Pokemon } from "@PokeTypes/pokemon";
import { formatMultiplier, teamDefense } from "@PokeUtils/typeChart";
import {
  statBarColor,
  titleCase,
  typeChipStyles,
  typePillStyles,
  typeSoftBgStyles,
} from "@PokeUtils/typeColors";
import Suggestions from "./Suggestions";
import * as S from "./Team.styles";
import { useTeamMembers } from "./useTeamMembers";

export default function Team() {
  const { t } = useAppTranslation();
  usePageTitle(t("LblTeamTitle"));
  const dispatch = useAppDispatch();
  const names = useAppSelector((s) => s.team.names);
  const members = useTeamMembers(names);
  const isFull = names.length >= TEAM_SIZE;

  return (
    <div css={P.page}>
      <header css={P.headerRow}>
        <div>
          <h1 css={P.title}>{t("LblTeamTitle")}</h1>
          <p css={P.lead}>{t("LblTeamLead")}</p>
        </div>
        {names.length > 0 && (
          <PokeButton variant="secondary" onClick={() => dispatch(clearTeam())}>
            {t("LblClearAll")}
          </PokeButton>
        )}
      </header>

      <div css={S.pickerRow}>
        <PokemonPicker
          label={isFull ? t("LblTeamFull") : t("LblAddToTeam")}
          onPick={(name) => dispatch(addToTeam(name))}
          exclude={names}
          disabled={isFull}
        />
        <span css={S.count}>{t("LblTeamCount", { count: names.length })}</span>
      </div>

      <div css={S.slots}>
        {names.map((name) => (
          <TeamSlot
            key={name}
            name={name}
            onRemove={() => dispatch(removeFromTeam(name))}
          />
        ))}
        {Array.from({ length: TEAM_SIZE - names.length }, (_, i) => (
          <div key={i} css={S.emptySlot}>
            <div css={S.emptyBall} className="pokeball-bg" />
            {t("LblEmptySlot")}
          </div>
        ))}
      </div>

      {members.length > 0 && !isFull && <Suggestions members={members} />}
      {members.length > 0 && <TeamAnalysis members={members} />}
    </div>
  );
}

function TeamSlot({ name, onRemove }: { name: string; onRemove: () => void }) {
  const { t } = useAppTranslation();
  const { pokemon } = usePokemonSummary(name);
  return (
    <div css={[S.slot, pokemon && typeSoftBgStyles(pokemon.types[0])]}>
      <Link to={`/pokemon/${name}`} css={S.slotLink}>
        <span css={S.sprite}>{pokemon && <AnimatedSprite pokemon={pokemon} />}</span>
        <span css={S.slotName}>{titleCase(name)}</span>
        <span css={S.slotTypes}>
          {pokemon?.types.map((type) => (
            <span key={type} css={typePillStyles(type)}>
              {type}
            </span>
          ))}
        </span>
      </Link>
      <button
        type="button"
        css={S.removeBtn}
        onClick={onRemove}
        aria-label={t("LblAriaRemovePokemon", { name: titleCase(name) })}
      >
        ×
      </button>
    </div>
  );
}

function TeamAnalysis({ members }: { members: Pokemon[] }) {
  const { t } = useAppTranslation();
  const rows = teamDefense(
    members.map((m) => m.types.map(({ type }) => type.name))
  );
  const threats = rows.filter((r) => r.weak >= 2 && r.weak > r.resist);

  return (
    <>
      <section css={P.panel}>
        <h2 css={P.panelTitle}>{t("LblTeamWeakTo")}</h2>
        {threats.length === 0 ? (
          <p css={P.lead}>{t("LblTeamNoWeakness")}</p>
        ) : (
          <ul css={S.threats}>
            {threats.map((r) => (
              <li key={r.type} css={S.threat}>
                <span css={typeChipStyles(r.type)}>{r.type}</span>
                <span>{t("LblTeamWeakCount", { count: r.weak })}</span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <div css={S.analysis}>
        <section css={P.panel}>
          <h2 css={P.panelTitle}>{t("LblDefenseChart")}</h2>
          <p css={P.hint}>{t("LblDefenseHint")}</p>
          <div css={S.tableScroll}>
            <table css={S.table}>
              <thead>
                <tr>
                  <th scope="col">{t("LblAttackType")}</th>
                  {members.map((m) => (
                    <th key={m.name} scope="col" title={titleCase(m.name)}>
                      <img
                        src={m.sprites.front_default ?? ""}
                        alt={titleCase(m.name)}
                        css={S.headSprite}
                      />
                    </th>
                  ))}
                  <th scope="col">{t("LblWeak")}</th>
                  <th scope="col">{t("LblResist")}</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.type}>
                    <th scope="row">
                      <span css={typePillStyles(r.type)}>{r.type}</span>
                    </th>
                    {r.multipliers.map((m, i) => (
                      <td key={members[i].name}>
                        <span css={S.cell(m)}>
                          {m === 1 ? "·" : formatMultiplier(m)}
                        </span>
                      </td>
                    ))}
                    <td>{r.weak}</td>
                    <td>{r.resist}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section css={P.panel}>
          <h2 css={P.panelTitle}>{t("LblAverageStats")}</h2>
          <div css={S.stats}>
            {members[0].stats.map(({ stat }) => {
              const total = members.reduce(
                (sum, m) =>
                  sum +
                  (m.stats.find((s) => s.stat.name === stat.name)?.base_stat ?? 0),
                0
              );
              const average = Math.round(total / members.length);
              return (
                <div key={stat.name}>
                  <div css={S.statHead}>
                    <span>
                      {t(STAT_LABEL_KEYS[stat.name as keyof typeof STAT_LABEL_KEYS])}
                    </span>
                    <strong>{average}</strong>
                  </div>
                  <PokeStatBar
                    percent={(average / 200) * 100}
                    fillColor={statBarColor(average)}
                  />
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </>
  );
}
