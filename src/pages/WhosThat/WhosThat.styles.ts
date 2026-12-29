import { css, keyframes } from "@emotion/react";
import { mq } from "@PokeTheme/media";
import { popIn, pulsing } from "@PokeTheme/motion";
import { colors, radii, shadows } from "@PokeTheme/tokens";

const spin = keyframes`
  to { transform: rotate(360deg); }
`;

export const layout = css`
  display: grid;
  gap: 1rem;

  ${mq.md} {
    grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr);
    gap: 1.5rem;
    align-items: stretch;
  }
`;

/** The same in both themes, so the dark silhouette always stands out. */
export const stage = css`
  position: relative;
  display: grid;
  place-items: center;
  min-height: 17rem;
  overflow: hidden;
  border-radius: ${radii["3xl"]};
  background: radial-gradient(circle, #7ea6ff, ${colors.pokeblue} 75%);
  box-shadow: ${shadows.card};

  &::before {
    content: "";
    position: absolute;
    width: 200%;
    aspect-ratio: 1;
    background: repeating-conic-gradient(
      rgba(255, 255, 255, 0.14) 0 9deg,
      transparent 9deg 18deg
    );
    animation: ${spin} 60s linear infinite;
  }

  ${mq.md} {
    min-height: 28rem;
  }
`;

export const artwork = (isRevealed: boolean, isLoaded: boolean) => css`
  position: relative;
  width: min(70%, 13rem);
  aspect-ratio: 1;
  object-fit: contain;
  opacity: ${isLoaded ? 1 : 0};
  filter: ${isRevealed ? "brightness(1)" : "brightness(0)"};
  ${isRevealed ? popIn : ""}
  /* Hiding again must be instant, or the next answer would show for a moment. */
  transition: ${isRevealed ? "filter 0.5s ease" : "none"};
  user-select: none;
  pointer-events: none;

  ${mq.md} {
    width: min(70%, 22rem);
  }
`;

export const loading = css`
  position: absolute;
  width: 10rem;
  aspect-ratio: 1;
  border-radius: ${radii.full};
  background: rgba(255, 255, 255, 0.3);
  ${pulsing};
`;

export const question = css`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
`;

export const scores = css`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.75rem;
  margin: 0;

  div {
    padding: 0.75rem;
    border-radius: ${radii.xl};
    background: ${colors.slate50};
    text-align: center;
  }

  dt {
    font-size: 0.8125rem;
    font-weight: 600;
    color: ${colors.slate500};
  }

  dd {
    margin: 0;
    font-size: 1.5rem;
    font-weight: 800;
    font-variant-numeric: tabular-nums;
    color: ${colors.slate900};
  }
`;

export const options = css`
  display: grid;
  gap: 0.5rem;
`;

export type OptionState = "open" | "correct" | "wrong" | "dimmed";

const optionColors: Record<OptionState, string> = {
  open: `
    background: ${colors.surface};
    border-color: ${colors.slate200};
    color: ${colors.slate800};
  `,
  correct: `
    background: ${colors.good50};
    border-color: ${colors.good700};
    color: ${colors.good700};
  `,
  wrong: `
    background: ${colors.rose50};
    border-color: ${colors.rose600};
    color: ${colors.rose700};
  `,
  dimmed: `
    background: ${colors.surface};
    border-color: ${colors.slate200};
    color: ${colors.slate500};
  `,
};

export const option = (state: OptionState) => css`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem 1rem;
  border: 2px solid;
  border-radius: ${radii.xl};
  font-size: 1rem;
  font-weight: 700;
  text-align: left;
  cursor: pointer;
  transition:
    background-color 0.15s ease,
    border-color 0.15s ease;
  ${optionColors[state]}

  &:disabled {
    cursor: default;
  }

  &:hover:not(:disabled) {
    border-color: ${colors.slate400};
  }
`;

export const optionKey = css`
  display: none;
  width: 1.5rem;
  font-size: 0.8125rem;
  color: ${colors.slate400};

  /* Only useful with a keyboard. */
  @media (hover: hover) {
    display: inline;
  }
`;

export const verdict = css`
  min-height: 1.5rem;
  margin: 0;
  font-weight: 700;
  color: ${colors.slate800};

  a {
    color: ${colors.accent};
  }
`;

export const actions = css`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
`;
