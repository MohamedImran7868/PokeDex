import { useEffect, useState } from "react";
import { useLazyGetPokemonByNameQuery } from "@PokeStore/services/pokemonApi";
import type { Pokemon } from "@PokeTypes/pokemon";
import { DEX, type DexEntry } from "@PokeUtils/dex";
import { pokemonArtwork } from "@PokeUtils/spriteUrls";
import { preloadImage } from "@PokeUtils/preloadImage";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";

/** Better odds than the games, so a rare find is a surprise but not a myth. */
const SPECIAL_CHANCE = 0.12;
const SHINY_CHANCE = 0.1;
/** Long enough for the ball to shake three times. Matches the keyframes. */
const SHAKE_MS = 1800;

const SPECIALS = DEX.filter((p) => p.isSpecial);
const COMMONS = DEX.filter((p) => !p.isSpecial);

interface Encounter {
  entry: DexEntry;
  isShiny: boolean;
}

function roll(previousId?: number): Encounter {
  const group = Math.random() < SPECIAL_CHANCE ? SPECIALS : COMMONS;
  const pool = group.filter((p) => p.id !== previousId);
  return {
    entry: pool[Math.floor(Math.random() * pool.length)],
    isShiny: Math.random() < SHINY_CHANCE,
  };
}

type Phase =
  | { name: "shaking" }
  | { name: "revealed"; pokemon: Pokemon }
  | { name: "escaped" };

/** Picks a random Pokémon and holds it back until the ball has shaken and it is ready to show. */
export function useEncounter() {
  const reducedMotion = usePrefersReducedMotion();
  const [encounter, setEncounter] = useState(() => roll());
  const [phase, setPhase] = useState<Phase>({ name: "shaking" });
  const [fetchPokemon] = useLazyGetPokemonByNameQuery();

  useEffect(() => {
    let isStale = false;
    setPhase({ name: "shaking" });

    const shaken = new Promise((resolve) => {
      window.setTimeout(resolve, reducedMotion ? 0 : SHAKE_MS);
    });
    const load = async () => {
      const pokemon = await fetchPokemon(encounter.entry.name, true).unwrap();
      await preloadImage(pokemonArtwork(pokemon, encounter.isShiny));
      return pokemon;
    };

    Promise.all([load(), shaken]).then(
      ([pokemon]) => {
        if (!isStale) setPhase({ name: "revealed", pokemon });
      },
      () => {
        if (!isStale) setPhase({ name: "escaped" });
      }
    );
    return () => {
      isStale = true;
    };
  }, [encounter, fetchPokemon, reducedMotion]);

  return {
    ...encounter,
    phase,
    again: () => setEncounter((previous) => roll(previous.entry.id)),
  };
}
