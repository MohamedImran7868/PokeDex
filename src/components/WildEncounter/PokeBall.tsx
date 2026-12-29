import type { SVGProps } from "react";

/** A Poké Ball in two halves, tagged so styles can swing it open. */
export default function PokeBall(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 100 100" overflow="visible" aria-hidden {...props}>
      <g data-half="bottom">
        <path d="M4 50a46 46 0 0 0 92 0z" fill="#fff" />
        <path d="M4 50a46 46 0 0 0 92 0z" fill="none" stroke="#0f172a" strokeWidth="5" />
      </g>
      <g data-half="top">
        <path d="M4 50a46 46 0 0 1 92 0z" fill="#ee1515" />
        <path d="M18 34a36 36 0 0 1 18-17" fill="none" stroke="#fff" strokeOpacity=".6" strokeWidth="6" strokeLinecap="round" />
        <path d="M4 50a46 46 0 0 1 92 0z" fill="none" stroke="#0f172a" strokeWidth="5" />
        <circle cx="50" cy="50" r="14" fill="#fff" stroke="#0f172a" strokeWidth="6" />
        <circle data-button cx="50" cy="50" r="6" fill="#e2e8f0" />
      </g>
    </svg>
  );
}
