import * as S from "./LoadingSpinner.styles";

interface Props {
  label?: string;
}

export default function LoadingSpinner({ label = "Loading..." }: Props) {
  return (
    <div css={S.wrap}>
      <div css={S.ball} className="pokeball-bg animate-spin-slow" />
      <p css={S.label} className="animate-pulse-soft">{label}</p>
    </div>
  );
}
