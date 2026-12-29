import { css } from "@emotion/react";
import { mq } from "@PokeTheme/media";
import { colors, radii, shadows } from "@PokeTheme/tokens";

export const root = css`
  position: relative;
`;

export const menuIcon = css`
  width: 1rem;
  height: 1rem;
  display: block;
`;

export const popover = (z: number, side: "left" | "right") => css`
  /* A sheet on phones: next to a left-hand card there is no room for a popover. */
  position: fixed;
  left: 1rem;
  right: 1rem;
  bottom: 5.5rem;
  z-index: ${z};

  ${mq.sm} {
    position: absolute;
    left: ${side === "left" ? "0" : "auto"};
    right: ${side === "right" ? "0" : "auto"};
    bottom: 100%;
    margin-bottom: 0.375rem;
    width: 17.5rem;
  }

  border-radius: ${radii.xl};
  background: ${colors.surface};
  border: 1px solid ${colors.slate200};
  box-shadow: ${shadows.xl};
  overflow: hidden;
`;

export const popoverHeader = css`
  padding: 0.5rem 0.75rem;
  background: ${colors.slate50};
  border-bottom: 1px solid ${colors.slate100};
`;

export const popoverHeaderText = css`
  margin: 0;
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: ${colors.slate500};
`;

export const popoverSection = css`
  border-bottom: 1px solid ${colors.slate100};
`;

export const sectionTitle = css`
  margin: 0;
  font-size: 0.8125rem;
  font-weight: 600;
  color: ${colors.slate700};
  padding: 0.5rem 0.75rem 0.25rem;
`;
