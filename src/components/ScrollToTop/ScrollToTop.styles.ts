import { css } from "@emotion/react";
import { colors, fonts, radii, shadows } from "@PokeTheme/tokens";
import { mq } from "@PokeTheme/media";

export const fab = css`
  position: fixed;
  right: 1rem;
  bottom: 1.25rem;
  z-index: 40;
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.125rem;
  width: 3rem;
  height: 3rem;
  border: none;
  border-radius: ${radii.full};
  background: ${colors.pokered};
  color: ${colors.white};
  box-shadow: ${shadows.md};
  cursor: pointer;
  transition:
    transform 0.15s ease,
    background-color 0.15s ease,
    box-shadow 0.15s ease;

  &:hover {
    background: ${colors.pokered2};
    transform: translateY(-2px);
    box-shadow: ${shadows.xl};
  }

  &:active {
    transform: translateY(0);
  }

  ${mq.sm} {
    right: 1.5rem;
    bottom: 1.5rem;
    width: 3.25rem;
    height: 3.25rem;
  }
`;

export const label = css`
  font-family: ${fonts.display};
  font-size: 0.75rem;
  letter-spacing: 0.12em;
  line-height: 1;
`;
