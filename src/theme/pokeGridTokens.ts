import { css } from "@emotion/react";
import { mq } from "@PokeTheme/media";

/** Fits as many cards as the space allows: two on a phone, ten or so on a wide desktop. */
export const pokeCardGrid = css`
  display: grid;
  gap: 0.75rem;
  grid-template-columns: repeat(2, minmax(0, 1fr));

  ${mq.sm} {
    gap: 1rem;
    grid-template-columns: repeat(auto-fill, minmax(10.5rem, 1fr));
  }
`;
