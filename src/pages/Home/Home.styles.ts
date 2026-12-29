import { css, keyframes } from "@emotion/react";
import { colors, fonts, shadows } from "@PokeTheme/tokens";
import { riseIn } from "@PokeTheme/motion";
import { mq, mqMax } from "@PokeTheme/media";

/** Phones keep the banner short, so Pokémon show sooner. */
const onPhone = mqMax.sm;

const float = keyframes`
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-8px);
  }
`;

const beckon = keyframes`
  0%, 70%, 100% { transform: rotate(0deg); box-shadow: 0 0 0.5rem rgba(255, 203, 5, 0.35); }
  76%, 88% { transform: rotate(-14deg); }
  82%, 94% { transform: rotate(14deg); box-shadow: 0 0 1.75rem rgba(255, 203, 5, 0.9); }
`;

const wiggle = keyframes`
  25% { transform: rotate(-16deg); }
  75% { transform: rotate(16deg); }
`;

const drift = keyframes`
  0%, 100% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
`;

export const page = css`
  display: flex;
  flex-direction: column;
  gap: 1rem;

  ${mq.sm} {
    gap: 1.5rem;
  }
`;

export const hero = css`
  position: relative;
  overflow: hidden;
  border-radius: 1.5rem;
  background: linear-gradient(
    135deg,
    ${colors.pokered} 0%,
    ${colors.pokered2} 45%,
    ${colors.pokeblue} 100%
  );
  background-size: 180% 180%;
  animation: ${drift} 16s ease-in-out infinite;
  color: ${colors.white};
  padding: 1rem;
  box-shadow: ${shadows.xl};

  ${mq.sm} {
    padding: 2.5rem;
  }
`;

export const heroOrb = css`
  position: absolute;
  right: -3rem;
  bottom: -3rem;
  width: 14rem;
  height: 14rem;
  border-radius: 9999px;
  opacity: 0.3;
  filter: blur(6px);
`;

/** Opens a surprise Pokémon. Glows so it looks worth pressing. */
export const heroFloatBall = css`
  position: absolute;
  right: 1rem;
  top: 0.875rem;
  z-index: 1;
  width: 3.25rem;
  height: 3.25rem;
  padding: 0;
  border: none;
  border-radius: 9999px;
  background: none;
  cursor: pointer;
  animation: ${float} 4s ease-in-out infinite;

  svg {
    display: block;
    border-radius: 9999px;
    animation: ${beckon} 4s ease-in-out infinite;
  }

  &:hover svg {
    animation: ${wiggle} 0.5s ease-in-out infinite;
  }

  &:focus-visible {
    outline: 3px solid ${colors.pokeyellow};
    outline-offset: 4px;
  }

  ${mq.sm} {
    right: 2.5rem;
    top: 1.5rem;
    width: 5rem;
    height: 5rem;
  }
`;

export const heroInner = css`
  position: relative;
  max-width: 42rem;
`;

/** Shown once there is room beside the text. */
export const parade = css`
  display: none;

  ${mq.lg} {
    position: absolute;
    right: 9rem;
    bottom: 1.75rem;
    display: flex;
    align-items: flex-end;
    gap: clamp(1rem, 2.5vw, 3.5rem);
  }
`;

export const paradeMember = css`
  ${riseIn};
`;

export const paradeSprite = css`
  display: block;
  height: clamp(6rem, 9vw, 11rem);
  width: auto;
  max-width: 12rem;
  object-fit: contain;
  object-position: bottom;
  filter: drop-shadow(0 14px 14px rgba(15, 23, 42, 0.35));
`;

export const heroKicker = css`
  font-family: ${fonts.display};
  font-size: 0.75rem;
  letter-spacing: 0.2em;
  color: ${colors.pokeyellow};
  margin: 0 0 0.75rem;

  ${onPhone} {
    display: none;
  }
`;

export const heroTitle = css`
  ${onPhone} {
    /* Room for the Poké Ball. */
    padding-right: 4.5rem;
  }

  margin: 0;
  font-size: clamp(1.5rem, 1rem + 2.7vw, 4rem);
  font-weight: 800;
  line-height: 1.15;
  text-shadow: 0 2px 12px rgba(0, 0, 0, 0.2);
`;

export const heroLead = css`
  margin: 0.75rem 0 0;
  max-width: 32rem;
  color: rgba(255, 255, 255, 0.9);

  ${onPhone} {
    display: none;
  }
`;

export const genRow = css`
  margin-top: 0.75rem;
  display: flex;
  gap: 0.25rem;

  ${onPhone} {
    button {
      flex: 1 1 auto;
      padding: 0.375rem 0;
    }
  }

  ${mq.sm} {
    margin-top: 1.25rem;
    gap: 0.5rem;
  }
`;

export const resultsMeta = css`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-size: 0.8125rem;
  color: ${colors.slate500};
`;

export const clearFilters = css`
  padding: 0;
  border: none;
  background: none;
  color: ${colors.accent};
  font-size: inherit;
  font-weight: 600;
  cursor: pointer;

  &:hover {
    text-decoration: underline;
  }
`;

export const loadMoreWrap = css`
  display: flex;
  justify-content: center;
  padding-top: 1rem;
`;

const roll = keyframes`
  to { transform: rotate(360deg); }
`;

export const loadMoreBall = css`
  width: 3rem;
  height: 3rem;
  padding: 0;
  border: none;
  border-radius: 50%;
  background: none;
  cursor: pointer;

  svg {
    display: block;
    animation: ${roll} 0.9s linear infinite;
  }
`;
