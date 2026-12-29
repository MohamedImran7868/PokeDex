import styled from "@emotion/styled";
import { colors, radii, shadows } from "@PokeTheme/tokens";

export type PokeCardVariant = "raised" | "flat" | "dashed";

type RootProps = {
  $variant: PokeCardVariant;
  $padding?: "none" | "sm" | "md" | "lg";
};

const paddingMap = {
  none: "0",
  sm: "0.75rem",
  md: "1rem",
  lg: "1.5rem",
};

export const PokeCardRoot = styled("div", {
  shouldForwardProp: (p) => !String(p).startsWith("$"),
})<RootProps>`
  border-radius: ${radii["3xl"]};
  background: ${colors.surface};
  box-shadow: ${shadows.card};
  border: 1px solid ${colors.slate100};
  padding: ${(p) => paddingMap[p.$padding ?? "none"]};

  ${(p) =>
    p.$variant === "dashed"
      ? `
    border-style: dashed;
    border-color: ${colors.slate300};
    box-shadow: none;
  `
      : ""}

  ${(p) =>
    p.$variant === "flat"
      ? `
    box-shadow: none;
  `
      : ""}
`;
