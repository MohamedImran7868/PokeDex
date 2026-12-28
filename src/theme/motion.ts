import { css, keyframes } from "@emotion/react";

const rise = keyframes`
  from { opacity: 0; transform: translateY(18px) scale(0.97); }
  to { opacity: 1; transform: none; }
`;

const pop = keyframes`
  0% { transform: scale(0.6); }
  55% { transform: scale(1.3); }
  100% { transform: scale(1); }
`;

/* "backwards" rather than "both": a finished animation must not pin transform, or hover effects stop working. */

export const riseIn = css`
  animation: ${rise} 0.45s cubic-bezier(0.2, 0.8, 0.3, 1) backwards;
`;

export const popIn = css`
  animation: ${pop} 0.35s ease-out backwards;
`;
