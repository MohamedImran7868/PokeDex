import { css, keyframes } from "@emotion/react";
import { heroDimming } from "@PokeComponent/EvolutionStage/EvolutionStage.styles";
import { colors, radii, shadows } from "@PokeTheme/tokens";
import { mq, mqMax } from "@PokeTheme/media";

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
  width: 100%;
  max-width: 110rem;
  margin: 0 auto;
  min-width: 0;
`;

export const topBar = css`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
`;

export const backBtn = css`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.875rem;
  font-weight: 600;
  color: ${colors.slate600};
  background: none;
  border: none;
  padding: 0;
  cursor: pointer;
  transition: color 0.15s ease;

  &:hover {
    color: ${colors.slate900};
  }
`;

export const backIcon = css`
  width: 1rem;
  height: 1rem;
`;

export const actionsRow = css`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
  justify-content: flex-end;
`;

export const favToggle = (isFav: boolean) => css`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  border-radius: ${radii.xl};
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;
  transition:
    background-color 0.15s ease,
    border-color 0.15s ease,
    color 0.15s ease;

  ${isFav
    ? `
    background: ${colors.pokered};
    color: ${colors.white};
    border: 1px solid ${colors.pokered};
    box-shadow: ${shadows.md};
  `
    : `
    background: ${colors.white};
    color: ${colors.slate700};
    border: 1px solid ${colors.slate200};
    &:hover {
      background: ${colors.slate50};
    }
  `}
`;

export const heroSection = css`
  position: relative;
  overflow: hidden;
  max-width: 100%;
  box-sizing: border-box;
  border-radius: ${radii["3xl"]};
  box-shadow: ${shadows.card};
  border: 1px solid ${colors.slate100};
  padding: 1.5rem;

  ${mqMax.xs} {
    padding: 1rem;
  }

  ${mq.sm} {
    padding: 2.5rem;
  }
`;

export const heroBlur = css`
  position: absolute;
  right: -4rem;
  top: -4rem;
  width: 18rem;
  height: 18rem;
  border-radius: ${radii.full};
  background: rgba(255, 255, 255, 0.5);
  filter: blur(40px);
`;

export const heroPokeball = css`
  position: absolute;
  right: 2.5rem;
  bottom: 2rem;
  width: 6rem;
  height: 6rem;
  border-radius: ${radii.full};
  opacity: 0.5;
  animation: ${float} 4s ease-in-out infinite;
`;

export const heroGrid = css`
  position: relative;
  display: grid;
  gap: 2rem;
  align-items: center;
  min-width: 0;

  & > * {
    min-width: 0;
  }

  ${mq.md} {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  }
`;

export const genusLine = css`
  font-size: 0.8125rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  color: ${colors.slate700};
  overflow-wrap: anywhere;
`;

export const nameTitle = css`
  margin-top: 0.5rem;
  font-size: 2.25rem;
  font-weight: 800;
  text-transform: capitalize;
  color: ${colors.slate900};
  text-shadow: 0 1px 2px rgba(255, 255, 255, 0.4);
  line-height: 1.1;
  overflow-wrap: anywhere;

  ${mqMax.xs} {
    font-size: 1.75rem;
  }

  ${mq.sm} {
    font-size: 3rem;
  }
`;

export const typeRow = css`
  margin-top: 0.75rem;
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
`;

export const tagLegendary = css`
  padding: 0.25rem 0.75rem;
  border-radius: ${radii.full};
  font-size: 0.8125rem;
  font-weight: 700;
  text-transform: uppercase;
  color: ${colors.slate900};
  background: ${colors.pokeyellow};
`;

export const tagMythical = css`
  padding: 0.25rem 0.75rem;
  border-radius: ${radii.full};
  font-size: 0.8125rem;
  font-weight: 700;
  text-transform: uppercase;
  color: ${colors.white};
  background: ${colors.fuchsia500};
