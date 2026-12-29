import { css } from "@emotion/react";
import { useAppTranslation } from "@PokeI18n";
import { pulsing } from "@PokeTheme/motion";
import { colors, radii } from "@PokeTheme/tokens";
import { typeSoftBgStyles } from "@PokeUtils/typeColors";
import type { PokemonType } from "@PokeTypes/pokemon";
import * as S from "./PokemonDetail.styles";

const bone = (width: string, height: string) => css`
  width: ${width};
  max-width: 100%;
  height: ${height};
  margin-top: 1rem;
  border-radius: ${radii.md};
  background: ${colors.slate200};
  ${pulsing};
`;

const art = css`
  width: 14rem;
  max-width: 100%;
  aspect-ratio: 1;
  border-radius: ${radii.full};
  background: ${colors.slate200};
  opacity: 0.6;
  ${pulsing};
`;

const STAT_WIDTHS = ["60%", "75%", "50%", "85%", "65%", "70%"];

/** The outline of the page, in the Pokémon's colour, while its details load. */
export default function DetailSkeleton({ type }: { type: PokemonType }) {
  const { t } = useAppTranslation();
  return (
    <div css={S.page} role="status" aria-label={t("LblLoading")}>
      <section css={[S.heroSection, typeSoftBgStyles(type)]}>
        <div css={S.heroGrid}>
          <div>
            <div css={bone("8rem", "1rem")} />
            <div css={bone("16rem", "3rem")} />
            <div css={bone("10rem", "1.75rem")} />
            <div css={bone("100%", "4rem")} />
            <div css={bone("100%", "8rem")} />
          </div>
          <div css={S.artWrap}>
            <div css={art} />
          </div>
        </div>
      </section>
      <section css={S.twoCol}>
        {[0, 1].map((panel) => (
          <div key={panel} css={S.panel}>
            {STAT_WIDTHS.map((width) => (
              <div key={width} css={bone(width, "1.25rem")} />
            ))}
          </div>
        ))}
      </section>
    </div>
  );
}
