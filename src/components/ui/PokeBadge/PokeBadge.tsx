import type { HTMLAttributes, ReactNode } from "react";
import type { Interpolation, Theme } from "@emotion/react";
import { PokeBadgeRoot, type PokeBadgeTone } from "./PokeBadge.styles";

export type PokeBadgeProps = {
  tone?: PokeBadgeTone;
  css?: Interpolation<Theme>;
  children?: ReactNode;
} & Omit<HTMLAttributes<HTMLSpanElement>, "css">;

export function PokeBadge({
  tone = "yellow",
  css: emotionCss,
  children,
  ...rest
}: PokeBadgeProps) {
  return (
    <PokeBadgeRoot $tone={tone} css={emotionCss} {...rest}>
      {children}
    </PokeBadgeRoot>
  );
}
