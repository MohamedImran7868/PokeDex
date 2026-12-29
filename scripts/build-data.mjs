/**
 * Rebuilds src/data from PokéAPI's public CSV files. Run `yarn data` when new Pokémon or moves appear.
 * Shipping this small index with the app lets lists, filters, the quiz and team
 * suggestions work without a request for every Pokémon.
 */
import { writeFile } from "node:fs/promises";

const SOURCE =
  "https://raw.githubusercontent.com/PokeAPI/pokeapi/master/data/v2/csv";
const DEX_SIZE = 1025;
const ENGLISH = "9";

/** Splits one CSV line, including quoted cells such as """Let’s Go, Pikachu!""". */
function splitCells(line) {
  return [...line.matchAll(/(?:^|,)(?:"((?:[^"]|"")*)"|([^,]*))/g)].map(
    ([, quoted, plain]) => quoted?.replaceAll('""', '"') ?? plain
  );
}

async function rows(table) {
  const response = await fetch(`${SOURCE}/${table}.csv`);
  if (!response.ok) throw new Error(`${table}: HTTP ${response.status}`);
  const [head, ...lines] = (await response.text()).trim().split(/\r?\n/);
  const columns = head.split(",");
  return lines.map((line) => {
    const cells = splitCells(line);
    return Object.fromEntries(columns.map((column, i) => [column, cells[i]]));
  });
}

const [
  pokemon,
  species,
  pokemonTypes,
  pokemonStats,
  types,
  moves,
  damageClasses,
  versionGroups,
  versions,
  versionNames,
] = await Promise.all(
  [
    "pokemon",
    "pokemon_species",
    "pokemon_types",
    "pokemon_stats",
    "types",
    "moves",
    "move_damage_classes",
    "version_groups",
    "versions",
    "version_names",
  ].map(rows)
);

const nameById = (table) => new Map(table.map((r) => [r.id, r.identifier]));
const typeName = nameById(types);
const className = nameById(damageClasses);
const evolvesFurther = new Set(species.map((s) => s.evolves_from_species_id));

const typesOf = Map.groupBy(pokemonTypes, (r) => r.pokemon_id);
const statsOf = Map.groupBy(pokemonStats, (r) => r.pokemon_id);
const speciesById = new Map(species.map((s) => [s.id, s]));

const dex = pokemon
  .filter((p) => p.is_default === "1" && Number(p.id) <= DEX_SIZE)
  .sort((a, b) => a.id - b.id)
  .map((p) => {
    const s = speciesById.get(p.species_id);
    return [
      Number(p.id),
      p.identifier,
      s.identifier === p.identifier ? 0 : s.identifier,
      typesOf
        .get(p.id)
        .sort((a, b) => a.slot - b.slot)
        .map((t) => typeName.get(t.type_id)),
      statsOf.get(p.id).reduce((sum, stat) => sum + Number(stat.base_stat), 0),
      s.is_legendary === "1" || s.is_mythical === "1" ? 1 : 0,
      evolvesFurther.has(s.id) ? 0 : 1,
    ];
  });

const numberOrNull = (cell) => (cell ? Number(cell) : null);
const moveIndex = Object.fromEntries(
  moves
    .filter((m) => Number(m.id) < 10000)
    .map((m) => [
      m.identifier,
      [
        typeName.get(m.type_id),
        className.get(m.damage_class_id),
        numberOrNull(m.power),
        numberOrNull(m.accuracy),
        numberOrNull(m.pp),
      ],
    ])
);

const englishName = new Map(
  versionNames
    .filter((n) => n.local_language_id === ENGLISH)
    .map((n) => [n.version_id, n.name])
);
/** "Scarlet: The Teal Mask" and "Violet: The Teal Mask" share one label, "The Teal Mask". */
function gameLabel(identifier, names) {
  const [first, ...others] = names.map((name) => name.split(": ")[1]);
  if (first && others.length > 0 && others.every((name) => name === first)) {
    return first;
  }
  const label = names.map((name) => name.replaceAll('"', "")).join(" / ");
  return identifier.endsWith("-japan") ? `${label} (Japan)` : label;
}

/** Newest first. */
const games = versionGroups
  .sort((a, b) => b.order - a.order)
  .map((group) => {
    const names = versions
      .filter((v) => v.version_group_id === group.id)
      .map((v) => englishName.get(v.id) ?? v.identifier);
    return [group.identifier, gameLabel(group.identifier, names)];
  });

const lines = (items) => `[\n${items.map((i) => JSON.stringify(i)).join(",\n")}\n]\n`;
const outDir = new URL("../src/data/", import.meta.url);
await writeFile(new URL("dex.json", outDir), lines(dex));
await writeFile(new URL("games.json", outDir), lines(games));
await writeFile(
  new URL("moves.json", outDir),
  `{\n${Object.entries(moveIndex)
    .map(([name, move]) => `${JSON.stringify(name)}:${JSON.stringify(move)}`)
    .join(",\n")}\n}\n`
);
console.log(`${dex.length} Pokémon, ${Object.keys(moveIndex).length} moves, ${games.length} games`);
