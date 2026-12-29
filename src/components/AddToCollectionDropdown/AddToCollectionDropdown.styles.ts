import { css } from "@emotion/react";
import { colors, radii, shadows } from "@PokeTheme/tokens";

export const root = css`
  position: relative;
`;

export const icon = css`
  width: 1rem;
  height: 1rem;
  flex-shrink: 0;
  transition: transform 0.2s ease;
`;

export const chevronOpen = css`
  transform: rotate(180deg);
`;

export const dropdown = (z: number) => css`
  position: absolute;
  top: 100%;
  right: 0;
  margin-top: 0.375rem;
  z-index: ${z};
  border-radius: ${radii.xl};
  background: ${colors.surface};
  border: 1px solid ${colors.slate200};
  box-shadow: ${shadows.xl};
  overflow: hidden;
  min-width: 16.25rem;
`;
