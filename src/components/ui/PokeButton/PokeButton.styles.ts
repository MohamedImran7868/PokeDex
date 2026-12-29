import styled from "@emotion/styled";
import { colors, glass, radii, shadows } from "@PokeTheme/tokens";
import { mq } from "@PokeTheme/media";

export type PokeButtonVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "ghost"
  | "dangerOutline"
  | "inverse"
  | "inverseMuted"
  | "dark"
  | "navActive"
  | "navInactive"
  | "pillActive"
  | "pillInactive"
  | "toggleOn"
  | "toggleOff"
  | "shinyOn"
  | "iconGhost"
  | "iconFloating";

export type PokeButtonSize = "xs" | "sm" | "md" | "lg";

const sizePadding: Record<PokeButtonSize, string> = {
  xs: "0.375rem 0.5rem",
  sm: "0.375rem 0.75rem",
  md: "0.5rem 1rem",
  lg: "0.75rem 1.5rem",
};

const sizeFont: Record<PokeButtonSize, string> = {
  xs: "0.75rem",
  sm: "0.8125rem",
  md: "0.875rem",
  lg: "1rem",
};

type StyledProps = {
  $variant: PokeButtonVariant;
  $size: PokeButtonSize;
  $fullWidth?: boolean;
};

export const StyledPokeButton = styled("button", {
  shouldForwardProp: (p) => !String(p).startsWith("$"),
})<StyledProps>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  font-family: inherit;
  font-weight: 600;
  line-height: 1.25;
  border: 1px solid transparent;
  border-radius: ${radii.lg};
  cursor: pointer;
  text-decoration: none;
  transition:
    background-color 0.15s ease,
    color 0.15s ease,
    border-color 0.15s ease,
    box-shadow 0.15s ease,
    transform 0.15s ease,
    opacity 0.15s ease;

  ${(p) => (p.$fullWidth ? "width: 100%;" : "")}
  padding: ${(p) => sizePadding[p.$size]};
  font-size: ${(p) => sizeFont[p.$size]};

  &:disabled {
    opacity: 0.55;
    cursor: not-allowed;
  }

  ${(p) => {
    switch (p.$variant) {
      case "primary":
        return `
          background: ${colors.pokered};
          color: ${colors.white};
          box-shadow: ${shadows.md};
          &:hover:not(:disabled) {
            background: ${colors.pokered2};
          }
        `;
      case "secondary":
        return `
          background: ${colors.surface};
          color: ${colors.slate700};
          border-color: ${colors.slate200};
          &:hover:not(:disabled) {
            background: ${colors.slate50};
          }
        `;
      case "outline":
        return `
          background: ${colors.surface};
          color: ${colors.slate700};
          border-color: ${colors.slate200};
          &:hover:not(:disabled) {
            background: ${colors.slate50};
          }
        `;
      case "ghost":
        return `
          background: transparent;
          color: ${colors.slate600};
          border-color: transparent;
          &:hover:not(:disabled) {
            color: ${colors.slate900};
          }
        `;
      case "dangerOutline":
        return `
          background: ${colors.surface};
          color: ${colors.rose600};
          border-color: ${colors.rose200};
          &:hover:not(:disabled) {
            background: ${colors.rose50};
          }
        `;
      case "inverse":
        return `
          background: ${colors.white};
          color: ${colors.pokered};
          border-color: ${colors.white};
          &:hover:not(:disabled) {
            filter: brightness(0.97);
          }
        `;
      case "inverseMuted":
        return `
          background: rgba(255, 255, 255, 0.1);
          color: ${colors.white};
          border-color: rgba(255, 255, 255, 0.3);
          &:hover:not(:disabled) {
            background: rgba(255, 255, 255, 0.2);
          }
        `;
      case "dark":
        return `
          background: ${colors.slate900};
          color: ${colors.surface};
          border-color: ${colors.slate900};
          &:hover:not(:disabled) {
            opacity: 0.92;
          }
        `;
      case "navActive":
        return `
          background: ${colors.white};
          color: ${colors.pokered};
          box-shadow: ${shadows.md};
        `;
      case "navInactive":
        return `
          background: transparent;
          color: rgba(255, 255, 255, 0.8);
          border-color: transparent;
          &:hover:not(:disabled) {
            color: ${colors.white};
            background: rgba(255, 255, 255, 0.1);
          }
        `;
      case "pillActive":
        return `
          background: ${colors.white};
          color: ${colors.pokered};
          border-color: ${colors.white};
          border-radius: ${radii.full};
          font-weight: 700;
        `;
      case "pillInactive":
        return `
          background: rgba(255, 255, 255, 0.1);
          color: ${colors.white};
          border-color: rgba(255, 255, 255, 0.3);
          border-radius: ${radii.full};
          font-weight: 700;
          &:hover:not(:disabled) {
            background: rgba(255, 255, 255, 0.2);
          }
        `;
      case "toggleOn":
        return `
          background: ${colors.pokered};
          color: ${colors.white};
          border-color: ${colors.pokered};
          box-shadow: 0 0 0 2px rgba(15, 23, 42, 0.12);
        `;
      case "toggleOff":
        return `
          background: ${colors.surface};
          color: ${colors.slate700};
          border-color: ${colors.slate200};
          &:hover:not(:disabled) {
            background: ${colors.slate50};
          }
        `;
      case "shinyOn":
        return `
          background: ${colors.pokeyellow};
          color: ${colors.ink};
          border-color: ${colors.pokeyellow};
        `;
      case "iconGhost":
        return `
          padding: 0.375rem;
          border-radius: ${radii.full};
          background: ${glass(0.7)};
          color: ${colors.slate500};
          border-color: transparent;
          &:hover:not(:disabled) {
            background: ${colors.surface};
          }
        `;
      case "iconFloating":
        return `
          padding: 0.5rem;
          border-radius: ${radii.full};
          background: ${glass(0.92)};
          color: ${colors.slate700};
          border-color: ${colors.slate200};
          box-shadow: ${shadows.md};
          &:hover:not(:disabled) {
            background: ${colors.surface};
            color: ${colors.accent};
          }
        `;
      default:
        return "";
    }
  }}

  ${(p) =>
    p.$variant === "navActive" || p.$variant === "navInactive"
      ? `
    ${mq.sm} {
      padding: 0.5rem 0.75rem;
      font-size: 0.875rem;
    }
  `
      : ""}
`;
