import { css, keyframes } from "@emotion/react";
import { colors, fonts, radii, shadows } from "@PokeTheme/tokens";
import { mq } from "@PokeTheme/media";

const spinSlow = keyframes`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`;

export const header = css`
  position: sticky;
  top: 0;
  z-index: 30;
  background: linear-gradient(
    90deg,
    ${colors.pokered} 0%,
    ${colors.pokered2} 50%,
    ${colors.pokered} 100%
  );
  box-shadow: ${shadows.nav};
`;

export const inner = css`
  max-width: 80rem;
  margin-left: auto;
  margin-right: auto;
  padding: 0.75rem 1rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;

  ${mq.sm} {
    padding-left: 1.5rem;
    padding-right: 1.5rem;
  }
`;

export const brand = css`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  text-decoration: none;
  color: inherit;

  &:hover .pokeball-mark {
    animation: ${spinSlow} 6s linear infinite;
  }
`;

export const pokeball = css`
  position: relative;
  width: 2.5rem;
  height: 2.5rem;
  border-radius: ${radii.full};
  border: 2px solid ${colors.slate900};
  box-shadow: ${shadows.md};
`;

export const brandTitle = css`
  font-family: ${fonts.display};
  color: ${colors.pokeyellow};
  font-size: 10px;
  letter-spacing: 0.2em;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.25);

  ${mq.sm} {
    font-size: 0.75rem;
  }
`;

export const brandSubtitle = css`
  color: ${colors.white};
  font-size: 11px;
  font-weight: 500;
  opacity: 0.9;
  line-height: 1.25;

  ${mq.sm} {
    font-size: 0.875rem;
  }
`;

export const navRow = css`
  display: flex;
  align-items: center;
  gap: 0.25rem;

  ${mq.sm} {
    gap: 0.5rem;
  }
`;

const linkBase = css`
  padding: 0.5rem 0.75rem;
  border-radius: ${radii.lg};
  font-size: 0.875rem;
  font-weight: 600;
  text-decoration: none;
  transition:
    background-color 0.15s ease,
    color 0.15s ease,
    box-shadow 0.15s ease;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
`;

export const navLinkInactive = css`
  ${linkBase};
  color: rgba(255, 255, 255, 0.8);

  &:hover {
    color: ${colors.white};
    background: rgba(255, 255, 255, 0.1);
  }
`;

export const navLinkActive = css`
  ${linkBase};
  background: ${colors.white};
  color: ${colors.pokered};
  box-shadow: ${shadows.md};
`;

export const countBadge = css`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 20px;
  height: 1.25rem;
  padding: 0 0.25rem;
  border-radius: ${radii.full};
  background: ${colors.pokeyellow};
  color: ${colors.slate900};
  font-size: 11px;
  font-weight: 700;
`;
