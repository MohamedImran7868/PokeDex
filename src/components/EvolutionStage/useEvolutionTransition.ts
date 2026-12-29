import { useEffect, useRef, useState } from "react";
import type { Pokemon } from "@PokeTypes/pokemon";
import type { EvolutionRelation } from "@PokeUtils/evolution";
import { pokemonArtwork } from "@PokeUtils/spriteUrls";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";

export interface EvolutionTransition {
  id: number;
  kind: Exclude<EvolutionRelation, "none">;
  from: Pokemon;
  to: Pokemon;
  durationMs: number;
}

const DURATION_MS = { evolve: 3000, shift: 1300 } as const;
/** Fraction of the animation at which the new form bursts out. Matches the keyframes. */
const REVEAL_AT = 0.7;
const ARTWORK_TIMEOUT_MS = 4000;

function preloadArtwork(src: string): Promise<void> {
  const image = new Image();
  image.src = src;
  const decoded = image.decode().catch(() => undefined);
  const timeout = new Promise<void>((resolve) => {
    window.setTimeout(resolve, ARTWORK_TIMEOUT_MS);
  });
  return Promise.race([decoded, timeout]);
}

/**
 * Holds the page on the current Pokémon while its evolution plays.
 * `displayed` becomes `target` at the moment the new form is revealed.
 */
export function useEvolutionTransition(
  target: Pokemon | undefined,
  relate: (from: Pokemon, to: Pokemon) => EvolutionRelation,
  isShiny: boolean
) {
  const reducedMotion = usePrefersReducedMotion();
  const [displayed, setDisplayed] = useState(target);
  const [transition, setTransition] = useState<EvolutionTransition | null>(null);
  const latest = useRef({ displayed, relate, reducedMotion, isShiny });
  latest.current = { displayed, relate, reducedMotion, isShiny };
  const nextId = useRef(0);

  useEffect(() => {
    if (!target) return;
    const { displayed: from, relate, reducedMotion, isShiny } = latest.current;
    setTransition(null);

    const kind = from && !reducedMotion ? relate(from, target) : "none";
    if (!from || kind === "none") {
      setDisplayed(target);
      return;
    }

    let cancelled = false;
    const timers: number[] = [];
    const durationMs = DURATION_MS[kind];

    void preloadArtwork(pokemonArtwork(target, isShiny)).then(() => {
      if (cancelled) return;
      nextId.current += 1;
      setTransition({ id: nextId.current, kind, from, to: target, durationMs });
      timers.push(
        window.setTimeout(() => setDisplayed(target), durationMs * REVEAL_AT),
        window.setTimeout(() => setTransition(null), durationMs)
      );
    });

    return () => {
      cancelled = true;
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, [target]);

  return { displayed: displayed ?? target, transition };
}
