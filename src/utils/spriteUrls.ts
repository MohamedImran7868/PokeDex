import type { Pokemon } from "@PokeTypes/pokemon";

/** Static sprite CDN (matches URLs returned by PokeAPI). */
const BASE =
  "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon";

/** Compact game sprite (~96px). Best for grids: small files, fast downloads. */
export function pokemonFrontSprite(id: number): string {
  return `${BASE}/${id}.png`;
}

/** Animated GIF. A few of the newest Pokémon have none. */
export function pokemonAnimatedSprite(id: number): string {
  return `${BASE}/other/showdown/${id}.gif`;
}

/** High-res illustration used on the detail hero. */
export function pokemonOfficialArtwork(id: number): string {
  return `${BASE}/other/official-artwork/${id}.png`;
}

/** Best large illustration available for a Pokémon. */
export function pokemonArtwork(pokemon: Pick<Pokemon, "id" | "sprites">): string {
  return (
    pokemon.sprites.other["official-artwork"].front_default ||
    pokemon.sprites.other.home?.front_default ||
    pokemon.sprites.front_default ||
    pokemonOfficialArtwork(pokemon.id)
  );
}
