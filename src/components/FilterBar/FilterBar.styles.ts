import { css } from "@emotion/react";
import { readableTextOn } from "@PokeTheme/colorUtils";
import { mq } from "@PokeTheme/media";
import { colors, radii } from "@PokeTheme/tokens";

/** One row on wide screens. Phones show the search box and tuck the rest behind a button. */
export const root = css`
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
`;

export const searchRow = css`
  display: flex;
  flex: 1 1 18rem;
  gap: 0.5rem;
  min-width: 0;
`;

export const filtersBtn = css`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  flex-shrink: 0;
  padding: 0 0.875rem;
  border: 1px solid ${colors.slate200};
  border-radius: ${radii.xl};
  background: ${colors.surface};
  color: ${colors.slate700};
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;

  &[aria-expanded="true"] {
    background: ${colors.slate100};
  }

  svg {
    width: 1.125rem;
    height: 1.125rem;
  }

  ${mq.sm} {
    display: none;
  }
`;

export const panel = (isOpen: boolean) => css`
  display: ${isOpen ? "flex" : "none"};
  flex: 1 1 100%;
  flex-wrap: wrap;
  gap: 0.75rem;
  padding: 1rem;
  border: 1px solid ${colors.slate200};
  border-radius: ${radii["2xl"]};
  background: ${colors.surface};

  select {
    flex: 1 1 100%;
    min-width: 0;
  }

  ${mq.sm} {
    display: contents;

    select {
      flex: 0 1 auto;
      max-width: 16rem;
    }
  }
`;

export const favourites = (isActive: boolean) => css`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  flex: 1 1 100%;
  padding: 0.75rem 1rem;
  border: 1px solid ${isActive ? colors.pokered : colors.slate200};
  border-radius: ${radii.xl};
  background: ${isActive ? colors.pokered : colors.surface};
  color: ${isActive ? colors.white : colors.slate700};
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;
  transition:
    background-color 0.15s ease,
    color 0.15s ease;

  svg {
    width: 1rem;
    height: 1rem;
  }

  ${mq.sm} {
    flex: 0 0 auto;
  }
`;

export const types = css`
  display: flex;
  flex: 1 1 100%;
  flex-wrap: wrap;
  gap: 0.5rem;
`;

export const type = (background: string, isActive: boolean) => css`
  padding: 0.375rem 0.75rem;
  border: none;
  border-radius: ${radii.full};
  background: ${background};
  color: ${readableTextOn(background, colors.ink)};
  font-size: 0.8125rem;
  font-weight: 600;
  cursor: pointer;
  opacity: ${isActive ? 1 : 0.85};
  box-shadow: ${isActive
    ? `0 0 0 2px ${colors.page}, 0 0 0 4px ${colors.slate700}`
    : "none"};
  transition:
    opacity 0.15s ease,
    transform 0.15s ease;

  @media (hover: hover) {
    &:hover {
      opacity: 1;
      transform: scale(1.05);
    }
  }
`;

export const badge = css`
  display: inline-grid;
  place-items: center;
  min-width: 1.25rem;
  height: 1.25rem;
  padding: 0 0.25rem;
  border-radius: ${radii.full};
  background: ${colors.pokeyellow};
  color: ${colors.ink};
  font-size: 0.75rem;
  font-weight: 700;
`;
