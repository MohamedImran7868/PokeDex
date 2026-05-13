import type { ButtonHTMLAttributes, ReactNode } from "react";
import { forwardRef } from "react";
import type { Interpolation, Theme } from "@emotion/react";
import {
  StyledPokeButton,
  type PokeButtonSize,
  type PokeButtonVariant,
} from "./PokeButton.styles";

export type PokeButtonProps = {
  variant?: PokeButtonVariant;
  size?: PokeButtonSize;
  fullWidth?: boolean;
  /** Extra Emotion styles merged onto the button. */
  css?: Interpolation<Theme>;
  children?: ReactNode;
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "css">;

export const PokeButton = forwardRef<HTMLButtonElement, PokeButtonProps>(
  function PokeButton(
    {
      variant = "primary",
      size = "md",
      fullWidth,
      type = "button",
      css: emotionCss,
      ...rest
    },
    ref
  ) {
    return (
      <StyledPokeButton
        ref={ref}
        type={type}
        css={emotionCss}
        $variant={variant}
        $size={size}
        $fullWidth={fullWidth}
        {...rest}
      />
    );
  }
);
