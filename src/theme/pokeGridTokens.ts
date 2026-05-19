import { css } from "@emotion/react";
import { mq } from "@PokeTheme/media";

/** Matches App main padding + PokeGrid column counts so card width equals the dashboard. */
export const pokeCardWidthVars = css`
  --poke-grid-gap: 1rem;
  --poke-main-pad-x: 2rem;
  --poke-cols: 2;

  ${mq.sm} {
    --poke-main-pad-x: 3rem;
    --poke-cols: 3;
  }
  ${mq.md} {
    --poke-cols: 4;
  }
  ${mq.lg} {
    --poke-cols: 5;
  }
  ${mq.xl} {
    --poke-cols: 6;
  }

  --poke-dash-width: min(
    calc(80rem - var(--poke-main-pad-x)),
    calc(100vw - var(--poke-main-pad-x))
  );
  --poke-card-width: calc(
    (
        var(--poke-dash-width) -
          (var(--poke-cols) - 1) * var(--poke-grid-gap)
      ) /
      var(--poke-cols)
  );
`;

export const collectionCardGrid = css`
  display: grid;
  gap: var(--poke-grid-gap);
  grid-template-columns: repeat(
    auto-fill,
    minmax(var(--poke-card-width), var(--poke-card-width))
  );
`;
