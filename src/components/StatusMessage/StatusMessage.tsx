import type { ReactNode } from "react";
import * as S from "./StatusMessage.styles";

interface StatusMessageProps {
  title: string;
  hint?: string;
  tone?: "empty" | "error";
  /** Button or link that gets the visitor moving again. */
  action?: ReactNode;
}

/** Fills the space where content would be: nothing to show, or it could not load. */
export default function StatusMessage({
  title,
  hint,
  tone = "empty",
  action,
}: StatusMessageProps) {
  const isError = tone === "error";
  return (
    <div css={S.root} role={isError ? "alert" : "status"}>
      <div css={S.ball(isError)} className="pokeball-bg" aria-hidden />
      <p css={S.title}>{title}</p>
      {hint && <p css={S.hint}>{hint}</p>}
      {action && <div css={S.action}>{action}</div>}
    </div>
  );
}
