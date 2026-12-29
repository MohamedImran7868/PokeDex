import { css, keyframes } from "@emotion/react";
import { colors, radii } from "@PokeTheme/tokens";
import { mq } from "@PokeTheme/media";

const REDUCED = "@media (prefers-reduced-motion: reduce)";

const float = keyframes`
  0%, 100% { transform: translateY(0) rotate(-0.8deg); }
  50% { transform: translateY(-10px) rotate(0.8deg); }
`;

const breathe = keyframes`
  0%, 100% { transform: scale(1, 1); }
  50% { transform: scale(0.985, 1.025); }
`;

const shadowPulse = keyframes`
  0%, 100% { transform: translateX(-50%) scale(1); opacity: 0.28; }
  50% { transform: translateX(-50%) scale(0.86); opacity: 0.18; }
`;

/* Every evolution keyframe spans the whole animation; the new form is revealed at 70%. */

const oldFormOut = keyframes`
  0% { opacity: 1; transform: translateX(0); }
  5% { transform: translateX(-4px); }
  9% { transform: translateX(5px); }
  13% { transform: translateX(-5px); }
  17% { opacity: 1; transform: translateX(0); }
  18%, 100% { opacity: 0; }
`;

const newFormIn = keyframes`
  0%, 69% { opacity: 0; transform: scale(1.18); }
  70% { opacity: 1; transform: scale(1.18); }
  84% { transform: scale(0.97); }
  100% { opacity: 1; transform: scale(1); }
`;

const silhouettesGlow = keyframes`
  0% { opacity: 0; transform: scale(1); }
  16% { opacity: 1; transform: scale(1); }
  28% { transform: scale(1.06); }
  38% { transform: scale(0.95); }
  48% { transform: scale(1.08); }
  56% { transform: scale(0.92); }
  63% { transform: scale(0.9); }
  70% { opacity: 1; transform: scale(1.18); }
  84% { transform: scale(0.97); }
  90%, 100% { opacity: 0; transform: scale(1); }
`;

const melt = keyframes`
  0%, 24% { opacity: 1; }
  60%, 100% { opacity: 0; }
`;

const form = keyframes`
  0%, 24% { opacity: 0; }
  60%, 100% { opacity: 1; }
`;

const auraGlow = keyframes`
  0% { opacity: 0; transform: scale(0.5); }
  20% { opacity: 0.75; transform: scale(0.9); }
  63% { opacity: 1; transform: scale(1.05); }
  72% { opacity: 1; transform: scale(1.4); }
  100% { opacity: 0; transform: scale(1.5); }
`;

const flashBurst = keyframes`
  0%, 63% { opacity: 0; transform: scale(0.3); }
  70% { opacity: 1; transform: scale(1); }
  86%, 100% { opacity: 0; transform: scale(1.5); }
`;

const shockwaveOut = keyframes`
  0%, 68% { opacity: 0; transform: scale(0.2); }
  71% { opacity: 1; }
  92%, 100% { opacity: 0; transform: scale(1.7); }
`;

const gather = keyframes`
  0% { opacity: 0; transform: translateY(-13rem) scale(1); }
  30% { opacity: 1; }
  100% { opacity: 0; transform: translateY(-2rem) scale(0.3); }
`;

const burst = keyframes`
  0%, 69% { opacity: 0; transform: translateY(-3rem) scale(0.4); }
  72% { opacity: 1; }
  100% { opacity: 0; transform: translateY(-14rem) scale(1.1); }
`;

export const heroDimming = keyframes`
  0% { opacity: 0; }
  14%, 66% { opacity: 1; }
  92%, 100% { opacity: 0; }
`;

export const stage = css`
  position: relative;
  width: min(16rem, 100%);
  aspect-ratio: 1;

  ${mq.sm} {
    width: min(clamp(20rem, 24vw, 28rem), 100%);
  }
`;

export const idle = css`
  position: absolute;
  inset: 0;
`;

export const concealed = css`
  visibility: hidden;
`;

