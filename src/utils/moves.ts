import gameRows from "../data/games.json";
import moveRows from "../data/moves.json";
import type { PokemonMove, PokemonType } from "@PokeTypes/pokemon";

export type DamageClass = "physical" | "special" | "status";

type MoveRow = [
  type: PokemonType,
  damageClass: DamageClass,
  power: number | null,
  accuracy: number | null,
  pp: number | null,
];

const MOVES = moveRows as unknown as Record<string, MoveRow | undefined>;

/** Newest first. */
const GAMES = gameRows as [name: string, label: string][];

export interface LearnedMove {
  name: string;
  /** 0 when it is learned on evolving. Only meaningful for level-up moves. */
  level: number;
  /** Missing for a move newer than the built-in index. */
  details: {
    type: PokemonType;
    damageClass: DamageClass;
    power: number | null;
    accuracy: number | null;
    pp: number | null;
  } | null;
}

export interface GameMoves {
  game: string;
  label: string;
  /** Learn method, such as "level-up", to the moves learned that way. */
  byMethod: Map<string, LearnedMove[]>;
}

const METHOD_ORDER = ["level-up", "machine", "egg", "tutor"];

function methodRank(method: string): number {
  const rank = METHOD_ORDER.indexOf(method);
  return rank === -1 ? METHOD_ORDER.length : rank;
}

function moveDetails(name: string): LearnedMove["details"] {
  const row = MOVES[name];
  if (!row) return null;
  const [type, damageClass, power, accuracy, pp] = row;
  return { type, damageClass, power, accuracy, pp };
}

/** Groups a Pokémon's moves by game, newest first, then by how they are learned. */
export function movesByGame(moves: readonly PokemonMove[]): GameMoves[] {
  const learnedIn = new Map<string, Map<string, LearnedMove[]>>();
  for (const { move, version_group_details } of moves) {
    const details = moveDetails(move.name);
    for (const learned of version_group_details) {
      const game = learned.version_group.name;
      const method = learned.move_learn_method.name;
      const methods = learnedIn.get(game) ?? new Map<string, LearnedMove[]>();
      learnedIn.set(game, methods);
      const list = methods.get(method) ?? [];
      methods.set(method, list);
      list.push({ name: move.name, level: learned.level_learned_at, details });
    }
  }

  return GAMES.flatMap(([game, label]) => {
    const methods = learnedIn.get(game);
    if (!methods) return [];
    const sorted = [...methods]
      .sort(([a], [b]) => methodRank(a) - methodRank(b))
      .map(([method, list]): [string, LearnedMove[]] => [
        method,
        list.sort((a, b) => a.level - b.level || a.name.localeCompare(b.name)),
      ]);
    return [{ game, label, byMethod: new Map(sorted) }];
  });
}
