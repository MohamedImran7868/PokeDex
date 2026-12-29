import styled from "@emotion/styled";
import { colors, radii } from "@PokeTheme/tokens";

export const PokeSelectField = styled("select")`
  font-family: inherit;
  font-size: 0.875rem;
  font-weight: 500;
  color: ${colors.slate900};
  background: ${colors.surface};
  border: 1px solid ${colors.slate200};
  border-radius: ${radii.xl};
  padding: 0.75rem 1rem;
  transition:
    border-color 0.15s ease,
    box-shadow 0.15s ease;

  &:focus {
    outline: none;
    border-color: rgba(238, 21, 21, 0.4);
    box-shadow: 0 0 0 3px rgba(238, 21, 21, 0.18);
  }
`;
