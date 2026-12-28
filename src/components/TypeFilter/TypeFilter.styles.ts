import { css } from "@emotion/react";
import { readableTextOn } from "@PokeTheme/colorUtils";
import { colors, radii } from "@PokeTheme/tokens";
import { mq } from "@PokeTheme/media";

export const row = css`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  max-width: 100%;

  /* One swipeable line on phones, so the cards stay near the top. */
  overflow-x: auto;
  scrollbar-width: none;
  padding: 0.25rem 0;

  & > * {
    flex-shrink: 0;
  }

  ${mq.sm} {
    flex-wrap: wrap;
    overflow-x: visible;
  }
`;

export const label = css`
  font-size: 0.8125rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: ${colors.slate500};
  margin-right: 0.25rem;
`;

export const typeBtn = (bg: string, isActive: boolean) => css`
  padding: 0.25rem 0.75rem;
  border-radius: ${radii.full};
  font-size: 0.8125rem;
  font-weight: 600;
  text-transform: capitalize;
  color: ${readableTextOn(bg, colors.slate900)};
  background-color: ${bg};
  border: 1px solid transparent;
  cursor: pointer;
  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.06);
  transition:
    transform 0.15s ease,
    opacity 0.15s ease,
    box-shadow 0.15s ease;

  ${isActive
    ? `
    box-shadow: 0 0 0 2px ${colors.white}, 0 0 0 4px ${colors.slate700};
    transform: scale(1.05);
  `
    : `
    opacity: 0.85;
    &:hover {
      opacity: 1;
      transform: scale(1.05);
    }
  `}
`;

export const clearBtn = css`
  margin-left: 0.25rem;
  padding: 0.25rem 0.75rem;
  border-radius: ${radii.full};
  font-size: 0.8125rem;
  font-weight: 600;
  color: ${colors.slate600};
  border: 1px solid ${colors.slate300};
  background: ${colors.white};
  cursor: pointer;
  transition: background-color 0.15s ease;

  &:hover {
    background: ${colors.slate100};
  }
`;
