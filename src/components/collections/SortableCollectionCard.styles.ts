import { css } from "@emotion/react";

export const sortableRoot = css`
  position: relative;
  touch-action: none;
  cursor: grab;

  &:active {
    cursor: grabbing;
  }
`;
