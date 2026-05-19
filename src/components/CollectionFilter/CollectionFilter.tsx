import { useAppTranslation } from "@PokeI18n";
import { setCollectionFilterId } from "@PokeStore/slices/filtersSlice";
import { useCollectionFilter } from "./useCollectionFilter";
import * as S from "./CollectionFilter.styles";

export default function CollectionFilter() {
  const { t } = useAppTranslation();
  const { dispatch, collections, selectedId } = useCollectionFilter();

  return (
    <div css={S.row}>
      <label htmlFor="collection-filter" css={S.label}>
        {t("LblCustomCollections")}
      </label>
      <select
        id="collection-filter"
        css={S.select}
        value={selectedId ?? ""}
        onChange={(e) => {
          const v = e.target.value;
          dispatch(setCollectionFilterId(v === "" ? null : v));
        }}
      >
        <option value="">{t("LblAllPokemon")}</option>
        {collections.map((c) => (
          <option key={c.id} value={c.id}>
            {t("LblCollectionOptionCount", {
              name: c.name,
              count: c.pokemonNames.length,
            })}
          </option>
        ))}
      </select>
    </div>
  );
}
