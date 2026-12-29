import { useCallback, useState } from "react";
import { DEX, type DexEntry } from "@PokeUtils/dex";

const OPTION_COUNT = 4;
const BEST_STREAK_KEY = "pokedex.quiz-best-streak";

interface Round {
  answer: DexEntry;
  options: DexEntry[];
}

function readBestStreak(): number {
  try {
    return Number(localStorage.getItem(BEST_STREAK_KEY)) || 0;
  } catch {
    return 0;
  }
}

function saveBestStreak(streak: number) {
  try {
    localStorage.setItem(BEST_STREAK_KEY, String(streak));
  } catch {
    // ignore storage errors
  }
}

function shuffle<T>(items: readonly T[]): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function newRound(dexLimit: number, previousId?: number): Round {
  const [answer, ...others] = shuffle(
    DEX.slice(0, dexLimit).filter((p) => p.id !== previousId)
  );
  // Wrong answers of the same type look more plausible.
  const sharesType = (p: DexEntry) =>
    p.types.some((type) => answer.types.includes(type));
  const wrong = [
    ...others.filter(sharesType),
    ...others.filter((p) => !sharesType(p)),
  ].slice(0, OPTION_COUNT - 1);
  return { answer, options: shuffle([answer, ...wrong]) };
}

/** Rounds, answers and streaks for "Who's that Pokémon?". */
export function useQuiz(initialDexLimit: number) {
  const [dexLimit, setDexLimit] = useState(initialDexLimit);
  const [round, setRound] = useState(() => newRound(initialDexLimit));
  const [pickedId, setPickedId] = useState<number | null>(null);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(readBestStreak);

  const start = (limit: number) => {
    setRound(newRound(limit, round.answer.id));
    setPickedId(null);
  };

  const pick = useCallback(
    (id: number) => {
      if (pickedId !== null) return;
      setPickedId(id);
      const next = id === round.answer.id ? streak + 1 : 0;
      setStreak(next);
      if (next > bestStreak) {
        setBestStreak(next);
        saveBestStreak(next);
      }
    },
    [pickedId, round, streak, bestStreak]
  );

  return {
    ...round,
    dexLimit,
    pickedId,
    streak,
    bestStreak,
    pick,
    next: () => start(dexLimit),
    changeDexLimit: (limit: number) => {
      setDexLimit(limit);
      start(limit);
    },
  };
}
