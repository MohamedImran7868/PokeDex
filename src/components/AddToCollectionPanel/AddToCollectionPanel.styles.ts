import { css } from "@emotion/react";
import { colors, radii } from "@PokeTheme/tokens";

export const root = css`
  padding: 0.5rem;
  min-width: 13.75rem;
  max-width: min(100vw - 2rem, 17.5rem);
`;

export const listScroll = css`
  max-height: 9rem;
  overflow-y: auto;
  margin-bottom: 0.5rem;
`;

export const listBtn = css`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  padding: 0.375rem 0.5rem;
  border-radius: ${radii.lg};
  border: none;
  background: transparent;
  text-align: left;
  font-size: 0.875rem;
  font-weight: 500;
  color: ${colors.slate800};
  cursor: pointer;
  transition: background-color 0.15s ease;

  &:hover {
    background: ${colors.slate100};
  }
`;

export const nameTruncate = css`
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

export const mark = (inCol: boolean) => css`
  font-size: 0.8125rem;
  font-weight: 700;
  flex-shrink: 0;
  color: ${inCol ? colors.accent : colors.slate300};
`;

export const emptyHint = css`
  font-size: 0.8125rem;
  color: ${colors.slate500};
  padding: 0 0.5rem 0.5rem;
  margin: 0;
`;

export const form = css`
  border-top: 1px solid ${colors.slate100};
  padding-top: 0.5rem;
`;

export const srOnly = css`
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
`;

export const formRow = css`
  display: flex;
  gap: 0.375rem;
  padding: 0 0.25rem;
`;

export const tinyInput = css`
  flex: 1;
  min-width: 0;
  font-size: 0.8125rem;
  border-radius: ${radii.lg};
  border: 1px solid ${colors.slate200};
  padding: 0.375rem 0.5rem;
  font-family: inherit;
  color: inherit;
  background: ${colors.surface};

  &:focus {
    outline: none;
    box-shadow: 0 0 0 2px rgba(238, 21, 21, 0.22);
  }
`;

export const tinyBtn = css`
  padding: 0.375rem 0.625rem;
  border-radius: ${radii.lg};
  background: ${colors.pokered};
  color: ${colors.white};
  font-size: 0.8125rem;
  font-weight: 700;
  border: none;
  flex-shrink: 0;
  cursor: pointer;
  transition: background-color 0.15s ease;

  &:hover {
    background: ${colors.pokered2};
  }
`;
