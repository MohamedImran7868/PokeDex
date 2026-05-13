import type { CSSProperties, HTMLAttributes } from "react";
import { PokeStatFill, PokeStatTrack } from "./PokeStatBar.styles";

export type PokeStatBarProps = {
  /** 0–100 width percentage. */
  percent: number;
  fillColor: string;
} & Omit<HTMLAttributes<HTMLDivElement>, "children">;

export function PokeStatBar({
  percent,
  fillColor,
  style,
  ...rest
}: PokeStatBarProps) {
  const width = `${Math.min(100, Math.max(0, percent))}%`;
  return (
    <PokeStatTrack {...rest} style={style}>
      <PokeStatFill style={{ width, backgroundColor: fillColor } as CSSProperties} />
    </PokeStatTrack>
  );
}
