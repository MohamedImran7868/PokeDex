import { useEffect, useRef, useState } from "react";

/**
 * Loads the next batch shortly before the returned element scrolls into view.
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
      { rootMargin: "300px" }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [element, enabled, shownCount]);

  return setElement;
}
