import { css } from "@emotion/react";
import { colors, radii, shadows, zIndex } from "@PokeTheme/tokens";

export const root = css`
  position: relative;
  width: 100%;
`;

export const list = css`
  position: absolute;
  top: calc(100% + 0.375rem);
  left: 0;
  right: 0;
  z-index: ${zIndex.dropdown};
  margin: 0;
  padding: 0.375rem;
  list-style: none;
  max-height: 20rem;
  overflow-y: auto;
  border-radius: ${radii.xl};
  border: 1px solid ${colors.slate200};
  background: ${colors.surface};
  box-shadow: ${shadows.xl};
`;

export const option = (isHighlighted: boolean) => css`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.125rem 0.75rem 0.125rem 0.25rem;
  border-radius: ${radii.lg};
  cursor: pointer;
  background: ${isHighlighted ? colors.slate100 : "transparent"};
`;

export const empty = css`
  padding: 0.75rem;
  font-size: 0.875rem;
  color: ${colors.slate500};
`;

export const sprite = css`
  width: 2.75rem;
  height: 2.75rem;
  object-fit: contain;
`;

export const name = css`
  flex: 1;
  min-width: 0;
  font-size: 0.875rem;
  font-weight: 600;
`;

export const number = css`
  font-size: 0.8125rem;
  font-weight: 600;
  color: ${colors.slate500};
`;
