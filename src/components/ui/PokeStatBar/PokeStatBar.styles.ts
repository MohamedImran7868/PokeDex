import { keyframes } from "@emotion/react";
import styled from "@emotion/styled";
import { colors, radii } from "@PokeTheme/tokens";

const grow = keyframes`
  from { transform: translateX(-100%); }
  to { transform: none; }
`;

export const PokeStatTrack = styled.div`
  height: 0.5rem;
  border-radius: ${radii.full};
  background: ${colors.slate200};
  overflow: hidden;
`;

export const PokeStatFill = styled.span`
  display: block;
  height: 100%;
  border-radius: ${radii.full};
  transition:
    width 0.9s cubic-bezier(0.2, 0.8, 0.3, 1),
    background-color 0.9s ease;
  animation: ${grow} 0.9s 0.15s cubic-bezier(0.2, 0.8, 0.3, 1) backwards;
`;
