import { useLayoutEffect, useRef, useState } from "react";
import { useLocation, useNavigationType } from "react-router-dom";
import type { RootState } from "@PokeStore/index";

type Filters = RootState["filters"];

interface Place {
  filters: Filters;
  /** Cards that were loaded. */
  count: number;
  /** The first card in view, and how far the window was scrolled past its top. */
  cardIndex: number;
  scrolledPast: number;
}

const SETTLE_FRAMES = 10;

/** One per visit to the list, by history entry. */
const places = new Map<string, Place>();

/** Distance from the top of the page. Unlike a bounding box, it ignores running animations. */
function pageTop(element: HTMLElement) {
  let top = 0;
  let current: Element | null = element;
  while (current instanceof HTMLElement) {
    top += current.offsetTop;
    current = current.offsetParent;
  }
  return top;
}

/** The place to return to, when the visitor came back to a list with the same filters. */
export function useSavedPlace(filters: Filters) {
  const { key } = useLocation();
  const navigationType = useNavigationType();
  const [place] = useState(() => {
    const saved = navigationType === "POP" ? places.get(key) : undefined;
    return saved?.filters === filters ? saved : undefined;
  });
  return place;
}

/**
 * Scrolls to `place` on arrival, and remembers the current place on leaving.
 * The returned ref goes on the grid of cards.
 */
export function useListPlace(
  place: Place | undefined,
  filters: Filters,
  count: number
) {
  const { key } = useLocation();
  const gridRef = useRef<HTMLDivElement>(null);
  const latest = useRef({ key, filters, count });
  latest.current = { key, filters, count };

  useLayoutEffect(() => {
    // The browser's own position is wrong once the cards above have another height.
    history.scrollRestoration = "manual";

    const restore = () => {
      if (!place) return;
      const card = gridRef.current?.children[place.cardIndex];
      if (card instanceof HTMLElement) {
        window.scrollTo(0, pageTop(card) + place.scrolledPast);
      }
    };
    // Cards take their exact height once on screen, which shifts the page for a moment.
    let frame = 0;
    let framesLeft = place ? SETTLE_FRAMES : 0;
    const settle = () => {
      restore();
      if (framesLeft-- > 0) frame = requestAnimationFrame(settle);
    };
    settle();

    return () => {
      cancelAnimationFrame(frame);
      history.scrollRestoration = "auto";
      const cards = [...(gridRef.current?.children ?? [])] as HTMLElement[];
      const cardIndex = cards.findIndex(
        (card) => pageTop(card) + card.offsetHeight > window.scrollY
      );
      if (cardIndex < 0) return;
      const { key: visit, ...list } = latest.current;
      places.set(visit, {
        ...list,
        cardIndex,
        scrolledPast: window.scrollY - pageTop(cards[cardIndex]),
      });
    };
  }, [place]);

  return gridRef;
}
