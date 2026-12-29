import { css } from "@emotion/react";
import { mq } from "@PokeTheme/media";
import { colors, radii } from "@PokeTheme/tokens";

export const head = css`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  margin-bottom: 1rem;

  h2 {
    margin: 0;
  }

  select {
    max-width: 100%;
    padding: 0.5rem 0.75rem;
  }
`;

export const methods = css`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 0.75rem;
`;

export const scroll = css`
  max-height: 32rem;
  overflow: auto;
  border: 1px solid ${colors.slate100};
  border-radius: ${radii.xl};
`;

export const table = css`
  width: 100%;
  border-collapse: collapse;
  font-size: 0.875rem;
  font-variant-numeric: tabular-nums;

  th,
  td {
    padding: 0.5rem;
    text-align: left;

    ${mq.sm} {
      padding: 0.5rem 0.875rem;
    }
  }

  thead th {
    position: sticky;
    top: 0;
    z-index: 1;
    background: ${colors.slate50};
    font-size: 0.75rem;
    font-weight: 700;
    color: ${colors.slate500};
  }

  tbody tr {
    border-top: 1px solid ${colors.slate100};
  }

  tbody th {
    font-weight: 600;
    color: ${colors.slate800};
  }
`;

export const number = css`
  && {
    text-align: right;
  }
`;

/** Too many columns for a phone: these move under the move's name there. */
export const wideOnly = css`
  && {
    display: none;

    ${mq.sm} {
      display: table-cell;
    }
  }
`;

export const phoneDetails = css`
  display: block;
  font-size: 0.75rem;
  font-weight: 500;
  color: ${colors.slate500};

  ${mq.sm} {
    display: none;
  }
`;

export const hint = css`
  margin: 0.75rem 0 0;
  font-size: 0.8125rem;
  color: ${colors.slate500};
`;
