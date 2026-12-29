import { css } from "@emotion/react";
import { mq } from "@PokeTheme/media";
import { colors, radii, shadows } from "@PokeTheme/tokens";

export const page = css`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  width: 100%;
  max-width: 100rem;
  margin: 0 auto;
`;

export const headerRow = css`
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 1rem;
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

export const lead = css`
  margin: 0.25rem 0 0;
  color: ${colors.slate500};
`;

export const panel = css`
  min-width: 0;
  border-radius: ${radii["2xl"]};
  border: 1px solid ${colors.slate100};
  background: ${colors.surface};
  box-shadow: ${shadows.card};
  padding: 1.25rem;

  ${mq.sm} {
    padding: 1.5rem;
  }
`;

export const panelTitle = css`
  margin: 0;
  font-size: 1.25rem;
  font-weight: 800;
  color: ${colors.slate900};
`;

export const hint = css`
  margin: 0.25rem 0 1rem;
  font-size: 0.875rem;
  color: ${colors.slate500};
`;
