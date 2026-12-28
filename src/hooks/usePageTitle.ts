import { useEffect } from "react";

const DEFAULT_TITLE = document.title;

/** Names the browser tab after the current page, and restores the site title on leaving. */
export function usePageTitle(title: string | undefined) {
  useEffect(() => {
    if (!title) return;
    document.title = `${title} | Pokédex`;
    return () => {
      document.title = DEFAULT_TITLE;
    };
  }, [title]);
}
