import { css } from "@emotion/react";
import { mq } from "@PokeTheme/media";
import { riseIn } from "@PokeTheme/motion";
import { colors, radii, shadows } from "@PokeTheme/tokens";

export const pickerRow = css`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem;

  & > div {
    flex: 1 1 16rem;
  }
`;

export const count = css`
  font-size: 0.875rem;
  font-weight: 600;
  color: ${colors.slate600};
`;

export const slots = css`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.75rem;

  ${mq.sm} {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 1rem;
  }

  ${mq.lg} {
    grid-template-columns: repeat(6, minmax(0, 1fr));
  }
`;

export const slot = css`
  position: relative;
  ${riseIn};
  min-height: 13rem;
  border-radius: ${radii["2xl"]};
  border: 1px solid ${colors.slate100};
  background-color: ${colors.white};
  box-shadow: ${shadows.card};
`;

export const slotLink = css`
  display: flex;
  flex-direction: column;
  align-items: center;
  height: 100%;
  padding: 1rem 0.5rem;
  color: inherit;
  text-align: center;
  text-decoration: none;
`;

export const sprite = css`
  width: 7rem;
  height: 7rem;
`;

export const slotName = css`
  margin: 0.5rem 0 0.375rem;
  font-weight: 800;
  overflow-wrap: anywhere;
`;

export const slotTypes = css`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.25rem;
`;

export const removeBtn = css`
  position: absolute;
  top: 0.375rem;
  right: 0.375rem;
  width: 2rem;
  height: 2rem;
  border: none;
  border-radius: ${radii.full};
  background: rgba(255, 255, 255, 0.8);
  color: ${colors.slate600};
  font-size: 1.25rem;
  line-height: 1;
  cursor: pointer;

  &:hover {
    background: ${colors.white};
    color: ${colors.pokered};
  }
`;

export const emptySlot = css`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  min-height: 13rem;
  border-radius: ${radii["2xl"]};
  border: 1px dashed ${colors.slate300};
  background: ${colors.white};
  font-size: 0.875rem;
  font-weight: 600;
  color: ${colors.slate500};
`;

export const emptyBall = css`
  width: 3rem;
  height: 3rem;
  border: 2px solid ${colors.slate900};
  border-radius: ${radii.full};
  opacity: 0.4;
`;

export const threats = css`
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin: 1rem 0 0;
  padding: 0;
  list-style: none;
`;

export const threat = css`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.375rem 0.875rem 0.375rem 0.375rem;
  border-radius: ${radii.full};
  background: ${colors.rose50};
  font-size: 0.875rem;
  font-weight: 700;
  color: ${colors.rose700};
`;

export const analysis = css`
  display: grid;
  gap: 1.5rem;
  align-items: start;

  ${mq.lg} {
    grid-template-columns: minmax(0, 1fr) 20rem;
  }
`;

export const tableScroll = css`
  overflow-x: auto;
`;

export const table = css`
  width: 100%;
  border-collapse: collapse;
  font-size: 0.8125rem;
  text-align: center;
  font-variant-numeric: tabular-nums;

  th,
  td {
    padding: 0.25rem;
  }

  thead th {
    font-size: 0.8125rem;
    color: ${colors.slate500};
  }

  th:first-of-type {
    position: sticky;
    left: 0;
    background: ${colors.white};
    text-align: left;
  }

  tbody tr {
    border-top: 1px solid ${colors.slate100};
  }
`;

export const headSprite = css`
  display: block;
  width: 2.75rem;
  height: 2.75rem;
  margin: 0 auto;
  object-fit: contain;
`;

export const cell = (multiplier: number) => css`
  display: inline-block;
  min-width: 2.25rem;
  padding: 0.125rem 0.25rem;
  border-radius: ${radii.md};
  font-weight: 700;
  ${multiplier > 1
    ? `background: ${multiplier > 2 ? colors.rose600 : colors.rose200}; color: ${
        multiplier > 2 ? colors.white : colors.rose700
      };`
    : multiplier < 1
      ? "background: #d1fae5; color: #065f46;"
      : `color: ${colors.slate400};`}
`;

export const stats = css`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin-top: 1rem;
`;

export const statHead = css`
  display: flex;
  justify-content: space-between;
  margin-bottom: 0.25rem;
  font-size: 0.8125rem;
  color: ${colors.slate600};
`;
