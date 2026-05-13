import type { SelectHTMLAttributes } from "react";
import { forwardRef } from "react";
import type { Interpolation, Theme } from "@emotion/react";
import { PokeSelectField } from "./PokeSelect.styles";

export type PokeSelectProps = {
  css?: Interpolation<Theme>;
} & Omit<SelectHTMLAttributes<HTMLSelectElement>, "css">;

export const PokeSelect = forwardRef<HTMLSelectElement, PokeSelectProps>(
  function PokeSelect({ css: emotionCss, ...rest }, ref) {
    return <PokeSelectField ref={ref} css={emotionCss} {...rest} />;
  }
);
