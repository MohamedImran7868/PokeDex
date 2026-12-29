# Pokédex — React + TypeScript + Redux Toolkit

**[Open the live site](https://mohamedimran7868.github.io/PokeDex/)**

An animated Pokédex built with React, TypeScript, Vite, Emotion and Redux
Toolkit (with RTK Query). Data comes from the public
[PokéAPI](https://pokeapi.co/).

## Features

- Browse all 1,025 Pokémon with animated sprites, and load more as you scroll
- Watch a Pokémon morph into its next form, with a choice where it branches
- Compare two Pokémon side by side, and share the comparison as a link
- Build a team of six, see which attack types it is weak to, and get teammates
  suggested that cover those weak spots
- See every move a Pokémon learns, by game and by how it learns it
- Hear cries, and switch to shiny colours (which carry over when it evolves)
- Press the Poké Ball on the home page for a surprise Pokémon, sometimes a rare one
- Play "Who's that Pokémon?" and keep a streak going
- Dark mode, which follows the device until you choose
- Install it as an app; Pokémon you opened recently work offline
- Search by name or number, filter by type and sort
- Save favorites and custom collections, reordered by drag and drop
- English and Bahasa Melayu
- Fits phones through wide screens, and respects reduced motion

## Tech stack

| Concern               | Choice                                    |
| --------------------- | ----------------------------------------- |
| Build tool            | Vite                                      |
| UI                    | React 18 + TypeScript                     |
| Styling               | Emotion                                   |
| Routing               | React Router v6                           |
| **State management**  | **Redux Toolkit (slices + RTK Query)**    |
| Data source           | PokéAPI v2                                |

## State management overview

All app state is centralized in the Redux store at `src/store/index.ts`:

- `pokemonApi` — RTK Query API slice for PokéAPI endpoints
  (`getPokemonByName`, `getSpecies`, `getEvolutionChain`)
- `favorites` — slice holding the user's favorited Pokémon, synced to
  `localStorage`
- `collections` — slice holding custom collections, synced to `localStorage`
- `team` — slice holding the names of up to six team members, synced to
  `localStorage`
- `theme` — slice holding light or dark mode, synced to `localStorage`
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

### Built-in data

`src/data` holds a small index of every Pokémon and move, so lists, filters,
the quiz and team suggestions need no requests. Rebuild it from PokéAPI's
public data when new ones are released:

```bash
yarn data
```

### Deployment

Every push to `main` builds the app and publishes it to GitHub Pages through
`.github/workflows/deploy.yml`. In the repository settings, **Pages → Source**
must be set to **GitHub Actions**.

## Project structure

```
src/
  components/        Reusable UI (Navbar, SearchBar, TypeFilter, PokemonCard…)
  pages/             Route pages (Home, PokemonDetail, Compare, Team, Collections, Favorites, WhosThat)
  store/
    index.ts         configureStore
    hooks.ts         typed Redux hooks
    services/
      pokemonApi.ts  RTK Query API slice
    slices/
      favoritesSlice.ts
      filtersSlice.ts
  data/              Generated Pokémon, move and game index (`yarn data`)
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
