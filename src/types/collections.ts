/** User-named group of Pokémon (species slugs, lowercase — same as PokéAPI `name`). */
export interface PokemonCollection {
  id: string;
  name: string;
  pokemonNames: string[];
}
