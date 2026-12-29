import { useMemo, useState } from "react";
import { PokeButton, PokeSelect } from "@PokeComponent/ui";
import { useAppTranslation } from "@PokeI18n";
import { DAMAGE_CLASS_LABEL_KEYS, MOVE_METHOD_LABEL_KEYS } from "@PokeI18n/config";
import type { PokemonMove } from "@PokeTypes/pokemon";
import { movesByGame, type LearnedMove } from "@PokeUtils/moves";
import { titleCase, typePillStyles } from "@PokeUtils/typeColors";
import * as D from "./PokemonDetail.styles";
import * as S from "./MovesPanel.styles";

const LEVEL_UP = "level-up";

/** Every move a Pokémon can learn, by game and by how it learns them. */
export default function MovesPanel({ moves }: { moves: PokemonMove[] }) {
  const { t } = useAppTranslation();
  const games = useMemo(() => movesByGame(moves), [moves]);
  // Both choices survive evolving, as long as the new form has them too.
  const [chosenGame, setChosenGame] = useState<string | null>(null);
  const [chosenMethod, setChosenMethod] = useState(LEVEL_UP);

  const game =
    games.find((g) => g.game === chosenGame) ??
    games.find((g) => g.byMethod.has(LEVEL_UP)) ??
    games[0];
  if (!game) return null;

  const methods = [...game.byMethod.keys()];
  const method = methods.includes(chosenMethod) ? chosenMethod : methods[0];

  const methodLabel = (name: string) => {
    const key = MOVE_METHOD_LABEL_KEYS[name as keyof typeof MOVE_METHOD_LABEL_KEYS];
    return key ? t(key) : titleCase(name);
  };

  return (
    <section css={D.panel}>
      <div css={S.head}>
        <h2 css={D.panelTitle}>{t("LblMoves")}</h2>
        <PokeSelect
          aria-label={t("LblGame")}
          value={game.game}
          onChange={(e) => setChosenGame(e.target.value)}
        >
          {games.map((g) => (
            <option key={g.game} value={g.game}>
              {g.label}
            </option>
          ))}
        </PokeSelect>
      </div>

      <div css={S.methods} role="group" aria-label={t("LblMoves")}>
        {methods.map((name) => (
          <PokeButton
            key={name}
            size="sm"
            variant={name === method ? "toggleOn" : "toggleOff"}
            aria-pressed={name === method}
            onClick={() => setChosenMethod(name)}
          >
            {methodLabel(name)} ({game.byMethod.get(name)?.length})
          </PokeButton>
        ))}
      </div>

      <MovesTable
        key={`${game.game} ${method}`}
        moves={game.byMethod.get(method) ?? []}
        showLevel={method === LEVEL_UP}
      />
      <p css={S.hint}>{t("LblMovesHint")}</p>
    </section>
  );
}

function MovesTable({
  moves,
  showLevel,
}: {
  moves: LearnedMove[];
  showLevel: boolean;
}) {
  const { t } = useAppTranslation();
  return (
    <div css={S.scroll} tabIndex={0} role="region" aria-label={t("LblMoves")}>
      <table css={S.table}>
        <thead>
          <tr>
            {showLevel && <th scope="col">{t("LblMoveLevel")}</th>}
            <th scope="col">{t("LblMove")}</th>
            <th scope="col">{t("LblMoveType")}</th>
            <th scope="col" css={S.wideOnly}>{t("LblMoveCategory")}</th>
            <th scope="col" css={S.number}>{t("LblMovePower")}</th>
            <th scope="col" css={[S.number, S.wideOnly]}>{t("LblMoveAccuracy")}</th>
            <th scope="col" css={[S.number, S.wideOnly]}>PP</th>
          </tr>
        </thead>
        <tbody>
          {moves.map(({ name, level, details }) => {
            const category =
              details && t(DAMAGE_CLASS_LABEL_KEYS[details.damageClass]);
            const accuracy = details?.accuracy ? `${details.accuracy}%` : "—";
            return (
              <tr key={`${name} ${level}`}>
                {showLevel && (
                  <td>{level === 0 ? t("LblMoveOnEvolving") : level}</td>
                )}
                <th scope="row">
                  {titleCase(name)}
                  {details && (
                    <span css={S.phoneDetails}>
                      {category} · {t("LblMoveAccuracy")} {accuracy} · PP{" "}
                      {details.pp ?? "—"}
                    </span>
                  )}
                </th>
                <td>
                  {details && (
                    <span css={typePillStyles(details.type)}>{details.type}</span>
                  )}
                </td>
                <td css={S.wideOnly}>{category ?? "—"}</td>
                <td css={S.number}>{details?.power ?? "—"}</td>
                <td css={[S.number, S.wideOnly]}>{accuracy}</td>
                <td css={[S.number, S.wideOnly]}>{details?.pp ?? "—"}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
