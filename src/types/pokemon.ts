/** Pokémon saved as a favourite (pokeapi species slug, lowercase). */
export interface Favourite {
  name: string;
}

export type PokemonType =
  | "normal"
  | "fire"
  | "water"
  | "electric"
  | "grass"
  | "ice"
  | "fighting"
  | "poison"
  | "ground"
  | "flying"
  | "psychic"
  | "bug"
  | "rock"
  | "ghost"
  | "dragon"
  | "dark"
  | "steel"
  | "fairy";

export interface NamedAPIResource {
  name: string;
  url: string;
}

export interface PokemonSprites {
  front_default: string | null;
  front_shiny: string | null;
  other: {
    "official-artwork": {
      front_default: string | null;
      front_shiny: string | null;
    };
    home?: {
      front_default: string | null;
    };
    dream_world?: {
      front_default: string | null;
    };
    /** Animated GIFs. */
    showdown?: {
      front_default: string | null;
      front_shiny: string | null;
    };
  };
}

export interface PokemonStat {
  base_stat: number;
  effort: number;
  stat: NamedAPIResource;
}

export interface PokemonAbility {
  ability: NamedAPIResource;
  is_hidden: boolean;
  slot: number;
}

export interface PokemonTypeSlot {
  slot: number;
  type: { name: PokemonType; url: string };
}

export interface PokemonMove {
  move: NamedAPIResource;
  version_group_details: {
    level_learned_at: number;
    move_learn_method: NamedAPIResource;
    version_group: NamedAPIResource;
  }[];
}

export interface Pokemon {
  id: number;
  name: string;
  height: number;
  weight: number;
  sprites: PokemonSprites;
  /** Ogg recordings. "legacy" is the older, 8-bit one. */
  cries: { latest: string | null; legacy: string | null };
  moves: PokemonMove[];
  stats: PokemonStat[];
  abilities: PokemonAbility[];
  types: PokemonTypeSlot[];
  species: NamedAPIResource;
}

export interface PokemonSpecies {
  id: number;
  name: string;
  flavor_text_entries: {
    flavor_text: string;
    language: NamedAPIResource;
    version: NamedAPIResource;
  }[];
  genera: { genus: string; language: NamedAPIResource }[];
  color: NamedAPIResource;
  habitat: NamedAPIResource | null;
  is_legendary: boolean;
  is_mythical: boolean;
  /** 0 to 255; higher is easier. */
  capture_rate: number;
  /** Eighths that are female, or -1 for no gender. */
  gender_rate: number;
  egg_groups: NamedAPIResource[];
  generation: NamedAPIResource;
  evolution_chain: { url: string };
}

export interface EvolutionLink {
  species: NamedAPIResource;
  evolves_to: EvolutionLink[];
  evolution_details: unknown[];
}

export interface EvolutionChain {
  id: number;
  chain: EvolutionLink;
}