export const floating = css`
  width: 100%;
  height: 100%;
  animation: ${float} 5s ease-in-out infinite;

  ${REDUCED} {
    animation: none;
  }
`;

export const artwork = css`
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
`;

export const breathing = css`
  transform-origin: center bottom;
  filter: drop-shadow(0 12px 16px rgba(15, 23, 42, 0.2));
  animation: ${breathe} 2.5s ease-in-out infinite;

  ${REDUCED} {
    animation: none;
  }
`;

export const groundShadow = css`
  position: absolute;
  left: 50%;
  bottom: -4%;
  width: 62%;
  height: 9%;
  border-radius: ${radii.full};
  background: radial-gradient(closest-side, #0f172a, transparent);
  transform: translateX(-50%);
  opacity: 0.25;
  animation: ${shadowPulse} 5s ease-in-out infinite;

  ${REDUCED} {
    animation: none;
  }
`;

export const effect = css`
  position: absolute;
  inset: 0;
  pointer-events: none;

  & * {
    animation-duration: var(--evo-duration);
    animation-fill-mode: both;
  }
`;

export const filterDefs = css`
  position: absolute;
`;

export const layer = css`
  position: absolute;
  inset: 0;
`;

export const oldForm = css`
  animation-name: ${oldFormOut};
`;

export const newForm = css`
  animation-name: ${newFormIn};
`;

export const silhouettes = css`
  animation-name: ${silhouettesGlow};
  animation-timing-function: ease-in-out;
`;

export const morph = css`
  position: absolute;
  inset: 0;
`;

const silhouette = css`
  filter: brightness(0) invert(1);
  animation-timing-function: linear;
`;

export const oldSilhouette = css`
  ${silhouette};
  animation-name: ${melt};
`;

export const newSilhouette = css`
  ${silhouette};
  animation-name: ${form};
`;

export const aura = css`
  position: absolute;
  inset: -12%;
  border-radius: ${radii.full};
  background: radial-gradient(
    closest-side,
    rgba(255, 255, 255, 0.55),
    var(--evo-color) 45%,
    transparent
  );
  animation-name: ${auraGlow};
`;

export const flash = css`
  position: absolute;
  inset: -40%;
  border-radius: ${radii.full};
  background: radial-gradient(
    closest-side,
    #fff 30%,
    rgba(255, 255, 255, 0.6) 55%,
    transparent
  );
  animation-name: ${flashBurst};
`;

export const shockwave = css`
  position: absolute;
  inset: 0;
  border-radius: ${radii.full};
  border: 4px solid #fff;
  box-shadow:
    0 0 24px var(--evo-color),
    inset 0 0 24px var(--evo-color);
  animation-name: ${shockwaveOut};
  animation-timing-function: ease-out;
`;

export const sparkArm = css`
  position: absolute;
  left: 50%;
  top: 50%;
  width: 0;
  height: 0;
`;

const spark = css`
  position: absolute;
  left: -0.3rem;
  top: -0.3rem;
  width: 0.6rem;
  height: 0.6rem;
  border-radius: ${radii.full};
  background: #fff;
  box-shadow: 0 0 12px 4px var(--evo-color);
`;

export const gatheringSpark = css`
  ${spark};
  && {
    animation: ${gather} calc(var(--evo-duration) * 0.18) ease-in 3 both;
  }
`;

export const burstSpark = css`
  ${spark};
  animation-name: ${burst};
  animation-timing-function: ease-out;
`;

const twinkle = keyframes`
  0% { opacity: 0; transform: scale(0) rotate(0deg); }
  50% { opacity: 1; transform: scale(1) rotate(45deg); }
  100% { opacity: 0; transform: scale(0) rotate(90deg); }
`;

export const sparkles = css`
  position: absolute;
  inset: 0;
  pointer-events: none;
`;

export const sparkle = css`
  position: absolute;
  width: 14%;
  fill: #fff;
  filter: drop-shadow(0 0 6px ${colors.pokeyellow});
  animation: ${twinkle} 0.8s ease-in-out both;
`;

export const visuallyHidden = css`
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
`;
