import type { HTMLAttributes } from "react";
import type { Interpolation, Theme } from "@emotion/react";
import { PokeCardGrid } from "./PokeGrid.styles";

export type PokeGridProps = {
  css?: Interpolation<Theme>;
} & HTMLAttributes<HTMLDivElement>;

export function PokeGrid({ css: emotionCss, ...rest }: PokeGridProps) {
  return <PokeCardGrid css={emotionCss} {...rest} />;
}
