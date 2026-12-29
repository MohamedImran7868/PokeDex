import { forwardRef, type HTMLAttributes } from "react";
import type { Interpolation, Theme } from "@emotion/react";
import { PokeCardGrid } from "./PokeGrid.styles";

export type PokeGridProps = {
  css?: Interpolation<Theme>;
} & HTMLAttributes<HTMLDivElement>;

export const PokeGrid = forwardRef<HTMLDivElement, PokeGridProps>(
  function PokeGrid({ css: emotionCss, ...rest }, ref) {
    return <PokeCardGrid ref={ref} css={emotionCss} {...rest} />;
  }
);
