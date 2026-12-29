import { css, keyframes } from "@emotion/react";
import { PokeButton } from "@PokeComponent/ui";
import { useAppTranslation } from "@PokeI18n";
import { useCry } from "./useCry";

const throb = keyframes`
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.25); }
`;

const icon = (isPlaying: boolean) => css`
  width: 1rem;
  height: 1rem;
  ${isPlaying
    ? css`
        animation: ${throb} 0.4s ease-in-out infinite;
      `
    : ""}
`;

/** Plays a Pokémon's cry. */
export default function CryButton({ src }: { src: string }) {
  const { t } = useAppTranslation();
  const { status, play } = useCry(src);

  return (
    <PokeButton variant="secondary" size="sm" onClick={() => void play()}>
      <svg
        viewBox="0 0 24 24"
        css={icon(status === "playing")}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        <path d="M11 5 6 9H3v6h3l5 4zM15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" />
      </svg>
      <span role="status">
        {status === "failed" ? t("LblCryFailed") : t("LblPlayCry")}
      </span>
    </PokeButton>
  );
}
