import { useEffect, useRef, useState } from "react";

/** Far enough ahead that a fast scroll does not catch up with it. */
const LOAD_AHEAD = "3000px";

/**
 * Loads the next batch well before the returned element scrolls into view.
 * `shownCount` re-arms it, because a tall screen can still show the element after a batch.
 */
export function useAutoLoad(
  loadMore: () => void,
  enabled: boolean,
  shownCount: number
) {
  const [element, setElement] = useState<HTMLElement | null>(null);
  const latestLoadMore = useRef(loadMore);
  latestLoadMore.current = loadMore;

  useEffect(() => {
    if (!element || !enabled) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        latestLoadMore.current();
      },
      { rootMargin: LOAD_AHEAD }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [element, enabled, shownCount]);

  return setElement;
}
