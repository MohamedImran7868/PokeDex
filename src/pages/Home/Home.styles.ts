import { css, keyframes } from "@emotion/react";
import { colors, fonts, shadows } from "@PokeTheme/tokens";
import { mq } from "@PokeTheme/media";

const float = keyframes`
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-8px);
  }
`;

export const page = css`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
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
  color: ${colors.white};
  padding: 1.5rem;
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

export const heroFloatBall = css`
  position: absolute;
  right: 2.5rem;
  top: 1.5rem;
  width: 5rem;
  height: 5rem;
  border-radius: 9999px;
  opacity: 0.6;
  animation: ${float} 4s ease-in-out infinite;
`;

export const heroInner = css`
  position: relative;
  max-width: 42rem;
`;

export const heroKicker = css`
  font-family: ${fonts.display};
  font-size: 10px;
  letter-spacing: 0.2em;
  color: ${colors.pokeyellow};
  margin: 0 0 0.75rem;
`;

export const heroTitle = css`
  margin: 0;
  font-size: 1.875rem;
  font-weight: 800;
  line-height: 1.15;
  text-shadow: 0 2px 12px rgba(0, 0, 0, 0.2);

  ${mq.sm} {
    font-size: 3rem;
  }
`;

export const heroLead = css`
  margin: 0.75rem 0 0;
  max-width: 32rem;
  color: rgba(255, 255, 255, 0.9);
`;

export const genRow = css`
  margin-top: 1.25rem;
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
`;

export const filtersSection = css`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

export const filtersRow = css`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;

  ${mq.sm} {
    flex-direction: row;
    flex-wrap: wrap;
    align-items: flex-start;
    column-gap: 2rem;
    row-gap: 1rem;
  }
`;

export const centerBlock = css`
  text-align: center;
  padding: 4rem 1rem;
`;

export const errorText = css`
  color: ${colors.rose600};
  font-weight: 600;
`;

export const emptyBall = css`
  margin: 0 auto 1rem;
  width: 4rem;
  height: 4rem;
  border-radius: 9999px;
  border: 2px solid ${colors.slate900};
  opacity: 0.6;
`;

export const emptyTitle = css`
  font-weight: 600;
  color: ${colors.slate700};
  margin: 0;
`;

export const emptyHint = css`
  margin: 0.25rem 0 0;
  font-size: 0.875rem;
  color: ${colors.slate500};
`;

export const resultsMeta = css`
  font-size: 0.75rem;
  color: ${colors.slate500};
`;

export const resultsStrong = css`
  font-weight: 600;
  color: ${colors.slate700};
`;

export const loadMoreWrap = css`
  display: flex;
  justify-content: center;
  padding-top: 1rem;
`;
