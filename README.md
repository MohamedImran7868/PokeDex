# Pokédex — React + TypeScript + Redux Toolkit

A modern Pokédex web app converted from a Lovable project. Built with React,
TypeScript, Vite, Tailwind CSS, and **Redux Toolkit** (with RTK Query) for
state management. Data is fetched from the public [PokéAPI](https://pokeapi.co/).

## Features

- Browse 1,025+ Pokémon across multiple generations (Gen I → Gen IX)
- Live search by name or Pokédex number
- Filter by one or many types (Fire, Water, Electric, …)
- Sort by number or name (asc/desc)
- Beautiful, responsive grid with type-colored cards
- Detail page with stats, abilities, evolution chain, habitat, height/weight
- Favorites system — persisted to `localStorage`
- Client-side cache via RTK Query (avoids re-fetching across pages)

## Tech stack

| Concern               | Choice                                    |
| --------------------- | ----------------------------------------- |
| Build tool            | Vite                                      |
| UI                    | React 18 + TypeScript                     |
| Styling               | Tailwind CSS                              |
| Routing               | React Router v6                           |
| **State management**  | **Redux Toolkit (slices + RTK Query)**    |
| Data source           | PokéAPI v2                                |

## State management overview

All app state is centralized in the Redux store at `src/store/index.ts`:

- `pokemonApi` — RTK Query API slice for PokéAPI endpoints
  (`getPokemonList`, `getPokemonByName`, `getSpecies`, `getEvolutionChain`)
- `favorites` — slice holding the user's favorited Pokémon, synced to
  `localStorage`
- `filters` — slice holding the active search query, type filters, sort key,
  and generation cap

Typed hooks `useAppDispatch` / `useAppSelector` live in `src/store/hooks.ts`.

## Getting started

```bash
yarn install
yarn dev
```

Then open <http://localhost:5173>.

### Build for production

```bash
yarn build
yarn preview
```

### Deployment

Every push to `main` builds the app and publishes it to GitHub Pages through
`.github/workflows/deploy.yml`. In the repository settings, **Pages → Source**
must be set to **GitHub Actions**.

## Project structure

```
src/
  components/        Reusable UI (Navbar, SearchBar, TypeFilter, PokemonCard…)
  pages/             Route pages (Home, PokemonDetail, Favorites)
  store/
    index.ts         configureStore
    hooks.ts         typed Redux hooks
    services/
      pokemonApi.ts  RTK Query API slice
    slices/
      favoritesSlice.ts
      filtersSlice.ts
  types/             TypeScript types for the PokéAPI
  utils/             Color maps, formatters
  App.tsx            Routes + layout
  main.tsx           Bootstraps Provider + Router
```

## Notes on the conversion

The original Lovable project's UI and product behavior have been faithfully
reproduced as a standard React + Vite app. The most significant change is that
all UI state (search/filters/favorites) and remote data fetching now flow
through Redux Toolkit instead of component-local hooks, which makes the data
model easier to inspect, test, and extend.
