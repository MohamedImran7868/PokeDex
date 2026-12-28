import { pokemonAnimatedSprite } from "@PokeUtils/spriteUrls";
import * as S from "./Home.styles";

/** Final starter forms for each generation filter, keyed by its limit. */
const PARADE: Record<number, readonly number[]> = {
  151: [3, 6, 9],
  251: [154, 157, 160],
  386: [254, 257, 260],
  493: [389, 392, 395],
  649: [497, 500, 503],
};
const DEFAULT_PARADE = [25, 448, 658] as const;

/** Animated Pokémon standing in the home banner. Decorative only. */
export default function HeroParade({
  generationLimit,
}: {
  generationLimit: number;
}) {
  const ids = PARADE[generationLimit] ?? DEFAULT_PARADE;
  return (
    <div css={S.parade} aria-hidden>
      {ids.map((id, i) => (
        <div
          key={id}
          css={S.paradeMember}
          style={{ animationDelay: `${i * 120}ms` }}
        >
          <img src={pokemonAnimatedSprite(id)} alt="" css={S.paradeSprite} />
        </div>
      ))}
    </div>
  );
}
