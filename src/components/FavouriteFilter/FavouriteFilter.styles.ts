import { css } from "@emotion/react";
import { colors, radii } from "@PokeTheme/tokens";

export const row = css`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
`;

export const label = css`
  font-size: 0.8125rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: ${colors.slate500};
  margin-right: 0.25rem;
`;

export const heart = css`
  width: 0.875rem;
  height: 0.875rem;
`;

export const toggle = (active: boolean) => css`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.25rem 0.75rem;
  border-radius: ${radii.full};
  font-size: 0.8125rem;
  font-weight: 600;
  border: 1px solid
    ${active ? colors.pokered : colors.slate200};
  cursor: pointer;
  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04);
  transition:
    background-color 0.15s ease,
    color 0.15s ease,
    box-shadow 0.15s ease;

  ${active
    ? `
    background: ${colors.pokered};
    color: ${colors.white};
    box-shadow: 0 0 0 2px rgba(15, 23, 42, 0.1);
  `
    : `
    background: ${colors.white};
    color: ${colors.slate700};
    &:hover {
      background: ${colors.slate50};
    }
  `}
`;

export const countMini = (active: boolean) => css`
  min-width: 1.125rem;
  height: 1.125rem;
  padding: 0 0.25rem;
  border-radius: ${radii.full};
  font-size: 0.75rem;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  display: inline-flex;
  align-items: center;
  justify-content: center;

  ${active
    ? `
    background: rgba(255, 255, 255, 0.2);
    color: ${colors.white};
  `
    : `
    background: ${colors.pokeyellow};
    color: ${colors.slate900};
  `}
`;
