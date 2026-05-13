import styled from "@emotion/styled";
import { Link } from "react-router-dom";
import { colors, radii, shadows } from "@PokeTheme/tokens";

export type PokeLinkVariant = "primaryButton" | "primaryInline" | "subtle";

type LProps = { $variant: PokeLinkVariant };

export const StyledPokeLink = styled(Link, {
  shouldForwardProp: (p) => !String(p).startsWith("$"),
})<LProps>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  text-decoration: none;
  font-weight: 600;
  transition:
    background-color 0.15s ease,
    color 0.15s ease,
    opacity 0.15s ease;

  ${(p) => {
    switch (p.$variant) {
      case "primaryButton":
        return `
          padding: 0.625rem 1.25rem;
          border-radius: ${radii.xl};
          background: ${colors.pokered};
          color: ${colors.white};
          box-shadow: ${shadows.md};
          &:hover {
            background: ${colors.pokered2};
          }
        `;
      case "primaryInline":
        return `
          color: ${colors.pokered};
          font-size: 0.875rem;
          &:hover {
            text-decoration: underline;
          }
        `;
      case "subtle":
        return `
          color: ${colors.slate600};
          font-size: 0.875rem;
          &:hover {
            color: ${colors.slate900};
          }
        `;
      default:
        return "";
    }
  }}
`;
