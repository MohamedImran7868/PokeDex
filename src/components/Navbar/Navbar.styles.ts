import { css, keyframes } from "@emotion/react";
import { colors, fonts, radii, shadows } from "@PokeTheme/tokens";
import { pageColumn } from "@PokeTheme/layout";
import { popIn } from "@PokeTheme/motion";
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
  position: relative;
  ${pageColumn};
  padding-top: 0.75rem;
  padding-bottom: 0.75rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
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
  flex-shrink: 0;
  width: 2.5rem;
  height: 2.5rem;
  border-radius: ${radii.full};
  border: 2px solid ${colors.ink};
  box-shadow: ${shadows.md};
`;

export const brandTitle = css`
  font-family: ${fonts.display};
  color: ${colors.pokeyellow};
  font-size: 0.75rem;
  letter-spacing: 0.2em;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.25);

  ${mq.sm} {
    font-size: 0.8125rem;
  }
`;

export const brandSubtitle = css`
  color: ${colors.white};
  font-size: 0.75rem;
  font-weight: 500;
  opacity: 0.9;
  line-height: 1.25;

  ${mq.sm} {
    font-size: 0.875rem;
  }

  /* The links need the room here. */
  ${mq.lg} {
    display: none;
  }

  ${mq.xl} {
    display: block;
  }
`;

export const navRow = css`
  display: none;
  margin-left: auto;
  align-items: center;
  gap: 0.25rem;

  ${mq.lg} {
    display: flex;
    gap: 0.5rem;
  }
`;

export const controls = css`
  display: flex;
  gap: 0.5rem;
`;

export const themeIcon = css`
  width: 1.25rem;
  height: 1.25rem;
`;

export const iconBtn = css`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2.5rem;
  height: 2.5rem;
  border: none;
  border-radius: ${radii.lg};
  background: rgba(255, 255, 255, 0.15);
  color: ${colors.white};
  cursor: pointer;
  transition: background-color 0.15s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.25);
  }
`;

export const menuBtn = css`
  ${mq.lg} {
    display: none;
  }
`;

export const menuIcon = css`
  position: relative;
  width: 1.25rem;
  height: 1rem;

  span {
    position: absolute;
    left: 0;
    right: 0;
    height: 2px;
    border-radius: 1px;
    background: currentColor;
    transition:
      transform 0.2s ease,
      opacity 0.2s ease,
      top 0.2s ease;
  }

  span:nth-of-type(1) {
    top: 0;
  }
  span:nth-of-type(2) {
    top: 7px;
  }
  span:nth-of-type(3) {
    top: 14px;
  }

  &[data-open] span:nth-of-type(1) {
    top: 7px;
    transform: rotate(45deg);
  }
  &[data-open] span:nth-of-type(2) {
    opacity: 0;
  }
  &[data-open] span:nth-of-type(3) {
    top: 7px;
    transform: rotate(-45deg);
  }
`;

export const mobileDropdown = css`
  position: absolute;
  top: calc(100% + 0.5rem);
  right: 1rem;
  left: 1rem;
  z-index: 50;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  padding: 0.5rem;
  border-radius: ${radii.xl};
  background: ${colors.surface};
  box-shadow: ${shadows.xl};

  a {
    text-decoration: none;
  }

  ${mq.sm} {
    right: 1.5rem;
    left: auto;
    width: min(18rem, calc(100vw - 3rem));
  }

  ${mq.lg} {
    display: none;
  }
`;

const mobileLinkBase = css`
  padding: 0.75rem 1rem;
  border-radius: ${radii.lg};
  font-size: 0.9375rem;
  font-weight: 600;
  text-decoration: none;
  transition:
    background-color 0.15s ease,
    color 0.15s ease;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
`;

export const mobileLinkInactive = css`
  ${mobileLinkBase};
  color: ${colors.slate700};

  &:hover {
    background: ${colors.slate50};
    color: ${colors.slate900};
  }
`;

export const mobileLinkActive = css`
  ${mobileLinkBase};
  background: ${colors.pokered};
  color: ${colors.white};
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
  min-width: 1.25rem;
  height: 1.25rem;
  padding: 0 0.25rem;
  border-radius: ${radii.full};
  background: ${colors.pokeyellow};
  color: ${colors.ink};
  font-size: 0.75rem;
  font-weight: 700;
  ${popIn};
`;

export const languageSelect = css`
  padding: 0.5rem;
  border: 1px solid ${colors.slate200};
  border-radius: ${radii.lg};
  background: ${colors.surface};
  color: ${colors.slate700};
  font: inherit;
  font-size: 0.8125rem;
  font-weight: 600;
  cursor: pointer;
`;
