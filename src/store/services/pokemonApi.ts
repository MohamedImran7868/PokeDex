import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type {
  EvolutionChain,
  Pokemon,
  PokemonListResponse,
  PokemonSpecies,
} from "@PokeTypes/pokemon";

export type PokemonByNameArg =
  | string
  | { name: string; globalLoader?: boolean };

function resolvePokemonName(arg: PokemonByNameArg): string {
  return (typeof arg === "string" ? arg : arg.name).toLowerCase();
}

export const pokemonApi = createApi({
  reducerPath: "pokemonApi",
  baseQuery: fetchBaseQuery({ baseUrl: "https://pokeapi.co/api/v2/" }),
  keepUnusedDataFor: 60 * 10,
  endpoints: (builder) => ({
    getPokemonList: builder.query<
      PokemonListResponse,
      { limit?: number; offset?: number }
    >({
      query: ({ limit = 151, offset = 0 } = {}) =>
        `pokemon?limit=${limit}&offset=${offset}`,
    }),
    getPokemonByName: builder.query<Pokemon, PokemonByNameArg>({
      query: (arg) => `pokemon/${resolvePokemonName(arg)}`,
    }),
    getPokemonById: builder.query<Pokemon, number>({
      query: (id) => `pokemon/${id}`,
    }),
    getSpecies: builder.query<PokemonSpecies, string | number>({
      query: (idOrName) => `pokemon-species/${idOrName}`,
    }),
    getEvolutionChain: builder.query<EvolutionChain, number>({
      query: (id) => `evolution-chain/${id}`,
    }),
  }),
});

export const {
  useGetPokemonListQuery,
  useGetPokemonByNameQuery,
  useLazyGetPokemonByNameQuery,
  useGetPokemonByIdQuery,
  useGetSpeciesQuery,
  useGetEvolutionChainQuery,
} = pokemonApi;
