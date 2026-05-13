import { css } from "@emotion/react";
import { colors, radii, shadows } from "@PokeTheme/tokens";

export const root = css`
  position: relative;
`;

export const menuIcon = css`
  width: 1rem;
  height: 1rem;
  display: block;
`;

export const popover = (z: number) => css`
  position: absolute;
  bottom: 100%;
  right: 0;
  margin-bottom: 0.375rem;
  z-index: ${z};
  width: min(calc(100vw - 2rem), 280px);
  border-radius: ${radii.xl};
  background: ${colors.white};
  border: 1px solid ${colors.slate200};
  box-shadow: ${shadows.xl};
  overflow: hidden;
`;

export const popoverHeader = css`
  padding: 0.5rem 0.75rem;
  background: ${colors.slate50};
  border-bottom: 1px solid ${colors.slate100};
`;

export const popoverHeaderText = css`
  margin: 0;
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: ${colors.slate500};
`;

export const popoverSection = css`
  border-bottom: 1px solid ${colors.slate100};
`;

export const sectionTitle = css`
  margin: 0;
  font-size: 0.75rem;
  font-weight: 600;
  color: ${colors.slate700};
  padding: 0.5rem 0.75rem 0.25rem;
`;
