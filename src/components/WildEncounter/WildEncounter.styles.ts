import { css, keyframes } from "@emotion/react";
import { mq } from "@PokeTheme/media";
import { colors, fonts, radii } from "@PokeTheme/tokens";

const appear = keyframes`
  from { opacity: 0; }
`;

const dropIn = keyframes`
  0% { transform: translateY(-60vh) rotate(-540deg); }
  60% { transform: translateY(0) rotate(0deg); }
  78% { transform: translateY(-2.5rem); }
  100% { transform: none; }
`;

const shake = keyframes`
  0%, 12%, 33%, 45%, 66%, 78%, 100% { transform: rotate(0deg); }
  4%, 37%, 70% { transform: translateX(-0.6rem) rotate(-22deg); }
  8%, 41%, 74% { transform: translateX(0.6rem) rotate(22deg); }
`;

const buttonGlow = keyframes`
  50% { fill: ${colors.pokered}; }
`;

const openTop = keyframes`
  to { opacity: 0; transform: translateY(-9rem) rotate(-35deg); }
`;

const openBottom = keyframes`
  to { opacity: 0; transform: translateY(9rem) rotate(20deg); }
`;

const flash = keyframes`
  0% { opacity: 1; transform: translate(-50%, -50%) scale(0.1); }
  35% { opacity: 1; transform: translate(-50%, -50%) scale(1.6); }
  100% { opacity: 0; transform: translate(-50%, -50%) scale(2.4); }
`;

const burst = keyframes`
  0% { opacity: 0; transform: translateY(0) scale(0.3); }
  25% { opacity: 1; }
  100% { opacity: 0; transform: translateY(var(--reach)) scale(1); }
`;

const raysIn = keyframes`
  from { opacity: 0; transform: translate(-50%, -50%) scale(0.2); }
`;

const spin = keyframes`
  to { rotate: 360deg; }
`;

/* Comes out as a white shape, then its colours fill in. */
const emerge = keyframes`
  0% { opacity: 0; transform: scale(0.05); filter: contrast(0) brightness(2); }
  45% { opacity: 1; transform: scale(1.12); filter: contrast(0) brightness(2); }
  65% { transform: scale(0.96); }
  100% { transform: none; filter: contrast(1) brightness(1); }
`;

const hover = keyframes`
  50% { transform: translateY(-0.75rem); }
`;

const riseUp = keyframes`
  from { opacity: 0; transform: translateY(1.25rem); }
`;

const fill = keyframes`
  from { transform: scaleX(0); }
`;

/** Fills the window but draws no box of its own: everything floats over the dimmed page. */
export const dialog = css`
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  max-width: none;
  max-height: none;
  margin: 0;
  padding: 0;
  overflow: hidden auto;
  border: none;
  background: radial-gradient(
    circle,
    rgba(11, 17, 32, 0.78),
    rgba(4, 7, 16, 0.95)
  );
  backdrop-filter: blur(6px);
  color: ${colors.white};
  text-align: center;
  animation: ${appear} 0.25s ease-out;

  &::backdrop {
    background: none;
  }

  html:has(&[open]) {
    overflow: hidden;
  }
`;

/** At least window-sized, and clips the light rays so they never add scrolling. */
export const stage = css`
  display: grid;
  place-items: center;
  min-height: 100%;
  padding: 1.25rem;
  overflow: clip;
`;

export const waiting = css`
  display: grid;
  justify-items: center;
  gap: 2rem;
`;

export const drop = css`
  animation: ${dropIn} 0.6s ease-out;
`;

export const shakingBall = css`
  display: block;
  width: 8rem;
  height: 8rem;
  transform-origin: 50% 90%;
  filter: drop-shadow(0 0 1.75rem rgba(255, 255, 255, 0.35));
  animation: ${shake} 1.2s 0.6s ease-in-out infinite;

  [data-button] {
    animation: ${buttonGlow} 0.4s 0.6s ease-in-out infinite;
  }
`;

export const waitingText = css`
  margin: 0;
  font-size: 1.125rem;
  font-weight: 700;
`;

export const reveal = css`
  position: relative;
  display: grid;
  justify-items: center;
  gap: 1rem;
  width: 100%;
  max-width: 64rem;
`;

export const announcement = (isRare: boolean) => css`
  position: relative;
  z-index: 1;
  margin: 0;
  font-family: ${isRare ? fonts.display : "inherit"};
  font-size: ${isRare ? "0.875rem" : "1rem"};
  font-weight: 700;
  line-height: 1.6;
  color: ${isRare ? colors.pokeyellow : colors.white};
  text-shadow: 0 0 1rem
    ${isRare ? "rgba(255, 203, 5, 0.9)" : "rgba(0, 0, 0, 0.6)"};
  animation: ${riseUp} 0.5s 0.7s ease-out backwards;
`;

/** Stats sit either side of the Pokémon, or under it on a phone. */
export const scene = css`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  align-items: center;
  gap: 1rem 1.25rem;
  width: 100%;

  ${mq.md} {
    grid-template-columns: minmax(0, 1fr) minmax(0, 24rem) minmax(0, 1fr);
    grid-template-rows: repeat(3, 1fr);
    gap: 1rem 2.5rem;
  }
`;

