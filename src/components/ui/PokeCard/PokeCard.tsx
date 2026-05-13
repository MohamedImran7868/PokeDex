import type { ElementType, HTMLAttributes, ReactNode } from "react";
import type { Interpolation, Theme } from "@emotion/react";
import { PokeCardRoot, type PokeCardVariant } from "./PokeCard.styles";

export type PokeCardProps = {
  variant?: PokeCardVariant;
  padding?: "none" | "sm" | "md" | "lg";
  as?: ElementType;
  css?: Interpolation<Theme>;
  children?: ReactNode;
} & Omit<HTMLAttributes<HTMLDivElement>, "css">;

export function PokeCard({
  variant = "raised",
  padding = "none",
  as,
  css: emotionCss,
  children,
  ...rest
}: PokeCardProps) {
  return (
    <PokeCardRoot
      as={as}
      $variant={variant}
      $padding={padding}
      css={emotionCss}
      {...rest}
    >
      {children}
    </PokeCardRoot>
  );
}
