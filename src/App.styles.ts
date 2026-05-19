import { css } from "@emotion/react";
import { colors } from "@PokeTheme/tokens";
import { mq } from "@PokeTheme/media";
import { pokeCardWidthVars } from "@PokeTheme/pokeGridTokens";

export const appRoot = css`
  min-height: 100%;
  display: flex;
  flex-direction: column;
`;

export const main = css`
  ${pokeCardWidthVars};
  flex: 1;
  width: 100%;
  max-width: 80rem;
  margin-left: auto;
  margin-right: auto;
  padding: 1.5rem 1rem;

  ${mq.sm} {
    padding-left: 1.5rem;
    padding-right: 1.5rem;
  }
`;

export const footer = css`
  border-top: 1px solid ${colors.slate200};
  background: ${colors.white};
`;

export const footerInner = css`
  max-width: 80rem;
  margin-left: auto;
  margin-right: auto;
  padding: 1rem 1rem;
  text-align: center;
  font-size: 0.75rem;
  color: ${colors.slate500};

  ${mq.sm} {
    padding-left: 1.5rem;
    padding-right: 1.5rem;
  }
`;

export const footerLink = css`
  font-weight: 600;
  color: ${colors.pokered};
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
`;
