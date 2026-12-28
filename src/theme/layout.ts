import { css } from "@emotion/react";

/** Centred page column shared by the header, main content and footer. */
export const pageColumn = css`
  width: 100%;
  max-width: 120rem;
  margin-left: auto;
  margin-right: auto;
  padding-left: clamp(1rem, 3vw, 3.5rem);
  padding-right: clamp(1rem, 3vw, 3.5rem);
`;
