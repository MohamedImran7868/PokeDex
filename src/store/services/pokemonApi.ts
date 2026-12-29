import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type {
  EvolutionChain,
  Pokemon,
  PokemonSpecies,
} from "@PokeTypes/pokemon";
import { findInDex } from "@PokeUtils/dex";

export const pokemonApi = createApi({
  reducerPath: "pokemonApi",
  baseQuery: fetchBaseQuery({ baseUrl: "https://pokeapi.co/api/v2/" }),
  keepUnusedDataFor: 60 * 10,
  refetchOnReconnect: true,
  endpoints: (builder) => ({
    getPokemonByName: builder.query<Pokemon, string>({
      // Always by number when it is known, so one Pokémon has one address in the offline cache.
      query: (name) => `pokemon/${findInDex(name)?.id ?? name}`,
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
  useGetPokemonByNameQuery,
  useLazyGetPokemonByNameQuery,
  useGetSpeciesQuery,
  useGetEvolutionChainQuery,
  usePrefetch,
} = pokemonApi;
