import { useAppTranslation } from "@PokeI18n";
import type { Pokemon, PokemonSpecies } from "@PokeTypes/pokemon";
import { titleCase } from "@PokeUtils/typeColors";
import * as S from "./PokemonDetail.styles";

const MAX_CATCH_RATE = 255;

/** PokéAPI still uses the internal names of these egg groups. */
const EGG_GROUP_NAMES: Record<string, string> = {
  ground: "Field",
  humanshape: "Human-Like",
  indeterminate: "Amorphous",
  "no-eggs": "Undiscovered",
  plant: "Grass",
  water1: "Water 1",
  water2: "Water 2",
  water3: "Water 3",
};

/** Quick facts under the description. Shows "…" for those still loading. */
export default function Facts({
  pokemon,
  species,
}: {
  pokemon: Pokemon;
  species: PokemonSpecies | undefined;
}) {
  const { t } = useAppTranslation();

  const gender = (femaleEighths: number) => {
    if (femaleEighths < 0) return t("LblGenderless");
    const female = femaleEighths * 12.5;
    return `♂\u00a0${100 - female}% ♀\u00a0${female}%`;
  };

  const facts = [
    {
      label: t("LblHeight"),
      value: `${(pokemon.height / 10).toFixed(1)} m`,
    },
    {
      label: t("LblWeight"),
      value: `${(pokemon.weight / 10).toFixed(1)} kg`,
    },
    {
      label: t("LblCatchRate"),
      value: species && `${species.capture_rate} / ${MAX_CATCH_RATE}`,
    },
    {
      label: t("LblGender"),
      value: species && gender(species.gender_rate),
    },
    {
      label: t("LblEggGroups"),
      value: species?.egg_groups
        .map(({ name }) => EGG_GROUP_NAMES[name] ?? titleCase(name))
        .join(", "),
    },
    {
      label: t("LblGeneration"),
      value: species?.generation.name.replace("generation-", "").toUpperCase(),
    },
  ];

  return (
    <dl css={S.infoGrid}>
      {facts.map(({ label, value }) => (
        <div key={label} css={S.infoBox}>
          <dt css={S.infoLabel}>{label}</dt>
          <dd css={S.infoValue}>{value ?? "…"}</dd>
        </div>
      ))}
    </dl>
  );
}
