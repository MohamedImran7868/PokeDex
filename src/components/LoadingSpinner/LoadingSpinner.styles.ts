import { css } from "@emotion/react";
import { colors, shadows } from "@PokeTheme/tokens";

export const wrap = css`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  padding: 4rem 1rem;
`;

export const ball = css`
  position: relative;
  width: 4rem;
  height: 4rem;
  border-radius: 9999px;
  border: 2px solid ${colors.slate900};
  box-shadow: ${shadows.md};
`;

export const label = css`
  margin: 0;
  font-size: 0.875rem;
  font-weight: 600;
  color: ${colors.slate500};
`;
