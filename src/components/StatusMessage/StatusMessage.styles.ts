import { css } from "@emotion/react";
import { colors, radii } from "@PokeTheme/tokens";

export const root = css`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 4rem 1rem;
  border-radius: ${radii["3xl"]};
  border: 1px dashed ${colors.slate300};
  background: ${colors.surface};
  text-align: center;
`;

export const ball = (isError: boolean) => css`
  width: 4.5rem;
  height: 4.5rem;
  margin-bottom: 1.25rem;
  border: 2px solid ${colors.ink};
  border-radius: ${radii.full};
  opacity: ${isError ? 0.4 : 0.8};
  ${isError ? "filter: grayscale(1);" : ""}
`;

export const title = css`
  margin: 0;
  font-size: 1.125rem;
  font-weight: 700;
  color: ${colors.slate900};
`;

export const hint = css`
  margin: 0.375rem 0 0;
  max-width: 32rem;
  color: ${colors.slate500};
`;

export const action = css`
  margin-top: 1.25rem;
`;