export const art = css`
  position: relative;
  grid-column: 1 / -1;
  justify-self: center;
  width: min(100%, 16rem);
  aspect-ratio: 1;

  ${mq.md} {
    grid-area: 1 / 2 / 4 / 3;
    width: 100%;
  }
`;

export const rays = css`
  position: absolute;
  left: 50%;
  top: 50%;
  width: 230%;
  aspect-ratio: 1;
  pointer-events: none;
  transform: translate(-50%, -50%);
  animation: ${raysIn} 0.8s 0.25s ease-out backwards;

  &::before {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: ${radii.full};
    background: repeating-conic-gradient(
      var(--find-color) 0 8deg,
      transparent 8deg 24deg
    );
    opacity: 0.55;
    mask-image: radial-gradient(closest-side, #000 15%, transparent);
    animation: ${spin} 40s linear infinite;
  }
`;

export const openingBall = css`
  position: absolute;
  inset: 0;
  width: 8rem;
  height: 8rem;
  margin: auto;
  pointer-events: none;

  [data-half] {
    transform-box: fill-box;
    transform-origin: center;
    animation: ${openTop} 0.6s ease-in forwards;
  }

  [data-half="bottom"] {
    animation-name: ${openBottom};
  }
`;

export const flashLight = css`
  position: absolute;
  left: 50%;
  top: 50%;
  width: 100%;
  aspect-ratio: 1;
  border-radius: ${radii.full};
  background: radial-gradient(closest-side, #fff 30%, var(--find-color), transparent);
  pointer-events: none;
  animation: ${flash} 0.9s ease-out both;
`;

export const sparkArm = css`
  position: absolute;
  left: 50%;
  top: 50%;
  pointer-events: none;
`;

export const spark = css`
  display: block;
  width: 1.25rem;
  height: 1.25rem;
  margin: -0.625rem;
  fill: #fff;
  filter: drop-shadow(0 0 0.4rem var(--find-color));
  animation: ${burst} 1.2s 0.15s ease-out both;
`;

export const floating = css`
  position: absolute;
  inset: 0;
  animation: ${hover} 4s 1.3s ease-in-out infinite;
`;

export const artwork = css`
  width: 100%;
  height: 100%;
  object-fit: contain;
  animation: ${emerge} 1.1s 0.15s ease-out backwards;
`;

export const stats = css`
  display: contents;
  list-style: none;
`;

export const stat = css`
  position: relative;
  min-width: 0;
  text-shadow: 0 0.125rem 0.5rem rgba(0, 0, 0, 0.8);
  animation: ${riseUp} 0.5s ease-out backwards;

  ${mq.md} {
    grid-column: 1;
    text-align: right;

    &:nth-of-type(n + 4) {
      grid-column: 3;
      text-align: left;
    }

    &:nth-of-type(3n + 1) {
      grid-row: 1;
    }
    &:nth-of-type(3n + 2) {
      grid-row: 2;
    }
    &:nth-of-type(3n) {
      grid-row: 3;
    }
  }
`;

export const statLabel = css`
  display: block;
  font-size: 0.875rem;
  font-weight: 600;
  opacity: 0.85;
`;

export const statValue = css`
  display: block;
  font-size: 1.75rem;
  font-weight: 800;
  line-height: 1.2;
  font-variant-numeric: tabular-nums;

  ${mq.md} {
    font-size: 2.5rem;
  }
`;

export const statBar = css`
  display: block;
  height: 0.25rem;
  margin-top: 0.375rem;
  border-radius: ${radii.full};
  background: rgba(255, 255, 255, 0.2);

  span {
    display: block;
    height: 100%;
    border-radius: inherit;
    transform-origin: left;
    animation: ${fill} 0.8s ease-out backwards;
    animation-delay: inherit;
  }

  ${mq.md} {
    li:nth-of-type(-n + 3) > & span {
      margin-left: auto;
      transform-origin: right;
    }
  }
`;

export const caption = css`
  position: relative;
  display: grid;
  justify-items: center;
  gap: 0.625rem;
  animation: ${riseUp} 0.5s 0.9s ease-out backwards;
`;

export const name = css`
  margin: 0;
  font-size: clamp(2rem, 1.2rem + 3vw, 3.5rem);
  font-weight: 800;
  line-height: 1.1;
  text-shadow: 0 0 2rem var(--find-color), 0 0.125rem 0.5rem rgba(0, 0, 0, 0.7);
`;

export const row = css`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.5rem;
`;

export const closeBtn = css`
  position: fixed;
  top: 1rem;
  right: 1rem;
  z-index: 2;
  width: 2.75rem;
  height: 2.75rem;
  border: none;
  border-radius: ${radii.full};
  background: none;
  color: ${colors.white};
  font-size: 1.75rem;
  line-height: 1;
  cursor: pointer;
  opacity: 0.75;

  &:hover {
    opacity: 1;
  }
`;
