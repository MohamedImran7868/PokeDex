import { css } from "@emotion/react";
import { colors, fonts, radii, shadows } from "@PokeTheme/tokens";
import { mq } from "@PokeTheme/media";
import { pokeCardGrid } from "@PokeTheme/pokeGridTokens";

export const layout = css`
  display: flex;
  flex-direction: column;
  gap: 2rem;
  align-items: flex-start;

  ${mq.lg} {
    flex-direction: row;
    gap: 2.5rem;
  }
`;

export const aside = css`
  width: 100%;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;

  ${mq.lg} {
    width: 20rem;
    position: sticky;
    top: 6rem;
  }
`;

export const kicker = css`
  font-family: ${fonts.display};
  font-size: 0.75rem;
  letter-spacing: 0.2em;
  color: ${colors.pokered};
  margin: 0 0 0.25rem;
`;

export const pageTitle = css`
  margin: 0;
  font-size: 1.5rem;
  font-weight: 800;
  color: ${colors.slate900};

  ${mq.sm} {
    font-size: 1.875rem;
  }
`;

export const lead = css`
  margin: 0.25rem 0 0;
  font-size: 0.875rem;
  color: ${colors.slate500};
`;

export const card = css`
  border-radius: ${radii["2xl"]};
  background: ${colors.white};
  padding: 1rem;
  box-shadow: ${shadows.card};
`;

export const formStack = css`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

export const fieldLabel = css`
  font-size: 0.8125rem;
  font-weight: 700;
  color: ${colors.slate600};
`;

export const row = css`
  display: flex;
  gap: 0.5rem;
`;

export const flex1 = css`
  flex: 1;
  min-width: 0;
`;

export const sectionTitle = css`
  margin: 0 0 0.75rem;
  font-size: 0.8125rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: ${colors.slate500};
`;

export const emptyCollections = css`
  margin: 0;
  font-size: 0.875rem;
  color: ${colors.slate500};
`;

export const listUl = css`
  list-style: none;
  margin: 0;
  padding: 0;
  max-height: 12rem;
  overflow-y: auto;
  padding-right: 0.25rem;
`;

export const listItemBtn = (active: boolean) => css`
  width: 100%;
  text-align: left;
  border-radius: ${radii.xl};
  padding: 0.5rem 0.75rem;
  font-size: 0.875rem;
  font-weight: 600;
  border: none;
  cursor: pointer;
  transition:
    background-color 0.15s ease,
    color 0.15s ease,
    box-shadow 0.15s ease;

  ${active
    ? `
    background: ${colors.pokered};
    color: ${colors.white};
    box-shadow: ${shadows.md};
  `
    : `
    background: ${colors.slate50};
    color: ${colors.slate800};
    &:hover {
      background: ${colors.slate100};
    }
  `}
`;

export const listItemName = css`
  display: block;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

export const listItemMeta = (active: boolean) => css`
  display: block;
  font-size: 0.75rem;
  font-weight: 500;
  color: ${active ? "rgba(255,255,255,0.8)" : colors.slate500};
`;

export const manageBlock = css`
  margin-top: 1rem;
  padding-top: 1rem;
  border-top: 1px solid ${colors.slate100};
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

export const renameRow = css`
  display: flex;
  gap: 0.5rem;
`;

export const renameInput = css`
  flex: 1;
  font-size: 0.875rem;
  border-radius: ${radii.lg};
  border: 1px solid ${colors.slate200};
  padding: 0.375rem 0.5rem;
  font-family: inherit;

  &:focus {
    outline: none;
    box-shadow: 0 0 0 2px rgba(238, 21, 21, 0.2);
  }
`;

export const btnRow = css`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
`;

export const olList = css`
  list-style: none;
  margin: 0;
  padding: 0;
  max-height: 14rem;
  overflow-y: auto;
  font-size: 0.875rem;
`;

export const pokemonRow = css`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  border-radius: ${radii.lg};
  background: ${colors.slate50};
  padding: 0.375rem 0.5rem;
`;

export const idx = css`
  color: ${colors.slate400};
  font-size: 0.8125rem;
  font-family: ui-monospace, monospace;
  width: 1.25rem;
  flex-shrink: 0;
`;

export const pokeLink = css`
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-weight: 500;
  color: ${colors.slate800};
  text-transform: capitalize;
  text-decoration: none;

  &:hover {
    color: ${colors.pokered};
  }
`;

export const removeBtn = css`
  flex-shrink: 0;
  font-size: 0.8125rem;
  font-weight: 600;
  color: ${colors.rose500};
  background: none;
  border: none;
  padding: 0 0.25rem;
  cursor: pointer;

  &:hover {
    color: ${colors.rose700};
  }
`;

export const main = css`
  flex: 1;
  min-width: 0;
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

export const dashedPanel = css`
  border-radius: ${radii["3xl"]};
  border: 1px dashed ${colors.slate300};
  background: ${colors.white};
  text-align: center;
  padding: 5rem 1rem;
`;

export const dashedPanelSm = css`
  border-radius: ${radii["3xl"]};
  border: 1px dashed ${colors.slate300};
  background: ${colors.white};
  text-align: center;
  padding: 4rem 1rem;
`;

export const mutedTitle = css`
  margin: 0;
  font-weight: 600;
  color: ${colors.slate700};
`;

export const mutedHint = css`
  margin: 0.5rem 0 0;
  font-size: 0.875rem;
  color: ${colors.slate500};
`;

export const headerRow = css`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
`;

export const collectionTitle = css`
  margin: 0;
  font-size: 1.25rem;
  font-weight: 800;
  color: ${colors.slate900};
  text-transform: capitalize;
`;

export const collectionMeta = css`
  margin: 0;
  font-size: 0.875rem;
  color: ${colors.slate500};
`;

export const reorderHint = css`
  margin: 0;
  font-size: 0.875rem;
  color: ${colors.slate600};
  background: ${colors.amber50};
  border: 1px solid ${colors.amber100};
  border-radius: ${radii.xl};
  padding: 0.5rem 1rem;
`;

export const collectionGrid = pokeCardGrid;
