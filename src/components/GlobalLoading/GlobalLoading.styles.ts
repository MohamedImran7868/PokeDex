import { css } from "@emotion/react";
import { colors, shadows } from "@PokeTheme/tokens";

export const overlay = css`
  position: fixed;
  inset: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: none;
  background: rgba(248, 250, 252, 0.35);
  backdrop-filter: blur(1px);
`;

export const ball = css`
  width: 4.5rem;
  height: 4.5rem;
  border-radius: 9999px;
  border: 2px solid ${colors.slate900};
  box-shadow: ${shadows.xl};
`;
