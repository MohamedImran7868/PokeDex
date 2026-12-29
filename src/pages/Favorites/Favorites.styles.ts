import { css } from "@emotion/react";
import { colors, fonts } from "@PokeTheme/tokens";
import { mq } from "@PokeTheme/media";

export const page = css`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

export const header = css`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
`;

export const kicker = css`
  font-family: ${fonts.display};
  font-size: 0.75rem;
  letter-spacing: 0.2em;
  color: ${colors.accent};
  margin: 0 0 0.5rem;
`;

export const title = css`
  margin: 0;
  font-size: 1.875rem;
  font-weight: 800;
  color: ${colors.slate900};

  ${mq.sm} {
    font-size: 2.25rem;
  }
`;

export const subtitle = css`
  margin: 0.25rem 0 0;
  font-size: 0.875rem;
  color: ${colors.slate500};
`;
