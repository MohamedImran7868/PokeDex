import { css, keyframes } from "@emotion/react";
import { riseIn } from "@PokeTheme/motion";
import { colors, radii, shadows } from "@PokeTheme/tokens";

const pulse = keyframes`
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
`;

export const cardOuter = css`
  position: relative;
  ${riseIn};
  animation-delay: var(--card-delay, 0s);
  border-radius: ${radii["2xl"]};
  box-shadow: ${shadows.card};
  border: 1px solid ${colors.slate100};
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease;

  /* An open menu sits above the neighbouring cards. */
  &:has([aria-expanded="true"]) {
    z-index: 35;
  }

  /* Not on touch screens, where hover sticks after a tap and would offset the open menu. */
  @media (hover: hover) {
    &:hover {
      transform: translateY(-4px);
      box-shadow: ${shadows.cardHover};
    }
  }
`;

export const cardShell = css`
  position: relative;
  display: block;
  border-radius: ${radii["2xl"]};
  overflow: hidden;
  text-decoration: none;
  color: inherit;
  transform: perspective(700px) rotateX(var(--tilt-x, 0deg)) rotateY(var(--tilt-y, 0deg));
  transition: transform 0.2s ease-out;

  /* A highlight that follows the pointer. */
  &::after {
    content: "";
    position: absolute;
    inset: 0;
    pointer-events: none;
    opacity: 0;
    transition: opacity 0.25s ease;
    background: radial-gradient(
      circle at var(--shine-x, 50%) var(--shine-y, 50%),
      rgba(255, 255, 255, 0.65),
      transparent 55%
    );
  }

  &:hover::after {
    opacity: 1;
  }

  &:hover .card-sprite {
    transform: translateY(-4px) scale(1.12);
  }
`;

export const glowOrb = css`
  position: absolute;
  right: -1.5rem;
  top: -1.5rem;
  width: 7rem;
  height: 7rem;
  border-radius: ${radii.full};
  background: rgba(255, 255, 255, 0.4);
  filter: blur(24px);
  pointer-events: none;
`;

export const inner = css`
  position: relative;
  padding: 1rem;
  display: flex;
  flex-direction: column;
  min-height: 14rem;
`;

export const rowTop = css`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
`;

export const dexId = css`
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  color: ${colors.slate700};
`;

export const title = css`
  margin-top: 0.25rem;
  font-size: 1.125rem;
  font-weight: 800;
  color: ${colors.slate900};
  text-transform: capitalize;
`;

export const typeRow = css`
  margin-top: 0.25rem;
  display: flex;
  flex-wrap: wrap;
  gap: 0.375rem;
`;

export const spriteWrap = css`
  margin-top: 0.5rem;
  flex: 1;
  display: flex;
  align-items: flex-end;
  justify-content: center;
`;

export const sprite = css`
  width: 8rem;
  height: 8rem;
  object-fit: contain;
  filter: drop-shadow(0 10px 12px rgba(15, 23, 42, 0.18));
  transition: transform 0.3s ease;
`;

export const menuAnchor = css`
  position: absolute;
  bottom: 0.5rem;
  right: 0.5rem;
  z-index: 20;
`;

export const favBtn = (isFav: boolean) => css`
  padding: 0.375rem;
  border-radius: ${radii.full};
  border: none;
  cursor: pointer;
  transition:
    background-color 0.15s ease,
    color 0.15s ease,
    box-shadow 0.15s ease;

  ${isFav
    ? `
    background: ${colors.pokered};
    color: ${colors.white};
    box-shadow: ${shadows.md};
  `
    : `
    background: rgba(255, 255, 255, 0.7);
    color: ${colors.slate500};
    &:hover {
      background: ${colors.white};
    }
  `}
`;

export const favIcon = css`
  width: 1rem;
  height: 1rem;
  display: block;
`;

export const errorCard = css`
  border-radius: ${radii["2xl"]};
  background: ${colors.white};
  box-shadow: ${shadows.card};
  border: 1px solid ${colors.rose200};
  padding: 1rem;
  height: 14rem;
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${colors.rose500};
  font-size: 0.875rem;
`;

export const skeletonCard = css`
  border-radius: ${radii["2xl"]};
  background: ${colors.white};
  box-shadow: ${shadows.card};
  border: 1px solid ${colors.slate100};
  padding: 1rem;
  height: 14rem;
  animation: ${pulse} 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
`;

export const skLine = (w: string, h: string, mb?: string) => css`
  height: ${h};
  width: ${w};
  background: ${colors.slate200};
  border-radius: ${radii.md};
  margin-bottom: ${mb ?? "0"};
`;

export const skCircle = css`
  margin-left: auto;
  margin-right: auto;
  width: 7rem;
  height: 7rem;
  border-radius: ${radii.full};
  background: ${colors.slate200};
`;

export const placeholderFav = css`
  width: 1.75rem;
  height: 1.75rem;
  border-radius: ${radii.full};
  background: rgba(255, 255, 255, 0.5);
`;

export const typePillSkeleton = (w: string) => css`
  height: 1.25rem;
  width: ${w};
  border-radius: ${radii.full};
  background: rgba(255, 255, 255, 0.5);
`;
