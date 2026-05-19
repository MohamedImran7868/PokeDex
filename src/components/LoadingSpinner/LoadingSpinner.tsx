import { getLabel } from "@PokeI18n";
import * as S from "./LoadingSpinner.styles";

interface Props {
  label?: string;
}

/** Inline fallback loader (global overlay preferred for API loads). */
export default function LoadingSpinner({
  label = getLabel("LblLoading"),
}: Props) {
  return (
    <div css={S.wrap}>
      <div
        css={S.ball}
        className="pokeball-bg animate-float animate-spin-slow"
        aria-hidden
      />
      {label ?
        <p css={S.label} className="animate-pulse-soft">
          {label}
        </p>
      : null}
    </div>
  );
}
