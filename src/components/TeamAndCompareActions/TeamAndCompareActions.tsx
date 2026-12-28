import { css } from "@emotion/react";
import { useNavigate } from "react-router-dom";
import { PokeButton } from "@PokeComponent/ui";
import { useAppTranslation } from "@PokeI18n";
import { useAppDispatch, useAppSelector } from "@PokeStore/hooks";
import {
  addToTeam,
  removeFromTeam,
  TEAM_SIZE,
} from "@PokeStore/slices/teamSlice";

const row = css`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  padding: 0.75rem;
`;

interface Props {
  pokemonName: string;
  onDone?: () => void;
}

/** "Add to team" and "Compare" for one Pokémon. */
export default function TeamAndCompareActions({ pokemonName, onDone }: Props) {
  const { t } = useAppTranslation();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const team = useAppSelector((s) => s.team.names);
  const isOnTeam = team.includes(pokemonName);
  const isFull = team.length >= TEAM_SIZE;

  const teamLabel = isOnTeam
    ? t("LblRemoveFromTeam")
    : isFull
      ? t("LblTeamFull")
      : t("LblAddToTeam");

  return (
    <div css={row}>
      <PokeButton
        variant={isOnTeam ? "dangerOutline" : "primary"}
        size="sm"
        disabled={!isOnTeam && isFull}
        onClick={() => {
          dispatch(
            isOnTeam ? removeFromTeam(pokemonName) : addToTeam(pokemonName)
          );
          onDone?.();
        }}
      >
        {teamLabel}
      </PokeButton>
      <PokeButton
        variant="secondary"
        size="sm"
        onClick={() => navigate(`/compare?a=${encodeURIComponent(pokemonName)}`)}
      >
        {t("LblNavCompare")}
      </PokeButton>
    </div>
  );
}
