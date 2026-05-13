import styled from "@emotion/styled";
import { colors, radii } from "@PokeTheme/tokens";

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
  transition: width 0.7s ease;
`;
