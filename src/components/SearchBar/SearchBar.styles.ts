import { css } from "@emotion/react";
import { mq } from "@PokeTheme/media";

export const flex1 = css`
  flex: 1;
  min-width: 0;
`;

export const row = css`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;

  ${mq.sm} {
    flex-direction: row;
  }
`;

export const searchIcon = css`
  width: 1.25rem;
  height: 1.25rem;
`;

export const selectStretch = css`
  ${mq.sm} {
    min-width: 14rem;
  }
`;
