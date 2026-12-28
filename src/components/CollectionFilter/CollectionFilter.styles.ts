import { css } from "@emotion/react";
import { colors, radii } from "@PokeTheme/tokens";
export const row = css`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
  min-width: 0;
`;

export const label = css`
  font-size: 0.8125rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: ${colors.slate500};
  flex-shrink: 0;
`;

export const select = css`
  max-width: min(100%, 13.75rem);
  font-size: 0.8125rem;
  font-weight: 600;
  border-radius: ${radii.sm};
  border: 1px solid ${colors.slate200};
  background: ${colors.white};
  padding: 0.375rem 0.625rem;
  color: ${colors.slate800};
  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04);

  &:focus {
    outline: none;
    box-shadow: 0 0 0 2px rgba(238, 21, 21, 0.22);
  }
`;
