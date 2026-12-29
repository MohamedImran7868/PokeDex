import { css, keyframes } from "@emotion/react";
import { mq } from "@PokeTheme/media";
import { riseIn } from "@PokeTheme/motion";
import { colors, fonts, radii, shadows } from "@PokeTheme/tokens";

const growWidth = keyframes`
  from { transform: scaleX(0); }
  to { transform: none; }
`;

export const contenders = css`
  position: relative;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.75rem;

  ${mq.sm} {
    gap: 2rem;
  }
`;

export const versus = css`
  position: absolute;
  left: 50%;
  top: 60%;
  z-index: 1;
  display: grid;
  place-items: center;
  width: 2.5rem;
  height: 2.5rem;
  transform: translate(-50%, -50%);
  border-radius: ${radii.full};
  background: ${colors.pokered};
  color: ${colors.white};
  font-family: ${fonts.display};
  font-size: 0.75rem;
  box-shadow: ${shadows.md};

  ${mq.sm} {
    width: 4rem;
    height: 4rem;
    font-size: 1rem;
  }
`;

export const contender = css`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  min-width: 0;
`;

const cardBase = css`
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 16rem;
  padding: 1rem;
  border-radius: ${radii["3xl"]};
  text-align: center;
`;

export const card = css`
  ${cardBase};
  ${riseIn};
  border: 1px solid ${colors.slate100};
  box-shadow: ${shadows.card};
  background-color: ${colors.surface};
  color: inherit;
  text-decoration: none;

  &:hover img {
    transform: translateY(-6px) scale(1.04);
  }
`;

export const emptyCard = css`
  ${cardBase};
  gap: 1rem;
  border: 1px dashed ${colors.slate300};
  background: ${colors.surface};
  font-weight: 600;
  color: ${colors.slate500};
`;

export const emptyBall = css`
  width: 4rem;
  height: 4rem;
  border: 2px solid ${colors.ink};
  border-radius: ${radii.full};
  opacity: 0.5;
`;

export const artwork = css`
  width: min(100%, clamp(8rem, 22vw, 17rem));
  aspect-ratio: 1;
  object-fit: contain;
  filter: drop-shadow(0 12px 16px rgba(15, 23, 42, 0.2));
  transition: transform 0.3s ease;
`;

export const dexNumber = css`
  margin-top: 0.5rem;
  font-size: 0.8125rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  color: ${colors.slate500};
`;

export const name = css`
  margin: 0.125rem 0 0.5rem;
  font-size: clamp(1.125rem, 0.8rem + 1.6vw, 2rem);
  font-weight: 800;
  line-height: 1.15;
  overflow-wrap: anywhere;
`;

export const types = css`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.375rem;
`;

export const duel = css`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin-top: 1.25rem;
`;

export const duelRow = css`
  display: grid;
  grid-template-columns: 2.25rem minmax(0, 1fr) 4rem minmax(0, 1fr) 2.25rem;
  align-items: center;
  gap: 0.375rem;

  ${mq.sm} {
    grid-template-columns: 5rem minmax(0, 1fr) 6rem minmax(0, 1fr) 5rem;
    gap: 0.75rem;
  }
`;

/** For measurements that nobody wins, so there are no bars. */
export const plainRow = css`
  grid-template-columns: minmax(0, 1fr) 4rem minmax(0, 1fr);

  ${mq.sm} {
    grid-template-columns: minmax(0, 1fr) 6rem minmax(0, 1fr);
  }
`;

export const statLabel = css`
  text-align: center;
  font-size: 0.8125rem;
  font-weight: 600;
  color: ${colors.slate600};
`;

export const value = (isWinner: boolean) => css`
  font-size: 0.875rem;
  font-weight: ${isWinner ? 800 : 500};
  color: ${isWinner ? colors.slate900 : colors.slate500};
  font-variant-numeric: tabular-nums;
  white-space: nowrap;

  &:first-of-type {
    text-align: right;
  }
`;

export const track = css`
  display: flex;
  height: 0.625rem;
`;

export const trackLeft = css`
  justify-content: flex-end;
`;

export const bar = (origin: "left" | "right") => css`
  height: 100%;
  border-radius: ${radii.full};
  transform-origin: ${origin};
  transition: width 0.6s ease;
  animation: ${growWidth} 0.7s cubic-bezier(0.2, 0.8, 0.3, 1) backwards;
`;

export const matchups = css`
  display: grid;
  gap: 0.75rem;

  ${mq.md} {
    grid-template-columns: 1fr 1fr;
  }
`;

export const matchup = css`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
  padding: 0.875rem 1rem;
  border-radius: ${radii.xl};
  background: ${colors.slate50};
`;

export const matchupText = css`
  font-size: 0.875rem;
  font-weight: 600;
  color: ${colors.slate700};
`;

export const multiplier = (multiplier: number) => css`
  margin-left: auto;
  font-size: 1.25rem;
  font-weight: 800;
  color: ${multiplier > 1
    ? colors.good700
    : multiplier < 1
      ? colors.rose700
      : colors.slate600};
`;
