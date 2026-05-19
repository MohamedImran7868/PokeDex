import { useLoading } from "../../context/LoadingContext";
import * as S from "./GlobalLoading.styles";

export default function GlobalLoading() {
  const { isLoading } = useLoading();

  if (!isLoading) return null;

  const Overlay = "div" as const;

  return (
    <Overlay
      css={S.overlay}
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      <div
        css={S.ball}
        className="pokeball-bg animate-float animate-spin-slow"
      />
    </Overlay>
  );
}
