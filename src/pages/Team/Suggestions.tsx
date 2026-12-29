import { useMemo } from "react";
import { Link } from "react-router-dom";
import AnimatedSprite from "@PokeComponent/AnimatedSprite";
import { PokeButton } from "@PokeComponent/ui";
import { useAppTranslation } from "@PokeI18n";
import { useAppDispatch } from "@PokeStore/hooks";
import { addToTeam } from "@PokeStore/slices/teamSlice";
import * as P from "@PokeTheme/pageHeader";
import type { Pokemon } from "@PokeTypes/pokemon";
import { suggestTeammates } from "@PokeUtils/teamSuggestions";
import { titleCase, typePillStyles } from "@PokeUtils/typeColors";
import * as S from "./Team.styles";

const SUGGESTION_COUNT = 6;

/** Teammates that resist what the current team is weak to. */
export default function Suggestions({ members }: { members: Pokemon[] }) {
  const { t } = useAppTranslation();
  const dispatch = useAppDispatch();
  const suggestions = useMemo(
    () =>
      suggestTeammates(
        members.map((m) => m.types.map(({ type }) => type.name)),
        members.map((m) => m.name),
        SUGGESTION_COUNT
      ),
    [members]
  );
  if (suggestions.length === 0) return null;

  return (
    <section css={P.panel}>
      <h2 css={P.panelTitle}>{t("LblSuggestions")}</h2>
      <p css={P.hint}>{t("LblSuggestionsHint")}</p>
      <ul css={S.suggestions}>
        {suggestions.map(({ pokemon, covers }) => (
          <li key={pokemon.name} css={S.suggestion}>
            <Link to={`/pokemon/${pokemon.name}`} css={S.suggestionLink}>
              <span css={S.suggestionSprite}>
                <AnimatedSprite pokemon={pokemon} />
              </span>
              <span css={S.slotName}>{titleCase(pokemon.species)}</span>
            </Link>
            <span css={S.slotTypes}>
              {pokemon.types.map((type) => (
                <span key={type} css={typePillStyles(type)}>
                  {type}
                </span>
              ))}
            </span>
            <p css={S.covers}>
              {t("LblResists")}: <strong>{covers.map(titleCase).join(", ")}</strong>
            </p>
            <PokeButton
              size="sm"
              variant="secondary"
              aria-label={`${t("LblAddToTeam")}: ${titleCase(pokemon.species)}`}
              onClick={() => dispatch(addToTeam(pokemon.name))}
            >
              {t("LblAddToTeam")}
            </PokeButton>
          </li>
        ))}
      </ul>
    </section>
  );
}
