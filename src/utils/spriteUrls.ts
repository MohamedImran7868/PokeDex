/** Static sprite CDN (matches URLs returned by PokeAPI). */
const BASE =
  "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon";

/** Compact game sprite (~96px). Best for grids: small files, fast downloads. */
export function pokemonFrontSprite(id: number): string {
  return `${BASE}/${id}.png`;
}

/** High-res illustration used on the detail hero. */
export function pokemonOfficialArtwork(id: number): string {
  return `${BASE}/other/official-artwork/${id}.png`;
}
