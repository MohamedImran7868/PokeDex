import styled from "@emotion/styled";
import { colors, radii } from "@PokeTheme/tokens";

export type PokeBadgeTone = "yellow" | "muted" | "dark" | "fuchsia" | "whiteGhost";

type Props = { $tone: PokeBadgeTone };

export const PokeBadgeRoot = styled("span", {
  shouldForwardProp: (p) => !String(p).startsWith("$"),
})<Props>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 1.25rem;
  height: 1.25rem;
  padding: 0 0.25rem;
  border-radius: ${radii.full};
  font-size: 0.6875rem;
  font-weight: 700;
  line-height: 1;

  ${(p) => {
    switch (p.$tone) {
      case "yellow":
        return `
          background: ${colors.pokeyellow};
          color: ${colors.slate900};
        `;
      case "muted":
        return `
          background: rgba(255, 255, 255, 0.2);
          color: ${colors.white};
        `;
      case "dark":
        return `
          background: ${colors.slate900};
          color: ${colors.white};
        `;
      case "fuchsia":
        return `
          background: ${colors.fuchsia500};
          color: ${colors.white};
        `;
      case "whiteGhost":
        return `
          background: rgba(255, 255, 255, 0.5);
          color: ${colors.slate700};
        `;
      default:
        return "";
    }
  }}
`;
