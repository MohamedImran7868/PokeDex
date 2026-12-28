import { css, keyframes } from "@emotion/react";

const bob = keyframes`
  0%,
  100% {
    transform: translateY(0) scale(1, 1);
  }
  50% {
    transform: translateY(-4%) scale(0.98, 1.03);
  }
`;

export const frame = css`
  position: relative;
  display: block;
  width: 100%;
  height: 100%;
`;

export const still = css`
  width: 100%;
  height: 100%;
  object-fit: contain;
`;

export const animated = css`
  position: absolute;
  left: 50%;
  bottom: 6%;
  max-height: 94%;
  transform: translateX(-50%);
  object-fit: contain;
`;

export const hidden = css`
  opacity: 0;
`;

export const idleBob = css`
  transform-origin: center bottom;

  @media (prefers-reduced-motion: no-preference) {
    animation: ${bob} 2.4s ease-in-out infinite;
  }
`;
