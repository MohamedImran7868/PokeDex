import type { ComponentProps, ReactNode } from "react";
import type { Interpolation, Theme } from "@emotion/react";
import { StyledPokeLink, type PokeLinkVariant } from "./PokeLink.styles";

type StyledLinkProps = ComponentProps<typeof StyledPokeLink>;

export type PokeLinkProps = Omit<StyledLinkProps, "$variant" | "children"> & {
  variant?: PokeLinkVariant;
  children?: ReactNode;
  css?: Interpolation<Theme>;
};

export function PokeLink({
  variant = "primaryInline",
  children,
  css: emotionCss,
  ...rest
}: PokeLinkProps) {
  return (
    <StyledPokeLink $variant={variant} css={emotionCss} {...rest}>
      {children}
    </StyledPokeLink>
  );
}
