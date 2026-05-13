import type { InputHTMLAttributes, ReactNode } from "react";
import { forwardRef } from "react";
import type { Interpolation, Theme } from "@emotion/react";
import {
  PokeInputField,
  PokeInputIconSlot,
  PokeInputWrap,
} from "./PokeInput.styles";

export type PokeInputProps = {
  /** Renders inside the field on the left (e.g. search icon). */
  leftAdornment?: ReactNode;
  css?: Interpolation<Theme>;
} & Omit<InputHTMLAttributes<HTMLInputElement>, "css">;

export const PokeInput = forwardRef<HTMLInputElement, PokeInputProps>(
  function PokeInput(
    { leftAdornment, css: emotionCss, style, className, ...rest },
    ref
  ) {
    const padded = Boolean(leftAdornment);
    return (
      <PokeInputWrap css={emotionCss} className={className} style={style}>
        {leftAdornment ? (
          <PokeInputIconSlot>{leftAdornment}</PokeInputIconSlot>
        ) : null}
        <PokeInputField
          ref={ref}
          css={padded ? { paddingLeft: "2.5rem" } : undefined}
          {...rest}
        />
      </PokeInputWrap>
    );
  }
);
