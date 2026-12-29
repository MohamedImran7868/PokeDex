import { css, keyframes } from "@emotion/react";
import { colors } from "@PokeTheme/tokens";
import { pageColumn } from "@PokeTheme/layout";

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

const slideIn = keyframes`
  from { opacity: 0; transform: translateY(18px); }
`;

/* No scaling: on a long list that would swing the cards in view by a whole screen. */
export const routeEnter = css`
  animation: ${slideIn} 0.45s cubic-bezier(0.2, 0.8, 0.3, 1) backwards;
`;
