import { css } from "@emotion/react";
import { colors } from "@PokeTheme/tokens";
import { pageColumn } from "@PokeTheme/layout";
import { riseIn } from "@PokeTheme/motion";

export const appRoot = css`
  min-height: 100%;
  display: flex;
  flex-direction: column;
`;

export const main = css`
  ${pageColumn};
  flex: 1;
  padding-top: 1.5rem;
  padding-bottom: 1.5rem;
`;

export const footer = css`
  border-top: 1px solid ${colors.slate200};
  background: ${colors.surface};
`;

export const footerInner = css`
  ${pageColumn};
  padding-top: 1rem;
  padding-bottom: 1rem;
  text-align: center;
  font-size: 0.8125rem;
  color: ${colors.slate500};
`;

export const footerLink = css`
  font-weight: 600;
  color: ${colors.accent};
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
`;

export const routeEnter = riseIn;