`;

export const flavor = css`
  margin-top: 1.25rem;
  max-width: 60ch;
  font-size: 1.0625rem;
  color: ${colors.slate700};
  line-height: 1.6;
  overflow-wrap: anywhere;
`;

export const infoGrid = css`
  margin-top: 1.25rem;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.75rem;

  ${mq.sm} {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
`;

export const infoBox = css`
  border-radius: ${radii.xl};
  background: rgba(255, 255, 255, 0.7);
  border: 1px solid ${colors.white};
  padding: 0.5rem 0.75rem;
`;

export const infoLabel = css`
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: ${colors.slate500};
`;

export const infoValue = css`
  font-size: 1rem;
  font-weight: 700;
  color: ${colors.slate900};
`;

export const artWrap = css`
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  max-width: 100%;
  min-height: 16rem;
  padding-left: 2.75rem;
  padding-right: 2.75rem;
  box-sizing: border-box;

  ${mqMax.xs} {
    min-height: 12rem;
    padding-left: 2.25rem;
    padding-right: 2.25rem;
  }

  ${mq.sm} {
    min-height: 20rem;
    padding-left: 3.5rem;
    padding-right: 3.5rem;
  }
`;

export const evoNavBtn = css`
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 2.5rem;
  width: 2.5rem;
  border-radius: ${radii.full};

  ${mqMax.xs} {
    height: 2.25rem;
    width: 2.25rem;
  }

  ${mq.sm} {
    height: 2.75rem;
    width: 2.75rem;
  }
  background: rgba(255, 255, 255, 0.92);
  color: ${colors.slate700};
  border: 1px solid ${colors.slate200};
  box-shadow: ${shadows.md};
  cursor: pointer;
  transition:
    background-color 0.15s ease,
    color 0.15s ease;

  &:hover {
    background: ${colors.white};
    color: ${colors.pokered};
  }
`;

export const evoNavLeft = css`
  ${evoNavBtn};
  left: 0;

  ${mq.md} {
    left: 0.5rem;
  }
`;

export const evoNavRight = css`
  ${evoNavBtn};
  right: 0;

  ${mq.md} {
    right: 0.5rem;
  }
`;

export const evoCounter = css`
  position: absolute;
  bottom: -1.5rem;
  left: 50%;
  transform: translateX(-50%);
  font-size: 0.75rem;
  font-weight: 600;
  color: rgba(71, 85, 105, 0.9);
  font-variant-numeric: tabular-nums;
`;

/** Darkens the hero so the glowing silhouette stands out. */
export const heroDim = css`
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at 70% 50%, #1e293b, #0b1120);
  animation: ${heroDimming} both;
`;

export const heroText = (isEvolving: boolean) => css`
  opacity: ${isEvolving ? 0 : 1};
  transition: opacity ${isEvolving ? "0.25s" : "0.6s"} ease;
`;

export const evoPicker = css`
  position: absolute;
  inset: 0;
  z-index: 11;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: safe center;
  gap: 0.5rem;
  padding: 0.5rem;
  margin-right: 2.75rem;
  border-radius: ${radii["3xl"]};
  background: ${colors.white};
  box-shadow: ${shadows.xl};
  overflow: auto;

  ${mq.sm} {
    gap: 0.75rem;
    padding: 0.75rem;
    margin-right: 3.25rem;
  }
`;

export const evoPickerTitle = css`
  margin: 0;
  font-weight: 800;
  color: ${colors.slate900};
`;

/** Phones get smaller tiles, so all of Eevee's evolutions fit without scrolling. */
export const evoPickerGrid = css`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.25rem;

  a {
    width: 3.5rem;
    padding: 0.25rem;
  }

  a > div {
    width: 2.75rem;
    height: 2.75rem;
  }

  a > span {
    font-size: 0.6875rem;
  }

  ${mq.sm} {
    gap: 0.5rem;

    a {
      width: auto;
      padding: 0.75rem;
    }

    a > div {
      width: 5rem;
      height: 5rem;
    }

    a > span {
      font-size: 0.8125rem;
    }
  }
`;

export const twoCol = css`
  display: grid;
  gap: 1.5rem;

  ${mq.md} {
    grid-template-columns: 1fr 1fr;
  }
`;

export const panel = css`
  border-radius: ${radii["2xl"]};
  background: ${colors.white};
  box-shadow: ${shadows.card};
  border: 1px solid ${colors.slate100};
  padding: 1.5rem;
`;

export const panelTitle = css`
  font-weight: 800;
  color: ${colors.slate900};
  margin: 0 0 1rem;
`;

export const statRows = css`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
`;

export const statRowHead = css`
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 0.875rem;
  font-weight: 600;
  color: ${colors.slate600};
  margin-bottom: 0.25rem;
`;

export const statTotal = css`
  padding-top: 0.5rem;
  margin-top: 0.5rem;
  border-top: 1px solid ${colors.slate100};
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 0.875rem;
  font-weight: 700;
`;

export const abilitiesList = css`
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

export const abilityRow = css`
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-radius: ${radii.lg};
  border: 1px solid ${colors.slate100};
  background: ${colors.slate50};
  padding: 0.5rem 0.75rem;
`;

export const abilityName = css`
  text-transform: capitalize;
  font-weight: 600;
  color: ${colors.slate800};
`;

export const hiddenTag = css`
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  padding: 0.125rem 0.5rem;
  border-radius: ${radii.full};
  background: ${colors.slate900};
  color: ${colors.white};
`;

export const matchups = css`
  margin: 0.75rem 0 0;
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  gap: 0.75rem 1rem;
  align-items: baseline;
`;

export const matchupLabel = css`
  font-size: 0.875rem;
  font-weight: 600;
  color: ${colors.slate600};
`;

export const matchupTypes = css`
  margin: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 0.375rem;
`;

export const matchupChip = css`
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
`;

export const matchupHint = css`
  margin: 0.75rem 0 0;
  font-size: 0.8125rem;
  color: ${colors.slate500};
`;

export const habitatTitle = css`
  font-weight: 700;
  color: ${colors.slate900};
  margin: 1.5rem 0 0.25rem;
`;

export const habitatText = css`
  margin: 0;
  color: ${colors.slate600};
  text-transform: capitalize;
`;

export const evoSectionInner = css`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;

  ${mq.sm} {
    gap: 1rem;
  }
`;

export const evoStageRow = css`
  display: flex;
  align-items: center;
  gap: 0.5rem;

  ${mq.sm} {
    gap: 1rem;
  }
`;

export const evoChevron = css`
  width: 1.5rem;
  height: 1.5rem;
  color: ${colors.slate400};
`;

export const notFound = css`
  text-align: center;
  padding: 4rem 1rem;
`;

export const notFoundText = css`
  color: ${colors.rose600};
  font-weight: 600;
`;

export const evoItem = (active: boolean) => css`
  display: flex;
  flex-direction: column;
  align-items: center;
  border-radius: ${radii.xl};
  padding: 0.75rem;
  border: 1px solid
    ${active ? "rgba(238, 21, 21, 0.3)" : colors.slate100};
  background: ${active ? "rgba(238, 21, 21, 0.1)" : colors.slate50};
  text-decoration: none;
  color: inherit;
  transition: background-color 0.15s ease;

  &:hover {
    background: ${active ? "rgba(238, 21, 21, 0.12)" : colors.slate100};
  }
`;

export const evoImg = css`
  width: 5rem;
  height: 5rem;
`;

export const evoPlaceholder = css`
  width: 5rem;
  height: 5rem;
  border-radius: ${radii.full};
  background: ${colors.slate200};
`;

export const evoName = css`
  margin-top: 0.25rem;
  font-size: 0.8125rem;
  font-weight: 700;
  text-transform: capitalize;
  color: ${colors.slate700};
`;

export const favIcon = css`
  width: 1rem;
  height: 1rem;
`;

export const evoNavIcon = css`
  width: 1.5rem;
  height: 1.5rem;
`;
