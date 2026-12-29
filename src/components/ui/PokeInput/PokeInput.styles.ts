import styled from "@emotion/styled";
import { colors, radii } from "@PokeTheme/tokens";

export const PokeInputField = styled("input")`
  width: 100%;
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

  &::placeholder {
    color: ${colors.slate400};
  }

  &:focus {
    outline: none;
    border-color: rgba(238, 21, 21, 0.4);
    box-shadow: 0 0 0 3px rgba(238, 21, 21, 0.18);
  }
`;

export const PokeInputWrap = styled.div`
  position: relative;
  flex: 1;
  min-width: 0;
`;

export const PokeInputIconSlot = styled.span`
  position: absolute;
  left: 0.75rem;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  color: ${colors.slate400};
  pointer-events: none;

  svg {
    width: 1.25rem;
    height: 1.25rem;
  }
`;
